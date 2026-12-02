import {
  SiteSettingsData,
  CompanyInfoData,
  HomepageContentData,
  ServiceData,
  TechnologyData,
  ProjectData,
  TestimonialData,
  BlogPostData,
  JobOpeningData,
  ContactEnquiryData,
  QuoteRequestData,
  InternshipApplicationData,
} from './types';

export const siteSettingsInitial: SiteSettingsData = {
  companyName: "Aarnik Technology",
  logoUrl: "/images/logo.png",
  primaryPhone: "+91 95862 48516",
  secondaryPhone: "+91 98765 43210",
  email: "info@aarniktechnology.com",
  supportEmail: "support@aarniktechnology.com",
  address: "K8 Shree Krishna Center, Navrangpura, Ahmedabad, Gujarat 380009",
  facebookUrl: "https://www.facebook.com/aarniktechnology",
  twitterUrl: "https://twitter.com/aarniktech",
  linkedinUrl: "https://www.linkedin.com/company/aarnik-technology",
  instagramUrl: "https://www.instagram.com/aarniktechnology",
  githubUrl: "https://github.com/aarniktechnology",
  footerText: "Aarnik Technology is a premier IT consulting and software development company based in Ahmedabad, Gujarat. We engineer high-performance web, mobile, and custom digital systems that accelerate business transformation.",
  copyrightText: "Copyright © 2026 Aarnik Technology. All Rights Reserved.",
  metaTitle: "Aarnik Technology - Leading Software Development & IT Solutions",
  metaDescription: "Aarnik Technology delivers enterprise-grade web development, mobile apps, custom software, UI/UX design, and digital marketing services to empower businesses worldwide.",
};

export const companyInfoInitial: CompanyInfoData = {
  tagline: "Building Digital Solutions That Move Businesses Forward",
  aboutHeading: "Architecting Modern Digital Products with Engineering Excellence",
  aboutDescription: "Founded with a vision to deliver world-class digital innovation, Aarnik Technology has emerged as a trusted technology partner for startups, enterprises, and visionary brands across the globe. We combine strategic product thinking, cutting-edge software engineering, and customer-first agility to turn ambitious concepts into scalable, revenue-generating software.",
  missionHeading: "Our Mission",
  missionDescription: "To empower forward-looking businesses by engineering robust, scalable, and intuitive digital solutions that solve real-world problems and drive sustainable competitive advantage.",
  visionHeading: "Our Vision",
  visionDescription: "To be recognized globally as a benchmark of technology craftsmanship, delivering next-generation software architectures, frictionless user experiences, and measurable ROI for our partners.",
  yearsExperience: 8,
  projectsDelivered: 250,
  happyClients: 180,
  supportMaintenance: "24/7 Dedicated Support",
};

export const homepageContentInitial: HomepageContentData = {
  heroBadge: "Trusted Technology & Software Engineering Partner",
  heroHeading: "Building Digital Solutions That Move Businesses Forward",
  heroSubheading: "Aarnik Technology delivers innovative web, mobile and software solutions that help businesses grow, transform and succeed in the digital world.",
  heroCtaText: "Let's Talk",
  heroCtaLink: "/contact",
  heroSecondaryCtaText: "Explore Our Work",
  heroSecondaryCtaLink: "/portfolio",
  whyChooseHeading: "Why Choose Aarnik Technology?",
  whyChooseSubheading: "We deliver more than just code. We provide strategic partnership, rigorous quality assurance, and engineering precision tailored to your business goals.",
  processHeading: "Our Development Process",
  processSubheading: "A battle-tested 7-stage workflow designed to ensure complete transparency, predictable timelines, and flawless execution.",
};

