import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.company.legalName} collects, stores, and protects information submitted through our contact and newsletter forms.`,
};

export default function PrivacyPage() {
  return (
    <section className="bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted">Last updated: January 2026</p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-muted">
          <p>
            {siteConfig.company.legalName} respects your privacy and handles personal information responsibly. This policy explains what data we collect when you visit our site or submit a form.
          </p>
          <div>
            <h2 className="text-xl font-bold text-ink">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit our consultation form, we collect your first name, last name, email address, phone number, selected service, and project message. When you subscribe to our newsletter, we collect your email address.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">2. How We Use Your Data</h2>
            <p className="mt-2">
              We use submitted information solely to respond to your inquiry, prepare requested audits, or send periodic editorial briefings when you opt in. We never sell or rent your contact details to third-party data brokers.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">3. Spam Protection &amp; Storage</h2>
            <p className="mt-2">
              Contact submissions are protected by Cloudflare Turnstile to prevent automated abuse and are stored securely in our PostgreSQL database.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">4. Deletion Requests</h2>
            <p className="mt-2">
              To update or delete your contact record or unsubscribe from briefings, email{" "}
              <a
                href={`mailto:${siteConfig.company.emails[0]}`}
                className="font-semibold text-brand-ink underline"
              >
                {siteConfig.company.emails[0]}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
