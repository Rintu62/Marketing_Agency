import Image from "next/image";
import { Lightbulb, Megaphone, TrendingUp } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { PartnerLogos } from "@/components/ui/PartnerLogos";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden bg-canvas pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-ink/25 bg-brand-soft px-3.5 py-1.5 text-xs font-semibold text-brand-ink">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PillButton href={hero.primaryCta.href} variant="primary" size="lg">
                {hero.primaryCta.label}
              </PillButton>
              <PillButton href={hero.secondaryCta.href} variant="outline" size="lg">
                {hero.secondaryCta.label}
              </PillButton>
            </div>
          </Reveal>

          {/* Right Visual Column */}
          <Reveal delay={0.12} className="relative lg:col-span-6">
            <div className="relative mx-auto flex max-w-lg items-center justify-center py-6">
              {/* Soft flat concentric circle backdrop */}
              <div
                aria-hidden="true"
                className="absolute h-[320px] w-[320px] rounded-full bg-brand-soft sm:h-[420px] sm:w-[420px]"
              />
              <div
                aria-hidden="true"
                className="absolute h-[250px] w-[250px] rounded-full border border-brand/15 bg-surface sm:h-[330px] sm:w-[330px]"
              />

              {/* Subtle geometric icon accents */}
              <div
                aria-hidden="true"
                className="absolute left-3 top-10 z-20 hidden h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-soft sm:flex"
              >
                <Megaphone className="h-5 w-5" />
              </div>
              <div
                aria-hidden="true"
                className="absolute right-2 top-1/2 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent shadow-soft sm:flex"
              >
                <Lightbulb className="h-5 w-5" />
              </div>

              {/* Hero Portrait Image */}
              <div className="relative z-10 h-[340px] w-[300px] overflow-hidden rounded-[28px] border-4 border-card bg-surface shadow-card sm:h-[420px] sm:w-[360px]">
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 300px, 360px"
                  className="object-cover object-top"
                />
              </div>

              {/* Floating UI Card 1 (Top Right) */}
              <div className="absolute right-0 top-6 z-20 hidden items-center gap-2.5 rounded-panel border border-line bg-card px-3.5 py-2.5 shadow-card sm:flex">
                <div className="relative h-9 w-9 overflow-hidden rounded-lg bg-brand-soft">
                  <Image
                    src={hero.floatingStats.topCard.thumb}
                    alt="Regional campaign chart"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-muted">
                    {hero.floatingStats.topCard.label}
                  </p>
                  <p className="text-sm font-bold text-ink">
                    {hero.floatingStats.topCard.value}
                  </p>
                </div>
              </div>

              {/* Floating UI Card 2 (Bottom Left) */}
              <div className="absolute -bottom-2 left-0 z-20 w-52 rounded-panel border border-line bg-card p-3.5 shadow-card sm:left-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-ink">
                    {hero.floatingStats.bottomCard.headline}
                  </span>
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand-ink">
                    {hero.floatingStats.bottomCard.badge}
                  </span>
                </div>
                <div className="mt-2.5 space-y-1.5">
                  {hero.floatingStats.bottomCard.bars.map((bar) => (
                    <div key={bar.label} className="flex items-center gap-2">
                      <span className="w-12 text-[10px] font-medium text-muted">
                        {bar.label}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                        <div
                          className="h-full rounded-full bg-brand"
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Trusted By Logo Strip */}
      <div className="border-y border-line bg-surface/80 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
          <p className="shrink-0 text-sm font-bold leading-snug text-ink">
            Trusted by
            <br className="hidden lg:inline" /> Top Companies
          </p>
          <div className="w-full lg:max-w-4xl">
            <PartnerLogos />
          </div>
        </div>
      </div>
    </section>
  );
}
