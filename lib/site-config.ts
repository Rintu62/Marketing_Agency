export type ServiceIconKey =
  | "seo"
  | "ppc"
  | "social"
  | "web"
  | "content"
  | "email"
  | "analytics";

export type ServiceTint = "mint" | "sand" | "clay" | "slate";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  tint: ServiceTint;
  iconKey: ServiceIconKey;
  featuredOnHome: boolean;
  timeline: string;
  deliverables: string[];
  outcomes: { label: string; value: string }[];
  process: { step: string; detail: string }[];
}

export interface BenefitPanel {
  id: string;
  title: string;
  verticalLabel: string;
  description: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  photo: string;
  photoAlt: string;
}

export const siteConfig = {
  company: {
    name: "Abhi",
    legalName: "Abhi Digital Marketing LLC",
    tagline: "Search, Paid Media & Web Studio",
    description:
      "We help B2B and consumer brands earn compounding organic traffic, profitable paid acquisition, and faster conversion-focused websites.",
    foundedYear: 2019,
    addressLine1: "412 Congress Ave, Suite 900",
    addressLine2: "Austin, TX 78701",
    fullAddress: "412 Congress Ave, Suite 900, Austin, TX 78701",
    phones: ["+1 (512) 555-0148", "+1 (512) 555-0192"],
    emails: ["hello@Abhidigital.co", "projects@Abhidigital.co"],
    hours: "Mon – Fri, 9:00 AM – 6:00 PM CST",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  socialLinks: [
    { label: "Facebook", href: "https://facebook.com", key: "facebook" },
    { label: "Instagram", href: "https://instagram.com", key: "instagram" },
    { label: "LinkedIn", href: "https://linkedin.com", key: "linkedin" },
    { label: "YouTube", href: "https://youtube.com", key: "youtube" },
  ],
  hero: {
    badge: "Independent SEO & Growth Agency",
    headline: "Grow Your Search Traffic & Revenue With Clarity",
    description:
      "We partner with ambitious teams to fix technical SEO bottlenecks, manage disciplined ad budgets, and build websites visitors trust.",
    primaryCta: { label: "Start Ranking Now", href: "/contact" },
    secondaryCta: { label: "Contact Now", href: "/services" },
    image: "/images/hero-strategist.jpg",
    imageAlt: "Marketing strategist working on a laptop",
    floatingStats: {
      topCard: {
        label: "Austin, TX",
        value: "12,840",
        sublabel: "Monthly Organic Leads",
        thumb: "/images/hero-metric-thumb.jpg",
      },
      bottomCard: {
        headline: "4,532,234",
        badge: "+34% YoY",
        bars: [
          { label: "Organic", pct: 86 },
          { label: "Paid", pct: 64 },
          { label: "Direct", pct: 52 },
          { label: "Referral", pct: 38 },
        ],
      },
    },
  },
  trustedCompanies: [
    { name: "Northstar", key: "northstar" },
    { name: "Timberline", key: "timberline" },
    { name: "Clearwater", key: "clearwater" },
    { name: "Fieldwork", key: "fieldwork" },
    { name: "Harborline", key: "harborline" },
  ],
  aboutIntro: {
    badgeText: "BUILD A BRAND • GROW WITH ABHI • ",
    heading: "Practical SEO & Digital Marketing Built for Real Growth.",
    description:
      "No vanity dashboards or vague retainers. Our senior strategists work directly inside your analytics, search console, and ad accounts to turn steady search demand into qualified pipeline.",
    ctaLabel: "Learn More",
    ctaHref: "/about",
    leftCreator: {
      name: " Kanahya Luthra",
      role: "Founder & Principal SEO",
      bio: "Leads technical SEO audits and search architecture for fast-growing brands. Shares weekly ranking breakdowns and organic growth case studies online. Helps teams turn search traffic into steady inbound leads.",
      photo: "/images/about-creator-left.jpg",
      photoAlt: " Kanahya Luthra, Founder and Principal SEO",
      youtubeUrl: "https://youtube.com",
      instagramUrl: "https://instagram.com",
    },
    rightCreator: {
      name: "Rakshita Yadav",
      role: "Paid Media & Creative Lead",
      bio: "Manages Google Ads, YouTube campaigns, and high-converting landing pages. Publishes ad teardown reels and creative testing playbooks every week. Focused on cutting wasted spend and scaling ROI.",
      photo: "/images/about-creator-right.jpg",
      photoAlt: "Rakshita Yadav, Paid Media and Creative Lead",
      youtubeUrl: "https://youtube.com",
      instagramUrl: "https://instagram.com",
    },
  },
  servicesSection: {
    heading: "Popular Digital Marketing Services to Build Your Business",
    subtitle:
      "Four core disciplines executed under one roof so your search, paid, social, and website efforts reinforce each other.",
    ctaLabel: "View More Services",
    ctaHref: "/services",
  },
  services: [
    {
      slug: "search-engine-optimization",
      title: "Search Engine Optimization (SEO)",
      shortTitle: "Search Engine Optimization (SEO)",
      shortDescription:
        "Technical audits, keyword architecture, and editorial content that win durable page-one rankings without gimmicks.",
      fullDescription:
        "Our SEO practice pairs deep technical engineering with intent-driven content. We clean up crawl waste, structure topic clusters around buyer searches, and earn relevant authority links so organic traffic compounds month over month.",
      tint: "clay",
      iconKey: "seo",
      featuredOnHome: true,
      timeline: "3–6 months for compounding traction",
      deliverables: [
        "Full technical crawl, Core Web Vitals & schema implementation",
        "Bottom-of-funnel keyword & competitor gap research",
        "Monthly editorial briefs and on-page optimization",
        "Transparent Search Console & pipeline attribution reporting",
      ],
      outcomes: [
        { label: "Avg. Organic Lead Lift", value: "+142%" },
        { label: "Crawl Health Score", value: "98/100" },
        { label: "Retention Rate", value: "94%" },
      ],
      process: [
        {
          step: "Technical Baseline",
          detail: "Fix indexation errors, redirect chains, duplicate templates, and mobile speed.",
        },
        {
          step: "Intent Mapping",
          detail: "Prioritize high-intent commercial keywords tied directly to your core offers.",
        },
        {
          step: "Editorial & Authority",
          detail: "Publish deeply researched pages and build credible digital PR citations.",
        },
      ],
    },
    {
      slug: "pay-per-click-advertising",
      title: "Pay-Per-Click (PPC) Advertising",
      shortTitle: "Pay-Per-Click (PPC) Advertising",
      shortDescription:
        "Tightly structured Google and LinkedIn ad campaigns focused on lower acquisition costs and qualified sales calls.",
      fullDescription:
        "Paid media works best when waste is cut ruthlessly. We rebuild bloated ad accounts around exact-match buyer intent, negative keyword hygiene, dedicated landing pages, and weekly bid calibration.",
      tint: "slate",
      iconKey: "ppc",
      featuredOnHome: true,
      timeline: "First qualified leads within 14 days",
      deliverables: [
        "Google Search, Shopping & LinkedIn Ads account architecture",
        "Ad copy testing and negative keyword pruning every week",
        "Custom conversion tracking with offline CRM sync",
        "Dedicated high-converting landing page wireframes",
      ],
      outcomes: [
        { label: "Avg. CPA Reduction", value: "-31%" },
        { label: "Tracked ROAS", value: "4.2x" },
        { label: "Wasted Spend Cut", value: "28%" },
      ],
      process: [
        {
          step: "Account Cleanup",
          detail: "Audit historical search terms to stop budget leaking into irrelevant queries.",
        },
        {
          step: "Campaign Rebuild",
          detail: "Group tight themes with tailored ad copy and matched landing experiences.",
        },
        {
          step: "Weekly Optimization",
          detail: "Adjust bids, pause underperformers, and scale winning ad groups profitably.",
        },
      ],
    },
    {
      slug: "social-media-marketing",
      title: "Social Media Marketing",
      shortTitle: "Social Media Marketing",
      shortDescription:
        "Consistent editorial calendars, short-form creative, and paid social funnels that keep your brand top of mind.",
      fullDescription:
        "We turn scattered social profiles into a steady distribution engine. From founder thought leadership on LinkedIn to product storytelling on Instagram, every post has a clear audience and measurable goal.",
      tint: "sand",
      iconKey: "social",
      featuredOnHome: true,
      timeline: "Monthly sprint cycles",
      deliverables: [
        "Channel strategy, voice guidelines & monthly content calendar",
        "Custom carousel, short-form video, and static creative production",
        "Community engagement and creator partnership outreach",
        "Paid social retargeting sequences for warm website visitors",
      ],
      outcomes: [
        { label: "Engagement Growth", value: "+185%" },
        { label: "Retargeting CTR", value: "2.4%" },
        { label: "Monthly Output", value: "20+ Assets" },
      ],
      process: [
        {
          step: "Audience Positioning",
          detail: "Define content pillars your buyers actually read, save, and share.",
        },
        {
          step: "Creative Production",
          detail: "Batch design and copywriting two weeks ahead for smooth approvals.",
        },
        {
          step: "Amplify & Measure",
          detail: "Boost top organic posts to warm audiences and track assisted conversions.",
        },
      ],
    },
    {
      slug: "website-design-and-development",
      title: "Website Design and Development",
      shortTitle: "Website Design and Development",
      shortDescription:
        "Fast, accessible, conversion-focused websites engineered with clean code so visitors act instead of bouncing.",
      fullDescription:
        "Traffic means very little if your site feels slow or confusing. We design and build custom marketing websites in Next.js with sharp typography, clear messaging hierarchy, and fast Core Web Vitals out of the box.",
      tint: "mint",
      iconKey: "web",
      featuredOnHome: true,
      timeline: "4–8 weeks from kickoff to launch",
      deliverables: [
        "Conversion copywriting, wireframing & responsive UI design",
        "Production Next.js & Tailwind CSS build with WCAG AA contrast",
        "CMS or MDX blog setup with structured schema markup",
        "Analytics, form routing, and speed optimization",
      ],
      outcomes: [
        { label: "Lighthouse Speed", value: "99/100" },
        { label: "Conversion Lift", value: "+54%" },
        { label: "Bounce Rate Drop", value: "-27%" },
      ],
      process: [
        {
          step: "UX & Messaging",
          detail: "Map user journeys and clarify your value proposition above the fold.",
        },
        {
          step: "Design System",
          detail: "Craft modular components with readable typography and purposeful spacing.",
        },
        {
          step: "Engineering & QA",
          detail: "Ship responsive, SEO-ready pages tested across mobile, tablet, and desktop.",
        },
      ],
    },
    {
      slug: "content-marketing",
      title: "Content Marketing & Editorial",
      shortTitle: "Content Marketing",
      shortDescription:
        "Research-backed articles, comparison guides, and case studies written by subject-matter writers.",
      fullDescription:
        "We interview your internal experts and turn real customer questions into authoritative articles, playbooks, and comparison pages that rank in search and support your sales team.",
      tint: "sand",
      iconKey: "content",
      featuredOnHome: false,
      timeline: "Ongoing monthly retainers",
      deliverables: [
        "Quarterly editorial roadmap mapped to buyer stages",
        "Subject-matter interviews and original research briefs",
        "Long-form guides, comparison pages, and customer case studies",
        "Internal linking architecture and content refreshes",
      ],
      outcomes: [
        { label: "Pipeline Assisted", value: "3.1x" },
        { label: "Avg. Read Time", value: "4m 20s" },
        { label: "Top-3 Rankings", value: "48+" },
      ],
      process: [
        {
          step: "Topic Discovery",
          detail: "Combine sales call transcripts with search demand to pick high-impact topics.",
        },
        {
          step: "Draft & Review",
          detail: "Write accurate, plain-spoken drafts grounded in your real product proof.",
        },
        {
          step: "Distribute & Refresh",
          detail: "Repurpose key pieces for newsletters and keep winning pages updated quarterly.",
        },
      ],
    },
    {
      slug: "analytics-and-cro",
      title: "Analytics & Conversion Optimization",
      shortTitle: "Analytics & CRO",
      shortDescription:
        "Clean GA4 tracking, heatmaps, and structured A/B experiments to convert more of the traffic you already have.",
      fullDescription:
        "Guesswork is expensive. We instrument reliable event tracking across forms, checkouts, and phone calls, then run disciplined landing-page experiments to raise conversion rates steadily.",
      tint: "slate",
      iconKey: "analytics",
      featuredOnHome: false,
      timeline: "2-week audit + monthly testing",
      deliverables: [
        "GA4, Tag Manager & server-side conversion event setup",
        "Funnel drop-off and session recording diagnostics",
        "Monthly hypothesis backlog and A/B split testing",
        "Executive monthly revenue & lead-quality scorecard",
      ],
      outcomes: [
        { label: "Form Completion Lift", value: "+38%" },
        { label: "Tracking Accuracy", value: "99%" },
        { label: "Tests Shipped", value: "4 / mo" },
      ],
      process: [
        {
          step: "Measurement Audit",
          detail: "Verify every form, button, and revenue event fires cleanly without duplicates.",
        },
        {
          step: "Friction Analysis",
          detail: "Pinpoint where high-intent visitors hesitate or abandon key pages.",
        },
        {
          step: "Controlled Tests",
          detail: "Ship focused headline, layout, and offer tests backed by statistical confidence.",
        },
      ],
    },
  ] satisfies ServiceItem[],
  valueSection: {
    heading: "Tailored Solutions, Proven Results, and Dependable Service",
    subtitle:
      "Every engagement starts with your unit economics, customer acquisition targets, and a realistic 90-day roadmap.",
    mainCard: {
      eyebrow: "Our Value",
      title: "How We Drive Measurable Business Growth",
      description:
        "We treat every marketing dollar like our own. Instead of locking clients into rigid templates, we build focused campaigns around the channels that actually move revenue.",
      ctaLabel: "Learn More",
      ctaHref: "/about",
      image: "/images/value-team.jpg",
      imageAlt: "Marketing strategists collaborating over campaign metrics in the studio",
    },
    mission: {
      eyebrow: "Our Mission",
      title: "Be the steady growth partner teams can trust",
      description:
        "We combine honest reporting, senior execution, and clean technical craft so growing businesses hit their revenue goals without agency bloat.",
      href: "/about#mission",
    },
    vision: {
      eyebrow: "Our Vision",
      title: "Clear, transparent marketing for every growing brand",
      description:
        "We want business owners to understand exactly where leads come from, what works, and what comes next—every single month.",
      href: "/about#vision",
    },
  },
  benefitsSection: {
    heading: "Benefits of SEO & Digital Marketing",
    subtitle:
      "Explore how each discipline works together to build steady traffic, stronger authority, and predictable lead flow.",
    panels: [
      {
        id: "web-design",
        title: "Website Design & Development",
        verticalLabel: "Web Design & Dev",
        description:
          "Fast-loading pages, clear messaging, and accessible interfaces that turn curious visitors into booked calls.",
        image: "/images/benefits-web-design.jpg",
        alt: "Clean website wireframe and analytics dashboard on a monitor",
      },
      {
        id: "seo",
        title: "Technical & Local SEO",
        verticalLabel: "SEO",
        description:
          "Earn high-intent search visibility in your target markets with structured site architecture and clean technical hygiene.",
        image: "/images/benefits-seo.jpg",
        alt: "SEO strategist walking through search rankings with a client",
      },
      {
        id: "ppc",
        title: "PPC Advertising",
        verticalLabel: "PPC Advertising",
        description:
          "Capture immediate demand on Google and LinkedIn with tight keyword controls and disciplined bid management.",
        image: "/images/benefits-ppc.jpg",
        alt: "Paid search specialist analyzing ad group performance",
      },
      {
        id: "social",
        title: "Social Media Marketing",
        verticalLabel: "Social Media Marketing",
        description:
          "Stay visible where your buyers spend time with purposeful creative, crisp copy, and targeted retargeting.",
        image: "/images/benefits-social.jpg",
        alt: "Creative director planning social campaign assets",
      },
      {
        id: "content",
        title: "Content Marketing",
        verticalLabel: "Content Marketing",
        description:
          "Publish practical guides and comparison resources that answer real buyer questions and earn natural backlinks.",
        image: "/images/benefits-content.jpg",
        alt: "Editorial team workshopping content strategy",
      },
      {
        id: "email",
        title: "Email & Lifecycle",
        verticalLabel: "Email Marketing",
        description:
          "Nurture newsletter subscribers and trial signups with timely, useful emails that drive repeat purchases.",
        image: "/images/benefits-email.jpg",
        alt: "Email lifecycle workflow being tested on laptop",
      },
      {
        id: "analytics",
        title: "Analytics & Reporting",
        verticalLabel: "Analytics & Reporting",
        description:
          "Connect ad clicks and search rankings directly to CRM pipeline so every decision rests on clean data.",
        image: "/images/benefits-analytics.jpg",
        alt: "Monthly performance review and attribution charts",
      },
    ] satisfies BenefitPanel[],
  },
  testimonialsSection: {
    heading: "What Our Clients Say on Google Reviews",
    subtitle:
      "Hear directly from founders and marketing leads who partnered with Abhi for search, paid media, and web builds.",
    items: [
      {
        id: "review-1",
        name: "Daniel Mercer",
        role: "VP of Marketing",
        company: "Clearwater Logistics",
        quote:
          "Working with Abhi rebuilt our entire organic pipeline. Within five months, qualified inbound demo requests doubled and our cost per acquisition dropped by a third.",
        rating: 5,
        photo: "/images/testimonials-client-1.jpg",
        photoAlt: "Portrait of Clearwater Logistics marketing team member",
      },
      {
        id: "review-2",
        name: "Hannah Lindqvist",
        role: "Founder",
        company: "Timberline Goods",
        quote:
          "They cut wasted ad spend in week one and rebuilt our product landing pages with remarkable care. Communication is direct, fast, and backed by real numbers.",
        rating: 5,
        photo: "/images/testimonials-client-2.jpg",
        photoAlt: "Portrait of Timberline Goods client partner",
      },
      {
        id: "review-3",
        name: "Priya Nair",
        role: "Head of Growth",
        company: "Fieldwork Software",
        quote:
          "Unlike agencies that hand you off to junior coordinators, Abhi put senior technical SEOs and designers on our account from day one. Worth every penny.",
        rating: 5,
        photo: "/images/testimonials-client-3.jpg",
        photoAlt: "Portrait of Fieldwork Software growth lead",
      },
      {
        id: "review-4",
        name: "Marcus Thorne",
        role: "Managing Partner",
        company: "Harborline Advisory",
        quote:
          "Our site redesign launched on schedule with a 99 Lighthouse score, and organic inquiries from target enterprise accounts rose steadily every quarter since.",
        rating: 5,
        photo: "/images/testimonials-client-4.jpg",
        photoAlt: "Portrait of Harborline Advisory managing partner",
      },
    ] satisfies TestimonialItem[],
  },
  blogSection: {
    heading: "Insights & Field Notes: Our Latest Blog Posts",
    subtitle:
      "Practical playbooks, audit checklists, and honest takeaways from our client campaigns.",
  },
  contactSection: {
    heading: "Get In Touch With Us Today",
    subtitle:
      "Have a question about SEO, paid search, or a site rebuild? Send us a note and a senior strategist will reply within one business day.",
    infoTitle: "Contact Info",
    infoDescription:
      "Tell us what you are trying to grow and where things feel stuck. No high-pressure sales pitch—just a practical conversation.",
    formTitle: "Get In Touch",
    formDescription:
      "Fill out the form below to book your complimentary 30-minute audit and consultation.",
  },
  ctaBanner: {
    heading: "Ready to Take Your Search & Growth Strategy Forward?",
    description:
      "Get a clear, prioritized 90-day audit of your website, search rankings, and paid campaigns—with zero obligation.",
    ctaLabel: "Free Consultation",
    ctaHref: "/contact",
  },
  footer: {
    aboutLinks: [
      { label: "Our Blog", href: "/blog" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "PPC & Search", href: "/services/pay-per-click-advertising" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
};