export const servicesInitial: ServiceData[] = [
  {
    id: 1,
    slug: "website-development",
    title: "Website Development",
    subtitle: "High-Performance, Responsive & Scalable Web Solutions",
    shortDescription: "Custom responsive websites built with modern frameworks to deliver lightning-fast loading speeds, superior SEO performance, and engaging user journeys.",
    fullDescription: "At Aarnik Technology, we craft custom corporate websites, interactive landing pages, and enterprise web portals designed to captivate your audience and convert visitors into loyal clients. Leveraging the power of Next.js, React, Tailwind CSS, and headless architectures, we deliver pixel-perfect responsiveness across desktop, tablet, and mobile devices.",
    icon: "Globe",
    featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Blazing Fast Core Web Vitals (<1s load time)",
      "Search Engine Optimization (SEO) Built-in",
      "Adaptive Layouts for All Device Form Factors",
      "Secure, Enterprise-Grade Hosting & CMS Integration"
    ],
    features: [
      "Custom UI/UX Theme Engineering",
      "Dynamic Headless Content Management",
      "Analytics & Conversion Tracking Setup",
      "PWA (Progressive Web App) Capabilities"
    ],
    order: 1,
    isPublished: true,
  },
  {
    id: 2,
    slug: "mobile-app-development",
    title: "Mobile App Development",
    subtitle: "Native & Cross-Platform iOS and Android Applications",
    shortDescription: "Intuitive, high-performance mobile apps built with Flutter, React Native, iOS (Swift), and Android (Kotlin) that users love.",
    fullDescription: "From early-stage MVPs to mission-critical enterprise mobile solutions, Aarnik Technology develops feature-rich iOS and Android applications. We focus on smooth 60fps animations, offline data caching, rock-solid security, and seamless API integrations.",
    icon: "Smartphone",
    featuredImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Single Codebase or Native Performance",
      "App Store & Google Play Store Publishing Support",
      "Push Notifications & Offline Cache Support",
      "End-to-End Biometric Security & Encryption"
    ],
    features: [
      "Cross-Platform Flutter & React Native",
      "Native iOS Swift & Android Kotlin",
      "Real-time Geo-Tracking & Maps Integration",
      "In-App Purchases & Secure Payment Gateways"
    ],
    order: 2,
    isPublished: true,
  },
  {
    id: 3,
    slug: "custom-software-development",
    title: "Custom Software Development",
    subtitle: "Tailored Enterprise Systems Engineered for Your Exact Needs",
    shortDescription: "Bespoke software systems, ERPs, CRMs, and automation workflows engineered to streamline operational bottlenecks and fuel company growth.",
    fullDescription: "Off-the-shelf software rarely fits intricate business workflows. Aarnik Technology engineers tailor-made software architectures from scratch, aligning every database table, workflow rule, and dashboard widget with your operational model.",
    icon: "Layers",
    featuredImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "100% Intellectual Property & Source Code Ownership",
      "Seamless Scalability from 10 to 1,000,000+ Users",
      "Elimination of Costly Recurring Software Licensing",
      "Automated Business Logic & Operations Reduction"
    ],
    features: [
      "Custom ERP, CRM & Supply Chain Portals",
      "Role-Based Access Control (RBAC) & Audit Logs",
      "Microservices & Event-Driven Architecture",
      "Automated Reporting & Real-time BI Dashboards"
    ],
    order: 3,
    isPublished: true,
  },
  {
    id: 4,
    slug: "ui-ux-design",
    title: "UI/UX Design",
    subtitle: "Human-Centered Product Design & Interactive Prototyping",
    shortDescription: "Research-backed user interfaces and delightful digital experiences that drive engagement, user retention, and conversion rates.",
    fullDescription: "Great software begins with empathetic user understanding. Our UI/UX design team combines deep qualitative user research, wireframing, high-fidelity Figma prototyping, and design systems to deliver digital products that are as intuitive as they are visually striking.",
    icon: "Palette",
    featuredImage: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Lower User Churn & Higher Product Adoption",
      "Consistent Design Language Across Web & Mobile",
      "Accelerated Development with Reusable Figma Systems",
      "WCAG Accessibility Compliance"
    ],
    features: [
      "User Journey Mapping & Wireframing",
      "Interactive High-Fidelity Prototypes in Figma",
      "Comprehensive Enterprise Design Systems",
      "Usability Testing & Conversion Rate Optimization"
    ],
    order: 4,
    isPublished: true,
  },
  {
    id: 5,
    slug: "ecommerce-solutions",
    title: "E-Commerce Solutions",
    subtitle: "Scalable Online Stores Engineered for High Conversions",
    shortDescription: "Robust omnichannel e-commerce platforms featuring frictionless checkout, automated inventory tracking, and multi-currency payments.",
    fullDescription: "Whether launching a direct-to-consumer (D2C) brand or an enterprise B2B marketplace, Aarnik Technology builds secure, high-conversion online shopping systems. We integrate global payment gateways, shipping aggregators, ERPs, and marketing automation.",
    icon: "ShoppingCart",
    featuredImage: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Single-Click Checkout Flow to Minimize Cart Abandonment",
      "Multi-Currency & Regional Tax Compliant",
      "High-Traffic Concurrency & Flash Sale Resilience",
      "Integrated Logistics & Automated Order Tracking"
    ],
    features: [
      "Custom Headless E-Commerce Storefronts",
      "Shopify, WooCommerce & Custom Node/PHP Backends",
      "Payment Gateways (Stripe, Razorpay, PayPal)",
      "Automated Inventory & Abandoned Cart Recovery"
    ],
    order: 5,
    isPublished: true,
  },
  {
    id: 6,
    slug: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Data-Driven Growth Strategies & Performance Marketing",
    shortDescription: "Result-driven digital marketing campaigns encompassing SEO, Google Ads, social media marketing, and targeted lead generation.",
    fullDescription: "A great product needs the right audience. Aarnik Technology creates multi-channel digital marketing campaigns that position your brand in front of high-intent buyers, driving sustained organic traffic and measurable return on ad spend (ROAS).",
    icon: "TrendingUp",
    featuredImage: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Targeted Inbound Lead Generation",
      "Proven Top Google Rankings for Competitive Keywords",
      "Maximized Return on Ad Spend (ROAS)",
      "Transparent Weekly & Monthly Analytics Reporting"
    ],
    features: [
      "Technical, On-Page & Local SEO Strategies",
      "PPC Advertising (Google Ads, Meta Ads, LinkedIn)",
      "Content Strategy & Social Media Management",
      "Conversion Funnel Analysis & Retargeting Campaigns"
    ],
    order: 6,
    isPublished: true,
  },
  {
    id: 7,
    slug: "web-application-development",
    title: "Web Application Development",
    subtitle: "Cloud-Native SaaS Platforms & Complex Web Portals",
    shortDescription: "Dynamic, scalable SaaS products and complex web applications built with modern microservices and real-time architectures.",
    fullDescription: "We engineer cloud-native web applications engineered for heavy concurrent loads, rapid data processing, and seamless user experiences. Using Next.js, Node.js, Laravel, Python, and modern relational databases, we deliver reliable web solutions.",
    icon: "Monitor",
    featuredImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Scalable Cloud Architecture on AWS / GCP",
      "Real-time WebSocket & Event-Driven Capabilities",
      "Strict Data Isolation & Multi-Tenancy Architecture",
      "RESTful & GraphQL API Endpoints"
    ],
    features: [
      "SaaS Multi-Tenant Platforms",
      "Real-time Collaboration & Messaging Portals",
      "Data Analytics & Reporting Engines",
      "Stripe Subscription & Billing Automation"
    ],
    order: 7,
    isPublished: true,
  },
  {
    id: 8,
    slug: "website-maintenance",
    title: "Website Maintenance & Support",
    subtitle: "24/7 Monitoring, Security Hardening & Regular Updates",
    shortDescription: "Proactive website maintenance, 24/7 uptime monitoring, security patching, and on-demand engineering support to keep your assets peak-performing.",
    fullDescription: "Ensure your digital assets stay secure, up-to-date, and fast with our dedicated maintenance retainers. We monitor server uptime, apply automated backups, install critical security patches, and provide rapid bug fixes.",
    icon: "ShieldCheck",
    featuredImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "99.9% Guaranteed Uptime SLA",
      "Immediate Incident Response & Disaster Recovery",
      "Weekly Offsite Cloud Backups",
      "Dedicated Technical Account Manager"
    ],
    features: [
      "Continuous Malware Scanning & DDoS Protection",
      "Database Optimization & Performance Audits",
      "CMS & Framework Version Upgrades",
      "Monthly Traffic & Health Check Reports"
    ],
    order: 8,
    isPublished: true,
  },
  {
    id: 9,
    slug: "node-js-development",
    title: "Node JS Development",
    subtitle: "Web",
    category: "Web",
    shortDescription: "High-performance, event-driven backend architectures, real-time WebSocket applications, and scalable microservices powered by Node.js.",
    fullDescription: "Aarnik Technology builds robust, non-blocking enterprise backends and real-time APIs with Node.js and Express/NestJS, ensuring extreme concurrency and rapid response times.",
    icon: "Server",
    featuredImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Ultra-fast asynchronous I/O and low-latency throughput",
      "Seamless real-time duplex streaming with WebSockets",
      "Enterprise microservices ready for Kubernetes deployment",
      "Unified JavaScript/TypeScript stack across frontend and backend"
    ],
    features: [
      "RESTful and GraphQL API development",
      "NestJS modular architecture & TypeScript safety",
      "Redis caching & BullMQ background job queues",
      "Microservices orchestration with Docker and AWS"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 10,
    slug: "angular-js-development",
    title: "Angular JS Development",
    subtitle: "Web",
    category: "Web",
    shortDescription: "Enterprise single-page web applications with type-safe Angular architectures, dependency injection, and scalable state management.",
    fullDescription: "Our Angular specialists construct enterprise-grade web applications with strict TypeScript typing, RxJS reactive patterns, and maintainable modular structures.",
    icon: "Code",
    featuredImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Strict enterprise architectural consistency",
      "RxJS observable data streams and dynamic state",
      "Built-in form validation and security protections",
      "Comprehensive unit test coverage with Jasmine and Karma"
    ],
    features: [
      "Angular 17+ standalone components architecture",
      "NgRx enterprise store and reactive state management",
      "Custom enterprise dashboards and admin consoles",
      "Progressive Web App (PWA) configuration"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 11,
    slug: "react-js-development",
    title: "React JS Development",
    subtitle: "Web",
    category: "Web",
    shortDescription: "Interactive, component-driven user interfaces and web applications built with modern React 19, Next.js, and Tailwind CSS.",
    fullDescription: "We engineer pixel-perfect, highly responsive user experiences with modern React patterns, Server Components, and optimized rendering pipelines.",
    icon: "Monitor",
    featuredImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Blazing speed with Virtual DOM & concurrent rendering",
      "Reusable atomic component libraries",
      "Seamless integration with REST and GraphQL APIs",
      "SEO-friendly server-side rendering with Next.js"
    ],
    features: [
      "Custom React design systems and component suites",
      "Zustand / Redux Toolkit state architectures",
      "Interactive data visualizations and analytics charts",
      "Full mobile responsiveness and touch gestures"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 12,
    slug: "flutter-app-development",
    title: "Flutter App Development",
    subtitle: "Mobile",
    category: "Mobile",
    shortDescription: "High-performance cross-platform mobile apps for iOS and Android compiled natively from a single unified Dart codebase.",
    fullDescription: "Deliver silky-smooth 60fps mobile applications on both Apple App Store and Google Play Store with custom Flutter widgets, biometric security, and offline support.",
    icon: "Smartphone",
    featuredImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Single codebase saving up to 50% on development costs",
      "Native ARM machine code compilation for speed",
      "Identical UI aesthetics across iOS and Android",
      "Rapid feature delivery with Flutter hot-reload"
    ],
    features: [
      "BLoC and Riverpod reactive state management",
      "Firebase push notifications & analytics integration",
      "In-app purchases and payment gateway SDKs",
      "Offline SQLite / Hive caching and synchronization"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 13,
    slug: "android-app-development",
    title: "Android App Development",
    subtitle: "Mobile",
    category: "Mobile",
    shortDescription: "Native Android applications developed with Kotlin, Jetpack Compose, and Material Design 3 guidelines.",
    fullDescription: "Harness the complete capabilities of the Android operating system with custom native Kotlin applications tailored for smartphones, tablets, and wearable devices.",
    icon: "Smartphone",
    featuredImage: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Full hardware integration (Sensors, Camera, NFC, GPS)",
      "Adherence to Google Material 3 standards",
      "Optimized battery consumption and background services",
      "Direct Google Play Console publishing support"
    ],
    features: [
      "Kotlin Coroutines and Flow asynchronous architecture",
      "Jetpack Compose declarative modern UI",
      "Retrofit HTTP networking and Room database",
      "Google Pay & Biometric authentication"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 14,
    slug: "seo-services",
    title: "SEO Services",
    subtitle: "Marketing",
    category: "Marketing",
    shortDescription: "Data-backed Search Engine Optimization delivering top Google rankings, organic inbound leads, and technical crawl health.",
    fullDescription: "Dominate search results with white-hat SEO strategies covering comprehensive keyword analysis, on-page optimization, backlink acquisition, and Core Web Vitals remediation.",
    icon: "TrendingUp",
    featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Sustainable organic customer acquisition without ad costs",
      "Top keyword rankings across Google, Bing, and local search",
      "Higher conversion rates from high-intent search traffic",
      "Comprehensive monthly ranking and traffic reports"
    ],
    features: [
      "Technical SEO audits & schema markup implementation",
      "High-authority editorial link building",
      "Competitor keyword gap analysis",
      "Google Search Console & GA4 tracking"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 15,
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    subtitle: "Marketing",
    category: "Marketing",
    shortDescription: "Strategic social media brand positioning, viral creative campaigns, paid social advertising, and audience engagement across Meta, LinkedIn, and Instagram.",
    fullDescription: "Grow an engaged digital community and drive verified client inquiries with precision-targeted social media marketing strategies.",
    icon: "TrendingUp",
    featuredImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Multi-channel brand awareness and thought leadership",
      "Laser-targeted demographics and retargeting funnels",
      "Predictable cost-per-lead (CPL) through paid campaigns",
      "Continuous creative iteration and A/B testing"
    ],
    features: [
      "Meta Ads (Facebook & Instagram) management",
      "B2B LinkedIn lead generation campaigns",
      "Content calendars and graphic design assets",
      "Influencer collaboration and outreach"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 16,
    slug: "laravel-development",
    title: "Laravel Development",
    subtitle: "Web",
    category: "Web",
    shortDescription: "Enterprise web solutions, CRM portals, and scalable backends built with modern Laravel 11, PHP 8, and MySQL.",
    fullDescription: "Aarnik Technology builds secure, maintainable web applications and API backends with Laravel's expressive syntax, Eloquent ORM, and queue workers.",
    icon: "Layers",
    featuredImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Rapid time-to-market with Laravel ecosystem",
      "Robust security against SQL injection, XSS, and CSRF",
      "Effortless database migrations and schema management",
      "Seamless integration with payment gateways and webhooks"
    ],
    features: [
      "Laravel Livewire and Inertia.js full-stack systems",
      "RESTful API architectures with Laravel Sanctum",
      "Asynchronous queue processing with Horizon",
      "Multi-tenant SaaS architectures"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 17,
    slug: "python-development",
    title: "Python Development",
    subtitle: "Web",
    category: "Web",
    shortDescription: "Robust Python backends, machine learning pipelines, FastAPI microservices, and automated web scrapers.",
    fullDescription: "Leverage Python's unmatched versatility for enterprise backends with Django and FastAPI, as well as AI/ML integrations and data processing workflows.",
    icon: "Code",
    featuredImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "High developer productivity and clean codebase",
      "Native compatibility with state-of-the-art AI/ML models",
      "Ultra-fast asynchronous endpoints with FastAPI",
      "Extensive ecosystem of data engineering libraries"
    ],
    features: [
      "FastAPI & Django REST Framework development",
      "Automated web data scrapers and ETL pipelines",
      "Pandas & NumPy data manipulation engines",
      "OpenAI & HuggingFace model integrations"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 18,
    slug: "ios-app-development",
    title: "iOS App Development",
    subtitle: "Mobile",
    category: "Mobile",
    shortDescription: "Premium native iOS applications crafted for iPhone and iPad using Swift, SwiftUI, and Apple Human Interface Guidelines.",
    fullDescription: "Create extraordinary native Apple experiences with clean SwiftUI code, Combine reactive pipelines, CoreData persistence, and Apple Pay integrations.",
    icon: "Smartphone",
    featuredImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Uncompromising fluid performance and Apple HIG compliance",
      "Strict biometric security via FaceID and TouchID",
      "Seamless integration with iOS ecosystem (WidgetKit, Push)",
      "Accelerated App Store review and approval"
    ],
    features: [
      "Swift 5.10 & SwiftUI declarative interface development",
      "Combine reactive programming & Swift Concurrency",
      "In-App Purchases with StoreKit 2",
      "CoreData & CloudKit synchronized storage"
    ],
    order: 0,
    isPublished: true,
  },
  {
    id: 19,
    slug: "custom-development",
    title: "Custom Development",
    subtitle: "Web",
    category: "Web",
    shortDescription: "Tailor-made software engineering, proprietary business logic engines, and custom platform architectures for complex business workflows.",
    fullDescription: "When standard software doesn't fit, Aarnik Technology develops completely bespoke digital solutions from the ground up to match your operational specifications.",
    icon: "Layers",
    featuredImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "100% custom-fit to unique operational processes",
      "Full intellectual property ownership without licensing fees",
      "Limitless scalability designed for your roadmap",
      "Dedicated technical support team"
    ],
    features: [
      "Enterprise ERP and CRM solutions",
      "Custom billing and automated invoicing engines",
      "Supply chain and inventory tracking portals",
      "Legacy platform migration and modern refactoring"
    ],
    order: 0,
    isPublished: true,
  },
];

