"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { newsletterSchema } from "@/lib/validation";

function SocialIcon({ socialKey }: { socialKey: string }) {
  switch (socialKey) {
    case "facebook":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13V9.5c0-.28.22-.5.5-.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "youtube":
    default:
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
  }
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setStatus("error");
      setFeedback(parsed.error.issues[0]?.message ?? "Please enter a valid email.");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Unable to subscribe right now.");
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "Subscribed! Watch your inbox for our next briefing.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again in a moment.");
    }
  }

  return (
    <footer className="border-t border-line bg-canvas text-ink">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + description + social */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.company.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand-ink transition-colors hover:bg-brand hover:text-white"
                >
                  <SocialIcon socialKey={social.key} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: About Link */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold text-ink">About Link</h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.footer.aboutLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-brand-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Get in touch */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-ink">Get in touch</h3>
            <ul className="mt-4 space-y-4 text-sm text-muted">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                <a
                  href={`mailto:${siteConfig.company.emails[0]}`}
                  className="transition-colors hover:text-brand-ink"
                >
                  {siteConfig.company.emails[0]}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                <span>{siteConfig.company.fullAddress}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                <a
                  href={`tel:${siteConfig.company.phones[0].replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-brand-ink"
                >
                  {siteConfig.company.phones[0]}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-ink">Subscribe Our Newsletter</h3>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Monthly search notes and practical growth checklists. No spam.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-4">
              <div className="flex items-center rounded-full border border-line bg-card p-1.5 shadow-sm focus-within:border-brand-ink">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent px-3 text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{status === "loading" ? "Sending..." : "Subscribe"}</span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#1F5D4A]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                    status === "success" ? "text-brand-ink" : "text-accent"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>

     {/* Bottom Legal Bar */}
<div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row">
  <div>
    <p>
      &copy; Copyright {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
    </p>
    <p className="mt-1">Created by RiGu</p>
    </div>

      <div className="flex items-center gap-6">
      <Link href="/terms" className="transition-colors hover:text-brand-ink">
      Terms &amp; Conditions
      </Link>
      <Link href="/privacy" className="transition-colors hover:text-brand-ink">
      Privacy Policy
        </Link>
         </div>
       </div>
      </div>
    </footer>
  );
}
