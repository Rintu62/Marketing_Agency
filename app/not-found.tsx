import Link from "next/link";
import { PillButton } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="inline-flex rounded-full bg-brand-soft px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-ink">
          404 — Page Not Found
        </p>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          We could not find that page
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The link may have moved or the URL might have a typo. You can head back home or browse our services and field notes below.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <PillButton href="/" variant="primary" size="lg">
            Back to Home
          </PillButton>
          <Link
            href="/services"
            className="rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-ink hover:text-brand-ink"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </section>
  );
}