export const technologiesInitial: TechnologyData[] = [
  { id: 1, name: "React.js", category: "Frontend", icon: "Code2", description: "Modern dynamic user interfaces", order: 1, isFeatured: true },
  { id: 2, name: "Next.js", category: "Frontend", icon: "Boxes", description: "Full-stack React framework with SSR", order: 2, isFeatured: true },
  { id: 3, name: "Node.js", category: "Backend", icon: "Server", description: "High-throughput asynchronous backends", order: 3, isFeatured: true },
  { id: 4, name: "PHP", category: "Backend", icon: "FileCode", description: "Reliable web backends and CMS", order: 4, isFeatured: true },
  { id: 5, name: "Laravel", category: "Backend", icon: "Cpu", description: "Elegant MVC framework for PHP", order: 5, isFeatured: true },
  { id: 6, name: "Python", category: "Backend", icon: "Terminal", description: "Data engineering, AI, and APIs", order: 6, isFeatured: true },
  { id: 7, name: "Flutter", category: "Mobile", icon: "Smartphone", description: "Beautiful native apps from single codebase", order: 7, isFeatured: true },
  { id: 8, name: "Android", category: "Mobile", icon: "SmartphoneNfc", description: "Native Android applications (Kotlin/Java)", order: 8, isFeatured: true },
  { id: 9, name: "iOS", category: "Mobile", icon: "Apple", description: "Native iOS solutions with Swift", order: 9, isFeatured: true },
  { id: 10, name: "MySQL", category: "Database", icon: "Database", description: "Enterprise relational database management", order: 10, isFeatured: true },
  { id: 11, name: "MongoDB", category: "Database", icon: "FolderGit2", description: "Flexible document-based NoSQL database", order: 11, isFeatured: true },
  { id: 12, name: "AWS", category: "Cloud & DevOps", icon: "Cloud", description: "Scalable cloud infrastructure & Lambda", order: 12, isFeatured: true },
  { id: 13, name: "Firebase", category: "Cloud & DevOps", icon: "Zap", description: "Realtime databases and push alerts", order: 13, isFeatured: true },
  { id: 14, name: "HTML5", category: "Frontend", icon: "Layout", description: "Modern semantic markup standard", order: 14, isFeatured: true },
  { id: 15, name: "CSS3", category: "Frontend", icon: "Sparkles", description: "Styling and smooth visual layouts", order: 15, isFeatured: true },
  { id: 16, name: "Tailwind CSS", category: "Frontend", icon: "Wind", description: "Utility-first design system", order: 16, isFeatured: true },
];

export const projectCategoriesInitial = [
  { id: 1, name: "Web Applications", slug: "web-applications" },
  { id: 2, name: "Mobile Apps", slug: "mobile-apps" },
  { id: 3, name: "Custom Software", slug: "custom-software" },
  { id: 4, name: "E-Commerce", slug: "ecommerce" },
];

