import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.company.name} to book a complimentary creator campaign, strategy, or website consultation.`,
};

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <CtaBannerSection />
    </>
  );
}
