import type { SiteLanguage } from "@/lib/language";

export interface BilingualMenuItem {
  label: string;
  href: string;
  desc: string;
}

export interface BilingualMenuCol {
  title: string;
  items: BilingualMenuItem[];
}

export const COPY = {
  en: {
    brand: {
      tagline: "Websites, Software & Digital Growth. Built to Work Together.",
    },
    header: {
      services: "Services",
      navLinks: [
        { label: "How We Work", href: "/#process" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
      payOnline: "Pay Online",
      startProject: "Start a Project",
      megaMenu: [
        {
          title: "Web Development & Engineering",
          items: [
            {
              label: "Custom Websites & Web Platforms",
              href: "/services#web-engineering",
              desc: "Fast, responsive websites and web applications built with modern technologies like Next.js and React.",
            },
            {
              label: "Online Stores",
              href: "/services#web-engineering",
              desc: "Shopify and custom e-commerce stores with smooth checkout and UPI payment options.",
            },
            {
              label: "APIs & Backend Development",
              href: "/services#web-engineering",
              desc: "Reliable Node.js backends with REST and GraphQL integrations.",
            },
          ],
        },
        {
          title: "Business Systems & Automation",
          items: [
            {
              label: "CRM & Billing",
              href: "/services#enterprise-systems",
              desc: "Bring customer details, sales, invoices, and daily work into one connected system.",
            },
            {
              label: "Custom Admin Portals",
              href: "/services#enterprise-systems",
              desc: "Easy-to-use dashboards, team access, reports, and business controls.",
            },
            {
              label: "Content Management",
              href: "/services#enterprise-systems",
              desc: "Update website content and publish pages without depending on a developer for every small change.",
            },
          ],
        },
        {
          title: "Digital Growth & Design",
          items: [
            {
              label: "SEO & Google Search",
              href: "/services#digital-engagement",
              desc: "Improve your website structure and help the right people find your business online.",
            },
            {
              label: "Google & Meta Ads",
              href: "/services#digital-engagement",
              desc: "Run campaigns with a focus on useful enquiries and trackable results.",
            },
            {
              label: "Branding & UI Design",
              href: "/services#digital-engagement",
              desc: "Build a clear brand identity and digital experiences that are easy to understand and use.",
            },
          ],
        },
        {
          title: "Consulting & Support",
          items: [
            {
              label: "Dedicated Developers",
              href: "/services#it-consulting",
              desc: "Add experienced developers to your ongoing projects and weekly workflow.",
            },
            {
              label: "Security & Speed Improvements",
              href: "/services#it-consulting",
              desc: "Find issues, improve performance, and upgrade older websites and systems.",
            },
            {
              label: "Support Desk",
              href: "/services#it-consulting",
              desc: "Get help with maintenance, backups, and technical issues.",
            },
          ],
        },
      ] as BilingualMenuCol[],
    },
    laptopHero: {
      eyebrow: "MATRIX WEB INFOTECH · DOES ANY OF THIS SOUND FAMILIAR?",
      mainHeadline: "BUSINESS GETTING STUCK?",
      problems: [
        "Still doing everything manually?",
        "Website not bringing enquiries?",
        "Slow pages driving visitors away?",
        "Business data all over the place?",
        "Not getting enough website traffic?",
        "Potential customers slipping away?",
        "Spending more than you should?",
        "Finding it hard to reach the right audience?",
      ],
      rightSign: "Take a breath. We've got you.",
      centerSign: "Let's fix it together.",
      centerSub: "Websites · Web Apps · MERN · ERP · CRM · Android · SEO",
      leftSign: "Your next step starts here.",
    },
    companyWorth: {
      badge: "01 / Built to Make a Difference",
      topLeft: "Matrix Web Infotech",
      topMid: "Udaipur, India · Est. 2014",
      topRight: "Built to Move Forward",
      mainHeadline:
        "We build digital systems that help businesses move forward.",
      metrics: [
        {
          value: "450+",
          kicker: "02 / Volume",
          label: "Systems Shipped",
          desc: "From business websites and web applications to CRMs, ERPs, Android apps, and SEO projects, our work is built to solve real business needs.",
        },
        {
          value: "98%",
          kicker: "02 / Trust",
          label: "Client Retention",
          desc: "Businesses across India, Dubai, Kuwait, Africa, the UK, and the US continue working with Matrix as their needs grow.",
        },
        {
          value: "11+ YRS",
          kicker: "02 / Longevity",
          label: "Years of Building",
          desc: "Since 2014, our team in Udaipur has been working across development, design, and digital growth.",
        },
      ],
      ownershipBadge: "03 / Clear Responsibility",
      ownershipHeadline:
        "One team. Connected solutions. Clear responsibility.",
      ownershipBody:
        "Your website, business software, mobile app, and digital campaigns should work as one system. When the same team understands how these pieces connect, there is less confusion, smoother coordination, and one place to turn when something needs attention.",
      proofLabel: "04 / Company Proof At Scale",
      proofBeats: [
        {
          id: "volume",
          num: "01",
          title: "450+ Systems in Production",
          metric: "PRODUCTION PROVEN",
          summary:
            "Websites, custom MERN applications, ERP platforms, CRMs, and Android apps built for businesses.",
          image: "/images/custom/matrix-udaipur-studio.jpg",
        },
        {
          id: "retention",
          num: "02",
          title: "98% Client Retention",
          metric: "LONG-TERM PARTNERS",
          summary:
            "Long-term working relationships with businesses across India and international markets.",
          image: "/images/custom/erp-operations.png",
        },
        {
          id: "tenure",
          num: "03",
          title: "11+ Years Since 2014",
          metric: "UDAIPUR ENGINEERING BASE",
          summary:
            "More than a decade of working on websites, software, and digital growth from our Udaipur base.",
          image: "/images/custom/crm-analytics.png",
        },
        {
          id: "stack",
          num: "04",
          title: "Connected Capabilities",
          metric: "ONE TEAM",
          summary:
            "Web Development, Web Apps, MERN Applications, Custom ERP, Sales CRM, Android Apps, and SEO.",
          image: "/images/custom/matrix-shop-showcase.jpg",
        },
      ],
      ctaPrimary: "Work With Matrix",
      ctaSecondary: "Explore Our Udaipur Studio",
    },
    partners: {
      eyebrow: "Our Technology Partnerships",
      headlinePrefix: "Built on platforms",
      headlineAccent: "businesses already trust.",
      description:
        "We work with leading platforms across e-commerce, search, and digital marketing to build connected solutions for businesses.",
    },
    solutions: {
      eyebrow: "What We Build",
      headlinePrefix: "Six ways we help",
      headlineAccent: "businesses work better",
      intro:
        "Every business has a different challenge. Sometimes it needs a faster website. Sometimes it needs better control over daily operations. We build the right digital systems around the problem.",
      items: [
        {
          id: "systems",
          index: "02",
          tag: "Operations",
          title: "Custom CRM & ERP",
          shortLine:
            "Keep sales, invoices, inventory, and business activity connected in one place instead of managing everything across separate sheets and tools.",
          bullets: ["CRM & GST Billing", "Live Inventory", "Cloud Sync"],
        },
        {
          id: "websites",
          index: "01",
          tag: "Frontend",
          title: "Business Websites",
          shortLine:
            "A website should do more than look good. We build responsive Next.js websites designed for smooth browsing, quick loading, and a better experience across devices.",
          bullets: ["Fast Mobile Experience", "Core Web Vitals", "SEO-Friendly Structure"],
        },
        {
          id: "marketing",
          index: "03",
          tag: "Acquisition",
          title: "Search & Paid Ads",
          shortLine:
            "Help customers find your business through search and paid campaigns. Connect campaign activity with enquiries so you can understand what is working.",
          bullets: ["Local Search", "Campaign Tracking", "Social Reach"],
        },
        {
          id: "stores",
          index: "04",
          tag: "Commerce",
          title: "Online Stores",
          shortLine:
            "Give customers a simple way to explore products, place orders, and pay online through a smooth storefront experience.",
          bullets: ["Easy Checkout", "UPI & Cards", "Order Webhooks"],
        },
        {
          id: "design",
          index: "05",
          tag: "Identity",
          title: "Product UI & Branding",
          shortLine:
            "Create a consistent digital identity with clear layouts, reusable interface elements, brand assets, and thoughtful motion.",
          bullets: ["UI Screens", "Logo & Brand Kit", "Motion Design"],
        },
        {
          id: "support",
          index: "06",
          tag: "Care",
          title: "Engineering Support",
          shortLine:
            "Keep your website and systems running with maintenance, backups, security improvements, and direct technical support.",
          bullets: ["Regular Backups", "Security Checks", "Direct Developer Access"],
        },
      ],
    },
    process: {
      eyebrow: "Our Process",
      headlinePrefix: "From the first call to launch,",
      headlineAccent: "here's how we work",
      intro:
        "No guesswork and no disappearing after the first call. We break the project into clear steps, share progress, and keep you involved.",
      deliverablesLabel: "What happens · Step",
      startPrefix: "Start Step",
      stages: [
        {
          number: "01",
          title: "Discovery & Audit",
          cadence: "Week 1",
          shortLine:
            "First, we understand your business, your current setup, and what you want to improve. We review the existing system, identify bottlenecks, and agree on a practical plan.",
          deliverables: [
            "Understand your goals and current challenges",
            "Review your existing website, tools, and analytics",
            "Set project milestones and a delivery plan",
          ],
        },
        {
          number: "02",
          title: "Clickable Prototype",
          cadence: "Week 2",
          shortLine:
            "Before development begins, we shape the experience. You get mobile-first screens and a clickable preview to see how the product will work.",
          deliverables: [
            "Design layouts for mobile and desktop",
            "Review colors, readability, and usability",
            "Share an interactive staging preview",
          ],
        },
        {
          number: "03",
          title: "Engineering Sprint",
          cadence: "Weeks 2 - 4",
          shortLine:
            "Our team turns the approved design into a working product. We build the required pages, features, integrations, and workflows, then test them across devices.",
          deliverables: [
            "Develop the frontend, backend, and APIs",
            "Set up forms, payment flows, and integrations as required",
            "Test the experience across browsers and devices",
          ],
        },
        {
          number: "04",
          title: "Launch & Growth",
          cadence: "Ongoing",
          shortLine:
            "Once everything is ready, we help take it live and support the next stage. This can include monitoring, search setup, backups, and ongoing improvements.",
          deliverables: [
            "Plan and manage the launch",
            "Set up search indexing and campaign tracking where required",
            "Provide maintenance and technical support",
          ],
        },
      ],
    },
    morphShowcase: {
      badge: "Shipped Work / Live Deployments",
      headlinePrefix: "Real work.",
      headlineAccent: "Built for real business use.",
      subtext:
        "Explore the kinds of websites, business systems, and digital experiences we work on.",
      viewLabelPrefix: "Open",
      talkLabel: "Talk to Us",
      cards: [
        {
          id: "technical-seo",
          title: "Technical SEO",
          category: "Search",
          workBuilt:
            "Improve how search engines understand your website with structured data, crawl improvements, and a stronger technical foundation.",
        },
        {
          id: "cro-funnels",
          title: "Conversion Pages",
          category: "Web UI",
          workBuilt:
            "Focused landing pages that explain your offer clearly and make it easier for visitors to contact your business.",
        },
        {
          id: "paid-media",
          title: "Paid Campaigns",
          category: "Ads",
          workBuilt:
            "Search and social campaigns planned around business goals, with tracking to understand the enquiries they generate.",
        },
        {
          id: "brand-systems",
          title: "Visual Identity",
          category: "Design",
          workBuilt:
            "Consistent typography, brand elements, and reusable UI components that make your business easier to recognize.",
        },
        {
          id: "commerce-cro",
          title: "Shopify & UPI",
          category: "Shop",
          workBuilt:
            "Online stores with mobile-friendly product browsing and convenient payment options.",
        },
        {
          id: "crm-pipelines",
          title: "WhatsApp Alerts",
          category: "Automation",
          workBuilt:
            "Connect website enquiries with your team through timely lead notifications.",
        },
        {
          id: "web-flagships",
          title: "Main Platform Engineering",
          category: "Engineering",
          workBuilt:
            "Modern Next.js architecture and performance-focused engineering for reliable digital experiences.",
        },
        {
          id: "global-gtm",
          title: "Multi-Region Delivery",
          category: "Global",
          workBuilt:
            "Engineering from Rajasthan, working with businesses across India and international markets.",
        },
      ],
      homeBaseEyebrow: "Our Home Base",
      homeBaseHeadlinePrefix: "Built in Udaipur.",
      homeBaseHeadlineAccent: "working across the world.",
      homeBaseCopy:
        "Our team is based in Udaipur, Rajasthan, and works with businesses across India, the Middle East, East Africa, the UK, and North America.",
      regions: [
        {
          region: "India (Headquarters)",
          city: "Udaipur, Rajasthan",
          timezone: "IST (UTC+5:30)",
          focus: "Core Engineering, Design & Support",
        },
        {
          region: "Middle East",
          city: "Dubai & Kuwait",
          timezone: "GST / AST",
          focus: "Business Portals, Online Stores & Digital Growth",
        },
        {
          region: "East Africa",
          city: "Kenya & Uganda",
          timezone: "EAT (UTC+3)",
          focus: "Business Tools & Custom Web Applications",
        },
        {
          region: "UK & North America",
          city: "Remote Delivery",
          timezone: "GMT / EST",
          focus: "Dedicated Developers & Technical Consulting",
        },
      ],
    },
    contactGlobe: {
      eyebrow: "Start A Conversation",
      title: "Have a project in mind? Let's make it work.",
      description:
        "Tell us what you want to build, improve, or fix. Talk directly with our Udaipur engineering and growth team. We'll understand your requirement and get back to you with a clear next step.",
      getInTouchHeading: "Get in touch",
      getInTouchBody:
        "Have a question or want to discuss an idea? Reach our team by phone, email, or WhatsApp. Explore the globe to see the regions we work with.",
      sendHeading: "Send a message",
      sendBody:
        "Choose the area you need help with and share a few details about your project.",
      serviceOptions: [
        "Web & App Development",
        "Business Systems & CMS",
        "Digital Growth & SEO",
        "IT Consulting & Team",
      ],
      nameLabel: "Full Name *",
      companyLabel: "Company",
      emailLabel: "Email Address *",
      detailsLabel: "Project Details *",
      detailsPlaceholder:
        "Tell us what you're planning to build, what needs improvement, or what challenge you're trying to solve.",
      submitButton: "Send Project Inquiry",
    },
    footer: {
      brandDesc:
        "Building websites, custom business tools, and digital growth solutions from Udaipur, Rajasthan since 2014.",
      solutionsTitle: "Our Solutions",
      solutionsLinks: [
        { label: "Websites & Apps", href: "/services#web-engineering" },
        { label: "Business Software", href: "/services#enterprise-systems" },
        { label: "Digital Growth", href: "/services#digital-engagement" },
        { label: "IT Consulting", href: "/services#it-consulting" },
      ],
      companyTitle: "Company",
      companyLinks: [
        { label: "About Us", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "How We Work", href: "/#process" },
        { label: "Contact", href: "/contact" },
      ],
      regionsTitle: "Where We Work",
      payOnline: "Pay Online",
    },
    concierge: {
      trigger: "Ask Matrix AI",
      title: "Matrix AI",
      subtitle: "Your Project Guide",
      tabChat: "Ask AI",
      tabFaq: "Common Questions",
      faqSub: "Simple Answers · Direct Team",
      welcome:
        "Hi! I'm the Matrix AI Assistant. Have a question about websites, software, or digital growth? Ask me here, or choose a common question for a quick answer.",
      inputPlaceholder:
        "Ask about websites, business software, SEO, or your project...",
      quickPrompts: [
        "How long does a website take?",
        "Can you build a CRM or ERP for my business?",
        "Do you provide support after launch?",
        "Can I hire a dedicated development team?",
        "Talk to the team on WhatsApp",
      ],
      faqs: [
        {
          question: "Why work with Matrix instead of separate agencies?",
          answer:
            "When your website, business software, and marketing are handled by different teams, communication can get complicated. Matrix brings these services together, so the people working on your digital presence can understand how the different parts connect. Our Udaipur team has been building digital solutions since 2014.",
        },
        {
          question: "How long does it take to launch a website or online store?",
          answer:
            "Many custom business websites and online stores take around 3 to 5 weeks, depending on the scope and requirements. Larger CRMs and custom portals are developed in stages, with regular previews so you can review progress.",
        },
        {
          question: "Who will I communicate with after the project starts?",
          answer:
            "You can communicate directly with the people working on your project, including the development and strategy team. The goal is to keep communication clear and make it easy to discuss progress or issues.",
        },
        {
          question: "Can I hire a dedicated Matrix team for ongoing work?",
          answer:
            "Yes. You can discuss adding React, Node.js, and performance marketing specialists to your ongoing workflow. The team structure and working plan can be decided based on your requirements.",
        },
      ],
    },
    aboutPage: {
      eyebrow: "About Matrix Web Infotech",
      headlinePrefix: "Engineering and digital growth,",
      headlineAccent: "working together.",
      intro:
        "Matrix Web Infotech was founded in Udaipur in 2014 with a focus on building useful digital solutions for businesses. From websites and custom software to digital marketing, our team brings different skills together to help businesses build, manage, and grow their online presence.",
      metrics: [
        {
          value: 11,
          suffix: "+",
          label: "Years Building",
          detail: "Working from Udaipur since 2014.",
        },
        {
          value: 450,
          suffix: "+",
          label: "Systems Shipped",
          detail: "Websites, online stores, CRMs, and applications.",
        },
        {
          value: 98,
          suffix: "%",
          label: "Client Retention",
          detail: "Businesses that continue working with us.",
        },
        {
          value: 24,
          suffix: "/7",
          label: "Support",
          detail: "Technical support and direct access to the team.",
        },
      ],
      principles: [
        {
          title: "Clean Code & Clear Design",
          body: "We focus on readable interfaces, practical layouts, and code that is easier to maintain. The experience should work well on mobile as well as desktop.",
        },
        {
          title: "Progress You Can See",
          body: "We share working previews and staging links during development, so you can review the product and share feedback before launch.",
        },
        {
          title: "Working Beyond Borders",
          body: "Based in Udaipur, we work with founders and businesses across India, the Middle East, East Africa, the UK, and North America.",
        },
      ],
      careersEyebrow: "Careers",
      careersHeadline: "Build with Matrix.",
      careersBody:
        "Want to work on websites, software, and digital products with our team in Udaipur? Explore the roles below.",
      applyCta: "Apply Now",
      sendPortfolio: "Send Portfolio",
    },
    servicesPage: {
      eyebrow: "What We Do",
      headlinePrefix: "From your first website to",
      headlineAccent: "the systems behind your business.",
      intro:
        "You may need a new website, a better way to manage daily operations, or a stronger digital presence. Matrix brings development, business software, and digital growth services together. Start with what your business needs today and build from there.",
      capabilitiesLabel: "Key Capabilities",
      deliverablesLabel: "Core Deliverables",
      pillars: [
        {
          id: "web-engineering",
          badge: "01 / WEB & COMMERCE",
          title: "Websites and online stores built for people.",
          tagline:
            "Fast to use. Easy to navigate. Ready to grow with your business.",
          description:
            "Your website is often the first place people meet your business. We build custom websites and online stores with clear layouts, smooth mobile experiences, and the features your customers need. From Next.js and React platforms to Shopify and Razorpay-powered stores, we focus on making the experience useful and reliable.",
          highlights: [
            "Custom Next.js, React, and TypeScript platforms",
            "Shopify and Razorpay UPI storefronts",
            "REST and GraphQL backend integrations",
            "Core Web Vitals and accessibility checks",
          ],
          deliverables: [
            "Website Architecture",
            "UI Screens",
            "Production Code",
            "Launch Support",
          ],
          cta: "Discuss a Website Project",
        },
        {
          id: "enterprise-systems",
          badge: "02 / CUSTOM SOFTWARE",
          title: "CRM, ERP, and business portals made around your workflow.",
          tagline: "Bring your team's everyday work into one connected place.",
          description:
            "Spreadsheets, scattered chats, and disconnected tools can make daily work harder to manage. We build custom CRMs, GST billing workflows, inventory systems, and admin portals based on how your business operates.",
          highlights: [
            "Role-based admin portals and live reports",
            "CRM, GST invoicing, and payment integrations",
            "Custom content management systems",
            "WhatsApp lead notifications",
          ],
          deliverables: [
            "System Planning",
            "Database Design",
            "Access Controls",
            "Team Onboarding",
          ],
          cta: "Request a System Demo",
        },
        {
          id: "digital-engagement",
          badge: "03 / GROWTH & ADS",
          title: "SEO and digital campaigns with a clear purpose.",
          tagline: "Help the right customers find your business.",
          description:
            "Getting attention online is only one part of growth. Your website should attract relevant visitors and make it easy for them to take the next step. We work on technical SEO, local search, Google campaigns, and Meta campaigns, with tracking to understand the enquiries coming in.",
          highlights: [
            "Technical SEO and local search structure",
            "High-intent Google Search campaigns",
            "Meta ads and retargeting",
            "CRM and call attribution tracking",
          ],
          deliverables: [
            "Keyword Audit",
            "Tracking Setup",
            "Campaign Creatives",
            "Performance Reports",
          ],
          cta: "Discuss Digital Growth",
        },
        {
          id: "it-consulting",
          badge: "04 / DEDICATED PODS",
          title:
            "Developers and technical support when your team needs them.",
          tagline:
            "Add engineering capacity without building a whole team from scratch.",
          description:
            "If your business needs ongoing development or technical support, you can work with dedicated React and Node.js developers from Matrix. We can also help with security reviews, older system upgrades, cloud infrastructure, monitoring, and backups.",
          highlights: [
            "Dedicated React and Node.js developers",
            "Security audits and legacy migrations",
            "Cloud infrastructure and edge caching",
            "Uptime monitoring and backups",
          ],
          deliverables: [
            "Sprint Plan",
            "Security Review",
            "Dedicated Developers",
            "Support Agreement",
          ],
          cta: "Talk About Your Team Requirements",
        },
      ],
    },
    contactPage: {
      eyebrow: "Get in touch",
      headlinePrefix: "Tell us what",
      headlineAccent: "you're building.",
      intro:
        "Share your idea, project requirements, timeline, or the problem you're trying to solve. Our team will review the details and get back to you within one business day.",
      salesLabel: "Sales & Support",
      emailLabel: "Email",
      hqLabel: "Headquarters",
      responseTitle: "Response time",
      responseDesc: "Within 24 business hours",
      formHeading: "What can we help you with?",
      fields: {
        name: "Full Name *",
        email: "Work Email *",
        phone: "Phone / WhatsApp (Optional)",
        details: "Project Details *",
        detailsPlaceholder:
          "Share a little about your project, your goals, and what you need help with.",
        submit: "Send Inquiry",
      },
    },
  },
  hi: {
    brand: {
      tagline: "Websites, Software aur Digital Growth. Sab Kuch Ek Saath.",
    },
    header: {
      services: "Services",
      navLinks: [
        { label: "Hum Kaise Kaam Karte Hain", href: "/#process" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
      payOnline: "Pay Online",
      startProject: "Project Start Karein",
      megaMenu: [
        {
          title: "Web Development & Engineering",
          items: [
            {
              label: "Custom Websites & Web Platforms",
              href: "/services#web-engineering",
              desc: "Aapke business ke liye fast, responsive websites aur web apps, modern technologies jaise Next.js aur React ke saath.",
            },
            {
              label: "Online Stores",
              href: "/services#web-engineering",
              desc: "Shopify aur custom e-commerce stores, jahan customers easily products explore kar sakein aur UPI se payment kar sakein.",
            },
            {
              label: "APIs & Backend Development",
              href: "/services#web-engineering",
              desc: "Node.js ke saath reliable backend systems aur REST / GraphQL integrations.",
            },
          ],
        },
        {
          title: "Business Systems & Automation",
          items: [
            {
              label: "CRM & Billing",
              href: "/services#enterprise-systems",
              desc: "Customers, sales, invoices aur team ke daily work ko ek connected system mein manage karein.",
            },
            {
              label: "Custom Admin Portals",
              href: "/services#enterprise-systems",
              desc: "Aapki team ke liye simple dashboards, reports aur role-based access.",
            },
            {
              label: "Content Management",
              href: "/services#enterprise-systems",
              desc: "Website ka content aur pages update karna ho, toh har chhoti change ke liye developer par depend rehne ki zaroorat nahi.",
            },
          ],
        },
        {
          title: "Digital Growth & Design",
          items: [
            {
              label: "SEO & Google Search",
              href: "/services#digital-engagement",
              desc: "Website ko search engines ke liye better banayein, taaki right customers aapke business tak pahunch sakein.",
            },
            {
              label: "Google & Meta Ads",
              href: "/services#digital-engagement",
              desc: "Ads chalayein clear goals ke saath aur track karein ki kitni useful enquiries aa rahi hain.",
            },
            {
              label: "Branding & UI Design",
              href: "/services#digital-engagement",
              desc: "Aapke brand ko ek clear identity aur website ko easy-to-use experience dein.",
            },
          ],
        },
        {
          title: "Consulting & Support",
          items: [
            {
              label: "Dedicated Developers",
              href: "/services#it-consulting",
              desc: "Apne ongoing projects ke liye Matrix ke developers ke saath kaam karein.",
            },
            {
              label: "Security & Speed Improvements",
              href: "/services#it-consulting",
              desc: "Website ki problems identify karein, speed improve karein aur old systems ko upgrade karein.",
            },
            {
              label: "Support Desk",
              href: "/services#it-consulting",
              desc: "Maintenance, backups aur technical issues ke liye team se help lein.",
            },
          ],
        },
      ] as BilingualMenuCol[],
    },
    laptopHero: {
      eyebrow:
        "MATRIX WEB INFOTECH · KYA AAPKO BHI YE PROBLEMS AA RAHI HAIN?",
      mainHeadline: "BUSINESS MEIN PROBLEMS??",
      problems: [
        "Abhi bhi saara kaam manually kar rahe ho?",
        "Website se enquiries nahi aa rahi?",
        "Slow website ki wajah se visitors ja rahe hain?",
        "Business ka data alag-alag jagah pada hai?",
        "Website par traffic nahi aa raha?",
        "Potential customers haath se nikal rahe hain?",
        "Zaroorat se zyada kharcha ho raha hai?",
        "Right audience tak pahunch nahi pa rahe?",
      ],
      rightSign: "Arre chill karo!!",
      centerSign: "Hum hain na!",
      centerSub: "Websites · Web Apps · MERN · ERP · CRM · Android · SEO",
      leftSign: "Chalo, ab isko fix karte hain.",
    },
    companyWorth: {
      badge: "01 / Kaam Jo Business Ko Aage Badhaye",
      topLeft: "Matrix Web Infotech",
      topMid: "Udaipur, India · Est. 2014",
      topRight: "Business Ko Aage Badhayein",
      mainHeadline:
        "Hum aise digital systems banate hain jo business ko aage badhne mein help karein.",
      metrics: [
        {
          value: "450+",
          kicker: "02 / Volume",
          label: "Systems Shipped",
          desc: "Business websites aur web apps se lekar CRM, ERP, Android apps aur SEO tak, humne alag-alag business needs ke liye digital solutions deliver kiye hain.",
        },
        {
          value: "98%",
          kicker: "02 / Trust",
          label: "Client Retention",
          desc: "India, Dubai, Kuwait, Africa, UK aur US ke businesses Matrix ke saath long-term kaam kar rahe hain.",
        },
        {
          value: "11+ YRS",
          kicker: "02 / Longevity",
          label: "Years of Building",
          desc: "2014 se Udaipur ki hamari team development, design aur digital growth par kaam kar rahi hai.",
        },
      ],
      ownershipBadge: "03 / Clear Responsibility",
      ownershipHeadline:
        "Ek team. Connected solutions. Clear responsibility.",
      ownershipBody:
        "Aapki website, business software, mobile app aur digital campaigns ko alag-alag nahi chalna chahiye. Jab ek hi team in sabhi parts ko samajhti hai, toh coordination easy hota hai, confusion kam hota hai aur kisi bhi issue ke liye aapko alag-alag vendors ke paas nahi jaana padta.",
      proofLabel: "04 / Company Proof At Scale",
      proofBeats: [
        {
          id: "volume",
          num: "01",
          title: "450+ Systems Live",
          metric: "PRODUCTION PROVEN",
          summary:
            "Business websites, custom MERN applications, ERP platforms, CRMs aur Android apps.",
          image: "/images/custom/matrix-udaipur-studio.jpg",
        },
        {
          id: "retention",
          num: "02",
          title: "98% Client Retention",
          metric: "LONG-TERM PARTNERS",
          summary:
            "India aur international markets ke businesses ke saath long-term working relationships.",
          image: "/images/custom/erp-operations.png",
        },
        {
          id: "tenure",
          num: "03",
          title: "2014 Se 11+ Years",
          metric: "UDAIPUR ENGINEERING BASE",
          summary:
            "Udaipur se websites, software aur digital growth ke field mein ek decade se zyada ka experience.",
          image: "/images/custom/crm-analytics.png",
        },
        {
          id: "stack",
          num: "04",
          title: "Multiple Capabilities, One Team",
          metric: "EK TEAM",
          summary:
            "Web Development, Web Apps, MERN Applications, Custom ERP, Sales CRM, Android Apps aur SEO.",
          image: "/images/custom/matrix-shop-showcase.jpg",
        },
      ],
      ctaPrimary: "Matrix Ke Saath Kaam Karein",
      ctaSecondary: "Udaipur Studio Explore Karein",
    },
    partners: {
      eyebrow: "Our Technology Partnerships",
      headlinePrefix: "Un platforms ke saath kaam,",
      headlineAccent: "jin par businesses trust karte hain.",
      description:
        "E-commerce, search aur digital marketing ke leading platforms ke saath kaam karke hum businesses ke liye connected digital solutions banate hain.",
    },
    solutions: {
      eyebrow: "Hum Kya Banate Hain",
      headlinePrefix: "6 tarike jinse hum",
      headlineAccent: "aapke business ka kaam better banate hain",
      intro:
        "Har business ki problem alag hoti hai. Kisi ko fast website chahiye, kisi ko daily operations manage karne ke liye system. Hum solution aapki actual requirement ke according build karte hain.",
      items: [
        {
          id: "systems",
          index: "02",
          tag: "Operations",
          title: "Custom CRM & ERP",
          shortLine:
            "Sales, invoices, inventory aur business ka daily data alag-alag sheets mein manage karne ke bajaye, sab kuch ek connected system mein rakhein.",
          bullets: ["CRM & GST Billing", "Live Inventory", "Cloud Sync"],
        },
        {
          id: "websites",
          index: "01",
          tag: "Frontend",
          title: "Business Websites",
          shortLine:
            "Website sirf achhi dikhni nahi chahiye, use karne mein bhi easy honi chahiye. Hum Next.js ke saath responsive websites banate hain jo mobile aur desktop dono par smooth chalti hain.",
          bullets: ["Fast Mobile Experience", "Core Web Vitals", "SEO-Friendly Structure"],
        },
        {
          id: "marketing",
          index: "03",
          tag: "Acquisition",
          title: "Search & Paid Ads",
          shortLine:
            "Google search aur paid campaigns ke through right customers tak pahunchne mein help. Saath hi enquiries ko track karein, taaki samajh aaye kya kaam kar raha hai.",
          bullets: ["Local Search", "Campaign Tracking", "Social Reach"],
        },
        {
          id: "stores",
          index: "04",
          tag: "Commerce",
          title: "Online Stores",
          shortLine:
            "Customers ko products dekhne, order place karne aur online payment karne ka simple experience dein.",
          bullets: ["Easy Checkout", "UPI & Cards", "Order Webhooks"],
        },
        {
          id: "design",
          index: "05",
          tag: "Identity",
          title: "Product UI & Branding",
          shortLine:
            "Aapke brand ko ek consistent look dein. Clear layouts, reusable UI elements, brand assets aur thoughtful animations ke saath.",
          bullets: ["UI Screens", "Logo & Brand Kit", "Motion Design"],
        },
        {
          id: "support",
          index: "06",
          tag: "Care",
          title: "Engineering Support",
          shortLine:
            "Website aur systems ko smoothly chalaye rakhne ke liye maintenance, backups, security improvements aur direct technical support.",
          bullets: ["Regular Backups", "Security Checks", "Direct Developer Access"],
        },
      ],
    },
    process: {
      eyebrow: "Hum Kaise Kaam Karte Hain",
      headlinePrefix: "First call se launch tak,",
      headlineAccent: "process simple aur clear",
      intro:
        "Project start karke beech mein gayab ho jaana hamara process nahi hai. Hum kaam ko clear steps mein divide karte hain, regular updates share karte hain aur aapko har important stage par involved rakhte hain.",
      deliverablesLabel: "Is step mein · Step",
      startPrefix: "Start Step",
      stages: [
        {
          number: "01",
          title: "Discovery & Audit",
          cadence: "Week 1",
          shortLine:
            "Sabse pehle hum aapke business, current setup aur goals ko samajhte hain. Existing website ya system check karke problems identify karte hain aur project ka practical plan banate hain.",
          deliverables: [
            "Aapke goals aur current problems samajhna",
            "Existing website, tools aur analytics check karna",
            "Project milestones aur delivery plan decide karna",
          ],
        },
        {
          number: "02",
          title: "Clickable Prototype",
          cadence: "Week 2",
          shortLine:
            "Development start karne se pehle hum design aur user experience ready karte hain. Aap mobile-first screens aur clickable preview dekh sakte hain, taaki pehle hi samajh aaye product kaise dikhega aur work karega.",
          deliverables: [
            "Mobile aur desktop layouts design karna",
            "Colors, readability aur usability check karna",
            "Interactive staging preview share karna",
          ],
        },
        {
          number: "03",
          title: "Engineering Sprint",
          cadence: "Weeks 2 - 4",
          shortLine:
            "Design approve hone ke baad hamari team usse working product mein convert karti hai. Required pages, features aur integrations build karke different devices par test kiye jaate hain.",
          deliverables: [
            "Frontend, backend aur APIs develop karna",
            "Forms, payments aur required integrations set up karna",
            "Browser aur mobile par testing karna",
          ],
        },
        {
          number: "04",
          title: "Launch & Growth",
          cadence: "Ongoing",
          shortLine:
            "Product ready hone ke baad hum launch mein help karte hain. Uske baad requirement ke according monitoring, search setup, backups aur improvements par kaam continue ho sakta hai.",
          deliverables: [
            "Website ya system ko live karna",
            "Search indexing aur campaign tracking set up karna",
            "Maintenance aur technical support provide karna",
          ],
        },
      ],
    },
    morphShowcase: {
      badge: "Shipped Work / Live Deployments",
      headlinePrefix: "Sirf ideas nahi.",
      headlineAccent: "Real business use ke liye built solutions.",
      subtext:
        "Yahan aap dekh sakte hain ki hum kis tarah ki websites, business systems aur digital experiences par kaam karte hain.",
      viewLabelPrefix: "View",
      talkLabel: "Talk to Us",
      cards: [
        {
          id: "technical-seo",
          title: "Technical SEO",
          category: "Search",
          workBuilt:
            "Structured data, crawl improvements aur better technical setup ke through search engines ko aapki website samajhne mein help karein.",
        },
        {
          id: "cro-funnels",
          title: "Conversion Pages",
          category: "Web UI",
          workBuilt:
            "Aise landing pages jo aapki service ya offer ko clearly explain karein aur visitors ke liye contact karna easy banayein.",
        },
        {
          id: "paid-media",
          title: "Paid Campaigns",
          category: "Ads",
          workBuilt:
            "Business goals ke according Google aur social campaigns, jinke results ko track kiya ja sake.",
        },
        {
          id: "brand-systems",
          title: "Visual Identity",
          category: "Design",
          workBuilt:
            "Typography, brand elements aur reusable UI components ke through apne business ko ek consistent identity dein.",
        },
        {
          id: "commerce-cro",
          title: "Shopify & UPI",
          category: "Shop",
          workBuilt:
            "Mobile-friendly product browsing aur convenient payment options ke saath online stores.",
        },
        {
          id: "crm-pipelines",
          title: "WhatsApp Alerts",
          category: "Automation",
          workBuilt:
            "Website par aayi enquiries ki notifications directly aapki team tak pahunchayein.",
        },
        {
          id: "web-flagships",
          title: "Main Platform Engineering",
          category: "Engineering",
          workBuilt:
            "Modern Next.js architecture aur performance-focused engineering ke saath reliable digital experiences.",
        },
        {
          id: "global-gtm",
          title: "Multi-Region Delivery",
          category: "Global",
          workBuilt:
            "Rajasthan se engineering, India aur international markets ke businesses ke saath kaam.",
        },
      ],
      homeBaseEyebrow: "Our Home Base",
      homeBaseHeadlinePrefix: "Udaipur se built.",
      homeBaseHeadlineAccent: "duniya bhar mein delivered.",
      homeBaseCopy:
        "Hamari team Udaipur, Rajasthan mein based hai aur India, Middle East, East Africa, UK aur North America ke businesses ke saath kaam karti hai.",
      regions: [
        {
          region: "India (Headquarters)",
          city: "Udaipur, Rajasthan",
          timezone: "IST (UTC+5:30)",
          focus: "Core Engineering, Design & Support",
        },
        {
          region: "Middle East",
          city: "Dubai & Kuwait",
          timezone: "GST / AST",
          focus: "Business Portals, Online Stores & Digital Growth",
        },
        {
          region: "East Africa",
          city: "Kenya & Uganda",
          timezone: "EAT (UTC+3)",
          focus: "Business Tools & Custom Web Applications",
        },
        {
          region: "UK & North America",
          city: "Remote Delivery",
          timezone: "GMT / EST",
          focus: "Dedicated Developers & Technical Consulting",
        },
      ],
    },
    contactGlobe: {
      eyebrow: "Baat Shuru Karte Hain",
      title: "Koi project hai mind mein? Chaliye, use build karte hain.",
      description:
        "Aap kya build karna chahte hain, kya improve karna hai ya kis problem ko fix karna hai, humein batayein. Hamari Udaipur engineering aur growth team se directly baat karein. Hum aapki requirement samajhkar next step share karenge.",
      getInTouchHeading: "Get in touch",
      getInTouchBody:
        "Koi question hai ya idea discuss karna hai? Phone, email ya WhatsApp par hamari team se connect karein. Globe ko explore karke dekhein ki hum kin regions mein kaam karte hain.",
      sendHeading: "Send a message",
      sendBody:
        "Aapko jis service ki zaroorat hai, use select karein aur apne project ke baare mein thodi details share karein.",
      serviceOptions: [
        "Web & App Development",
        "Business Systems & CMS",
        "Digital Growth & SEO",
        "IT Consulting & Team",
      ],
      nameLabel: "Aapka Naam *",
      companyLabel: "Company",
      emailLabel: "Email Address *",
      detailsLabel: "Project Details *",
      detailsPlaceholder:
        "Aap kya build karna chahte hain, kya improve karna hai ya kis problem ka solution chahiye, humein batayein.",
      submitButton: "Inquiry Send Karein",
    },
    footer: {
      brandDesc:
        "2014 se Udaipur, Rajasthan mein websites, custom business tools aur digital growth solutions build kar rahe hain.",
      solutionsTitle: "Our Solutions",
      solutionsLinks: [
        { label: "Websites & Apps", href: "/services#web-engineering" },
        { label: "Business Software", href: "/services#enterprise-systems" },
        { label: "Digital Growth", href: "/services#digital-engagement" },
        { label: "IT Consulting", href: "/services#it-consulting" },
      ],
      companyTitle: "Company",
      companyLinks: [
        { label: "About Us", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Hum Kaise Kaam Karte Hain", href: "/#process" },
        { label: "Contact", href: "/contact" },
      ],
      regionsTitle: "Where We Work",
      payOnline: "Pay Online",
    },
    concierge: {
      trigger: "Matrix AI Se Poochhein",
      title: "Matrix AI",
      subtitle: "Aapka Project Guide",
      tabChat: "Ask AI",
      tabFaq: "Common Questions",
      faqSub: "Simple Answers · Direct Team",
      welcome:
        "Hi! Main Matrix AI Assistant hoon. Website, software ya digital growth se related koi question hai? Yahin pooch sakte hain, ya quick answer ke liye Common Questions mein se choose karein.",
      inputPlaceholder:
        "Website, business software, SEO ya apne project ke baare mein poochhein...",
      quickPrompts: [
        "Website banne mein kitna time lagta hai?",
        "Kya aap mere business ke liye CRM ya ERP bana sakte hain?",
        "Launch ke baad support bhi milta hai?",
        "Kya main dedicated development team hire kar sakta hoon?",
        "WhatsApp par team se baat karein",
      ],
      faqs: [
        {
          question:
            "Alag-alag agencies ke bajaye Matrix ke saath kaam kyun karein?",
          answer:
            "Jab website, business software aur marketing alag-alag teams handle karti hain, toh communication complicated ho sakta hai. Matrix mein ye services ek team ke under aati hain. Isse sabhi parts ko connect karke kaam karna easy hota hai. Hamari Udaipur team 2014 se digital solutions build kar rahi hai.",
        },
        {
          question: "Website ya online store live hone mein kitna time lagta hai?",
          answer:
            "Kaafi custom business websites aur online stores ko 3 se 5 weeks lag sakte hain. Time project ki requirements aur scope par depend karta hai. Bade CRM aur custom portals stages mein develop hote hain, jahan aap regular previews dekh sakte hain.",
        },
        {
          question: "Project start hone ke baad main kisse baat karunga?",
          answer:
            "Aap directly un logon se communicate kar sakte hain jo aapke project par kaam kar rahe hain, including development aur strategy team. Hamara focus communication clear rakhna hai, taaki progress aur issues discuss karna easy rahe.",
        },
        {
          question:
            "Kya main ongoing work ke liye Matrix ki dedicated team le sakta hoon?",
          answer:
            "Haan. Aap apne ongoing workflow ke liye React, Node.js aur performance marketing specialists ke saath kaam karne ke baare mein discuss kar sakte hain. Team structure aur working plan aapki requirements ke according decide kiya ja sakta hai.",
        },
      ],
    },
    aboutPage: {
      eyebrow: "About Matrix Web Infotech",
      headlinePrefix: "Development aur digital growth,",
      headlineAccent: "ek hi team ke saath.",
      intro:
        "Matrix Web Infotech ki shuruaat 2014 mein Udaipur se hui. Hamara focus businesses ke liye useful digital solutions build karna hai. Websites aur custom software se lekar digital marketing tak, hamari team different skills ko ek saath laati hai, taaki businesses apni online presence build, manage aur grow kar sakein.",
      metrics: [
        {
          value: 11,
          suffix: "+",
          label: "Years Building",
          detail: "2014 se Udaipur mein kaam kar rahe hain.",
        },
        {
          value: 450,
          suffix: "+",
          label: "Systems Shipped",
          detail: "Websites, online stores, CRMs aur applications.",
        },
        {
          value: 98,
          suffix: "%",
          label: "Client Retention",
          detail: "Aise businesses jo hamare saath kaam continue karte hain.",
        },
        {
          value: 24,
          suffix: "/7",
          label: "Support",
          detail: "Technical support aur team se direct access.",
        },
      ],
      principles: [
        {
          title: "Clean Code & Clear Design",
          body: "Hum readable interfaces, practical layouts aur maintain karne mein easy code par focus karte hain. Website mobile aur desktop dono par achhi tarah work karni chahiye.",
        },
        {
          title: "Progress Jo Aap Dekh Sakein",
          body: "Development ke dauraan hum working previews aur staging links share karte hain. Isse aap product review kar sakte hain aur launch se pehle feedback de sakte hain.",
        },
        {
          title: "Udaipur Se Global Work",
          body: "Udaipur mein based hokar hum India, Middle East, East Africa, UK aur North America ke founders aur businesses ke saath kaam karte hain.",
        },
      ],
      careersEyebrow: "Careers",
      careersHeadline: "Matrix Ke Saath Build Karein.",
      careersBody:
        "Agar aap Udaipur ki hamari team ke saath websites, software aur digital products par kaam karna chahte hain, toh neeche listed roles explore karein.",
      applyCta: "Apply Now",
      sendPortfolio: "Send Portfolio",
    },
    servicesPage: {
      eyebrow: "Hum Kya Karte Hain",
      headlinePrefix: "Website se lekar business ke systems tak,",
      headlineAccent: "sab kuch ek jagah.",
      intro:
        "Aapko new website chahiye, daily business operations manage karne ka better way ya online growth ke liye strong digital presence? Matrix development, business software aur digital growth services ko ek saath laata hai. Aaj aapke business ko jis cheez ki zaroorat hai, wahin se start karein.",
      capabilitiesLabel: "Key Capabilities",
      deliverablesLabel: "Core Deliverables",
      pillars: [
        {
          id: "web-engineering",
          badge: "01 / WEB & COMMERCE",
          title: "Aapke customers ke liye websites aur online stores.",
          tagline:
            "Fast experience. Easy navigation. Business ke saath grow karne ke liye ready.",
          description:
            "Aksar customers aapke business ko sabse pehle website par dekhte hain. Isliye website fast, clear aur use karne mein easy honi chahiye. Hum custom websites aur online stores build karte hain, jahan mobile experience smooth ho aur customers ko required information easily mil sake. Next.js aur React platforms se lekar Shopify aur Razorpay-powered stores tak, focus useful aur reliable experience par hota hai.",
          highlights: [
            "Custom Next.js, React aur TypeScript platforms",
            "Shopify aur Razorpay UPI storefronts",
            "REST aur GraphQL backend integrations",
            "Core Web Vitals aur accessibility checks",
          ],
          deliverables: [
            "Website Architecture",
            "UI Screens",
            "Production Code",
            "Launch Support",
          ],
          cta: "Website Project Discuss Karein",
        },
        {
          id: "enterprise-systems",
          badge: "02 / CUSTOM SOFTWARE",
          title:
            "Aapke business workflow ke according CRM, ERP aur portals.",
          tagline:
            "Team ka daily kaam ek connected place par manage karein.",
          description:
            "Alag-alag spreadsheets, WhatsApp chats aur disconnected tools ki wajah se daily work manage karna difficult ho sakta hai. Hum aapke business ke workflow ke according custom CRM, GST billing, inventory systems aur admin portals build karte hain.",
          highlights: [
            "Role-based admin portals aur live reports",
            "CRM, GST invoicing aur payment integrations",
            "Custom content management systems",
            "WhatsApp lead notifications",
          ],
          deliverables: [
            "System Planning",
            "Database Design",
            "Access Controls",
            "Team Onboarding",
          ],
          cta: "System Demo Request Karein",
        },
        {
          id: "digital-engagement",
          badge: "03 / GROWTH & ADS",
          title: "SEO aur digital campaigns, clear business goals ke saath.",
          tagline:
            "Right customers ko aapke business tak pahunchne mein help karein.",
          description:
            "Online attention milna growth ka sirf ek part hai. Website par relevant visitors aane chahiye aur unke liye next step lena easy hona chahiye. Hum technical SEO, local search, Google campaigns aur Meta campaigns par kaam karte hain. Saath hi enquiries ko track karne ke liye setup bhi karte hain.",
          highlights: [
            "Technical SEO aur local search structure",
            "High-intent Google Search campaigns",
            "Meta ads aur retargeting",
            "CRM aur call attribution tracking",
          ],
          deliverables: [
            "Keyword Audit",
            "Tracking Setup",
            "Campaign Creatives",
            "Performance Reports",
          ],
          cta: "Digital Growth Discuss Karein",
        },
        {
          id: "it-consulting",
          badge: "04 / DEDICATED PODS",
          title:
            "Jab team ko developers aur technical support ki zaroorat ho.",
          tagline:
            "Bina poori team hire kiye engineering capacity badhayein.",
          description:
            "Agar aapke business ko regular development ya technical support chahiye, toh Matrix ke dedicated React aur Node.js developers ke saath kaam kar sakte hain. Security reviews, old systems ke upgrades, cloud infrastructure, monitoring aur backups mein bhi help mil sakti hai.",
          highlights: [
            "Dedicated React aur Node.js developers",
            "Security audits aur legacy migrations",
            "Cloud infrastructure aur edge caching",
            "Uptime monitoring aur backups",
          ],
          deliverables: [
            "Sprint Plan",
            "Security Review",
            "Dedicated Developers",
            "Support Agreement",
          ],
          cta: "Team Requirements Discuss Karein",
        },
      ],
    },
    contactPage: {
      eyebrow: "Connect Karein",
      headlinePrefix: "Batayein, aap kya",
      headlineAccent: "build karna chahte hain?",
      intro:
        "Apna idea, project requirements, timeline ya current setup mein aa rahi problem share karein. Hamari team details review karke one business day ke andar aapse contact karegi.",
      salesLabel: "Sales & Support",
      emailLabel: "Email",
      hqLabel: "Headquarters",
      responseTitle: "Response time",
      responseDesc: "Within 24 business hours",
      formHeading: "Aapko kis cheez mein help chahiye?",
      fields: {
        name: "Aapka Naam *",
        email: "Work Email *",
        phone: "Phone / WhatsApp (Optional)",
        details: "Project Details *",
        detailsPlaceholder:
          "Apne project, goals aur jis cheez mein help chahiye, uske baare mein thoda detail mein batayein.",
        submit: "Inquiry Send Karein",
      },
    },
  },
} as const;

export function getCopy(lang: SiteLanguage) {
  return COPY[lang];
}
