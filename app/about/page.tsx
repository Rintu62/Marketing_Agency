import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.company.name}, our senior search and paid media specialists, and how we partner with growing businesses.`,
};

const leadership = [
  {
    name: "Ben Stokes",
    role: "Co-Founder & Principal SEO",
    bio: "11 years leading technical SEO migrations and organic growth programs for B2B SaaS and multi-location brands.",
    image: "/images/team-member-1.jpg",
  },
  {
    name: "Sarah Thornton",
    role: "Head of Paid Acquisition",
    bio: "Manages disciplined Google, Microsoft, and LinkedIn ad budgets focused on pipeline attribution rather than vanity clicks.",
    image: "/images/team-member-2.jpg",
  },
  {
    name: "Rakshita Yadav",
    role: "Design & Web Engineering Lead",
    bio: "Builds fast, accessible Next.js marketing websites designed around clear buyer journeys and measurable conversion lifts.",
    image: "/images/team-member-3.jpg",
  },
];

const principles = [
  "Senior strategists work directly on your account—never handed off after kickoff.",
  "Month-to-month clarity with plain-English reporting tied to leads and revenue.",
  "You own 100% of your ad accounts, Search Console properties, content, and code.",
  "Every sprint pairs technical cleanup with commercial buyer intent.",
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand-ink">
                About {siteConfig.company.name}
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                Built for teams tired of vague agency reports
              </h1>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Founded in Austin in {siteConfig.company.foundedYear}, {siteConfig.company.name} brings technical SEO, paid search, and conversion-focused web engineering together in one focused studio.
              </p>

              <ul className="mt-7 space-y-3">
                {principles.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <PillButton href="/contact" variant="primary" size="lg">
                  Book a Strategy Call
                </PillButton>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative h-[420px] overflow-hidden rounded-card border border-line bg-surface shadow-card">
                <Image
                  src={siteConfig.valueSection.mainCard.image}
                  alt="Abhi Digital team collaborating on client strategy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-card py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div id="mission" className="rounded-card bg-brand-soft p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-ink">
              {siteConfig.valueSection.mission.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-extrabold text-ink">
              {siteConfig.valueSection.mission.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {siteConfig.valueSection.mission.description}
            </p>
          </div>

          <div id="vision" className="rounded-card bg-accent-soft p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">
              {siteConfig.valueSection.vision.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-extrabold text-ink">
              {siteConfig.valueSection.vision.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {siteConfig.valueSection.vision.description}
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Meet the Specialists Behind the Work
            </h2>
            <p className="mt-3 text-base text-muted">
              A lean, senior team handling strategy, implementation, and analytics directly.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {leadership.map((member) => (
              <div
                key={member.name}
                className="overflow-hidden rounded-card border border-line bg-card shadow-soft"
              >
                <div className="relative h-72 w-full bg-surface">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-ink">{member.name}</h3>
                  <p className="text-xs font-semibold text-brand-ink">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