export const projectsInitial: ProjectData[] = [
  {
    id: 1,
    slug: "enterprise-fleet-management-system",
    title: "Enterprise Fleet & Driver Management System",
    category: projectCategoriesInitial[2],
    shortDescription: "A comprehensive IoT-enabled fleet tracking, route optimization, and driver performance platform for logistics operators.",
    fullDescription: "Aarnik Technology engineered a real-time fleet analytics and logistics management platform. It combines telematics GPS telemetry, automated maintenance alerts, fuel usage diagnostics, and driver shift scheduling in a centralized dashboard.",
    clientName: "TransLogix Logistics Ltd.",
    duration: "4 Months",
    liveUrl: "https://fleet.aarniktechnology.com",
    githubUrl: null,
    thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    technologies: ["React.js", "Node.js", "MySQL", "Socket.io", "AWS IoT"],
    isFeatured: true,
    order: 1,
  },
  {
    id: 2,
    slug: "omnichannel-retail-ecommerce-hub",
    title: "Omnichannel Retail E-Commerce Platform",
    category: projectCategoriesInitial[3],
    shortDescription: "High-conversion D2C fashion & apparel storefront with integrated payment gateway and automated warehouse fulfillment.",
    fullDescription: "Built for an emerging Indian lifestyle brand, this multi-vendor marketplace handles 50,000+ monthly active shoppers with sub-second page loads, live inventory synchronization across offline stores, and automated WhatsApp order notifications.",
    clientName: "Aura Trends India",
    duration: "3.5 Months",
    liveUrl: "https://auratrends.example.com",
    githubUrl: null,
    thumbnail: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Next.js", "Laravel", "MySQL", "Razorpay", "Tailwind CSS"],
    isFeatured: true,
    order: 2,
  },
  {
    id: 3,
    slug: "healthcare-patient-teleconsultation-app",
    title: "Healthcare Teleconsultation & Patient App",
    category: projectCategoriesInitial[1],
    shortDescription: "HIPAA-compliant mobile application connecting patients with specialized clinicians for HD video consultations and digital prescriptions.",
    fullDescription: "A cross-platform Flutter application for iOS and Android featuring encrypted peer-to-peer WebRTC video consultations, automated appointment booking, digital EHR record management, and medicine delivery integration.",
    clientName: "CarePlus Health Network",
    duration: "5 Months",
    liveUrl: "https://careplus.example.com",
    githubUrl: null,
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Flutter", "Node.js", "WebRTC", "Firebase", "MongoDB"],
    isFeatured: true,
    order: 3,
  },
  {
    id: 4,
    slug: "fintech-investment-portfolio-tracker",
    title: "Fintech Portfolio & Wealth Analytics Portal",
    category: projectCategoriesInitial[0],
    shortDescription: "Institutional-grade wealth management web application tracking mutual funds, equities, and real-time market data.",
    fullDescription: "A sleek financial portal engineered for wealth advisors and individual investors. Features real-time stock ticker integration, automated capital gains tax calculators, portfolio rebalancing alerts, and automated PDF statement generation.",
    clientName: "Apex Capital Advisory",
    duration: "4.5 Months",
    liveUrl: "https://apexcapital.example.com",
    githubUrl: null,
    thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Next.js", "TypeScript", "Python", "MySQL", "Chart.js"],
    isFeatured: true,
    order: 4,
  },
  {
    id: 5,
    slug: "smart-restaurant-pos-and-kitchen-display",
    title: "Smart Restaurant POS & Cloud Kitchen System",
    category: projectCategoriesInitial[2],
    shortDescription: "Touchscreen cloud POS system with QR table ordering, kitchen display system (KDS), and inventory replenishment.",
    fullDescription: "Developed for multi-outlet restaurant chains across Ahmedabad, this solution synchronizes in-dining table orders, online Swiggy/Zomato integrations, and central warehouse raw material inventory with offline sync support.",
    clientName: "Spice Symphony Hospitality",
    duration: "3 Months",
    liveUrl: "https://spicesymphony.example.com",
    githubUrl: null,
    thumbnail: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    technologies: ["React.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    isFeatured: false,
    order: 5,
  },
  {
    id: 6,
    slug: "edtech-interactive-learning-platform",
    title: "EdTech Interactive Learning Management Portal",
    category: projectCategoriesInitial[0],
    shortDescription: "Virtual learning environment featuring live webinar classes, interactive coding sandboxes, and automated certification.",
    fullDescription: "An online learning portal empowering educational institutes to deliver high-quality video lectures, conduct timed assessments with anti-cheating webcam verification, and distribute verified cryptographic certificates.",
    clientName: "TechEdu Global",
    duration: "4 Months",
    liveUrl: "https://techedu.example.com",
    githubUrl: null,
    thumbnail: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Next.js", "PHP", "MySQL", "AWS S3", "Tailwind CSS"],
    isFeatured: true,
    order: 6,
  },
];

export const testimonialsInitial: TestimonialData[] = [
  {
    id: 1,
    clientName: "Deep Bagadiya",
    designation: "Founder & Product Lead",
    companyName: "Innovate Digital Solutions",
    rating: 5,
    review: "I had a wonderful experience with Aarnik Technology. The development team gave me amazing ideas to improve my product and design. Their quick response and query solving techniques helped me build my product within the exact given timeline.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    isPublished: true,
    order: 1,
  },
  {
    id: 2,
    clientName: "Saras",
    designation: "Marketing Director",
    companyName: "Apex Global Ventures",
    rating: 5,
    review: "Our company needed a perfect brand awareness program and custom web presence to sell our product in the market. We found Aarnik Technology best in technical execution and digital strategy. Their designing, content, and tech expertise helped us expand widely in India.",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    isPublished: true,
    order: 2,
  },
  {
    id: 3,
    clientName: "Rajesh Patel",
    designation: "Operations Head",
    companyName: "Gujarat Logistics Hub",
    rating: 5,
    review: "The custom software created by Aarnik Technology transformed our logistics operations. Real-time updates and an intuitive UI cut our daily paperwork by 70%. Their post-launch maintenance team is exceptional and always available.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    isPublished: true,
    order: 3,
  },
];

export const blogCategoriesInitial = [
  { id: 1, name: "Web Development", slug: "web-development" },
  { id: 2, name: "Mobile Architecture", slug: "mobile-architecture" },
  { id: 3, name: "UI/UX & Design", slug: "ui-ux-design" },
  { id: 4, name: "Digital Strategy", slug: "digital-strategy" },
];

export const blogPostsInitial: BlogPostData[] = [
  {
    id: 1,
    slug: "why-nextjs-is-the-premier-choice-for-enterprise-web-development",
    title: "Why Next.js is the Premier Choice for Modern Enterprise Web Applications",
    category: blogCategoriesInitial[0],
    authorName: "Aarnik Tech Team",
    authorRole: "Senior Solutions Architect",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    excerpt: "Discover how Next.js App Router, Server Components, and edge rendering enable lightning-fast page speeds, flawless SEO, and developer productivity.",
    content: `
# Why Next.js is the Premier Choice for Modern Enterprise Web Applications

In today's hyper-competitive digital economy, every millisecond of latency translates directly into lost revenue, decreased conversions, and lower search rankings. For corporate websites and enterprise portals, choosing the right frontend architectural framework is one of the most critical decisions an engineering team makes.

## The Evolution of React Frameworks

While traditional single-page applications (SPAs) revolutionized frontend interactivity, they frequently suffered from heavy initial JavaScript bundles, subpar Core Web Vitals, and indexing obstacles for search engine crawlers.

Next.js addresses these challenges decisively through its hybrid rendering capabilities:
- **Server-Side Rendering (SSR)** for dynamic real-time data delivery
- **Static Site Generation (SSG)** for unmatched CDN cache performance
- **Incremental Static Regeneration (ISR)** to update pages in the background without rebuilds
- **React Server Components (RSC)** to drastically minimize client-side JavaScript payloads

## Why Aarnik Technology Chooses Next.js

At Aarnik Technology, our engineering standard emphasizes architectural durability, rock-solid security, and stellar user experiences. Next.js delivers on all three fronts by offering:

1. **Zero-Configuration TypeScript Support**: Ensuring type safety across server actions and component boundaries.
2. **Automatic Image and Font Optimization**: Ensuring images load in next-gen formats (AVIF/WebP) with automatic responsive srcsets.
3. **Enterprise Edge Middleware**: Enabling seamless localization, A/B testing, and authentication at the network edge.

When combined with Tailwind CSS and modern MySQL databases via Prisma, Next.js provides the ultimate modern stack for enterprise web development.
    `,
    featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    readTime: "6 min read",
    isPublished: true,
    publishedAt: "2026-10-15",
  },
  {
    id: 2,
    slug: "flutter-vs-native-mobile-development-in-2026",
    title: "Flutter vs. Native Mobile Development: How to Choose for Your Next Startup",
    category: blogCategoriesInitial[1],
    authorName: "Aarnik Mobile Division",
    authorRole: "Lead Mobile Architect",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    excerpt: "A deep dive comparing cross-platform Flutter development with pure native iOS and Android engineering in terms of budget, speed to market, and performance.",
    content: `
# Flutter vs. Native Mobile Development: Choosing the Right Path

Building a mobile application requires balancing development velocity, budget, and platform-specific capabilities. Founders and CTOs frequently ask: Should we build separate native apps for iOS (Swift) and Android (Kotlin), or choose a unified cross-platform framework like Google Flutter?

## The Case for Flutter

Flutter has matured into one of the most powerful cross-platform UI toolkits globally. Powered by the Dart programming language and the Skia/Impeller rendering engines, Flutter draws every pixel directly to the screen canvas:

- **Single Codebase**: Write once, deploy seamlessly to iOS, Android, Web, and Desktop.
- **Predictable 60/120 FPS Performance**: Smooth physics, rich micro-interactions, and consistent styling across OS versions.
- **50% Cost and Time Savings**: Simultaneous feature launches without doubling the development team.

## When Native Development Remains King

Despite Flutter's immense advantages, pure native development continues to shine for:
- Heavy AR/VR or computer vision applications
- Deep low-level Bluetooth hardware integrations
- Platform-first design paradigms strictly following Apple HIG or Material 3

At Aarnik Technology, we assess your long-term product roadmap to recommend the exact stack that delivers maximum ROI.
    `,
    featuredImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    readTime: "5 min read",
    isPublished: true,
    publishedAt: "2026-10-22",
  },
  {
    id: 3,
    slug: "building-secure-scalable-custom-software-architectures",
    title: "Key Principles for Building Secure and Scalable Custom Software Systems",
    category: blogCategoriesInitial[0],
    authorName: "Aarnik Security Team",
    authorRole: "Cybersecurity & DevOps Lead",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    excerpt: "Explore essential security safeguards, relational database indexing, and microservices patterns required for high-concurrency systems.",
    content: `
# Building Secure and Scalable Custom Software Systems

As organizations scale their digital operations, architectural debt and security oversights can become existential liabilities. Modern enterprise software must be engineered with defense-in-depth principles and scalable database layers.

## Foundational Engineering Tenets

1. **Strict Input Sanitization & Validation**: Utilizing Zod schemas to guarantee data integrity across client and server boundaries.
2. **Relational Database Indexing**: Designing proper composite indexes in MySQL to preserve sub-10ms query execution times even with millions of records.
3. **Stateless Authentication**: Implementing cryptographic JWT or session-based cookies paired with role-based authorization gates.
4. **Automated Audit Logs**: Ensuring every mission-critical operation is immutably logged for regulatory and compliance requirements.

Aarnik Technology builds every custom software solution around these foundational pillars to guarantee longevity and operational peace of mind.
    `,
    featuredImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    readTime: "7 min read",
    isPublished: true,
    publishedAt: "2026-10-28",
  },
];

export const jobOpeningsInitial: JobOpeningData[] = [
  {
    id: 1,
    slug: "full-stack-nextjs-developer",
    title: "Full Stack Next.js / TypeScript Developer",
    department: "Engineering",
    location: "Ahmedabad, Gujarat (On-site / Hybrid)",
    type: "Full-Time",
    experienceLevel: "2 - 4 Years",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    description: "We are seeking a talented Full Stack Developer proficient in Next.js, React, Node.js, and relational databases to engineer premium web applications for our global clients.",
    requirements: [
      "2+ years of hands-on experience building production Next.js & React applications",
      "Solid mastery of TypeScript, Tailwind CSS, and REST/GraphQL APIs",
      "Experience with relational databases (MySQL/PostgreSQL) and ORMs like Prisma",
      "Familiarity with Git, CI/CD pipelines, and cloud hosting (Vercel, AWS)",
      "Strong problem-solving attitude and attention to visual detail"
    ],
    responsibilities: [
      "Develop responsive, accessible, high-performance web applications",
      "Collaborate with UI/UX designers to translate Figma layouts into pixel-perfect code",
      "Design database schemas, server actions, and secure API endpoints",
      "Write maintainable, modular, and well-documented clean code"
    ],
    benefits: [
      "Competitive salary packages with performance bonuses",
      "Flexible hybrid working options",
      "Opportunities to work on diverse international projects",
      "Continuous learning budget and tech certifications"
    ],
    isActive: true,
  },
  {
    id: 2,
    slug: "flutter-mobile-app-developer",
    title: "Senior Flutter Mobile Application Developer",
    department: "Mobile Division",
    location: "Ahmedabad, Gujarat (On-site / Hybrid)",
    type: "Full-Time",
    experienceLevel: "3 - 5 Years",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
    description: "Lead mobile app initiatives across iOS and Android utilizing Flutter, state management (BLoC/Provider), and cloud integrations.",
    requirements: [
      "3+ years developing commercial mobile applications using Flutter & Dart",
      "Proficient in state management patterns (BLoC, Riverpod, or Provider)",
      "Deep understanding of mobile lifecycle, offline caching, and native platform channels",
      "Successful track record of publishing apps on Google Play Store and Apple App Store"
    ],
    responsibilities: [
      "Architect and maintain scalable mobile client applications",
      "Implement smooth 60fps animations, push notifications, and payment SDKs",
      "Conduct code reviews and mentor junior mobile engineers"
    ],
    benefits: [
      "Top-tier compensation and medical insurance",
      "Collaborative and vibrant work culture",
      "Modern development workstations and test devices"
    ],
    isActive: true,
  },
  {
    id: 3,
    slug: "ui-ux-product-designer",
    title: "UI/UX Product Designer",
    department: "Design",
    location: "Ahmedabad, Gujarat (On-site)",
    type: "Full-Time",
    experienceLevel: "2 - 4 Years",
    image: "https://images.unsplash.com/photo-1581291518655-9523c93269c4?auto=format&fit=crop&w=800&q=80",
    description: "Design intuitive user journeys, wireframes, high-fidelity prototypes, and comprehensive design systems for web and mobile platforms.",
    requirements: [
      "Proven UI/UX design portfolio showcasing web and mobile products",
      "Expert knowledge of Figma, Auto-Layout, Components, and Prototyping",
      "Understanding of modern design systems, typography, and color theory",
      "Basic understanding of frontend implementation constraints"
    ],
    responsibilities: [
      "Conduct user research and translate business requirements into interactive prototypes",
      "Create scalable design systems, iconography, and asset kits",
      "Work closely with engineering teams during implementation handoffs"
    ],
    benefits: [
      "Creative freedom to shape brand experiences",
      "Mentorship from seasoned design leads",
      "Paid workshops and design conference passes"
    ],
    isActive: true,
  },
  {
    id: 4,
    slug: "graphic-designer",
    title: "Graphic & Brand Visual Designer",
    department: "Creative & Branding",
    location: "Ahmedabad, Gujarat (On-site)",
    type: "Full-Time",
    experienceLevel: "2 - 5 Years",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
    description: "Craft high-impact digital marketing visuals, corporate pitch presentations, social media campaigns, and brand identities.",
    requirements: [
      "Mastery of Adobe Creative Cloud (Photoshop, Illustrator, InDesign)",
      "Strong aesthetic sensibility for typography, layout composition, and branding",
      "Experience creating vector assets, infographics, and promotional banners",
      "Ability to handle multiple fast-turnaround creative sprints"
    ],
    responsibilities: [
      "Design original marketing collateral for enterprise clients and digital campaigns",
      "Develop cohesive brand guidelines, logo variants, and typography scales",
      "Create high-converting social media creatives and display advertising graphics"
    ],
    benefits: [
      "Cutting-edge design workstations with color-calibrated monitors",
      "Creative freedom and exposure to global client brands",
      "Health benefits and performance incentives"
    ],
    isActive: true,
  },
  {
    id: 5,
    slug: "content-writer",
    title: "Technical Content Writer & Copywriter",
    department: "Marketing & Strategy",
    location: "Ahmedabad, Gujarat (Hybrid)",
    type: "Full-Time",
    experienceLevel: "2 - 4 Years",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    description: "Author comprehensive software engineering articles, technical documentation, high-converting landing pages, and B2B case studies.",
    requirements: [
      "Exceptional English written communication and research acumen",
      "Demonstrated ability to write about software, cloud architectures, and web technologies",
      "Deep understanding of SEO keyword integration, meta tags, and readability",
      "Experience drafting whitepapers, client case studies, and email drip copy"
    ],
    responsibilities: [
      "Research and publish in-depth tech blog articles and framework guides",
      "Collaborate with developers to produce developer-friendly documentation",
      "Draft persuasive landing page copy that drives enterprise demo requests"
    ],
    benefits: [
      "Flexible hybrid working schedule",
      "Continuous learning stipend for books and courses",
      "Collaborative and supportive editorial team"
    ],
    isActive: true,
  },
  {
    id: 6,
    slug: "social-media-manager",
    title: "Social Media & Community Growth Manager",
    department: "Digital Marketing",
    location: "Ahmedabad, Gujarat (On-site / Hybrid)",
    type: "Full-Time",
    experienceLevel: "2 - 5 Years",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
    description: "Spearhead corporate social media strategy across LinkedIn, Twitter, Instagram, and YouTube to elevate brand authority.",
    requirements: [
      "Demonstrated track record of growing B2B LinkedIn and social media followings",
      "Proficient in social scheduling tools (Buffer, Hootsuite) and analytics reporting",
      "Solid understanding of viral storytelling, hooks, and content repurposing",
      "Experience collaborating with designers and video editors"
    ],
    responsibilities: [
      "Develop and manage monthly editorial content calendars across all channels",
      "Engage daily with developer communities and industry leaders online",
      "Analyze reach, impressions, and engagement metrics to optimize growth campaigns"
    ],
    benefits: [
      "Leadership opportunity to shape company's public digital footprint",
      "Conference attendance and industry networking events",
      "Performance-based bonuses tied to follower growth and inbound leads"
    ],
    isActive: true,
  },
];

export const internshipCategoriesInitial = [
  { id: 1, name: "Python Internship", slug: "python-internship", description: "Master Python programming, backend scripting, automation & frameworks", icon: "Terminal", isActive: true },
  { id: 2, name: "MERN Stack Internship", slug: "mern-stack-internship", description: "MongoDB, Express.js, React.js & Node.js full stack development", icon: "Layers", isActive: true },
  { id: 3, name: "React.js Internship", slug: "reactjs-internship", description: "Build scalable client-side web apps with React 19, Redux & Tailwind CSS", icon: "Code2", isActive: true },
  { id: 4, name: "Flutter Internship", slug: "flutter-internship", description: "Cross-platform mobile application engineering for Android and iOS", icon: "Smartphone", isActive: true },
  { id: 5, name: "Django Internship", slug: "django-internship", description: "Robust Python web development with Django, ORM & REST APIs", icon: "Server", isActive: true },
  { id: 6, name: "Angular Internship", slug: "angular-internship", description: "Enterprise single-page web app architecture using TypeScript & Angular", icon: "Boxes", isActive: true },
  { id: 7, name: "Node.js Internship", slug: "nodejs-internship", description: "Asynchronous backend engineering, microservices & REST APIs", icon: "Cpu", isActive: true },
  { id: 8, name: "PHP Internship", slug: "php-internship", description: "Modern PHP 8, Laravel framework & relational database engineering", icon: "FileCode", isActive: true },
  { id: 9, name: "Java Internship", slug: "java-internship", description: "Core Java, Spring Boot, microservices architecture & enterprise OOP", icon: "FileCode2", isActive: true },
  { id: 10, name: "UI/UX Design Internship", slug: "ui-ux-design-internship", description: "Human-centered UX research, wireframing & high-fidelity Figma prototypes", icon: "Palette", isActive: true },
  { id: 11, name: "Data Science Internship", slug: "data-science-internship", description: "Data analytics, Pandas, NumPy, statistical modeling & visualization", icon: "Database", isActive: true },
  { id: 12, name: "Machine Learning Internship", slug: "machine-learning-internship", description: "Supervised & unsupervised ML algorithms, Scikit-Learn & neural networks", icon: "Sparkles", isActive: true },
  { id: 13, name: "Web Development Internship", slug: "web-development-internship", description: "Modern responsive web development with HTML5, CSS3, JS & Next.js", icon: "Globe", isActive: true },
  { id: 14, name: "Full Stack Development Internship", slug: "full-stack-development-internship", description: "Complete end-to-end web & mobile product architecture and deployment", icon: "Monitor", isActive: true },
];

export const internshipsInitial = [
  {
    id: 101,
    title: "Python Internship in Ahmedabad",
    slug: "python-internship-in-ahmedabad",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    categoryId: 1,
    category: internshipCategoriesInitial[0],
    shortDescription: "Comprehensive industry-oriented Python internship in Ahmedabad covering Core Python, OOPs, Django web framework, relational database design, and hands-on live client project training with 100% placement support.",
    description: JSON.stringify({
      metaTitle: "Python Internship in Ahmedabad | Live Project Python Training",
      metaDescription: "Join the premier Python Internship in Ahmedabad at Aarnik Technology. Learn Core Python, OOP, Django, MySQL, and REST APIs with live client projects and 100% placement support.",
      metaKeywords: "python internship in ahmedabad, python training ahmedabad, django internship, python live project training, python certification ahmedabad, gtu python project",
      banner: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80",
      thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
      brochure: "https://www.aarniktechnology.com/brochures/python-internship-curriculum.pdf",
      youtubeImage: "https://img.youtube.com/vi/jf4-3x7ybNc/maxresdefault.jpg",
      youtubeLink: "https://youtu.be/jf4-3x7ybNc",
      overview: `Welcome to the most comprehensive and practical Python Internship Program in Ahmedabad by Aarnik Technology.

Python is recognized as the world's fastest-growing and most versatile programming language, dominating web development, data engineering, artificial intelligence, and cloud automation. Our internship program is specifically engineered to bridge the gap between academic theory and enterprise software development standards.

### Who Should Apply?
• Students pursuing BE / B.Tech (Computer Engineering, IT), MCA, MSc IT, BCA, or Diploma.
• Final-year engineering students seeking authorized GTU / University live capstone projects.
• Fresh graduates looking to kickstart high-paying careers as Python Developers, Backend Engineers, and Full-Stack Specialists.

### Program Highlights:
• 100% Practical & Live Project-Driven Learning.
• 1-on-1 Mentorship from Senior Software Engineers with 10+ years of enterprise experience.
• Real-world database architecture with MySQL, PostgreSQL, and SQLite.
• Modern Web Frameworks: In-depth Django MVT Architecture and Flask Microframework.
• Industry-standard Git workflows, Agile sprints, and automated code review processes.
• Flexible training modes available in Classroom (Navrangpura, Ahmedabad) and Hybrid options.`,
      section1Title: "Course Curriculum & Syllabus",
      section1Content: `### Module 1: Python Foundations & Core Fundamentals
• Introduction to Python, Python Interpreter, and Virtual Environments (venv)
• Variables, Dynamic Typing, Operators, and String Manipulation
• Control Flow: If-Else Conditionals, Match-Case, While & For Loops
• Built-in Data Structures: Lists, Tuples, Sets, and Dictionaries with Comprehensions
• Functions: Positional/Keyword Arguments, *args, **kwargs, Lambda functions, and Scope

### Module 2: Object-Oriented Programming (OOPs) in Python
• Classes, Objects, Attributes, and Constructors (__init__)
• Inheritance (Single, Multiple, Multi-level, Hierarchical)
• Polymorphism, Method Overriding, and Operator Overloading
• Encapsulation, Data Hiding, and Public/Private Member conventions
• Abstract Classes, Interfaces, and Magic/Dunder Methods (__str__, __repr__, __len__)

### Module 3: Advanced Python & Error Handling
• Exception Handling: try, except, else, finally blocks and Custom Exceptions
• File I/O: Reading and Writing Text, JSON, and CSV Files
• Regular Expressions (re module) for Data Validation & Pattern Matching
• Functional Programming: map(), filter(), reduce(), and Generators (yield)
• Decorators and Context Managers (with statement)

### Module 4: Relational Database Architecture & MySQL Integration
• Database Design: Tables, Primary Keys, Foreign Keys, Normalization
• MySQL Connectivity with Python (mysql-connector-python / PyMySQL)
• CRUD Operations (Create, Read, Update, Delete) with parameterized queries
• SQL Transactions, Commit, Rollback, and Connection Pooling

### Module 5: Enterprise Web Development with Django Framework
• Django Architecture: Model-View-Template (MVT) Pattern
• Django Settings, Applications, URL Routing, and Static Assets
• Django ORM: Defining Models, Migrations, QuerySets, Relationships (OneToOne, ForeignKey, ManyToMany)
• Django Forms, ModelForms, and Server-Side CSRF Validation
• User Authentication System: Signup, Login, Password Reset, and Role-Based Permissions
• Django Built-in Admin Interface Customization

### Module 6: RESTful API Development (Django REST Framework - DRF)
• Principles of REST Architecture and HTTP Methods (GET, POST, PUT, PATCH, DELETE)
• Serializers and ModelSerializers in DRF
• API Views, ViewSets, and Routers
• Token Authentication, JWT (JSON Web Tokens), and Permissions
• Postman API Testing, Documentation, and Response Status Codes

### Module 7: Version Control, Testing & Cloud Deployment
• Git Fundamentals: Branching, Merging, Resolving Conflicts, and Pull Requests
• GitHub Collaboration: Managing issues, code reviews, and releases
• Unit Testing with unittest and PyTest
• Production Deployment: WSGI/ASGI servers (Gunicorn, Uvicorn), Nginx reverse proxy, and Linux VPS hosting`,
      section2Title: "Live Industry Projects",
      section2Content: `During the internship, every student develops and deploys production-ready software applications:

### 1. Enterprise E-Commerce Platform
A full-stack online shopping marketplace featuring:
• Product catalogs with faceted category search and filtering
• Dynamic shopping cart, wishlist, and session management
• Secure checkout with Razorpay / Stripe payment gateway integration
• Admin dashboard for inventory tracking, order management, and automated sales reporting

### 2. ERP & Inventory Management System
A robust business management suite featuring:
• Role-based access control (Admin, Manager, Staff)
• Stock in/out workflows, vendor tracking, and barcode scanning support
• Automated PDF invoice generation and email receipt notifications
• Multi-branch warehouse analytics with chart visualizations

### 3. AI-Powered Customer Analytics & Microservices
A modern Python microservice featuring:
• Background tasks and asynchronous processing
• REST API endpoints serving customer sentiment and behavioral telemetry
• Clean Docker containerization and continuous integration (CI) workflows

### 4. University / GTU Final Semester Capstone Project
• Complete documentation support, including System Requirement Specification (SRS), Entity-Relationship (ER) Diagrams, Data Flow Diagrams (DFD), and UML class diagrams for university submission.`,
      section3Title: "Certification & Career Support",
      section3Content: `### 1. Authorized Corporate Certificate
Upon completion, you will receive an official, verifiable Internship Experience Letter and Certificate from Aarnik Technology recognizing your technical contributions on live production projects.

### 2. 100% Placement & Career Assistance
• Dedicated HR and placement team providing interview opportunities at leading IT firms across Ahmedabad, Gandhinagar, and pan-India.
• Professional Resume and LinkedIn Profile Optimization highlighting real-world tech stacks.
• Technical Mock Interviews replicating actual hiring rounds of product and service companies.
• Coding challenge evaluations covering Data Structures and Algorithms (DSA) in Python.

### 3. College & University Project Approvals
• Official Internship Joining Letter on Aarnik Technology corporate letterhead for your college/university.
• Bi-weekly progress review sign-offs and Mid-term evaluation approvals.
• Final project completion sign-off and recommendation letters from technical leads.`
    }),
    responsibilities: [
      "Develop real-world web applications and backend APIs using Python and Django.",
      "Architect relational database schemas, write SQL queries, and optimize performance in MySQL.",
      "Collaborate with senior technical leads and mentors in an Agile software development environment.",
      "Conduct code reviews, write automated unit tests, and maintain version-controlled code on GitHub."
    ],
    requirements: [
      "Basic familiarity with programming logic, variables, and problem-solving.",
      "Basic knowledge of HTML, CSS, and web fundamentals is advantageous.",
      "Passion for software development, backend architectures, and enterprise technology.",
      "Willingness to learn, code daily, and collaborate in team environments."
    ],
    eligibility: [
      "BE / B.Tech / BCA / MCA / MSc IT / Diploma engineering students and fresh graduates.",
      "Final-year students seeking 6th/8th semester live industrial project training (GTU & private universities).",
      "Available for 3 to 6 months in Ahmedabad (Navrangpura) or Hybrid."
    ],
    duration: "3 - 6 Months",
    mode: "Hybrid",
    location: "Ahmedabad, Gujarat",
    internshipType: "Paid",
    stipend: "₹10,000 - ₹15,000 / month (Performance-based)",
    availablePositions: 8,
    applicationDeadline: "2026-12-31",
    selectionProcess: [
      "Online / In-person Application Review",
      "Basic Python / Technical Aptitude Screening",
      "Interactive Technical & Mentorship Discussion",
      "Internship Offer Letter & Project Allocation"
    ],
    benefits: [
      "Live client project development experience on enterprise-grade codebases",
      "1-on-1 mentorship by senior engineers with 10+ years industry experience",
      "Authorized Internship Completion Certificate from Aarnik Technology",
      "100% Placement Assistance with resume optimization & mock technical interviews",
      "University / GTU Capstone Project Report guidance and approval"
    ],
    certificateDetails: "Official Verified Experience Certificate & Letter of Recommendation by Aarnik Technology.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-11-04T10:00:00Z",
  },
  {
    id: 1,
    title: "React.js & Next.js Frontend Developer Internship",
    slug: "reactjs-nextjs-frontend-developer-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    categoryId: 3,
    category: internshipCategoriesInitial[2],
    shortDescription: "Work on live enterprise web dashboards, server components, and responsive customer-facing interfaces using React 19, Next.js App Router, and Tailwind CSS.",
    description: `
### Internship Overview
Aarnik Technology is offering a high-impact, hands-on **React.js & Next.js Frontend Developer Internship** at our Ahmedabad engineering facility (with Hybrid flexibility). You will work alongside our senior software engineers, turning interactive Figma prototypes into fast, accessible, and responsive production web applications.

### What You Will Learn & Build
- Modern React 19 architectural principles: Server Components, Client Components, and Actions.
- Performance optimization: Core Web Vitals, code-splitting, image optimization, and caching.
- State management with React Hooks, Zustand, and Context API.
- Integrating RESTful endpoints and real-time WebSockets with MySQL backend systems.
    `,
    responsibilities: [
      "Translate high-fidelity Figma designs into pixel-perfect React & Next.js components",
      "Collaborate with backend engineers to integrate REST APIs and stateful payloads",
      "Write clean, modular, and maintainable TypeScript code with strict type-safety",
      "Ensure cross-browser compatibility and mobile responsiveness across all devices",
      "Participate in daily agile standups, sprint reviews, and pair-programming sessions"
    ],
    requirements: [
      "Strong foundational grasp of JavaScript (ES6+), HTML5, and CSS3",
      "Hands-on familiarity with React.js basics: Components, Props, State, and Hooks",
      "Understanding of Git version control (branches, commits, pull requests)",
      "Eagerness to learn Next.js App Router, Tailwind CSS, and TypeScript",
      "Strong analytical mindset and attention to visual detail"
    ],
    eligibility: [
      "B.Tech / B.E. (Computer Science, IT), BCA, MCA, or related tech degree",
      "Final year students, recent graduates, or passionate self-taught developers",
      "Available for a minimum duration of 3 to 6 months"
    ],
    duration: "3 Months",
    mode: "Hybrid",
    location: "Ahmedabad, Gujarat (Hybrid)",
    internshipType: "Paid",
    stipend: "₹8,000 - ₹12,000 / month",
    availablePositions: 5,
    applicationDeadline: "2026-12-15",
    selectionProcess: [
      "Online Technical Screening & Portfolio Review",
      "Short Coding Assessment / Component Challenge",
      "Technical Video / In-Person Interview with Tech Lead",
      "Offer Letter & Onboarding"
    ],
    benefits: [
      "Live Industry Project Experience on Enterprise Software",
      "Mentorship from Senior Solutions Architects",
      "Authorized Internship Completion Certificate",
      "Letter of Recommendation (LOR) for top performers",
      "Pre-Placement Offer (PPO) opportunity for full-time employment"
    ],
    certificateDetails: "Official Verified Internship Experience Certificate with Project Verification ID issued by Aarnik Technology.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-25T10:00:00Z",
  },
  {
    id: 2,
    title: "Flutter Cross-Platform Mobile App Development Internship",
    slug: "flutter-cross-platform-mobile-app-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    categoryId: 4,
    category: internshipCategoriesInitial[3],
    shortDescription: "Build smooth 60fps native iOS and Android mobile apps from a single codebase using Flutter, Dart, BLoC state management, and Firebase.",
    description: `
### Internship Overview
Join our mobile division to develop high-performance iOS and Android applications. As a Flutter intern at Aarnik Technology, you will engineer native-feeling UI components, implement offline caching, integrate camera/location hardware APIs, and publish builds to real test devices.

### What You Will Build
- Complete commercial mobile applications with smooth transitions and micro-interactions.
- State management implementations utilizing BLoC and Provider.
- Push notifications, biometric login, and secure payment gateway integrations.
    `,
    responsibilities: [
      "Develop responsive mobile UI widgets adhering to Material 3 and iOS Cupertino guidelines",
      "Implement robust state management using BLoC or Riverpod",
      "Integrate cloud backends via Firebase and custom RESTful APIs",
      "Perform cross-device testing on Android and iOS hardware",
      "Debug platform-specific anomalies and profile rendering performance"
    ],
    requirements: [
      "Basic understanding of Dart programming language and Object-Oriented Programming (OOP)",
      "Experience with Flutter widgets, layouts, and stateful vs stateless concepts",
      "Familiarity with consuming JSON APIs using HTTP / Dio packages",
      "Basic experience using Android Studio or VS Code for mobile debugging"
    ],
    eligibility: [
      "Students pursuing B.E., B.Tech, MCA, MSc IT, or BCA",
      "Candidates looking for final-semester mandatory academic internship",
      "Prior academic or personal Flutter project in GitHub portfolio"
    ],
    duration: "6 Months",
    mode: "Offline",
    location: "Ahmedabad, Gujarat",
    internshipType: "Paid",
    stipend: "₹10,000 - ₹15,000 / month",
    availablePositions: 4,
    applicationDeadline: "2026-12-20",
    selectionProcess: [
      "Profile & GitHub Review",
      "Practical Mobile UI Task",
      "Technical Discussion with Mobile Lead",
      "Final Selection"
    ],
    benefits: [
      "Deploy commercial applications to Google Play Store & Apple TestFlight",
      "Direct 1-on-1 mentorship from senior Flutter leads",
      "Modern development workstations and test mobile devices provided",
      "Pre-Placement Offer (PPO) upon successful completion"
    ],
    certificateDetails: "Industry-accredited Mobile Engineering Internship Certificate by Aarnik Technology.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-26T10:00:00Z",
  },
  {
    id: 3,
    title: "Python & Django Backend Engineering Internship",
    slug: "python-django-backend-engineering-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    categoryId: 5,
    category: internshipCategoriesInitial[4],
    shortDescription: "Master Python backend development, Django REST Framework (DRF), relational database modeling in MySQL, and secure authentication.",
    description: `
### Internship Overview
Step into the world of scalable backend systems. You will engineer database models, write optimized SQL queries, create RESTful API endpoints, implement JWT authorization, and work with Celery background task workers.

### Core Tech Covered
- Python 3.12+, Django & Django REST Framework (DRF).
- Relational schema architecture with MySQL / PostgreSQL.
- API testing with Postman and automated unit testing in PyTest.
- Docker containers and cloud deployment fundamentals.
    `,
    responsibilities: [
      "Design clean relational models and migrations for enterprise database schemas",
      "Develop secure, well-documented REST APIs using Django REST Framework",
      "Implement role-based authorization (RBAC) and data sanitization",
      "Write automated unit tests to verify API response status codes and schema integrity",
      "Work closely with frontend engineers to debug payload integration issues"
    ],
    requirements: [
      "Proficient in Python core syntax: data structures, OOP, decorators, and file I/O",
      "Familiarity with Django MVT architecture or web backend fundamentals",
      "Basic understanding of SQL queries: SELECT, JOIN, GROUP BY, and indexing",
      "Experience with Git version control"
    ],
    eligibility: [
      "Graduating or recently graduated students in Computer Engineering, IT, or MCA",
      "Availability for 3 or 6 months internship duration"
    ],
    duration: "3 Months",
    mode: "Hybrid",
    location: "Ahmedabad, Gujarat",
    internshipType: "Paid",
    stipend: "₹8,000 - ₹12,000 / month",
    availablePositions: 3,
    applicationDeadline: "2026-12-10",
    selectionProcess: [
      "Resume & Code Assessment",
      "Python Problem Solving Interview",
      "System Architecture Basics Discussion"
    ],
    benefits: [
      "Hands-on experience with production MySQL databases handling millions of rows",
      "Official certificate & LinkedIn recommendation from our Engineering Director",
      "PPO consideration for Full-Time Junior Backend Developer role"
    ],
    certificateDetails: "Backend Software Engineering Internship Certificate with verification QR code.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-27T10:00:00Z",
  },
  {
    id: 4,
    title: "MERN Stack Full Stack Development Internship",
    slug: "mern-stack-full-stack-development-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    categoryId: 2,
    category: internshipCategoriesInitial[1],
    shortDescription: "End-to-end full stack web engineering covering MongoDB, Express.js, React.js, Node.js, and real-time socket communication.",
    description: `
### Internship Overview
Become a versatile full-stack software engineer. This comprehensive internship covers both client-side UI development in React and server-side logic in Node.js & Express, bridging the gap between design and scalable server infrastructure.

### Projects You Will Work On
- High-traffic SaaS web portals with subscription billing integration.
- Real-time chat & collaboration systems powered by WebSockets.
- Centralized administration dashboards with data visualization charts.
    `,
    responsibilities: [
      "Build dynamic React user interfaces connected to Express.js REST APIs",
      "Implement secure JWT user authentication and password hashing with bcrypt",
      "Design document schemas in MongoDB and relational tables in MySQL",
      "Deploy full-stack applications to cloud platforms like Vercel and AWS",
      "Collaborate with agile team members across weekly sprint cycles"
    ],
    requirements: [
      "Solid foundation in modern JavaScript (ES6+), async/await, and Promises",
      "Hands-on practice building simple apps using React and Node.js",
      "Familiarity with NPM, Express routing, and MongoDB or SQL basics",
      "Good communication skills and proactive problem-solving mindset"
    ],
    eligibility: [
      "B.Tech / B.E. / MCA / BCA students or career transitioners with coding projects",
      "Available for 3 to 6 months full-time / hybrid engagement"
    ],
    duration: "6 Months",
    mode: "Hybrid",
    location: "Ahmedabad, Gujarat",
    internshipType: "Paid",
    stipend: "₹10,000 - ₹14,000 / month",
    availablePositions: 6,
    applicationDeadline: "2026-12-25",
    selectionProcess: [
      "Application Screening",
      "Full-Stack Coding Assignment (Mini App)",
      "Technical Review & Interview"
    ],
    benefits: [
      "Real-world enterprise codebase contribution experience",
      "Weekly code review feedback from seasoned tech leads",
      "Verified Certificate of Completion & Employment Assistance"
    ],
    certificateDetails: "Full Stack Web Engineering Credential issued by Aarnik Technology.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-27T12:00:00Z",
  },
  {
    id: 5,
    title: "UI/UX Product Design & Figma Prototyping Internship",
    slug: "ui-ux-product-design-figma-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80",
    categoryId: 10,
    category: internshipCategoriesInitial[9],
    shortDescription: "Conduct user research, design wireframes, build responsive Figma design systems, and craft micro-animations for enterprise applications.",
    description: `
### Internship Overview
Passionate about human-centered product design? As a UI/UX intern, you will collaborate with product managers, developers, and founders to craft intuitive, accessible, and aesthetically pleasing digital experiences for web and mobile apps.

### Core Experience
- User journey mapping, persona definition, and information architecture.
- Advanced Figma: Auto-Layout, Components, Variants, and Interactive Prototyping.
- Design-to-code handoffs following WCAG accessibility guidelines.
    `,
    responsibilities: [
      "Create low-fidelity wireframes and high-fidelity interactive Figma prototypes",
      "Build and maintain reusable UI design systems, token kits, and iconography",
      "Conduct usability tests and iterate designs based on real user feedback",
      "Collaborate directly with developers to ensure pixel-perfect CSS execution"
    ],
    requirements: [
      "Proficient in Figma (Auto-layout, Components, Smart Animate)",
      "Understanding of typography, color harmony, visual hierarchy, and spacing",
      "Strong portfolio demonstrating web or mobile UI/UX design case studies",
      "Basic familiarity with HTML/CSS design constraints is a plus"
    ],
    eligibility: [
      "Design students (B.Des, M.Des), engineering graduates, or self-taught UI/UX designers",
      "Portfolio with at least 2 detailed design case studies"
    ],
    duration: "3 Months",
    mode: "Online",
    location: "Remote / Ahmedabad",
    internshipType: "Paid",
    stipend: "₹8,000 - ₹12,000 / month",
    availablePositions: 2,
    applicationDeadline: "2026-12-18",
    selectionProcess: [
      "Portfolio Review & Design Walkthrough",
      "Design Thinking Challenge / Quick Wireframe Task",
      "Culture Fit & Offer Discussion"
    ],
    benefits: [
      "Have your designs built and shipped to thousands of real enterprise users",
      "1-on-1 mentorship from seasoned Lead Product Designers",
      "Endorsement on Behance, Dribbble, and LinkedIn"
    ],
    certificateDetails: "Professional UI/UX Product Design Certificate from Aarnik Technology.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-28T10:00:00Z",
  },
  {
    id: 6,
    title: "PHP & Laravel Web Systems Development Internship",
    slug: "php-laravel-web-systems-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1599507593499-a3f7f7d97667?auto=format&fit=crop&w=1200&q=80",
    categoryId: 8,
    category: internshipCategoriesInitial[7],
    shortDescription: "Build robust enterprise ERP systems, relational database models, and web applications utilizing PHP 8, Laravel, and MySQL.",
    description: `
### Internship Overview
Master the enterprise PHP ecosystem. In this internship, you will architect secure database schemas, write Eloquent ORM queries, manage background queues, and engineer robust web portals.
    `,
    responsibilities: [
      "Develop modular web applications using Laravel 11 and Blade / Vue components",
      "Design normalized relational database schemas in MySQL",
      "Integrate payment gateways (Razorpay, Stripe) and third-party APIs",
      "Troubleshoot SQL performance bottlenecks and implement query indexing"
    ],
    requirements: [
      "Good understanding of PHP OOP principles and MVC architectural patterns",
      "Familiarity with Laravel fundamentals (Routing, Controllers, Eloquent, Migrations)",
      "Basic SQL proficiency (MySQL/MariaDB)"
    ],
    eligibility: [
      "Students pursuing IT, Computer Engineering, BCA, or MCA",
      "Available for 3 to 6 months internship"
    ],
    duration: "3 Months",
    mode: "Offline",
    location: "Ahmedabad, Gujarat",
    internshipType: "Paid",
    stipend: "₹7,500 - ₹11,000 / month",
    availablePositions: 4,
    applicationDeadline: "2026-12-22",
    selectionProcess: [
      "Resume Screening",
      "Basic PHP/SQL MCQ & Coding Test",
      "Personal Interview"
    ],
    benefits: [
      "Work on live commercial software systems",
      "Guidance from senior Laravel architects",
      "Certificate of Internship & Potential Full-Time Conversion"
    ],
    certificateDetails: "Enterprise PHP & Laravel Development Certificate from Aarnik Technology.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-28T14:00:00Z",
  },
  {
    id: 7,
    title: "Data Science & Machine Learning Internship",
    slug: "data-science-machine-learning-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    categoryId: 11,
    category: internshipCategoriesInitial[10],
    shortDescription: "Analyze datasets, build predictive machine learning models, and engineer data pipelines using Python, Pandas, Scikit-Learn, and SQL.",
    description: `
### Internship Overview
Delve into data engineering and applied machine learning. Work with structured business datasets to perform exploratory data analysis, train predictive models, evaluate precision/recall metrics, and deploy models as REST API endpoints.
    `,
    responsibilities: [
      "Clean, normalize, and preprocess raw relational and time-series data",
      "Build and evaluate regression, classification, and clustering models",
      "Create interactive data visualization dashboards using Matplotlib and Seaborn",
      "Deploy trained models using FastAPI or Flask for production inferences"
    ],
    requirements: [
      "Strong Python programming and mathematical/statistical foundations",
      "Experience with Pandas, NumPy, and Scikit-Learn in Jupyter notebooks",
      "Familiarity with SQL data extraction queries"
    ],
    eligibility: [
      "B.Tech/M.Tech, BCA/MCA, MSc Statistics, or Data Science students",
      "Available for 3 to 6 months"
    ],
    duration: "6 Months",
    mode: "Hybrid",
    location: "Ahmedabad, Gujarat",
    internshipType: "Paid",
    stipend: "₹10,000 - ₹15,000 / month",
    availablePositions: 3,
    applicationDeadline: "2026-12-30",
    selectionProcess: [
      "Data Analysis Case Study Review",
      "Technical Python & Statistics Interview",
      "Final Selection"
    ],
    benefits: [
      "Real-world business data science project portfolio pieces",
      "Guidance on building production AI/ML pipelines",
      "Recognized Internship Certificate & Placement Support"
    ],
    certificateDetails: "Applied Data Science & Machine Learning Engineering Certificate.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-29T10:00:00Z",
  },
  {
    id: 8,
    title: "Node.js & Cloud Microservices Backend Internship",
    slug: "nodejs-cloud-microservices-backend-internship",
    companyName: "Aarnik Technology",
    companyLogo: "/images/logo.png",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    categoryId: 7,
    category: internshipCategoriesInitial[6],
    shortDescription: "Architect event-driven Node.js backend services, Redis caching layers, and high-throughput microservices for modern cloud applications.",
    description: `
### Internship Overview
Focus on high-concurrency backend engineering. You will learn how to design asynchronous architectures in Node.js, implement Redis in-memory caching, manage relational transactions in MySQL, and build fault-tolerant microservices.
    `,
    responsibilities: [
      "Develop performant backend microservices using Node.js and TypeScript",
      "Implement Redis caching to optimize database response times",
      "Write automated integration tests and API documentation with Swagger/Postman",
      "Participate in architecture reviews and database indexing workshops"
    ],
    requirements: [
      "Solid knowledge of JavaScript/TypeScript, event loop, and asynchronous programming",
      "Hands-on experience with Express.js or NestJS",
      "Understanding of relational databases (MySQL/PostgreSQL) and ORMs like Prisma"
    ],
    eligibility: [
      "Engineering or computer application students in final year / recent graduates",
      "Available for 3 or 6 months"
    ],
    duration: "3 Months",
    mode: "Hybrid",
    location: "Ahmedabad, Gujarat",
    internshipType: "Paid",
    stipend: "₹9,000 - ₹13,000 / month",
    availablePositions: 4,
    applicationDeadline: "2026-12-28",
    selectionProcess: [
      "Technical Resume Screening",
      "Node.js API Coding Task",
      "Technical Interview"
    ],
    benefits: [
      "Exposure to cloud microservices and distributed database environments",
      "Direct code mentorship from senior backend architects",
      "Official Verified Internship Experience Certificate"
    ],
    certificateDetails: "Cloud Backend Systems Engineering Credential by Aarnik Technology.",
    status: "Active",
    isPublished: true,
    createdAt: "2026-10-29T12:00:00Z",
  },
];

export const productsInitial = [
  {
    id: 1,
    slug: 'aarnik-erp-cloud',
    name: 'Aarnik ERP Cloud',
    tagline: 'Enterprise Resource Planning for Modern Manufacturers & Wholesalers',
    category: 'Enterprise Software',
    shortDescription: 'Unified cloud ERP system integrating inventory tracking, warehouse logistics, GST invoicing, vendor management, and automated financial ledgers.',
    fullDescription: 'Aarnik ERP Cloud is an all-in-one corporate resource planning suite built for growing manufacturers, supply chain operators, and multi-location retail enterprises. Featuring real-time inventory reconciliation, batch number tracking, integrated e-way bill generation, and role-based operator controls, Aarnik ERP empowers business owners to eliminate paper bottlenecks and achieve full operational transparency.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Automated multi-warehouse inventory valuation (FIFO/LIFO)',
      'Indian GST compliance, E-Invoicing & E-Way Bill generation',
      'Production batch scheduling & raw materials consumption planning',
      'Customizable financial ledgers, balance sheets & cash-flow forecasts',
      'Native Android & iOS mobile scanner apps for warehouse stock audits',
    ],
    technologies: ['Next.js 15', 'Node.js', 'MySQL', 'Tailwind CSS', 'AWS ECS'],
    demoUrl: 'https://erp.aarniktechnology.com',
    status: 'Active',
    isPublished: true,
    order: 1,
  },
  {
    id: 2,
    slug: 'aarnik-crm-suite',
    name: 'Aarnik CRM Suite',
    tagline: 'Omnichannel Sales Automation & Customer Relationship Management',
    category: 'Sales & Growth',
    shortDescription: 'Intelligent CRM platform unifying lead capture, WhatsApp automation, email sequences, quotation builders, and sales rep performance analytics.',
    fullDescription: 'Supercharge your sales force with Aarnik CRM Suite. Automatically import inquiries from Google Ads, Meta Facebook ads, and website contact forms into a unified Kanban pipeline. Arm your business development reps with one-click WhatsApp message templates, automated follow-up sequences, and PDF quotation generation.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Visual drag-and-drop deal pipeline stages with revenue forecasting',
      'Official WhatsApp Business API integration with automated template triggers',
      'One-click PDF quotation & estimate generator with digital sign-off',
      'Rep call tracking, task checklists, and follow-up calendar alerts',
      'Role-based permissions ensuring sensitive customer data is protected',
    ],
    technologies: ['React.js', 'Express.js', 'MongoDB', 'Socket.io', 'Redis'],
    demoUrl: 'https://crm.aarniktechnology.com',
    status: 'Active',
    isPublished: true,
    order: 2,
  },
  {
    id: 3,
    slug: 'fleetlogix-telematics',
    name: 'FleetLogix Telematics',
    tagline: 'IoT Fleet Tracking, Route Dispatch & Fuel Diagnostics',
    category: 'Logistics Tech',
    shortDescription: 'Hardware-agnostic IoT fleet management system offering real-time GPS tracking, geofencing, driver safety grading, and fuel theft detection.',
    fullDescription: 'Designed for logistics carriers, taxi fleets, and transit services, FleetLogix connects directly with OBD-II and GPS hardware devices to deliver 2-second telemetry updates. Monitor driver idling, optimize delivery routes with historical traffic analytics, and trigger automated alerts when fuel levels drop unexpectedly.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Sub-second live map tracking with playback breadcrumbs',
      'Automated geofence entry and exit timestamp logging',
      'Digital fuel gauge telemetry with instant theft drop notifications',
      'Driver behavior safety scorecards (harsh braking, overspeeding)',
      'Scheduled vehicle maintenance and insurance renewal reminders',
    ],
    technologies: ['React.js', 'Node.js', 'MQTT', 'MySQL', 'Leaflet / OpenStreetMap'],
    demoUrl: 'https://fleet.aarniktechnology.com',
    status: 'Active',
    isPublished: true,
    order: 3,
  },
  {
    id: 4,
    slug: 'educore-lms',
    name: 'EduCore LMS & Exam Portal',
    tagline: 'Scalable Learning Management System for Universities & Institutes',
    category: 'EdTech',
    shortDescription: 'Modern cloud learning portal featuring video course delivery, online proctored examinations, student attendance, and digital credential issuance.',
    fullDescription: 'EduCore is engineered to handle thousands of concurrent learners. Instructors can organize curriculum chapters, host gated video lectures with anti-piracy DRM, administer randomized online quizzes with anti-cheat webcam proctoring, and automatically generate verifiable QR certificates upon completion.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Structured course modules with video, PDF, and interactive assignments',
      'Online examination engine with timer auto-submit and webcam snapshots',
      'Automated verifiable certificate generation with digital QR code verification',
      'Student attendance tracking, gradebook, and parent progress SMS updates',
      'Integrated Razorpay / Stripe fee payment gateway with instant receipts',
    ],
    technologies: ['Next.js 15', 'Django REST', 'PostgreSQL', 'Tailwind CSS', 'AWS S3'],
    demoUrl: 'https://lms.aarniktechnology.com',
    status: 'Active',
    isPublished: true,
    order: 4,
  },
];

