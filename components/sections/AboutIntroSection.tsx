"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type CreatorProfile } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { StarburstAccent } from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SocialPlatformIcon } from "@/components/ui/SocialIcons";
import { CreatorDirectoryModal } from "@/components/ui/CreatorDirectoryModal";

function CreatorOvalCard({
  creator,
  sizeClass,
  onSelect,
}: {
  creator: CreatorProfile;
  sizeClass: string;
  onSelect: (creator: CreatorProfile) => void;
}) {
  return (
    <div
      onClick={() => onSelect(creator)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(creator);
        }
      }}
      aria-label={`View ${creator.name} creator profile`}
      className={`group relative cursor-pointer overflow-hidden rounded-full border border-line bg-surface shadow-card transition-transform duration-300 hover:-translate-y-1 ${sizeClass}`}
    >
      <Image
        src={creator.photo}
        alt={creator.photoAlt}
        fill
        sizes="330px"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />

      {/* Bottom dark gradient scrim inside the oval for readable bio + social links */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0E1311]/95 via-[#0E1311]/78 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-7 pt-10 text-center">
        <p className="text-sm font-bold text-white">{creator.name}</p>
        <p className="text-[11px] font-semibold text-[#86DFC0]">{creator.role}</p>

        <p className="mt-2 line-clamp-4 max-w-[225px] text-[11px] leading-[1.45] text-white/90">
          {creator.bio}
        </p>

        <div className="mt-3 flex items-center justify-center gap-2">
          {creator.youtubeUrl && (
            <a
              href={creator.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`${creator.name} on YouTube`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#FF0000] hover:bg-[#FF0000]"
            >
              <SocialPlatformIcon platform="youtube" className="h-3.5 w-3.5 shrink-0" />
              <span>YouTube</span>
            </a>
          )}

          {creator.instagramUrl && (
            <a
              href={creator.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`${creator.name} on Instagram`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#E1306C] hover:bg-[#E1306C]"
            >
              <SocialPlatformIcon platform="instagram" className="h-3.5 w-3.5 shrink-0" />
              <span>Instagram</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function AboutIntroSection() {
  const { aboutIntro, creators } = siteConfig;
  const featuredLeft = creators[0];
  const featuredRight = creators[1];
  const additionalCreators = creators.slice(2, 5); // Creators 3, 4, and 5 (total 5 visible)

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);

  function openCreator(creator: CreatorProfile) {
    setSelectedCreator(creator);
    setModalOpen(true);
  }

  function openOtherCreators() {
    setSelectedCreator(null);
    setModalOpen(true);
  }

  return (
    <>
      <section className="bg-card py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Creator 1: Left Featured Oval */}
            <Reveal className="relative flex justify-center lg:col-span-4">
              {featuredLeft && (
                <CreatorOvalCard
                  creator={featuredLeft}
                  sizeClass="h-[465px] w-[300px] sm:h-[495px] sm:w-[320px]"
                  onSelect={openCreator}
                />
              )}
              <StarburstAccent className="absolute bottom-4 left-4 h-7 w-7 text-accent sm:left-6" />
            </Reveal>

            {/* Center Rotating Badge + Copy + Buttons */}
            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="relative mb-6 inline-flex h-28 w-28 items-center justify-center rounded-full bg-brand-soft">
                <svg
                  viewBox="0 0 120 120"
                  className="h-28 w-28 animate-spin-slow text-ink"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="about-circle-text-path"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="8.8"
                    fontWeight="700"
                    letterSpacing="1.8"
                  >
                    <textPath href="#about-circle-text-path">
                      {aboutIntro.badgeText}
                    </textPath>
                  </text>
                </svg>
                <span
                  aria-hidden="true"
                  className="absolute inline-flex h-10 w-10 items-center justify-center rounded-full bg-card text-brand-ink shadow-sm"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                {aboutIntro.heading}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-muted">
                {aboutIntro.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <PillButton href={aboutIntro.ctaHref} variant="primary">
                  {aboutIntro.ctaLabel}
                </PillButton>
                <PillButton type="button" onClick={openOtherCreators} variant="outline">
                  {aboutIntro.otherButtonLabel}
                </PillButton>
              </div>
            </Reveal>

            {/* Creator 2: Right Offset Featured Oval */}
            <Reveal delay={0.14} className="relative flex justify-center lg:col-span-4 lg:mt-16">
              <div
                aria-hidden="true"
                className="absolute -top-6 right-8 hidden h-20 w-20 rounded-full border border-dashed border-accent/40 sm:block"
              >
                <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
              </div>

              {featuredRight && (
                <CreatorOvalCard
                  creator={featuredRight}
                  sizeClass="h-[445px] w-[285px] sm:h-[470px] sm:w-[305px]"
                  onSelect={openCreator}
                />
              )}
            </Reveal>
          </div>

          {/* Creators 3, 4, 5 Row + "Other" Button */}
          <Reveal delay={0.18} className="mt-16 border-t border-line pt-12">
            <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-ink">
                  Featured Creator Network
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-ink">
                  More Creators We Partner With
                </h3>
              </div>
              <PillButton type="button" onClick={openOtherCreators} variant="primary">
                {aboutIntro.otherButtonLabel}
              </PillButton>
            </div>

            <div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {additionalCreators.map((creator) => (
                <CreatorOvalCard
                  key={creator.id}
                  creator={creator}
                  sizeClass="h-[420px] w-[280px]"
                  onSelect={openCreator}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CreatorDirectoryModal
        isOpen={modalOpen}
        initialCreator={selectedCreator}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
