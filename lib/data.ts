export interface ServicePillar {
  id: string;
  slug: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  deliverables: string[];
  span?: "wide" | "normal";
}

export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface RegionHub {
  region: string;
  city: string;
  timezone: string;
  focus: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Matrix Web Infotech",
  tagline: "Engineered Websites, Custom Software & Growth Systems",
  email: "info@matrixwebinfotech.com",
  salesPhone: "+91-9887171455",
  supportPhone: "+91-9461784129",
  whatsappNumber: "919887171455",
  address: "Udaipur, Rajasthan, India",
  payOnlineUrl: "https://rzp.io/l/v6TVv0F",
};

export const METRICS: MetricItem[] = [
  {
    value: 11,
    suffix: "+",
    label: "Years Shipping",
    detail: "Engineering from Udaipur since 2014",
  },
  {
    value: 450,
    suffix: "+",
    label: "Systems Live",
    detail: "Websites, stores, CRMs & apps in production",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Retention",
    detail: "Partners who scale with us year after year",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Direct Engineer Access",
    detail: "Zero ticket queues — talk to builders",
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "web-engineering",
    slug: "/services#web-engineering",
    badge: "01 / WEB & COMMERCE",
    title: "High-Speed Websites & Stores",
    tagline: "Built to load in under a second and convert mobile buyers.",
    description:
      "Slow templates kill ad ROI. We engineer custom Next.js websites and Shopify or Razorpay UPI storefronts with razor-sharp mobile UX and clean Core Web Vitals.",
    highlights: [
      "Custom Next.js, React & TypeScript platforms",
      "Shopify & Razorpay UPI storefronts",
      "REST & GraphQL backend integrations",
      "Core Web Vitals & accessibility QA",
    ],
    deliverables: ["Site Architecture", "UI Screens", "Production Code", "Zero-Downtime Launch"],
    span: "wide",
  },
  {
    id: "enterprise-systems",
    slug: "/services#enterprise-systems",
    badge: "02 / CUSTOM SOFTWARE",
    title: "CRM, ERP & Internal Portals",
    tagline: "One unified command center instead of ten messy spreadsheets.",
    description:
      "Stop losing leads in WhatsApp chats and manual Excel sheets. We build custom CRMs, GST billing workflows, and live inventory portals tailored to how your team actually works.",
    highlights: [
      "Role-based admin portals & live reports",
      "CRM, GST invoicing & payment sync",
      "Custom headless CMS publishing",
      "Instant WhatsApp rep lead alerts",
    ],
    deliverables: ["Schema Design", "Access Controls", "Webhook Sync", "Team Onboarding"],
    span: "normal",
  },
  {
    id: "digital-engagement",
    slug: "/services#digital-engagement",
    badge: "03 / GROWTH & ADS",
    title: "Search SEO & Performance Ads",
    tagline: "Every rupee tracked straight to qualified buyer calls.",
    description:
      "Vanity impressions don't pay the bills. We pair technical SEO and local search dominance with Google and Meta campaigns wired directly to your CRM call logs.",
    highlights: [
      "Technical SEO & local schema architecture",
      "High-intent Google Search campaigns",
      "Meta creative & retargeting funnels",
      "CRM call attribution reporting",
    ],
    deliverables: ["Keyword Audit", "Call Tracking", "Campaign Creative", "Monthly ROI Sheet"],
    span: "normal",
  },
  {
    id: "it-consulting",
    slug: "/services#it-consulting",
    badge: "04 / DEDICATED PODS",
    title: "Engineering Pods & 24/7 Care",
    tagline: "Senior Udaipur developers plugged straight into your business.",
    description:
      "Scale your tech capacity without hiring delays. Embed our React and backend engineers into your weekly sprints, or hand us your uptime, backups, and security.",
    highlights: [
      "Dedicated full-time React & Node pods",
      "Security audits & legacy migrations",
      "Cloud infrastructure & edge caching",
      "24/7 uptime monitoring & daily backups",
    ],
    deliverables: ["Sprint Roadmap", "Vulnerability Scan", "Dedicated Pod", "Support SLA"],
    span: "wide",
  },
];

export const INDUSTRIES = [
  "SaaS & Technology",
  "E-Commerce & Retail",
  "Healthcare & Clinics",
  "Real Estate & Infra",
  "Hospitality & Travel",
  "FinTech & Payments",
  "Education & EdTech",
  "Manufacturing & B2B",
];

