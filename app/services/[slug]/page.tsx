import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { ServiceIllustration } from "@/components/ui/ServiceIllustration";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

interface ServiceDetailProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: ServiceDetailProps): Metadata {
  const service = siteConfig.services.find((item) => item.slug === params.slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailProps) {
  const service = siteConfig.services.find((item) => item.slug === params.slug);
  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.fullDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.company.legalName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:opacity-85"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand-ink">
                {service.timeline}
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {service.fullDescription}
              </p>
            </div>

            <div className="flex justify-center lg:col-span-4">
              <div className="flex h-44 w-44 items-center justify-center rounded-card border border-line bg-card shadow-soft">
                <ServiceIllustration iconKey={service.iconKey} />
              </div>
            </div>
          </div>

          {/* Outcome Metrics */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {service.outcomes.map((outcome) => (
              <div
                key={outcome.label}
                className="rounded-card border border-line bg-card p-6 shadow-sm"
              >
                <p className="text-3xl font-extrabold text-brand-ink">{outcome.value}</p>
                <p className="mt-1 text-sm font-medium text-muted">{outcome.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface/60 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Deliverables */}
          <div className="rounded-card border border-line bg-card p-8 lg:col-span-6">
            <h2 className="text-2xl font-bold text-ink">What Is Included</h2>
            <ul className="mt-6 space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3-Step Execution */}
          <div className="rounded-card border border-line bg-card p-8 lg:col-span-6">
            <h2 className="text-2xl font-bold text-ink">How We Execute</h2>
            <ol className="mt-6 space-y-5">
              {service.process.map((phase, idx) => (
                <li key={phase.step} className="flex items-start gap-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">{phase.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{phase.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ContactSection defaultService={service.title} />
      <CtaBannerSection />
    </>
  );
}
