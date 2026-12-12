import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig, type ServiceTint } from "@/lib/site-config";
import { ServiceIllustration } from "@/components/ui/ServiceIllustration";
import { PillButton } from "@/components/ui/PillButton";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our technical SEO, PPC advertising, social media marketing, web design, content, and conversion optimization services.",
};

const tintMap: Record<ServiceTint, string> = {
  clay: "bg-tint-clay",
  slate: "bg-tint-slate",
  sand: "bg-tint-sand",
  mint: "bg-tint-mint",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand-ink">
            Our Capabilities
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Digital Growth Services Built Around <span className="text-orange-500">Creators</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            We help brands find creators their audience trusts, and help creators turn their influence into lasting careers. 
            Pick one service or let us handle it end to end.
          </p>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col overflow-hidden rounded-card border border-line bg-canvas shadow-soft transition-shadow hover:shadow-card"
              >
                <div className={cn("flex items-center justify-between px-6 py-7", tintMap[service.tint])}>
                  <ServiceIllustration iconKey={service.iconKey} />
                  <span className="rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-ink">
                    {service.timeline}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-bold text-ink">{service.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-line/70 pt-4">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-ink hover:opacity-85"
                    >
                      <span>View Service Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <PillButton href="/contact" variant="primary" size="lg">
              Request a Custom Scope
            </PillButton>
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
