import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Blog & Field Notes",
  description:
    "Practical guides on technical SEO, paid search budgets, B2B content strategy, and fast web design.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand-ink">
            Insights &amp; Playbooks
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Insights &amp; Field Notes
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Audit checklists, paid media experiments, and web performance notes written by the practitioners doing the work.
          </p>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-card border border-line bg-canvas shadow-soft transition-shadow hover:shadow-card"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block h-56 w-full overflow-hidden bg-surface"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1 text-xs font-bold text-brand-ink">
                    {post.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                      {post.formattedDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold leading-snug text-ink group-hover:text-brand-ink">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 pt-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-brand-ink"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
