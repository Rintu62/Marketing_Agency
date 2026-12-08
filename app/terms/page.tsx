import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions governing use of the ${siteConfig.company.legalName} website and marketing services.`,
};

export default function TermsPage() {
  return (
    <section className="bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-muted">Last updated: January 2026</p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-muted">
          <p>
            Welcome to {siteConfig.company.legalName} (&ldquo;{siteConfig.company.name}&rdquo;). By accessing or using our website, you agree to comply with and be bound by the following terms and conditions.
          </p>
          <div>
            <h2 className="text-xl font-bold text-ink">1. Services &amp; Proposals</h2>
            <p className="mt-2">
              All consulting, SEO, paid advertising, and web development engagements are governed by a separate written Statement of Work signed by both parties. Information published on this website is for general informational purposes and does not constitute a binding offer.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">2. Intellectual Property</h2>
            <p className="mt-2">
              All editorial articles, diagrams, code samples, and visual assets published on this website belong to {siteConfig.company.legalName} unless otherwise credited. You may not republish or redistribute materials for commercial resale without prior written permission.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">3. Limitation of Liability</h2>
            <p className="mt-2">
              Search engine rankings and paid ad platform costs depend on third-party algorithms and market competition. While we apply proven industry practices, {siteConfig.company.legalName} is not liable for indirect or consequential damages arising from third-party platform changes.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">4. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{" "}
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
