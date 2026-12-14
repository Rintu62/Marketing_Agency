"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search, TrendingUp } from "lucide-react";
import { siteConfig, type CreatorProfile } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { PartnerLogos } from "@/components/ui/PartnerLogos";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CreatorDirectoryModal } from "@/components/ui/CreatorDirectoryModal";

export function HeroSection() {
  const { hero, creators } = siteConfig;
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCreator, setActiveCreator] = useState<CreatorProfile | null>(null);

  const visibleCreators = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return creators.slice(0, 8);
    return creators
      .filter(
        (creator) =>
          creator.name.toLowerCase().includes(trimmed) ||
          creator.niche.toLowerCase().includes(trimmed)
      )
      .slice(0, 8);
  }, [creators, query]);

  function openCreatorProfile(creator: CreatorProfile) {
    setActiveCreator(creator);
    setModalOpen(true);
  }

  function openAllCreators() {
    setActiveCreator(null);
    setModalOpen(true);
  }

  return (
    <>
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

            {/* Right Interactive Creator Roster Card (with Profile Popup) */}
            <Reveal delay={0.12} className="relative lg:col-span-6">
              <div className="rounded-[24px] border border-line bg-card p-4 shadow-card sm:p-6">
                <div className="rounded-[18px] border border-brand/15 bg-brand-soft p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-ink">
                        {hero.directoryCard.eyebrow}
                      </p>
                      <h2 className="mt-1 text-xl font-extrabold leading-snug text-ink sm:text-2xl">
                        {hero.directoryCard.headline}
                      </h2>
                    </div>
                    <p className="max-w-[190px] text-[11px] leading-relaxed text-muted">
                      {hero.directoryCard.note}
                    </p>
                  </div>

                  {/* Search + Count */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <div className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-card px-3 py-2 focus-within:border-brand-ink">
                      <Search className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                      <label htmlFor="hero-creator-search" className="sr-only">
                        Search creators by name or niche
                      </label>
                      <input
                        id="hero-creator-search"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search by name or niche"
                        className="w-full min-w-[140px] bg-transparent text-xs text-ink placeholder:text-muted focus:outline-none"
                      />
                    </div>
                    <span className="text-xs font-medium text-muted">
                      Showing {visibleCreators.length} of {creators.length}
                    </span>
                  </div>

                  {/* Creator Cards Grid (Click to open profile popup) */}
                  {visibleCreators.length === 0 ? (
                    <p className="py-8 text-center text-xs text-muted">
                      No creators matched &ldquo;{query}&rdquo;.
                    </p>
                  ) : (
                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {visibleCreators.map((creator) => (
                        <button
                          key={creator.id}
                          type="button"
                          onClick={() => openCreatorProfile(creator)}
                          className="group flex items-center gap-2.5 rounded-xl border border-line bg-card p-2 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-ink focus-visible:outline-2"
                        >
                          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-line bg-surface">
                            <Image
                              src={creator.photo}
                              alt={creator.photoAlt}
                              fill
                              sizes="36px"
                              className="object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-ink group-hover:text-brand-ink">
                              {creator.name}
                            </p>
                            <p className="truncate text-[10px] text-muted">
                              {creator.subscribers}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={openAllCreators}
                      className="rounded-lg border border-ink/20 bg-card px-3.5 py-2 text-xs font-bold text-ink shadow-sm transition-colors hover:border-brand-ink hover:bg-brand hover:text-white"
                    >
                      Show all creators
                    </button>
                    <span className="text-[11px] text-muted">
                      Click any creator for full profile
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Trusted By Top Companies & Startups Logo Strip */}
        <div className="border-y border-line bg-surface/80 py-7">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
            <p className="shrink-0 text-center text-sm font-bold leading-snug text-ink lg:text-left">
              Trusted by Top
              <br className="hidden lg:inline" /> Companies &amp; Startups
            </p>
            <div className="w-full lg:max-w-4xl">
              <PartnerLogos />
            </div>
          </div>
        </div>
      </section>

      <CreatorDirectoryModal
        isOpen={modalOpen}
        initialCreator={activeCreator}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
