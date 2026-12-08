import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.company.name} to book a complimentary search, paid media, or website consultation.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand-ink">
            Start a Conversation
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Let&rsquo;s Talk About Your Growth Goals
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Share your website URL and priorities below. A senior strategist will review your setup and get back to you within one business day.
          </p>
        </div>
      </section>

      <ContactSection />
      <CtaBannerSection />
    </>
  );
}