export const REGION_HUBS: RegionHub[] = [
  {
    region: "India (HQ)",
    city: "Udaipur, Rajasthan",
    timezone: "IST (UTC+5:30)",
    focus: "Core Engineering, Design & 24/7 Support",
  },
  {
    region: "Middle East",
    city: "Dubai & Kuwait",
    timezone: "GST / AST",
    focus: "Company Portals, Online Stores & Growth",
  },
  {
    region: "East Africa",
    city: "Kenya & Uganda",
    timezone: "EAT (UTC+3)",
    focus: "Business Tools & Custom Web Apps",
  },
  {
    region: "UK & North America",
    city: "Remote Delivery",
    timezone: "GMT / EST",
    focus: "Dedicated Developers & Tech Consulting",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Why choose Matrix Web Infotech over separate agencies?",
    answer:
      "When your website, CRM, and ad agency are three different vendors, things break in between. Since 2014, our Udaipur team engineers your code, internal tools, and growth campaigns under one roof.",
  },
  {
    question: "How fast can you take a new website or store live?",
    answer:
      "Most custom business websites and storefronts launch in 3 to 5 weeks. Larger CRMs and custom portals ship in weekly staging links so you see working software every Friday.",
  },
  {
    question: "Who do we talk to once the project starts?",
    answer:
      "No account-manager middlemen. You work directly with the senior engineers and strategists building your product, backed by 24/7 support.",
  },
  {
    question: "Can we hire a dedicated Matrix pod for ongoing work?",
    answer:
      "Yes. You can embed our React, Node.js, and performance marketing specialists directly into your weekly workflow with transparent sprint delivery.",
  },
];

export const MEGA_MENU_COLUMNS = [
  {
    title: "Web & Engineering",
    items: [
      { label: "Custom Web Platforms", href: "/services#web-engineering", desc: "Next.js, React & responsive websites" },
      { label: "Online Storefronts", href: "/services#web-engineering", desc: "Shopify & custom stores with UPI checkout" },
      { label: "API & Cloud Backends", href: "/services#web-engineering", desc: "Node.js, REST & GraphQL backends" },
    ],
  },
  {
    title: "Systems & Automation",
    items: [
      { label: "CRM & Billing Sync", href: "/services#enterprise-systems", desc: "Connect sales, invoices & team workflows" },
      { label: "Custom Admin Portals", href: "/services#enterprise-systems", desc: "Role-based dashboards & reports" },
      { label: "Content Management", href: "/services#enterprise-systems", desc: "Simple publishing & page updates" },
    ],
  },
  {
    title: "Growth & Design",
    items: [
      { label: "Google SEO & Search", href: "/services#digital-engagement", desc: "Site structure & search traffic growth" },
      { label: "Google & Meta Ads", href: "/services#digital-engagement", desc: "Ad campaigns tracked to real calls" },
      { label: "Brand & UI Design", href: "/services#digital-engagement", desc: "Logos, screens & layout clarity" },
    ],
  },
  {
    title: "Consulting & Care",
    items: [
      { label: "Dedicated Developers", href: "/services#it-consulting", desc: "Work with our engineers each week" },
      { label: "Security & Speed Fixes", href: "/services#it-consulting", desc: "Audits & legacy site upgrades" },
      { label: "24/7 Support Desk", href: "/services#it-consulting", desc: "Daily backups & fast fixes" },
    ],
  },
];

export interface CaseStudyItem {
  id: string;
  client: string;
  industry: string;
  location: string;
  roiStamp: string;
  summary: string;
  stack: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
}

// Placeholder case studies — replace with real client data from CLIENT_DATA_NEEDED.md
export const CLIENT_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "case-commerce",
    client: "Mewar Heritage Craft",
    industry: "D2C Commerce",
    location: "Udaipur, IN",
    roiStamp: "LOAD TIME IMPROVED 78%",
    summary:
      "Replaced a slow legacy store with custom Next.js + Razorpay UPI checkout and automated GST invoice sync.",
    stack: ["Next.js", "Shopify", "Razorpay UPI"],
  },
  {
    id: "case-crm",
    client: "Aravalli Buildcon",
    industry: "Real Estate CRM",
    location: "Jaipur & Dubai",
    roiStamp: "3.2x FASTER LEAD RESPONSE",
    summary:
      "Unified site inquiry forms, WhatsApp rep alerts, and site-visit follow-ups inside one role-based portal.",
    stack: ["React", "Node.js", "WhatsApp API"],
  },
  {
    id: "case-growth",
    client: "Kaveri Dental & Care",
    industry: "Healthcare Growth",
    location: "Rajasthan, IN",
    roiStamp: "2.8x MONTHLY BOOKED CALLS",
    summary:
      "Rebuilt local search architecture and paired Google Search ads with direct call-tracking attribution.",
    stack: ["Technical SEO", "Google Ads", "Analytics"],
  },
];

// Placeholder testimonials — replace with real client quotes from CLIENT_DATA_NEEDED.md
export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    quote:
      "We used to coordinate three separate freelancers for our website, billing tool, and Google Ads. Matrix brought everything under one Udaipur team and cut our checkout drop-offs in half.",
    author: "Raghavendra Singh",
    role: "Founder",
    company: "Mewar Heritage Craft",
    location: "Udaipur",
  },
  {
    id: "test-2",
    quote:
      "No fluff or endless slide decks. Every Friday we got a working staging link, and our sales reps now get WhatsApp lead alerts within seconds of a form submit.",
    author: "Tariq Al-Mansoor",
    role: "Operations Director",
    company: "GulfLink Trading",
    location: "Dubai",
  },
  {
    id: "test-3",
    quote:
      "When we needed urgent fixes before a product launch, we spoke directly to the engineer who wrote the code. That kind of accountability is rare.",
    author: "Dr. Ananya Sharma",
    role: "Managing Partner",
    company: "Kaveri Care Clinics",
    location: "Jaipur",
  },
];
