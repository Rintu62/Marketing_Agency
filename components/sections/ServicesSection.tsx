import Link from "next/link";
import { siteConfig, type ServiceTint } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import {
  ServiceIllustration,
  StarburstAccent,
} from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const tintClassMap: Record<ServiceTint, string> = {
  clay: "bg-tint-clay",
  slate: "bg-tint-slate",
  sand: "bg-tint-sand",
  mint: "bg-tint-mint",
};

export function ServicesSection() {
  const { servicesSection, services } = siteConfig;
  const featured = services.filter((item) => item.featuredOnHome).slice(0, 4);

  return (
    <section className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <StarburstAccent className="absolute -left-10 top-6 hidden h-6 w-6 text-accent md:block" />
          <StarburstAccent className="absolute -right-10 top-4 hidden h-6 w-6 text-accent md:block" />

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {servicesSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {servicesSection.subtitle}
          </p>
        </Reveal>

        {/* 4 Equal Full-Height Color-Block Cards */}
        <Reveal delay={0.1} className="mt-12">
          <div className="grid grid-cols-1 overflow-hidden rounded-card border border-line/70 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={cn(
                  "group flex h-full flex-col items-center justify-between px-6 py-10 text-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand",
                  tintClassMap[service.tint]
                )}
              >
                <h3 className="min-h-[3.25rem] text-lg font-bold leading-snug text-ink group-hover:text-brand-ink">
                  {service.shortTitle}
                </h3>

                <div className="my-7 transition-transform duration-200 group-hover:scale-105">
                  <ServiceIllustration iconKey={service.iconKey} />
                </div>

                <p className="text-sm leading-relaxed text-muted">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <PillButton href={servicesSection.ctaHref} variant="primary" size="lg">
            {servicesSection.ctaLabel}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
