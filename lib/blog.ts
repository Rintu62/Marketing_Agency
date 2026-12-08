import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  formattedDate: string;
  author: string;
  authorRole: string;
  category: string;
  excerpt: string;
  coverImage: string;
  readingTime: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

function formatReadableDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }
  return parsed.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function estimateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = files.map((fileName) => {
    const slug = fileName.replace(/\.mdx?$/, "");
    const fullPath = path.join(BLOG_DIR, fileName);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    const date = String(data.date ?? "2026-01-01");
    return {
      slug,
      title: String(data.title ?? slug),
      date,
      formattedDate: formatReadableDate(date),
      author: String(data.author ?? "Kestrel Editorial"),
      authorRole: String(data.authorRole ?? "Growth Strategist"),
      category: String(data.category ?? "SEO & Growth"),
      excerpt: String(data.excerpt ?? ""),
      coverImage: String(
        data.coverImage ?? "/images/blog-seo-fixes.jpg"
      ),
      readingTime: estimateReadingTime(content),
    } satisfies BlogPostMeta;
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);
  const targetPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
      ? mdPath
      : null;

  if (!targetPath) {
    return null;
  }

  const raw = fs.readFileSync(targetPath, "utf8");
  const { data, content } = matter(raw);
  const date = String(data.date ?? "2026-01-01");

  return {
    slug,
    title: String(data.title ?? slug),
    date,
    formattedDate: formatReadableDate(date),
    author: String(data.author ?? "Kestrel Editorial"),
    authorRole: String(data.authorRole ?? "Growth Strategist"),
    category: String(data.category ?? "SEO & Growth"),
    excerpt: String(data.excerpt ?? ""),
    coverImage: String(
      data.coverImage ?? "/images/blog-seo-fixes.jpg"
    ),
    readingTime: estimateReadingTime(content),
    content,
  };
}
