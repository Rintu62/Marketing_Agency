import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, User } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { BlogPostMeta } from "@/lib/blog";
import { StarburstAccent } from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface BlogSectionProps {
  posts: BlogPostMeta[];
}

export function BlogSection({ posts }: BlogSectionProps) {
  const { blogSection } = siteConfig;
  const latestPosts = posts.slice(0, 3);

  return (
    <section className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <StarburstAccent className="absolute -left-10 top-12 hidden h-6 w-6 text-accent md:block" />
          <StarburstAccent className="absolute -right-10 top-2 hidden h-6 w-6 text-accent md:block" />

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {blogSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {blogSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {latestPosts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-card shadow-soft transition-shadow duration-200 hover:shadow-card">
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block h-52 w-full overflow-hidden bg-surface"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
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
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand-ink">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 pt-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-ink transition-colors hover:text-brand-ink"
                    >
                      <span>Read More</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