export const contactEnquiriesInitial: ContactEnquiryData[] = [
  {
    id: 101,
    name: 'Christian Kenil',
    email: 'christiankenil28@gmail.com',
    phone: '6352772298',
    subject: 'Web App Development Service',
    message: 'Looking for scalable Next.js and Node.js development services for our SaaS platform.',
    status: 'New',
    createdAt: '2026-11-17T14:21:00Z',
  },
  {
    id: 102,
    name: 'Goswami Ridha',
    email: 'dishagoswami158@gmail.com',
    phone: '9054776152',
    subject: 'Mobile App Service Inquiry',
    message: 'Inquiring about hybrid Flutter mobile application development timeline and cost for our startup.',
    status: 'Contacted',
    createdAt: '2026-11-14T21:52:00Z',
  },
  {
    id: 103,
    name: 'Krishna Gohil',
    email: 'krishnagohil07@gmail.com',
    phone: '9664707233',
    subject: 'E-Commerce Solution Inquiry',
    message: 'Need full stack custom e-commerce solution with payment gateway integration and inventory sync.',
    status: 'In Progress',
    createdAt: '2026-11-14T21:16:00Z',
  },
  {
    id: 104,
    name: 'Akash Padhiyar',
    email: 'test.akashtechnolabs@gmail.com',
    phone: '9586248516',
    subject: 'Enterprise Cloud Architecture',
    message: 'Consulting inquiry regarding AWS microservices migration and Kubernetes setup.',
    status: 'Resolved',
    createdAt: '2026-10-19T18:22:00Z',
  },
  {
    id: 105,
    name: 'Siddharth Vora',
    email: 'siddharth@enterprises.in',
    phone: '9825441200',
    subject: 'Digital Marketing & SEO Service',
    message: 'Require technical SEO audit and lead generation campaign for corporate B2B website.',
    status: 'New',
    createdAt: '2026-10-18T15:30:00Z',
  },
  {
    id: 106,
    name: 'Anjali Dave',
    email: 'anjali.dave@gmail.com',
    phone: '9724011223',
    subject: 'UI/UX Design Review',
    message: 'Looking for complete Figma UI/UX overhaul for existing web portal.',
    status: 'Contacted',
    createdAt: '2026-10-15T11:20:00Z',
  },
  {
    id: 107,
    name: 'Mehul Thakkar',
    email: 'mehul.thakkar@fintech.co',
    phone: '9898012345',
    subject: 'Payment API Integration Service',
    message: 'Need banking and payment gateway API integration for our accounting software.',
    status: 'New',
    createdAt: '2026-10-10T16:45:00Z',
  },
  {
    id: 108,
    name: 'Bhavin Shah',
    email: 'bhavin@shahlogistics.com',
    phone: '9426055443',
    subject: 'Custom ERP Service',
    message: 'Seeking customized inventory and fleet dispatch ERP system for our warehouse operations.',
    status: 'In Progress',
    createdAt: '2026-10-05T09:15:00Z',
  },
  {
    id: 109,
    name: 'Priya Mehta',
    email: 'priya.m@techstart.io',
    phone: '9909066778',
    subject: 'Cross-Platform React Native App',
    message: 'Inquiring about cross-platform React Native development and app store submission.',
    status: 'New',
    createdAt: '2026-09-28T14:10:00Z',
  },
  {
    id: 110,
    name: 'Hardik Patel',
    email: 'hardik.patel@gujarat.in',
    phone: '9824088990',
    subject: 'General Corporate Partnership',
    message: 'Requesting company credentials and portfolio presentation for long term institutional collaboration.',
    status: 'Closed',
    createdAt: '2026-09-20T10:00:00Z',
  },
];

