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
  tagline: "Websites, Business Tools & Digital Marketing",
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
    label: "Years Work",
    detail: "Serving clients since 2014",
  },
  {
    value: 450,
    suffix: "+",
    label: "Projects Done",
    detail: "Websites, stores & work tools",
  },
  {
    value: 98,
    suffix: "%",
    label: "Happy Clients",
    detail: "Clients who stay with us",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Always Ready",
    detail: "Fast help on call & chat",
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "web-engineering",
    slug: "/services#web-engineering",
    badge: "01 / WEB & APPS",
    title: "Web & App Development",
    tagline: "Fast websites and online stores built to last.",
    description:
      "We build company websites, custom web portals, and online stores that load quickly and work well on phones and laptops.",
    highlights: [
      "Custom Next.js, React & TypeScript Websites",
      "Online Stores & Shopify Plus Builds",
      "REST & GraphQL API Backends",
      "Fast Speed & Accessibility Checks",
    ],
    deliverables: ["Site Map", "UI Screens", "Live Website", "Launch Setup"],
    span: "wide",
  },
  {
    id: "enterprise-systems",
    slug: "/services#enterprise-systems",
    badge: "02 / SYSTEMS",
    title: "Business Tools, CMS & Billing",
    tagline: "Custom software that replaces manual spreadsheets.",
    description:
      "Connect sales leads, billing, stock, and team updates inside one login instead of juggling separate apps.",
    highlights: [
      "Admin Portals & Team Dashboards",
      "CRM, Billing & Payment Gateway Sync",
      "Content Management Systems (CMS)",
      "Automated Alerts & Reports",
    ],
    deliverables: ["Data Structure", "User Roles", "API Links", "Team Handover"],
    span: "normal",
  },
  {
    id: "digital-engagement",
    slug: "/services#digital-engagement",
    badge: "03 / MARKETING",
    title: "Digital Growth, SEO & Ads",
    tagline: "Search rankings and ad campaigns that bring steady leads.",
    description:
      "We set up technical SEO, Google Ads, and Meta social campaigns with clear lead tracking so you see what brings real calls.",
    highlights: [
      "Google Search & Technical SEO",
      "Google Ads & Search Campaigns",
      "Social Media Posts & Ad Creative",
      "Lead Tracking & Monthly Reporting",
    ],
    deliverables: ["Channel Plan", "Call Tracking", "Campaign Ads", "Monthly Report"],
    span: "normal",
  },
  {
    id: "it-consulting",
    slug: "/services#it-consulting",
    badge: "04 / SUPPORT",
    title: "IT Consulting & 24/7 Support",
    tagline: "Dedicated developers, cloud setup, and daily care.",
    description:
      "Add dedicated engineers to your team or hand over security updates, cloud hosting, and round-the-clock maintenance.",
    highlights: [
      "Dedicated Full-Stack & Design Pods",
      "Security Audits & Legacy Fixes",
      "Cloud Hosting & Speed Tuning",
      "24/7 Uptime Checks & Daily Backups",
    ],
    deliverables: ["Tech Plan", "Security Check", "Dedicated Team", "24/7 Support"],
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
    question: "What work does Matrix Web Infotech do?",
    answer:
      "We build your website, online store, internal work tools, and marketing under one roof, so you never have to coordinate separate vendors.",
  },
  {
    question: "How much time does a new website take?",
    answer:
      "Most business websites go live in 3 to 5 weeks. Larger custom apps and business tools are shared step by step every week.",
  },
  {
    question: "Do you help with marketing and support after launch?",
    answer:
      "Yes. We help you rank on Google, run ads for real leads, keep daily backups, and fix anything fast whenever you need.",
  },
  {
    question: "Can we hire your team for full-time project work?",
    answer:
      "Yes. You can work directly with our developers and designers every week with simple updates and clear progress.",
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
