/**
 * Central content and configuration for the KTech Studio website.
 * Edit copy, prices, and contact details here — every page reads from this file.
 */

export const site = {
  name: "KTech Studio",
  tagline: "Build smarter. Grow further.",
  positioning: "Digital solutions partner for small businesses.",
  description:
    "KTech Studio helps small businesses improve their online presence, attract customer inquiries, and simplify everyday operations through websites, practical AI solutions, automation, and digital support.",
  // Temporary business inbox. Change it here and in CONTACT_TO_EMAIL (see .env.example).
  email: "adenyaroerealty@gmail.com",
  instagram: "https://www.instagram.com/ktech.studio/",
  instagramHandle: "@ktech.studio",
  // Opens a direct message to the account in the Instagram app or website.
  instagramDm: "https://ig.me/m/ktech.studio",
  // Used for canonical links, sitemap and social images (server-side only).
  // Set NEXT_PUBLIC_SITE_URL once you have a custom domain; on Vercel it otherwise
  // falls back to the project's production URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

/**
 * Photography from Unsplash (free under the Unsplash License — no attribution
 * required). Swap any of these for your own photos: put the file in /public
 * and use a path like "/photos/studio.jpg".
 */
export const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=80`;

export type Photo = { src: string; alt: string };

export const photos = {
  heroHands: { src: unsplash("photo-1541560052-5e137f229371"), alt: "Hands working on a laptop in a dim studio" },
  studio: { src: unsplash("photo-1731702981380-393af035dfd2"), alt: "A working studio filled with supplies and desks" },
  typewriter: { src: unsplash("photo-1731702981357-dbbe3ab354a8"), alt: "A vintage typewriter and papers on a desk" },
  lamp: { src: unsplash("photo-1781690643160-73d0743dfbde"), alt: "A desk lamp lighting a notebook and pen" },
  deskClutter: { src: unsplash("photo-1780479764372-903555fd172a"), alt: "A desk with stationery and tools" },
  sketch: { src: unsplash("photo-1581464668854-0da56c32393c"), alt: "Sketching website wireframes in a notebook" },
  typing: { src: unsplash("photo-1486312338219-ce68d2c6f44d"), alt: "Typing on a laptop" },
  phone: { src: unsplash("photo-1773332611514-238856b76198"), alt: "Using a smartphone over a notebook" },
  archCurve: { src: unsplash("photo-1527576539890-dfa815648363"), alt: "Curved architectural facade against the sky" },
  archStack: { src: unsplash("photo-1569525987258-6aa03a5e4926"), alt: "Stacked geometric building facade" },
  archLines: { src: unsplash("photo-1565371557106-c2abcc6fb36a"), alt: "Curved concrete building lines" },
  shopCounter: { src: unsplash("photo-1556740758-90de374c12ad"), alt: "A small shop owner helping a customer at the counter" },
  coffeeBar: { src: unsplash("photo-1508766917616-d22f3f1eea14"), alt: "A busy independent coffee bar" },
  maker: { src: unsplash("photo-1773146916231-e6aeae932080"), alt: "A business owner working at her craft desk" },
  barber: { src: unsplash("photo-1585747860715-2ba37e788b70"), alt: "Barbershop interior with leather chairs" },
  cafe: { src: unsplash("photo-1511081692775-05d0f180a065"), alt: "Café interior with hanging bulbs" },
} satisfies Record<string, Photo>;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type IconName =
  | "browser"
  | "spark"
  | "growth"
  | "search"
  | "inbox"
  | "clock"
  | "phone"
  | "compass"
  | "code"
  | "rocket"
  | "lifebuoy"
  | "check"
  | "arrow"
  | "mail"
  | "layers"
  | "instagram";

export const services = [
  {
    id: "websites",
    icon: "browser" as IconName,
    photo: photos.typing,
    title: "Website Development",
    summary:
      "Professional, mobile-friendly websites that explain what you do and make it easy for customers to reach you.",
    items: [
      "Responsive business websites",
      "Landing pages for offers and campaigns",
      "Contact and inquiry forms",
      "Booking and appointment integrations",
    ],
    goodFor:
      "Businesses without a website, or with one that is outdated, slow, or hard to use on a phone.",
  },
  {
    id: "automation",
    icon: "spark" as IconName,
    photo: photos.phone,
    title: "AI & Automation",
    summary:
      "Practical tools that capture leads, respond to inquiries, and take repetitive tasks off your plate.",
    items: [
      "Lead capture and inquiry routing",
      "Inquiry handling and first responses",
      "Follow-up reminders and sequences",
      "Automating repetitive admin workflows",
    ],
    goodFor:
      "Owners who lose time to the same manual steps every week, or who miss inquiries when they are busy.",
  },
  {
    id: "growth",
    icon: "growth" as IconName,
    photo: photos.shopCounter,
    title: "Digital Growth & Support",
    summary:
      "Ongoing help so your online presence stays accurate, findable, and working properly.",
    items: [
      "Basic SEO setup",
      "Online presence improvements",
      "Website maintenance and updates",
      "Technical support",
    ],
    goodFor:
      "Businesses that want someone dependable to keep their website and online listings in good shape.",
  },
] as const;

export const challenges = [
  {
    icon: "search" as IconName,
    title: "Customers can't find you",
    body: "Without a clear website, people searching for what you offer end up with a competitor instead.",
  },
  {
    icon: "phone" as IconName,
    title: "Your site doesn't work on phones",
    body: "Most visitors arrive on mobile. An outdated or clumsy site quietly sends them away.",
  },
  {
    icon: "inbox" as IconName,
    title: "Inquiries slip through the cracks",
    body: "Messages spread across email, DMs, and voicemail are easy to miss when you're busy running the business.",
  },
  {
    icon: "clock" as IconName,
    title: "Admin eats your week",
    body: "Repetitive follow-ups and manual data entry take time you'd rather spend with customers.",
  },
] as const;

export const processSteps = [
  {
    icon: "compass" as IconName,
    title: "Discover",
    body: "We learn about your business, your customers, and what you need the project to do. You get a clear scope and price before any work begins.",
  },
  {
    icon: "code" as IconName,
    title: "Build",
    body: "We design and build your website or workflow, sharing progress so you can give feedback during the agreed revision rounds.",
  },
  {
    icon: "rocket" as IconName,
    title: "Launch",
    body: "We test on phones, tablets, and desktops, connect your forms and integrations, and take it live.",
  },
  {
    icon: "lifebuoy" as IconName,
    title: "Support",
    body: "After launch, we're available for questions, updates, and ongoing care through a Website Care plan if you want one.",
  },
] as const;

export type Plan = {
  id: string;
  name: string;
  price: string;
  cadence?: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "launch",
    name: "KTech Launch",
    price: "$350",
    blurb: "A professional one-page site to get your business online.",
    features: [
      "One-page responsive website",
      "Business information and services",
      "Contact form or contact links",
      "Basic SEO setup",
      "One revision round",
    ],
  },
  {
    id: "business",
    name: "KTech Business",
    price: "$750",
    blurb: "A complete multi-page website for an established small business.",
    features: [
      "Up to five pages",
      "Responsive design",
      "Contact and inquiry forms",
      "Google Maps integration",
      "Basic SEO setup",
      "Two revision rounds",
    ],
    featured: true,
  },
  {
    id: "growth",
    name: "KTech Growth",
    price: "$1,250+",
    blurb: "A custom site with lead capture and an agreed automation workflow.",
    features: [
      "Custom website",
      "Advanced lead capture",
      "Agreed AI or automation workflow",
      "Booking or appointment integrations",
      "Lead tracking",
      "Three revision rounds",
    ],
  },
];

export const carePlan: Plan = {
  id: "care",
  name: "Website Care",
  price: "$99",
  cadence: "/month",
  blurb: "Ongoing care to keep your website accurate and working.",
  features: [
    "Minor website updates",
    "Form checks and monitoring",
    "Technical support within agreed scope",
  ],
};

export const pricingNote =
  "All prices are starting prices. Final pricing is confirmed in writing after we agree on scope. Domains, hosting, paid third-party integrations, and work outside the agreed scope may be charged separately.";

/** Options for the contact form's “Service interest” field. */
export const serviceInterests = [
  { value: "website", label: "Website Development" },
  { value: "automation", label: "AI & Automation" },
  { value: "growth", label: "Digital Growth & Support" },
  { value: "launch", label: "KTech Launch package ($350)" },
  { value: "business", label: "KTech Business package ($750)" },
  { value: "growth-package", label: "KTech Growth package ($1,250+)" },
  { value: "care", label: "Website Care plan ($99/month)" },
  { value: "unsure", label: "Not sure yet — I'd like advice" },
] as const;

export type ServiceInterest = (typeof serviceInterests)[number]["value"];

/** Maps ?interest= values used in links across the site to form options. */
export const interestAliases: Record<string, ServiceInterest> = {
  websites: "website",
  website: "website",
  automation: "automation",
  growth: "growth",
  launch: "launch",
  business: "business",
  "growth-package": "growth-package",
  care: "care",
};

export type WorkCategory = "websites" | "products" | "concepts";

export const workCategories: { id: WorkCategory; label: string; description: string }[] = [
  {
    id: "websites",
    label: "Website Projects",
    description: "Websites designed and built by KTech Studio.",
  },
  {
    id: "products",
    label: "Digital Products & Automation",
    description: "Tools and prototypes we develop independently.",
  },
  {
    id: "concepts",
    label: "Concept Designs",
    description:
      "Demonstrations made for fictional businesses to show what we can build. Not client work.",
  },
];

export type Project = {
  slug: string;
  category: WorkCategory;
  title: string;
  label: string; // honest status label shown on the card
  summary: string;
  highlights: string[];
  mock: "studio" | "cafe" | "screenshot";
  /** A real screenshot of the project, shown in a browser frame. Files live in /public/work. */
  screenshot?: { src: string; alt: string; url: string; width: number; height: number };
  /** Link to a live concept demo on this site. */
  demo?: string;
  featured?: boolean;
};

/**
 * Portfolio entries. Only real KTech Studio work, independently built products,
 * or clearly labeled concepts belong here — never invented clients or results.
 */
export const projects: Project[] = [
  {
    slug: "lead-flow",
    category: "products",
    title: "LeadFlow NYC",
    label: "Independent product · Prototype",
    summary:
      "An off-market property intelligence platform for NYC real estate agents and wholesalers. It draws on official public records — ACRIS deed recordings, DOF tax liens and HPD distress filings — to surface potential seller leads with estimated equity spreads.",
    highlights: ["Next.js + Supabase", "NYC public-records data", "Mapbox address search"],
    mock: "screenshot",
    screenshot: {
      src: "/work/leadflow-nyc-signup.jpg",
      alt: "LeadFlow NYC sign-up page: “Find off-market deals before anyone else”, beside a “Create your agent workspace” form",
      url: "leadflow-nyc",
      width: 2400,
      height: 1500,
    },
    featured: true,
  },
  {
    slug: "ktech-studio-website",
    category: "websites",
    title: "KTech Studio Website",
    label: "Studio project",
    summary:
      "The site you're on: a fast, accessible, multi-page business website with a real inquiry form and clear pricing.",
    highlights: ["Next.js + Tailwind CSS", "Accessible navigation and forms", "Responsive on every screen size"],
    mock: "studio",
    featured: true,
  },
  {
    slug: "hudson-hale-cleaning",
    category: "concepts",
    title: "Hudson & Hale Cleaning Co.",
    label: "Concept website · Fictional business",
    summary:
      "A complete website for a fictional NYC home and office cleaning company — upfront pricing, service areas across all five boroughs, and a quote request form that makes booking easy.",
    highlights: ["Free-quote form", "Clear pricing table", "Service-area section"],
    mock: "screenshot",
    screenshot: {
      src: "/work/concept-hudson-hale-cleaning.jpg",
      alt: "Hudson & Hale Cleaning Co. concept homepage: “A spotless home, without giving up your weekend”",
      url: "hudsonhale.example",
      width: 2400,
      height: 1500,
    },
    demo: "/concepts/hudson-hale-cleaning",
  },
  {
    slug: "block-blade-barbershop",
    category: "concepts",
    title: "Block & Blade Barbershop",
    label: "Concept website · Fictional business",
    summary:
      "A complete website for a fictional Brooklyn barbershop — a bold, photo-led design with a services and price menu, a gallery of cuts, and an online booking flow.",
    highlights: ["Online booking flow", "Services & price menu", "Photo gallery"],
    mock: "screenshot",
    screenshot: {
      src: "/work/concept-block-blade-barbershop.jpg",
      alt: "Block & Blade Barbershop concept homepage: “Sharp cuts. No waiting around.”",
      url: "blockandblade.example",
      width: 2400,
      height: 1500,
    },
    demo: "/concepts/block-blade-barbershop",
  },
  {
    slug: "cafe-concept",
    category: "concepts",
    title: "Harvest Table Café",
    label: "Concept design · Fictional business",
    summary:
      "A warm, simple café website concept with menu highlights, opening hours, location map, and catering inquiries.",
    highlights: ["Menu and hours at a glance", "Google Maps section", "Catering inquiry form"],
    mock: "cafe",
  },
];