export const quoteRequestsInitial: QuoteRequestData[] = [
  {
    id: 201,
    name: 'Aryan Dharmani',
    email: 'aryan@gmail.com',
    phone: '78905412',
    company: 'Dharmani Infotech',
    serviceRequired: 'Mobile App Development',
    budget: '$5,000 - $10,000',
    timeline: '2-3 Months',
    projectDetails: 'Full cycle mobile application with customer ordering, tracking, and push notifications.',
    status: 'New',
    createdAt: '2026-10-21T16:44:00Z',
  },
  {
    id: 202,
    name: 'Akash Padhiyar',
    email: 'procurement@partner.com',
    phone: '9586248516',
    company: 'Aarnik Partner Corp',
    serviceRequired: 'Web ERP Solution',
    budget: '$10,000 - $25,000',
    timeline: '3-6 Months',
    projectDetails: 'Multi-tenant enterprise ERP system with inventory, billing, and accounting modules.',
    status: 'New',
    createdAt: '2026-10-19T16:24:00Z',
  },
  {
    id: 203,
    name: 'Rohan Verma',
    email: 'contact@vertexlogistics.in',
    phone: '9825099887',
    company: 'Vertex Logistics',
    serviceRequired: 'Custom Software',
    budget: '$15,000+',
    timeline: '4 Months',
    projectDetails: 'Automated dispatch software integrated with IoT GPS trackers and fleet OBD devices.',
    status: 'Contacted',
    createdAt: '2026-10-12T11:30:00Z',
  },
  {
    id: 204,
    name: 'Sneha Joshi',
    email: 'info@nexusretail.com',
    phone: '9712033445',
    company: 'Nexus Retail',
    serviceRequired: 'E-Commerce Portal',
    budget: '$8,000 - $12,000',
    timeline: '2 Months',
    projectDetails: 'High-concurrency B2B wholesale ordering portal with custom discount tiers and tax invoice generation.',
    status: 'In Progress',
    createdAt: '2026-10-08T15:00:00Z',
  },
  {
    id: 205,
    name: 'Dr. Zenith Healthcare',
    email: 'dr.zenith@zenithclinic.com',
    phone: '9601055667',
    company: 'Zenith Healthcare',
    serviceRequired: 'Cloud Patient Portal',
    budget: '$12,000 - $20,000',
    timeline: '3 Months',
    projectDetails: 'HIPAA compliant telemedicine and patient appointment portal with video consultation.',
    status: 'New',
    createdAt: '2026-09-30T10:45:00Z',
  },
  {
    id: 206,
    name: 'Karan Shah',
    email: 'sales@apexinfra.in',
    phone: '9879044556',
    company: 'Apex Real Estate',
    serviceRequired: 'Real Estate Portal',
    budget: '$6,000 - $10,000',
    timeline: '6 Weeks',
    projectDetails: 'Interactive 3D virtual tour and property booking platform with CRM integration.',
    status: 'Resolved',
    createdAt: '2026-09-22T14:20:00Z',
  },
];

