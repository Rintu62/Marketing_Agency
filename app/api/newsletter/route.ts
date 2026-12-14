import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { detectSuspiciousPayload, reportSecurityEvent } from "@/lib/security";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(`newsletter:${clientIp}`, 8, 60_000);

    if (!rate.allowed) {
      await reportSecurityEvent({
        request,
        ip: clientIp,
        route: "/api/newsletter",
        reason: "Rate limit exceeded on newsletter endpoint",
      });
      return NextResponse.json(
        { error: "Too many attempts. Please wait a minute and try again." },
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

    const threatReason = detectSuspiciousPayload(body as Record<string, unknown>);
    if (threatReason) {
      await reportSecurityEvent({
        request,
        ip: clientIp,
        route: "/api/newsletter",
        reason: "Malicious payload blocked",
        details: threatReason,
      });
      return NextResponse.json(
        { error: "Invalid input detected." },
        { status: 403 }
      );
    }

    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const { email } = parsed.data;

    const existing = await prisma.subscriber.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: "This email address is already subscribed." },
        { status: 409 }
      );
    }

    await prisma.subscriber.create({
      data: { email },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Subscribed! You will receive our monthly search & growth notes.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/newsletter failed:", error);
    return NextResponse.json(
      { error: "Unable to subscribe right now. Please try again later." },
      { status: 500 }
    );
  }
}
