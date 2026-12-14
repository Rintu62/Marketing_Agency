import nodemailer from "nodemailer";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

export interface LeadEmailPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
}

export interface RawEmailOptions {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isPlaceholder(value: string | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return (
    !trimmed ||
    trimmed.startsWith("re_xxx") ||
    trimmed.includes("kestreldigital.co")
  );
}

export async function sendEmailToOwner({
  subject,
  html,
  text,
  replyTo,
}: RawEmailOptions): Promise<{
  sent: boolean;
  provider: "resend" | "smtp" | "none";
}> {
  const rawToEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const fallbackConfigEmail = siteConfig.company.emails.find(Boolean);
  const toEmail = !isPlaceholder(rawToEmail)
    ? rawToEmail
    : smtpUser || fallbackConfigEmail || undefined;

  if (!toEmail) {
    console.warn("CONTACT_TO_EMAIL is not configured; skipping email notification.");
    return { sent: false, provider: "none" };
  }

  const rawFromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const customFromEmail = !isPlaceholder(rawFromEmail) ? rawFromEmail : undefined;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey && !isPlaceholder(resendApiKey)) {
    try {
      const resend = new Resend(resendApiKey);
      const { error } = await resend.emails.send({
        from:
          customFromEmail ||
          `${siteConfig.company.name} <onboarding@resend.dev>`,
        to: [toEmail],
        ...(replyTo ? { replyTo } : {}),
        subject,
        html,
        text,
      });
      if (!error) {
        return { sent: true, provider: "resend" };
      }
      console.error("Resend error, falling back to SMTP if available:", error);
    } catch (error) {
      console.error("Resend threw an error, checking SMTP fallback:", error);
    }
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || "587");

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: customFromEmail || `${siteConfig.company.name} <${smtpUser}>`,
        to: toEmail,
        ...(replyTo ? { replyTo } : {}),
        subject,
        html,
        text,
      });
      return { sent: true, provider: "smtp" };
    } catch (error) {
      console.error("Nodemailer SMTP error:", error);
    }
  }

  return { sent: false, provider: "none" };
}

function buildLeadHtml(payload: LeadEmailPayload): string {
  return `
    <div style="font-family: Arial, sans-serif; color: #141A18; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #E2E5E2; border-radius: 12px;">
      <h2 style="margin-top: 0; color: #1F5D4A;">New Get In Touch Inquiry</h2>
      <p style="color: #54615C; margin-bottom: 20px;">A visitor submitted the consultation form on ${escapeHtml(siteConfig.company.name)}.</p>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; width: 140px;">Name:</td>
          <td style="padding: 8px 0;">${escapeHtml(payload.firstName)} ${escapeHtml(payload.lastName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Email:</td>
          <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
          <td style="padding: 8px 0;">${escapeHtml(payload.phone)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Service Type:</td>
          <td style="padding: 8px 0;">${escapeHtml(payload.serviceType)}</td>
        </tr>
      </table>
      <div style="margin-top: 16px; padding: 14px; background: #FAF9F6; border-radius: 8px;">
        <p style="margin: 0 0 6px 0; font-weight: bold; font-size: 13px;">Message:</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(payload.message)}</p>
      </div>
    </div>
  `;
}

export async function sendLeadNotification(payload: LeadEmailPayload) {
  return sendEmailToOwner({
    subject: `New Inquiry: ${payload.serviceType} — ${payload.firstName} ${payload.lastName}`,
    replyTo: payload.email,
    html: buildLeadHtml(payload),
    text: [
      "New Consultation Request",
      `Name: ${payload.firstName} ${payload.lastName}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      `Service: ${payload.serviceType}`,
      "",
      "Message:",
      payload.message,
    ].join("\n"),
  });
}
