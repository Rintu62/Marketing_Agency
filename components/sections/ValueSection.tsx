import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { StarburstAccent } from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ValueSection() {
  const { valueSection } = siteConfig;

  return (
    <section className="bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <StarburstAccent className="absolute -left-10 top-10 hidden h-6 w-6 text-accent md:block" />
          <StarburstAccent className="absolute -right-10 top-4 hidden h-6 w-6 text-accent md:block" />

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {valueSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {valueSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Large Image Card */}
          <Reveal className="lg:col-span-7">
            <div className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-card bg-[#0E1311] p-7 sm:min-h-[460px] sm:p-10">
              <Image
                src={valueSection.mainCard.image}
                alt={valueSection.mainCard.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E1311]/95 via-[#0E1311]/55 to-[#0E1311]/20"
              />

              <Link
                href={valueSection.mainCard.ctaHref}
                aria-label="Learn more about our value proposition"
                className="absolute right-6 top-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white transition-transform duration-200 hover:scale-105 hover:bg-brand-dark"
              >
                <ArrowUpRight className="h-5 w-5" />
              </Link>

              <div className="relative z-10 max-w-lg">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-soft">
                  {valueSection.mainCard.eyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  {valueSection.mainCard.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {valueSection.mainCard.description}
                </p>
                <div className="mt-6">
                  <PillButton href={valueSection.mainCard.ctaHref} variant="primary">
                    {valueSection.mainCard.ctaLabel}
                  </PillButton>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Stacked Mission & Vision Cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.08} className="flex-1">
              <div className="relative flex h-full flex-col justify-between rounded-card bg-brand-soft p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm font-bold text-brand-ink">
                    {valueSection.mission.eyebrow}
                  </span>
                  <Link
                    href={valueSection.mission.href}
                    aria-label="Read about our mission"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-bold leading-snug text-ink">
                    {valueSection.mission.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {valueSection.mission.description}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="flex-1">
              <div className="relative flex h-full flex-col justify-between rounded-card bg-accent-soft p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm font-bold text-accent">
                    {valueSection.vision.eyebrow}
                  </span>
                  <Link
                    href={valueSection.vision.href}
                    aria-label="Read about our vision"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-dark"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-bold leading-snug text-ink">
                    {valueSection.vision.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {valueSection.vision.description}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
