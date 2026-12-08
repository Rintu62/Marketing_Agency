# Kestrel — Marketing Agency Website

Production-ready marketing agency website built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Swiper.js**, **React Hook Form + Zod**, **Prisma ORM (PostgreSQL)**, **Resend / Nodemailer SMTP**, **Cloudflare Turnstile**, and **MDX**.

---

## Project Structure

```text
├── app/
│   ├── api/
│   │   ├── contact/route.ts       # Contact lead handler (Zod + Turnstile + Prisma + Email)
│   │   └── newsletter/route.ts    # Newsletter subscription handler (Zod + Prisma)
│   ├── about/page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── terms/page.tsx
│   ├── globals.css                # Brand CSS design tokens
│   ├── layout.tsx                 # Font, metadata, Navbar, Footer, Organization JSON-LD
│   ├── not-found.tsx              # Custom 404 page
│   ├── page.tsx                   # Home page
│   ├── robots.ts                  # /robots.txt
│   └── sitemap.ts                 # /sitemap.xml
├── components/
│   ├── layout/                    # Navbar, Footer
│   ├── sections/                  # Hero, AboutIntro, Services, Value, Benefits, Testimonials, Blog, Contact, CTA
│   └── ui/                        # PillButton, BrandLogo, MotionPrimitives, ServiceIllustration, PartnerLogos
├── content/
│   └── blog/*.mdx                 # Markdown + JSX blog posts
├── lib/
│   ├── blog.ts                    # MDX file reader & sorting
│   ├── email.ts                   # Resend primary + Nodemailer SMTP fallback
│   ├── prisma.ts                  # PrismaClient singleton
│   ├── rate-limit.ts              # Sliding-window API rate limiter
│   ├── site-config.ts             # Central site copy, contact info, services, photos, reviews
│   ├── turnstile.ts               # Cloudflare Turnstile server verification
│   ├── utils.ts                   # Classname helper
│   └── validation.ts              # Shared Zod schemas
├── prisma/
│   └── schema.prisma              # ContactLead & Subscriber models
├── public/                        # Static assets
├── .env.example
└── tailwind.config.ts             # Tailwind tokens referencing CSS variables
```

---

## 1. Local Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Create `.env` from `.env.example`**

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. **Generate Prisma client & run migrations**

   Make sure `DATABASE_URL` in `.env` points to a running PostgreSQL instance (e.g., Supabase or Neon):

   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

---

## 2. Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string (Supabase / Neon) |
| `RESEND_API_KEY` | Recommended | Resend API key for contact form notifications |
| `CONTACT_TO_EMAIL` | Yes (for email) | Destination inbox that receives new contact inquiries |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address (defaults to Resend sandbox sender) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional | Nodemailer SMTP fallback if `RESEND_API_KEY` is omitted or fails |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Production | Cloudflare Turnstile public site key |
| `TURNSTILE_SECRET_KEY` | Production | Cloudflare Turnstile secret key (auto-bypassed only in local dev if unset) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Full canonical URL (e.g. `https://yourdomain.com`) |

---

## 3. Changing the Brand Color in One Place

All colors are mapped through CSS RGB tokens in [`app/globals.css`](app/globals.css) and exposed as Tailwind tokens (`bg-brand`, `text-brand`, `bg-accent`, `bg-tint-mint`, etc.) in [`tailwind.config.ts`](tailwind.config.ts).

To change the primary brand color (for example to Navy `#1B2A4A` or Terracotta `#D9531E`), update `--color-brand`, `--color-brand-dark`, and `--color-brand-soft` in `app/globals.css`:

```css
:root {
  --color-brand: 27 42 74;        /* #1B2A4A */
  --color-brand-dark: 19 30 54;   /* #131E36 */
  --color-brand-soft: 235 239 247;
}
```

Every button, badge, focus ring, icon, contact panel, and CTA banner updates automatically.

---

## 4. Editing Site Content & Adding Blog Posts

- **Company details, services, testimonials, and images:** Edit [`lib/site-config.ts`](lib/site-config.ts).
- **Add a new blog post:** Create a new `.mdx` file inside `content/blog/`, for example `content/blog/my-new-guide.mdx`, with this frontmatter:

  ```mdx
  ---
  title: "Your Post Title"
  date: "2026-11-05"
  author: "Author Name"
  authorRole: "SEO Strategist"
  category: "SEO Strategy"
  excerpt: "One or two sentences summarizing the article."
  coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
  ---

  Write your article content here using standard Markdown headings, lists, and paragraphs.
  ```

  The three newest posts automatically render on the Home page, and all posts appear on `/blog` and `/sitemap.xml`.

---

## 5. Step-by-Step Vercel Deployment

1. **Create a PostgreSQL database** on [Neon](https://neon.tech) or [Supabase](https://supabase.com) and copy its pooled connection string.
2. **Push this project to GitHub.**
3. **Import the repository in Vercel:**
   - Framework Preset: `Next.js`
   - Build Command: `npm run build` (automatically runs `prisma generate && next build`)
4. **Add Environment Variables** in Vercel Project Settings (`DATABASE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_SITE_URL`).
5. **Run production database migrations** once from your machine against the production `DATABASE_URL`:

   ```bash
   npx prisma migrate deploy
   ```

6. **Deploy** — Vercel will build and serve the application, and every future push to `main` deploys automatically.
