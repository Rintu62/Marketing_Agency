"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { StarburstAccent } from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function BenefitsSection() {
  const { benefitsSection } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <StarburstAccent className="absolute -left-10 top-8 hidden h-6 w-6 text-accent md:block" />
          <StarburstAccent className="absolute -right-10 top-2 hidden h-6 w-6 text-accent md:block" />

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {benefitsSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {benefitsSection.subtitle}
          </p>
        </Reveal>

        {/* Desktop Horizontal Image Accordion */}
        <Reveal delay={0.1} className="mt-12 hidden lg:flex lg:h-[440px] lg:gap-3">
          {benefitsSection.panels.map((panel, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={panel.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                aria-expanded={isActive}
                className={cn(
                  "group relative h-full overflow-hidden rounded-card border border-line/50 text-left transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  isActive ? "flex-[4.2]" : "flex-1 hover:flex-[1.25]"
                )}
              >
                <Image
                  src={panel.image}
                  alt={panel.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 transition-opacity duration-300",
                    isActive
                      ? "bg-gradient-to-t from-[#0E1311]/90 via-[#0E1311]/35 to-[#0E1311]/10"
                      : "bg-[#0E1311]/55 group-hover:bg-[#0E1311]/45"
                  )}
                />

                {isActive ? (
                  <div className="relative z-10 flex h-full flex-col justify-end p-7">
                    <h3 className="text-xl font-bold text-white">{panel.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85">
                      {panel.description}
                    </p>
                  </div>
                ) : (
                  <div className="relative z-10 flex h-full items-end justify-center pb-6">
                    <span className="writing-vertical whitespace-nowrap text-sm font-semibold tracking-wide text-white">
                      {panel.verticalLabel}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </Reveal>

        {/* Mobile & Tablet Vertical Stack */}
        <div className="mt-10 space-y-3 lg:hidden">
          {benefitsSection.panels.map((panel, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={panel.id}
                className="overflow-hidden rounded-card border border-line bg-card shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-expanded={isActive}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-ink"
                >
                  <span>{panel.title}</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-brand-ink transition-transform duration-200",
                      isActive && "rotate-180"
                    )}
                  />
                </button>
                {isActive && (
                  <div className="border-t border-line/70">
                    <div className="relative h-48 w-full">
                      <Image
                        src={panel.image}
                        alt={panel.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-cover"
                      />
                    </div>
                    <p className="p-5 text-sm leading-relaxed text-muted">
                      {panel.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
