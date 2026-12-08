import { siteConfig } from "@/lib/site-config";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CtaBannerSection() {
  const { ctaBanner } = siteConfig;

  return (
    <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-24">
      {/* Subtle flat concentric geometric circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 h-80 w-80 rounded-full border-[28px] border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full border-[24px] border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-36 h-80 w-80 rounded-full border-[28px] border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full border-[24px] border-white/5"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
            {ctaBanner.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85">
            {ctaBanner.description}
          </p>
          <div className="mt-8 flex justify-center">
            <PillButton href={ctaBanner.ctaHref} variant="white" size="lg">
              {ctaBanner.ctaLabel}
            </PillButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
