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
  cardImage: string;
  cardImageAlt: string;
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

export interface CreatorProfile {
  id: string;
  name: string;
  role: string;
  niche: string;
  platform: string;
  subscribers: string;
  avgViews: string;
  location: string;
  bio: string;
  photo: string;
  photoAlt: string;
  youtubeUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
  quoraUrl?: string;
}

export interface TeamSpecialist {
  name: string;
  role: string;
  bio: string;
  highlights: string[];
  image: string;
  socials: {
    label: string;
    href: string;
    platform: "instagram" | "youtube" | "facebook" | "linkedin" | "quora";
  }[];
}

export const siteConfig = {
  company: {
    name: "Abhi Media",
    legalName: "Abhi Digital Marketing LLC",
    tagline: "Influencer Marketing & Creator Growth Studio",
    description:
      "YouTube and Instagram influencer marketing for brands, run by creators who know how audiences actually buy.",
    foundedYear: 2023,
    addressLine1: "NH 39, Daltonganj",
    addressLine2: "Ranchi, 822113",
    fullAddress: "Naudiha Bazar, Ranchi (Jharkhand), 834001",
    phones: ["+91 8235413430", "+91 9341408181"],
    emails: ["abhaybusiness095@gmail.com"],
    hours: "Mon – Fri, 9:00 AM – 6:00 PM IST",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/vishwaabhay83?gwpx=YzE2OWtmeG04eGY4&utm_source=qr", key: "instagram" },
    { label: "YouTube", href: "https://youtube.com/@abhayunfiltered-i2z?si=wAKpE2eQIBxtUFHS", key: "youtube" },
    { label: "Facebook", href: "https://www.facebook.com/share/1CaHSr6hsi/?mibextid=wwXIfr", key: "facebook" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abhay-vishwa-13a2ba44b?", key: "linkedin" },
  ],
  hero: {
    badge: "The Next Level Marketing for Your Brand",
    headline: "Connect Your Brand With Creators Your Audience Trusts",
    description:
      "We match brands with the right creators, manage the collaboration end to end, and report what actually worked. No guesswork, no hidden fees.",
    primaryCta: { label: "Start Campaign Now", href: "/contact" },
    secondaryCta: { label: "View Services", href: "/services" },
    image: "/images/hero-strategist.jpg",
    imageAlt: "Marketing strategist working on a laptop",
    directoryCard: {
      eyebrow: "Creator Roster",
      headline: "2,000+ creators, one point of contact",
      note: "Selected YouTube & Instagram creators we run verified campaigns with across India.",
      totalLabel: "2,000+",
    },
  },
  trustedCompanies: [
    { name: "Equal AI", key: "Equal AI" },
    { name: "Razorpay", key: "razorpay" },
    { name: "Mamaearth", key: "mamaearth" },
    { name: "boAt", key: "boat" },
    { name: "CRED", key: "cred" },
    { name: "Zepto", key: "zepto" },
  ],
  creators: [
    {
      id: "Pratyush Dwivedi",
      name: "Pratyush Dwivedi",
      role: "YouTuber & Creator",
      niche: "Tech Info",
      platform: "YouTube & Instagram",
      subscribers: "153K subscribers",
      avgViews: "62K avg views",
      location: "Delhi NCR",
      bio: "Sharing the latest technology, AI updates, and useful digital tips.",
      photo: "/images/Pratyush Dwivedi.jpg",
      photoAlt: "Pratyush Dwivedi, Tech and Creator",
      youtubeUrl: "https://youtube.com/@pratyushdwivedi27?si=kdN9Bc_425IeNZVK",
      instagramUrl: "https://www.instagram.com/pratyush.dwivedi?bqrl=N2o2a3N4czFlNXJh",
    },
    {
      id: "Krishna choudhary",
      name: "Krishna choudhary",
      role: "Youtuber",
      niche: "Education, Cricketer",
      platform: "YouTube",
      subscribers: "168K subscribers",
      avgViews: "88K avg views",
      location: "Jaipur, India",
      bio: "Learn, play, and stay updated with education & cricket.",
      photo: "/images/Krishna choudhary.jpg",
      photoAlt: "Krishna choudhary, Lifestyle and Education Creator",
      youtubeUrl: "https://youtube.com/@krishna_chaudhari27?si=BH2n_rC5AUbTIBOT",
      // instagramUrl: "https://instagram.com",
    },
    {
      id: "MOHSIN BYTES",
      name: "MOHSIN BYTES",
      role: "YouTuber",
      niche: "Business, Creator Economy & Marketing",
      platform: "YouTube & Instagram",
      subscribers: "25K subscribers",
      avgViews: "48K avg views",
      location: "Delhi, Jharkhand",
      bio: "Helping creators and businesses grow with smart marketing tips and ideas.",
      photo: "/images/mohsin bytes.jpg",
      photoAlt: "mohsin bytes.jpg, YouTuber and Influencer Marketing Strategist",
      // youtubeUrl: "https://youtube.com",
      instagramUrl: "https://www.instagram.com/mohsin_x_bytes?",
      // facebookUrl: "https://facebook.com",
    },
    {
      id: "Kanahya Luthara ",
      name: "Kanahya Luthara",
      role: "AI & Tech ",
      niche: "Ai &Tech",
      platform: "YouTube",
      subscribers: "93.5K subscribers",
      avgViews: "110K avg views",
      location: "UP, India",
      bio: "Making AI & Tech simple. Sharing useful tips, tools and updates to keep you ahead.",
      photo: "/images/Kanahya Luthara.jpg",
      photoAlt: "Kanahya Luthara, Sharing the latest AI and tech updates",
      // youtubeUrl: "https://youtube.com",
      instagramUrl: "https://www.instagram.com/techluthra?evlk=ZXUwdG5tam9tOGxs",
    },
    {
      id: "kabir-mehta",
      name: "Kabir Mehta",
      role: "Gadget & App Reviewer",
      niche: "Consumer Tech & D2C",
      platform: "YouTube & Reels",
      subscribers: "195K subscribers",
      avgViews: "74K avg views",
      location: "Mumbai, India",
      bio: "Tests consumer electronics, audio gear, and productivity apps with crisp studio visuals. Known for straightforward pros-and-cons breakdowns viewers trust before buying. Ideal for product launches and festive drops.",
      photo: "/images/about-creator-right2.jpg",
      photoAlt: "Kabir Mehta, Gadget and App Reviewer",
      youtubeUrl: "https://youtube.com",
      instagramUrl: "https://instagram.com",
    },
    {
      id: "priya-nair",
      name: "Priya Nair",
      role: "Wellness & D2C Storyteller",
      niche: "Skincare, Food & Lifestyle",
      platform: "Instagram & YouTube",
      subscribers: "160K followers",
      avgViews: "55K avg views",
      location: "Pune, India",
      bio: "Produces relatable short-form Reels and YouTube Shorts for clean beauty, nutrition, and D2C wellness brands. Focuses on honest 30-day usage stories. High save and share rate among urban shoppers.",
      photo: "/images/testimonials-client-3.jpg",
      photoAlt: "Priya Nair, Wellness and D2C Storyteller",
      youtubeUrl: "https://youtube.com",
      instagramUrl: "https://instagram.com",
    },
    {
      id: "ananya-singh",
      name: "Ananya Singh",
      role: "Productivity & Career Creator",
      niche: "EdTech & Career Growth",
      platform: "YouTube & LinkedIn",
      subscribers: "125K subscribers",
      avgViews: "41K avg views",
      location: "Hyderabad, India",
      bio: "Guides college graduates and early-career professionals on skills, internships, and upskilling cohorts. Delivers high click-through rates for EdTech platforms and software tools.",
      photo: "/images/testimonials-client-1.jpg",
      photoAlt: "Ananya Singh, Productivity and Career Creator",
      youtubeUrl: "https://youtube.com",
      instagramUrl: "https://instagram.com",
    },
    {
      id: "vikram-joshi",
      name: "Vikram Joshi",
      role: "Auto & Outdoor Creator",
      niche: "Mobility, Travel & Gear",
      platform: "YouTube",
      subscribers: "275K subscribers",
      avgViews: "95K avg views",
      location: "Chandigarh, India",
      bio: "Documents road trips, EV comparisons, and rugged travel gear across North India. Delivers deep audience retention for automotive, travel, and lifestyle campaigns.",
      photo: "/images/testimonials-client-2.jpg",
      photoAlt: "Vikram Joshi, Auto and Outdoor Creator",
      youtubeUrl: "https://youtube.com",
      instagramUrl: "https://instagram.com",
    },
  ] satisfies CreatorProfile[],
  aboutIntro: {
    badgeText: "CREATORS • BRANDS • BETTER TOGETHER • ",
    heading: "Good Partnerships Beat Loud Ads",
    description:
      "Brands want reach people believe. Creators want fair deals with brands they actually like. We sit in the middle, handle the matching, briefs, contracts and payments, so both sides can focus on the work.",
    ctaLabel: "Know More About Us",
    ctaHref: "/about",
    otherButtonLabel: "Other",
  },
  specialists: [
    {
      name: "Abhay Vishwa",
      role: "Co-Founder & Creator Partnerships Lead",
      bio: "2+ years active YouTuber and social media & influencer marketing specialist. Works directly with brands and creators to plan authentic YouTube integrations, negotiate fair deliverables, and ensure every campaign drives real audience trust.",
      highlights: [
        "2+ Years YouTube & Creator Economy Experience",
        "End-to-End Influencer Campaign Execution",
        "Creator Matching, Scripting & Brand Deals",
      ],
      image: "/images/team-abhay.jpg",
      socials: [
        { label: "Instagram", href: "https://www.instagram.com/vishwaabhay83?gwpx=YzE2OWtmeG04eGY4&utm_source=qr", platform: "instagram" },
        { label: "YouTube", href: "https://youtube.com/@abhayunfiltered-i2z?si=wAKpE2eQIBxtUFHS", platform: "youtube" },
        { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61577608053945&mibextid=wwXIfr&mibextid=wwXIfr", platform: "facebook" },
      ],
    },
    {
      name: "RiGu",
      role: "Co-Founder, Design & Web Engineering Lead",
      bio: "1+ year building fast, accessible Next.js marketing websites, campaign landing pages, and conversion systems. Combines clean UI craft with practical technical SEO so traffic from creator campaigns turns into measurable leads.",
      highlights: [
        "Next.js, TypeScript & Conversion UI Systems",
        "High-Speed Landing Pages & Technical SEO",
        "Analytics, Lead Routing & Funnel Engineering",
      ],
      image: "/images/team-rintu.jpg",
      socials: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/rintu-kumar875780a2a8/", platform: "linkedin" },
        { label: "Instagram", href: "https://www.instagram.com/rigu.exe?lqvp=MTlzMzQ5cGlrb2k1", platform: "instagram" },
        { label: "Quora", href: "https://www.quora.com/profile/Rigu-5", platform: "quora" },
      ],
    },
  ] satisfies TeamSpecialist[],
  servicesSection: {
    heading: "What We Do for Brands and Creators",
    subtitle:
      "Four services, one team, so your collaboration doesn't fall apart between handoffs.",
    ctaLabel: "View More Services",
    ctaHref: "/services",
  },
  services: [
    {
      slug: "influencer-marketing",
      title: "Influencer Marketing",
      shortTitle: "Influencer Marketing",
      shortDescription:
        "Research-backed campaigns that put your brand in front of creators your audience already trusts. Small or big, we pick the creator who fits your goal.",
      fullDescription:
        "We research audience demographics, engagement authenticity, and past brand integration performance before shortlisting a single channel. From briefing and scripting to live tracking, we manage the campaign end to end.",
      cardImage: "/images/service-influencer.jpg",
      cardImageAlt: "Social media creator campaign planning and analytics",
      tint: "clay",
      iconKey: "social",
      featuredOnHome: true,
      timeline: "Launch first creator integrations in 10–14 days",
      deliverables: [
        "Careful creator matching & audience authenticity check",
        "Full campaign handling, brief to live post",
        "Clear results, clicks, and conversion insights reports",
      ],
      outcomes: [
        { label: "Avg. Campaign ROI", value: "3.8x" },
        { label: "Verified Creators", value: "2,000+" },
        { label: "On-Time Delivery", value: "96%" },
      ],
      process: [
        {
          step: "Goal & Budget Fit",
          detail: "Align target audience, deliverables, and creator tiers with your unit economics.",
        },
        {
          step: "Vetted Shortlist",
          detail: "Handpick creators with real engagement and genuine category alignment.",
        },
        {
          step: "Go Live & Report",
          detail: "Review drafts, publish integrations, and deliver clean performance reporting.",
        },
      ],
    },
    {
      slug: "talent-management",
      title: "Talent Management",
      shortTitle: "Talent Management",
      shortDescription:
        "We guide creators who are ready to level up, helping them build a strong brand, earn more from their audience and sign deals that take their careers forward.",
      fullDescription:
        "Creators should focus on making great videos while we handle brand outreach, rate negotiation, contracts, and timely invoicing. We build long-term brand partnerships instead of one-off low-ball sponsorships.",
      cardImage: "/images/service-talent.jpg",
      cardImageAlt: "Creator recording video content in studio for brand sponsorship",
      tint: "slate",
      iconKey: "content",
      featuredOnHome: true,
      timeline: "Ongoing creator representation",
      deliverables: [
        "Smart brand deal sourcing & rate negotiation",
        "Long-term career planning and positioning",
        "Contract review and payment follow-up support",
      ],
      outcomes: [
        { label: "Avg. Deal Value Lift", value: "+65%" },
        { label: "Repeat Brand Deals", value: "78%" },
        { label: "Payout Reliability", value: "100%" },
      ],
      process: [
        {
          step: "Channel Positioning",
          detail: "Package your media kit, audience insights, and rate card professionally.",
        },
        {
          step: "Inbound & Outbound Deals",
          detail: "Screen inbound offers and pitch aligned brands directly.",
        },
        {
          step: "Smooth Execution",
          detail: "Manage briefs, timelines, approvals, and on-time creator payouts.",
        },
      ],
    },
    {
      slug: "brand-strategy",
      title: "Brand Strategy",
      shortTitle: "Brand Strategy",
      shortDescription:
        "We look past likes and views and build stories that bring real business results. Plan first, always.",
      fullDescription:
        "Views only matter when they reach buyers who care. We map messaging angles, landing experiences, and creator storytelling formats that turn attention into measurable signups and sales.",
      cardImage: "/images/service-strategy.jpg",
      cardImageAlt: "Marketing strategists mapping brand campaign roadmap",
      tint: "sand",
      iconKey: "analytics",
      featuredOnHome: true,
      timeline: "2-week strategy sprint + monthly execution",
      deliverables: [
        "Creator-led messaging & offer positioning",
        "Finding the right audience segments & niches",
        "Results-focused campaign execution roadmap",
      ],
      outcomes: [
        { label: "Engagement Growth", value: "+185%" },
        { label: "Click-Through Lift", value: "2.4x" },
        { label: "Repeat Campaigns", value: "85%" },
      ],
      process: [
        {
          step: "Audience Positioning",
          detail: "Define messaging hooks your target buyers actually remember and act on.",
        },
        {
          step: "Creative Angles",
          detail: "Build clear talking points that sound natural in each creator's own voice.",
        },
        {
          step: "Measure & Refine",
          detail: "Track UTM links, promo codes, and assisted conversions across waves.",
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
        "Traffic from creator campaigns means very little if your landing page feels slow or confusing. We design and build custom marketing websites in Next.js with sharp typography, clear messaging hierarchy, and fast Core Web Vitals out of the box.",
      cardImage: "/images/service-webdev.jpg",
      cardImageAlt: "Developer building fast conversion-focused website code",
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
  ] satisfies ServiceItem[],
  valueSection: {
    heading: "Every Collaboration Starts With a Clear Goal",
    subtitle:
      "Every engagement starts with your unit economics, customer acquisition targets, and a realistic 90-day roadmap.",
    mainCard: {
      eyebrow: "Our Value",
      title: "How We Drive Measurable Business Growth",
      description:
        "We treat every marketing dollar like our own. Instead of locking clients into rigid templates, we build focused campaigns around the channels and creators that actually move revenue.",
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
    heading: "Why Brands and Creators Work With Us",
    subtitle: "Seven parts of every creator collaboration handled cleanly under one roof.",
    panels: [
      {
        id: "creator-matching",
        title: "Vetted Creator Matching",
        verticalLabel: "Creator Matching",
        description:
          "We audit audience demographics, watch-time retention, and real engagement across 2,000+ creators so brands never waste budget on fake reach.",
        image: "/images/benefits-creator-match.jpg",
        alt: "Team reviewing creator audience metrics and channel fit",
      },
      {
        id: "campaign-execution",
        title: "End-to-End Campaign Handling",
        verticalLabel: "Campaign Execution",
        description:
          "From initial creator outreach and brief writing to draft reviews and go-live tracking, one team manages every step without missed deadlines.",
        image: "/images/benefits-campaign-shoot.jpg",
        alt: "Creator filming and editing brand integration video",
      },
      {
        id: "talent-management",
        title: "Creator Talent Management",
        verticalLabel: "Talent Management",
        description:
          "We help creators package their media kits, negotiate fair brand rates, and build recurring partnerships that grow long-term income.",
        image: "/images/service-talent.jpg",
        alt: "Creator recording studio session for brand partner",
      },
      {
        id: "youtube-reels",
        title: "YouTube & Reels Production",
        verticalLabel: "YouTube & Reels",
        description:
          "Dedicated YouTube integrations, Shorts, and Instagram Reels structured around hooks that keep viewers watching past the sponsor segment.",
        image: "/images/benefits-social.jpg",
        alt: "Creator planning short-form social video campaign",
      },
      {
        id: "brand-strategy",
        title: "Brand Strategy & Scripting",
        verticalLabel: "Brand Strategy",
        description:
          "Clear talking points and product positioning tailored to each creator's natural voice so promotions feel helpful rather than scripted.",
        image: "/images/benefits-content.jpg",
        alt: "Strategists planning messaging and storyboards",
      },
      {
        id: "contracts-payouts",
        title: "Clear Contracts & Payouts",
        verticalLabel: "Contracts & Payouts",
        description:
          "Transparent usage rights, deliverable schedules, and verified milestone payouts protect both the brand and the creator on every deal.",
        image: "/images/benefits-payouts.jpg",
        alt: "Clean contract and invoice settlement tracking",
      },
      {
        id: "roi-reporting",
        title: "ROI & Conversion Reporting",
        verticalLabel: "ROI & Reporting",
        description:
          "Track UTM link clicks, promo code redemptions, and landing page signups per creator so you know exactly what drove sales.",
        image: "/images/benefits-analytics.jpg",
        alt: "Post-campaign attribution and ROI performance charts",
      },
    ] satisfies BenefitPanel[],
  },
  testimonialsSection: {
    heading: "What Our Partners Say",
    subtitle:
      "Hear directly from founders and marketing leads who partnered with Abhi Media for creator campaigns and web builds.",
    items: [
      {
        id: "review-1",
        name: "Rigu",
        role: "VP of Marketing",
        company: "Clearwater Logistics",
        quote:
          "Working with Abhi Media rebuilt our entire inbound pipeline. Within five months, qualified demo requests doubled and our cost per acquisition dropped by a third.",
        rating: 5,
        photo: "/images/testimonials-client-1.jpg",
        photoAlt: "Portrait of Clearwater Logistics marketing team member",
      },
      {
        id: "rishu",
        name: "Hannah Lindqvist",
        role: "Founder",
        company: "Timberline Goods",
        quote:
          "They cut wasted ad spend in week one and matched us with creators whose audiences actually bought our products. Communication is direct, fast, and backed by real numbers.",
        rating: 5,
        photo: "/images/testimonials-client-2.jpg",
        photoAlt: "Portrait of Timberline Goods client partner",
      },
      {
        id: "shubham",
        name: "Priya Nair",
        role: "Head of Growth",
        company: "Fieldwork Software",
        quote:
          "Unlike agencies that hand you off to junior coordinators, Abhi Media put senior strategists and developers on our account from day one. Worth every penny.",
        rating: 5,
        photo: "/images/testimonials-client-3.jpg",
        photoAlt: "Portrait of Fieldwork Software growth lead",
      },
      {
        id: "ridham",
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
      "Tell us if you're a brand or a creator. We'll reply within 1–2 business days.",
    infoTitle: "Contact Info",
    infoDescription:
      "Tell us what you are trying to grow and where things feel stuck. No high-pressure sales pitch—just a practical conversation.",
    formTitle: "Get In Touch",
    formDescription:
      "Fill out the form below to book your complimentary 30-minute audit and consultation.",
  },
  ctaBanner: {
    heading: "Ready to Take Your Creator & Growth Strategy Forward?",
    description:
      "Get a clear, prioritized 90-day roadmap for your brand campaigns, creator partnerships, and website—with zero obligation.",
    ctaLabel: "Free Consultation",
    ctaHref: "/contact",
  },
  footer: {
    aboutLinks: [
      { label: "Our Blog", href: "/blog" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Influencer Marketing", href: "/services/influencer-marketing" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
};
