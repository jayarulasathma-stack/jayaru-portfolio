export const projectsData = [
  {
    id: "kindred-studio",
    slug: "kindred-studio",
    title: "Kindred studio site",
    category: "Portfolio Website",
    featured: true,
    year: "2024",
    role: "UX Strategist & Lead Designer",
    platform: "Webflow & Custom Code",
    image: `${import.meta.env.BASE_URL}assets/project-cover-1.jpg`,
    gallery: [
      `${import.meta.env.BASE_URL}assets/project-cover-1.jpg`,
      `${import.meta.env.BASE_URL}assets/04c80.png`,
      `${import.meta.env.BASE_URL}assets/ba1ce.png`,
      `${import.meta.env.BASE_URL}assets/5f4f4.png`
    ],
    shortDesc: "A bold, visual-first site for a design studio with personality and structure.",
    overview: "Kindred is a boutique design studio based in Brooklyn, known for their heartfelt storytelling and slow-crafted creative work. They needed a website that didn’t just look beautiful — it had to feel like them. Something calm. Something considered.",
    challenge: "Their previous website felt disjointed, struggling to showcase both their high-profile client work and their ethos. The goal was to build a fluid editorial experience with rich interactions, subtle animations, and effortless mobile browsing.",
    solution: "We re-architected the site with minimalist typographic hierarchy, spacious grid frameworks, custom cursor interactions, and high-performance image galleries that highlight the craft in every project detail.",
    results: [
      { metric: "+180%", label: "Increase in client inquiries" },
      { metric: "2.4x", label: "Average session duration" },
      { metric: "AOTD", label: "Awwwards Site of the Day nominee" }
    ],
    tags: ["UX Strategy", "Web Design", "Webflow", "Design Systems", "Animation"]
  },
  {
    id: "orbitflow-dashboard",
    slug: "orbitflow-dashboard",
    title: "OrbitFlow dashboard UX",
    category: "SaaS Product",
    featured: true,
    year: "2024",
    role: "Senior Product Designer",
    platform: "React / SaaS Platform",
    image: `${import.meta.env.BASE_URL}assets/project-cover-2.jpg`,
    gallery: [`${import.meta.env.BASE_URL}assets/project-cover-2.jpg`, `${import.meta.env.BASE_URL}assets/ad84d.png`],
    shortDesc: "Redesigned a SaaS analytics dashboard to improve clarity, reduce cognitive load, and make key data easier to understand at a glance.",
    overview: "OrbitFlow provides enterprise teams with real-time analytics. As their feature set expanded, user navigation grew cumbersome. We redesigned the end-to-end telemetry workflows.",
    challenge: "Managing thousands of live data streams without overwhelming technical managers.",
    solution: "Designed modular dashboard widgets, customizable view modes, and dark-mode data visualizations tailored for high-focus operating environments.",
    results: [
      { metric: "45%", label: "Reduction in task completion time" },
      { metric: "92%", label: "Positive user sentiment score" }
    ],
    tags: ["SaaS", "Dashboard", "UX Research", "Data Viz"]
  },
  {
    id: "menutap-ordering",
    slug: "menutap-ordering",
    title: "MenuTap ordering app",
    category: "Food App",
    featured: true,
    year: "2023",
    role: "Lead Mobile Designer",
    platform: "iOS & Android",
    image: `${import.meta.env.BASE_URL}assets/project-cover-3.jpg`,
    gallery: [`${import.meta.env.BASE_URL}assets/project-cover-3.jpg`, `${import.meta.env.BASE_URL}assets/14052.png`],
    shortDesc: "Streamlined a food ordering experience with fast navigation and friendly design.",
    overview: "MenuTap is an on-demand culinary ordering application operating in top metropolitan hubs. We overhauled the discovery-to-checkout funnel.",
    challenge: "High cart abandonment rates due to overly complicated customization steps.",
    solution: "A lightning-fast 3-step checkout flow with smart dietary filters, live order tracking, and fluid haptic feedback.",
    results: [
      { metric: "+32%", label: "Conversion rate increase" },
      { metric: "4.9", label: "App Store rating after redesign" }
    ],
    tags: ["Mobile UI", "iOS", "E-commerce", "Haptics"]
  },
  {
    id: "hatchdeck-mvp",
    slug: "hatchdeck-mvp",
    title: "HatchDeck MVP",
    category: "UX Strategy",
    featured: false,
    year: "2024",
    role: "Founding Designer",
    platform: "Web Application",
    image: `${import.meta.env.BASE_URL}assets/5f4f4.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/5f4f4.png`],
    shortDesc: "Early-stage UX and UI for a startup builder tool — lean, quick, and user-tested.",
    overview: "A rapid prototyping tool for startup founders to pitch, simulate product-market fit, and validate ideas.",
    challenge: "Translating abstract startup concepts into structured interactive canvas cards.",
    solution: "Built a block-based visual canvas with drag-and-drop mechanics and pre-built templates.",
    results: [
      { metric: "10k+", label: "Decks created in month 1" },
      { metric: "$1.2M", label: "Seed funding raised" }
    ],
    tags: ["MVP", "UX Strategy", "Canvas", "Startups"]
  },
  {
    id: "insighthub-analytics",
    slug: "insighthub-analytics",
    title: "InsightHub Analytics",
    category: "B2B Product",
    featured: false,
    year: "2023",
    role: "Product Designer",
    platform: "Enterprise Web",
    image: `${import.meta.env.BASE_URL}assets/ad84d.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/ad84d.png`],
    shortDesc: "Redesigned an internal analytics suite for clarity, speed, and data visualization.",
    overview: "Enterprise BI tool utilized by corporate leaders to track cross-departmental KPIs and predictive pipelines.",
    challenge: "Legacy architecture caused slow reporting and steep onboarding curves.",
    solution: "Unified the design system into clean high-contrast widgets with keyboard-first navigation shortcuts.",
    results: [
      { metric: "-60%", label: "Onboarding duration" },
      { metric: "99.8%", label: "System satisfaction" }
    ],
    tags: ["B2B", "Enterprise", "Design System"]
  },
  {
    id: "shoreline-booking",
    slug: "shoreline-booking",
    title: "Shoreline Booking",
    category: "UI Design",
    featured: false,
    year: "2024",
    role: "Digital Experience Designer",
    platform: "Web Experience",
    image: `${import.meta.env.BASE_URL}assets/1c253.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/1c253.png`],
    shortDesc: "Responsive UI for a seaside resort with motion accents and easy flows.",
    overview: "Luxury beachfront hospitality destination in Portugal looking for a premium reservation experience.",
    challenge: "Elevating the digital presence to reflect five-star boutique hospitality.",
    solution: "Atmospheric full-bleed visuals, video backgrounds, and effortless villa booking calendar.",
    results: [
      { metric: "+75%", label: "Direct web bookings" }
    ],
    tags: ["Hospitality", "Motion Design", "Luxury"]
  },
  {
    id: "nurture-crm",
    slug: "nurture-crm",
    title: "Nurture CRM Suite",
    category: "SaaS UX",
    featured: false,
    year: "2023",
    role: "UX Consultant",
    platform: "Cloud Platform",
    image: `${import.meta.env.BASE_URL}assets/7721d.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/7721d.png`],
    shortDesc: "Full UX revamp of a client management tool, improving task flows and form inputs.",
    overview: "Relationship management software built specifically for independent creative agencies and studios.",
    challenge: "Reducing data entry fatigue and fragmented communication logs.",
    solution: "Contextual pipeline drawers, smart automatic timeline feeds, and integrated client billing previews.",
    results: [
      { metric: "3.5x", label: "Daily active retention" }
    ],
    tags: ["CRM", "Productivity", "Web Application"]
  },
  {
    id: "glowcase-portfolio",
    slug: "glowcase-portfolio",
    title: "Glowcase Portfolio",
    category: "Webflow",
    featured: false,
    year: "2024",
    role: "Template Creator",
    platform: "Webflow Marketplace",
    image: `${import.meta.env.BASE_URL}assets/53ce8.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/53ce8.png`],
    shortDesc: "A premium template for creators, built in Webflow with modular components.",
    overview: "Award-winning portfolio template engineered for art directors, 3D artists, and agencies.",
    challenge: "Providing extreme customization without writing custom code.",
    solution: "A complete system of 24 interchangeable section layouts, dark/light toggle, and CMS case studies.",
    results: [
      { metric: "500+", label: "Template purchases" }
    ],
    tags: ["Webflow", "Design System", "CMS"]
  },
  {
    id: "mend-mental-health",
    slug: "mend-mental-health",
    title: "Mend Mental Health",
    category: "Branding · Web",
    featured: false,
    year: "2023",
    role: "Brand & Digital Designer",
    platform: "Brand Identity & Web",
    image: `${import.meta.env.BASE_URL}assets/3a75f.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/3a75f.png`],
    shortDesc: "Brand and site design for a modern therapy startup focused on youth and inclusivity.",
    overview: "Modern telemedicine therapy platform tailored to destigmatize mental wellness for Gen-Z and millennials.",
    challenge: "Balancing clinical trust with approachable warmth and psychological safety.",
    solution: "Calming natural color palette, empathetic copywriting, and an instant therapist matching quiz.",
    results: [
      { metric: "40k+", label: "Active patients served" }
    ],
    tags: ["HealthTech", "Branding", "Accessibility"]
  },
  {
    id: "echo-finance",
    slug: "echo-finance",
    title: "Echo Finance UI",
    category: "Product Design",
    featured: false,
    year: "2024",
    role: "Lead UI Designer",
    platform: "Fintech Platform",
    image: `${import.meta.env.BASE_URL}assets/5f97a.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/5f97a.png`],
    shortDesc: "Fintech product interface with strong accessibility and data-driven design.",
    overview: "Algorithmic treasury and wealth-allocation platform for tech founders and international investors.",
    challenge: "Demystifying complex portfolio rebalancing mechanics into clear executive decisions.",
    solution: "Clean typography, high-contrast dark palette, and real-time interactive asset projection sliders.",
    results: [
      { metric: "$450M", label: "Assets under advisory" }
    ],
    tags: ["Fintech", "Accessibility", "Design System"]
  },
  {
    id: "loopback-timeline",
    slug: "loopback-timeline",
    title: "LoopBack Timeline",
    category: "Experience Design",
    featured: false,
    year: "2023",
    role: "Interactive Designer",
    platform: "Interactive Web",
    image: `${import.meta.env.BASE_URL}assets/24320.png`,
    gallery: [`${import.meta.env.BASE_URL}assets/24320.png`],
    shortDesc: "Interactive storytelling feature for a product launch campaign.",
    overview: "Commemorative 10-year interactive retrospective site for a global hardware company.",
    challenge: "Presenting a decade of archival products in a fun, gamified browser journey.",
    solution: "Horizontal momentum scroll timeline with 3D product rotators and nostalgic micro-interactions.",
    results: [
      { metric: "1.8M", label: "Unique campaign visitors" }
    ],
    tags: ["Storytelling", "Three.js", "Campaign"]
  }
];
