import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { sendLeadNotification } from "@/lib/email";
import { detectSuspiciousPayload, reportSecurityEvent } from "@/lib/security";

function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(url && !url.includes("user:password@host:5432"));
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(`contact:${clientIp}`, 5, 60_000);

    if (!rate.allowed) {
      await reportSecurityEvent({
        request,
        ip: clientIp,
        route: "/api/contact",
        reason: "Rate limit exceeded (possible spam or flood attempt)",
      });
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const rawRecord = body as Record<string, unknown>;

    // 1. Check Honeypot trap field (human users never see or fill this)
    if (typeof rawRecord.websiteUrl === "string" && rawRecord.websiteUrl.trim().length > 0) {
      await reportSecurityEvent({
        request,
        ip: clientIp,
        route: "/api/contact",
        reason: "Bot honeypot trap triggered",
      });
      return NextResponse.json(
        { error: "Submission rejected." },
        { status: 403 }
      );
    }

    // 2. Check for SQL/XSS/script probe payloads before saving or emailing
    const threatReason = detectSuspiciousPayload(rawRecord);
    if (threatReason) {
      await reportSecurityEvent({
        request,
        ip: clientIp,
        route: "/api/contact",
        reason: "Malicious payload blocked",
        details: threatReason,
      });
      return NextResponse.json(
        { error: "Invalid characters detected in form input." },
        { status: 403 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Please review the highlighted fields.";
      return NextResponse.json(
        { error: firstError, issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      serviceType,
      message,
      turnstileToken,
      formLoadedAt,
    } = parsed.data;

    // 3. Reject inhuman instant bot submissions (< 1.2 seconds)
    if (typeof formLoadedAt === "number" && Date.now() - formLoadedAt < 1200) {
      await reportSecurityEvent({
        request,
        ip: clientIp,
        route: "/api/contact",
        reason: "Automated instant bot submission (< 1.2s)",
      });
      return NextResponse.json(
        { error: "Please take a moment before submitting the form." },
        { status: 429 }
      );
    }

    const turnstile = await verifyTurnstileToken(turnstileToken, clientIp);
    if (!turnstile.valid) {
      return NextResponse.json(
        { error: turnstile.reason ?? "Human verification failed." },
        { status: 400 }
      );
    }

    let leadId: string | null = null;
    if (isDatabaseConfigured()) {
      try {
        const lead = await prisma.contactLead.create({
          data: {
            firstName,
            lastName,
            email,
            phone,
            serviceType,
            message,
          },
        });
        leadId = lead.id;
      } catch (dbError) {
        console.error("Database save failed, continuing with email notification:", dbError);
      }
    }

    const emailResult = await sendLeadNotification({
      firstName,
      lastName,
      email,
      phone,
      serviceType,
      message,
    });

    if (!leadId && !emailResult.sent) {
      return NextResponse.json(
        {
          error:
            "Email and database are not configured yet. Please add Gmail SMTP (or Resend) and DATABASE_URL in your environment variables.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        leadId,
        emailSent: emailResult.sent,
        provider: emailResult.provider,
        message:
          "Thank you! Your inquiry has been received and our team will respond within one business day.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact failed:", error);
    return NextResponse.json(
      {
        error:
          "We could not send your inquiry right now. Please email us directly or try again shortly.",
      },
      { status: 500 }
    );
  }
}
