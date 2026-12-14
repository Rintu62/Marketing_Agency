import { escapeHtml, sendEmailToOwner } from "@/lib/email";
import { siteConfig } from "@/lib/site-config";

const SUSPICIOUS_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: "Script / XSS tag", regex: /<\s*script|on(error|load|click|mouseover)\s*=|javascript:/i },
  { label: "SQL injection probe", regex: /\b(union\s+select|drop\s+table|delete\s+from|insert\s+into)\b|(['";]\s*--\s*)/i },
  { label: "Server code / traversal probe", regex: /<\?php|\.\.\/|\.\.\\|\$\{.*\}/i },
];

const alertCooldownStore = new Map<string, number>();
const ALERT_COOLDOWN_MS = 10 * 60_000; // Max 1 security alert email per IP every 10 minutes

export function detectSuspiciousPayload(fields: Record<string, unknown>): string | null {
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value !== "string") continue;
    for (const pattern of SUSPICIOUS_PATTERNS) {
      if (pattern.regex.test(value)) {
        return `${pattern.label} detected in field "${key}"`;
      }
    }
  }
  return null;
}

export async function reportSecurityEvent(params: {
  request: Request;
  ip: string;
  reason: string;
  route: string;
  details?: string;
}) {
  const { request, ip, reason, route, details } = params;
  const now = Date.now();

  console.warn(
    `[SECURITY BLOCKED] route=${route} ip=${ip} reason="${reason}" details="${details ?? ""}"`
  );

  // Prevent alert flooding if an attacker hits the endpoint repeatedly
  const lastAlertAt = alertCooldownStore.get(ip);
  if (lastAlertAt && now - lastAlertAt < ALERT_COOLDOWN_MS) {
    return;
  }
  alertCooldownStore.set(ip, now);

  if (alertCooldownStore.size > 500) {
    alertCooldownStore.forEach((timestamp, key) => {
      if (now - timestamp > ALERT_COOLDOWN_MS) {
        alertCooldownStore.delete(key);
      }
    });
  }

  const userAgent = request.headers.get("user-agent") || "Unknown";
  const country = request.headers.get("x-vercel-ip-country") || "Unknown";
  const timestamp = new Date().toISOString();

  await sendEmailToOwner({
    subject: `[Security Alert] Blocked suspicious request on ${siteConfig.company.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #141A18; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #D9531E; border-radius: 12px;">
        <h2 style="margin-top: 0; color: #D9531E;">Suspicious Activity Blocked</h2>
        <p style="color: #54615C;">Your website security guard automatically blocked a suspicious request before it reached your database.</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 130px;">Reason:</td><td>${escapeHtml(reason)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Route:</td><td>${escapeHtml(route)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">IP Address:</td><td>${escapeHtml(ip)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Country:</td><td>${escapeHtml(country)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">User-Agent:</td><td>${escapeHtml(userAgent)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Time (UTC):</td><td>${escapeHtml(timestamp)}</td></tr>
        </table>
        ${
          details
            ? `<div style="margin-top: 14px; padding: 12px; background: #FCEEE8; border-radius: 8px; font-size: 13px;"><strong>Details:</strong> ${escapeHtml(details)}</div>`
            : ""
        }
      </div>
    `,
    text: [
      `Security Alert on ${siteConfig.company.name}`,
      `Reason: ${reason}`,
      `Route: ${route}`,
      `IP: ${ip}`,
      `Country: ${country}`,
      `User-Agent: ${userAgent}`,
      `Time: ${timestamp}`,
      details ? `Details: ${details}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  });
}
