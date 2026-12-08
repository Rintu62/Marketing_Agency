import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { StarburstAccent } from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface CreatorInfo {
  name: string;
  role: string;
  bio: string;
  photo: string;
  photoAlt: string;
  youtubeUrl: string;
  instagramUrl: string;
}

function CreatorOvalCard({
  creator,
  sizeClass,
}: {
  creator: CreatorInfo;
  sizeClass: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-full border border-line bg-surface shadow-card ${sizeClass}`}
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

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-7 pb-8 pt-12 text-center">
        <p className="text-sm font-bold text-white">{creator.name}</p>
        <p className="text-[11px] font-semibold text-[#86DFC0]">{creator.role}</p>

        <p className="mt-2 max-w-[230px] text-[11px] leading-[1.45] text-white/90">
          {creator.bio}
        </p>

        <div className="mt-3.5 flex items-center justify-center gap-2.5">
          <a
            href={creator.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${creator.name} on YouTube`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#FF0000] hover:bg-[#FF0000]"
          >
            <svg
              className="h-3.5 w-3.5 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
            </svg>
            <span>YouTube</span>
          </a>

          <a
            href={creator.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${creator.name} on Instagram`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#E1306C] hover:bg-[#E1306C]"
          >
            <svg
              className="h-3.5 w-3.5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function AboutIntroSection() {
  const { aboutIntro } = siteConfig;

  return (
    <section className="bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Capsule Creator Card */}
          <Reveal className="relative flex justify-center lg:col-span-4">
            <CreatorOvalCard
              creator={aboutIntro.leftCreator}
              sizeClass="h-[465px] w-[300px] sm:h-[495px] sm:w-[320px]"
            />
            <StarburstAccent className="absolute bottom-4 left-4 h-7 w-7 text-accent sm:left-6" />
          </Reveal>

          {/* Center Rotating Badge + Copy */}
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

            <div className="mt-7">
              <PillButton href={aboutIntro.ctaHref} variant="primary">
                {aboutIntro.ctaLabel}
              </PillButton>
            </div>
          </Reveal>

          {/* Right Offset Capsule Creator Card */}
          <Reveal delay={0.14} className="relative flex justify-center lg:col-span-4 lg:mt-16">
            <div
              aria-hidden="true"
              className="absolute -top-6 right-8 hidden h-20 w-20 rounded-full border border-dashed border-accent/40 sm:block"
            >
              <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
            </div>

            <CreatorOvalCard
              creator={aboutIntro.rightCreator}
              sizeClass="h-[445px] w-[285px] sm:h-[470px] sm:w-[305px]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