export const internshipApplicationsInitial: InternshipApplicationData[] = [
  {
    id: 301,
    internshipId: 1,
    internship: { id: 1, title: 'Python Full Stack Internship', slug: 'python-full-stack' },
    fullName: 'Riya Prajapati',
    email: 'prajapatiriya2609@gmail.com',
    phone: '8980466180',
    college: 'L.D. College of Engineering',
    qualification: 'B.Tech IT',
    course: 'Information Technology',
    graduationYear: '2026',
    skills: 'Python, Django, React, SQL',
    resume: 'https://aarniktechnology.com/resumes/riya_resume.pdf',
    status: 'Pending',
    createdAt: '2026-11-24T17:26:00Z',
  },
  {
    id: 302,
    internshipId: 2,
    internship: { id: 2, title: 'Java Enterprise Internship', slug: 'java-enterprise' },
    fullName: 'Diya Katharotiya',
    email: 'diyahkatharotiya@gmail.com',
    phone: '7990404483',
    college: 'Vishwakarma Government Engineering College',
    qualification: 'B.E. Computer Engineering',
    course: 'Computer Engineering',
    graduationYear: '2026',
    skills: 'Java, Spring Boot, MySQL, HTML/CSS',
    resume: 'https://aarniktechnology.com/resumes/diya_resume.pdf',
    status: 'Under Review',
    createdAt: '2026-11-24T14:42:00Z',
  },
  {
    id: 303,
    internshipId: 3,
    internship: { id: 3, title: 'React & Next.js Frontend Internship', slug: 'react-nextjs' },
    fullName: 'Dipali Akhaja',
    email: 'dipalakhaja@gmail.com',
    phone: '8780748825',
    college: 'Government Engineering College, Gandhinagar',
    qualification: 'B.E. CE',
    course: 'Computer Engineering',
    graduationYear: '2026',
    skills: 'React, Next.js, Node.js, JavaScript, Tailwind',
    resume: 'https://aarniktechnology.com/resumes/dipali_resume.pdf',
    status: 'Shortlisted',
    createdAt: '2026-11-22T18:56:00Z',
  },
  {
    id: 304,
    internshipId: 4,
    internship: { id: 4, title: 'Flutter Mobile App Internship', slug: 'flutter-mobile' },
    fullName: 'Neeraj Kumar',
    email: 'neerajkumar18880@gmail.com',
    phone: '9622552604',
    college: 'Nirma University',
    qualification: 'MCA',
    course: 'Computer Applications',
    graduationYear: '2025',
    skills: 'Flutter, Dart, Firebase, REST APIs',
    resume: 'https://aarniktechnology.com/resumes/neeraj_resume.pdf',
    status: 'Selected',
    createdAt: '2026-11-22T17:24:00Z',
  },
  {
    id: 305,
    internshipId: 5,
    internship: { id: 5, title: 'PHP & Laravel Backend Internship', slug: 'php-laravel' },
    fullName: 'Bhargav Vaghela',
    email: 'vaghelebhargav1010@gmail.com',
    phone: '8732968164',
    college: 'Sal Institute of Technology',
    qualification: 'B.E. IT',
    course: 'Information Technology',
    graduationYear: '2026',
    skills: 'PHP, Laravel, MySQL, Bootstrap',
    resume: 'https://aarniktechnology.com/resumes/bhargav_resume.pdf',
    status: 'Pending',
    createdAt: '2026-11-21T14:17:00Z',
  },
  {
    id: 306,
    internshipId: 6,
    internship: { id: 6, title: 'MERN Stack Web Internship', slug: 'mern-stack' },
    fullName: 'Chhatrasinh Ninama',
    email: 'chhatrasinh747@gmail.com',
    phone: '6354622848',
    college: 'Silver Oak University',
    qualification: 'B.Tech CSE',
    course: 'Computer Science',
    graduationYear: '2026',
    skills: 'MERN Stack, Express, MongoDB, Redux',
    resume: 'https://aarniktechnology.com/resumes/chhatra_resume.pdf',
    status: 'Under Review',
    createdAt: '2026-11-18T10:15:00Z',
  },
  {
    id: 307,
    internshipId: 7,
    internship: { id: 7, title: 'AI & Data Science Internship', slug: 'ai-data-science' },
    fullName: 'Krishna Mali',
    email: 'malikrishna15@gmail.com',
    phone: '8205754845',
    college: 'Indus University',
    qualification: 'B.Tech IT',
    course: 'Information Technology',
    graduationYear: '2026',
    skills: 'Python, Data Analysis, Pandas, Machine Learning',
    resume: 'https://aarniktechnology.com/resumes/krishna_resume.pdf',
    status: 'Shortlisted',
    createdAt: '2026-11-15T16:30:00Z',
  },
  {
    id: 308,
    internshipId: 8,
    internship: { id: 8, title: 'UI/UX Design Internship', slug: 'ui-ux-design' },
    fullName: 'Ami Prajapati',
    email: 'patelami2810@gmail.com',
    phone: '9428739120',
    college: 'Gujarat Technological University',
    qualification: 'B.E. Computer',
    course: 'Computer Engineering',
    graduationYear: '2025',
    skills: 'UI/UX Design, Figma, Adobe XD, HTML/CSS',
    resume: 'https://aarniktechnology.com/resumes/ami_resume.pdf',
    status: 'Selected',
    createdAt: '2026-11-10T12:00:00Z',
  },
];



