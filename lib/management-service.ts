import { getDbPool } from './db';
import fs from 'fs';
import path from 'path';
import {
  productsInitial,
  projectsInitial,
  projectCategoriesInitial,
  blogPostsInitial,
  blogCategoriesInitial,
  jobOpeningsInitial,
} from './data';

// ==========================================
// TYPES & INTERFACES FOR THE 7 MODULES
// ==========================================
export * from './management-types';
import type {
  FAQItem,
  PortfolioImageItem,
  AdminProduct,
  AdminPortfolioCategory,
  AdminPortfolioProject,
  AdminBlogCategory,
  AdminBlogPost,
  AdminHiringPosition,
  AdminCareerApplication,
} from './management-types';

// ==========================================
// INITIAL DATA & IN-MEMORY STORE
// ==========================================

const INITIAL_PRODUCTS_STORE: AdminProduct[] = [
  {
    id: 1,
    slug: 'erp',
    name: 'ERP',
    tagline: 'Enterprise Resource Planning Suite',
    category: 'Enterprise Software',
    shortDescription: 'Multi-warehouse stock valuation, GST compliance, invoice automation, and financial ledgers.',
    fullDescription: 'Comprehensive corporate resource planning suite built for growing manufacturers, supply chain operators, and multi-location retail enterprises.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    features: ['Automated multi-warehouse inventory', 'GST compliance & E-Way bills', 'Production batch scheduling', 'Customizable financial ledgers'],
    technologies: ['Next.js 15', 'Node.js', 'MySQL', 'Tailwind CSS'],
    demoUrl: 'https://erp.aarniktechnology.com',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    faqs: [
      { id: 1, question: 'Is Aarnik ERP fully compliant with Indian GST laws?', answer: 'Yes, it provides automated GST return generation, HSN code verification, and e-invoicing.', sequence: 1, status: 'Active' },
      { id: 2, question: 'Can the ERP handle multi-branch inventory tracking?', answer: 'Yes, it supports unlimited multi-location warehouses with live inter-branch stock transfers.', sequence: 2, status: 'Active' }
    ],
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'ERP Software Solution in Ahmedabad - Aarnik Technology',
    metaKeywords: 'erp software, enterprise erp, manufacturing erp, gst billing software',
    metaDescription: 'Scalable Enterprise Resource Planning (ERP) software by Aarnik Technology for modern manufacturing, logistics, and retail businesses.',
    createdAt: '2026-10-15T10:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
  },
  {
    id: 2,
    slug: 'crm',
    name: 'CRM',
    tagline: 'Customer Relationship & Pipeline Management',
    category: 'Sales & Growth',
    shortDescription: 'Visual sales pipelines, WhatsApp business automation, and automated quotation generators.',
    fullDescription: 'Supercharge your sales team with automated lead imports from ads, contact forms, and automated WhatsApp follow-ups.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    features: ['Visual drag-and-drop pipeline', 'Official WhatsApp Business API triggers', 'One-click PDF quotation generator', 'Sales rep call analytics'],
    technologies: ['React.js', 'Node.js', 'MySQL', 'Socket.io'],
    demoUrl: 'https://crm.aarniktechnology.com',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    faqs: [],
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'CRM Software & Lead Automation - Aarnik Technology',
    metaKeywords: 'crm software, sales pipeline, lead management, whatsapp automation',
    metaDescription: 'Omnichannel B2B CRM platform designed to accelerate sales pipelines and automate follow-ups.',
    createdAt: '2026-10-18T12:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
  },
  {
    id: 3,
    slug: 'hrms',
    name: 'HRMS',
    tagline: 'Human Resource Management & Automated Payroll',
    category: 'HR Tech',
    shortDescription: 'Biometric employee attendance, salary slip disbursement, leave approvals, and appraisal tracking.',
    fullDescription: 'Complete staff and workforce lifecycle management portal featuring automated tax deductions, PF calculations, and employee self-service apps.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    features: ['Biometric device sync', 'Statutory PF/ESI deduction calculations', 'Leave request workflow', 'Automated salary slip delivery'],
    technologies: ['Next.js 15', 'Node.js', 'MySQL', 'Tailwind CSS'],
    demoUrl: 'https://hrms.aarniktechnology.com',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    faqs: [],
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'HRMS & Payroll Software - Aarnik Technology',
    metaKeywords: 'hrms software, payroll software, biometric attendance, ahmedabad',
    metaDescription: 'Automated HRMS and biometric payroll software engineered for modern corporate organizations.',
    createdAt: '2026-10-20T14:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
  },
  {
    id: 4,
    slug: 'billing',
    name: 'Billing',
    tagline: 'POS & Automated Invoicing Engine',
    category: 'FinTech',
    shortDescription: 'Fast retail barcode checkout, digital WhatsApp receipts, and automated payment gateway reconciliations.',
    fullDescription: 'Touchscreen point-of-sale and cloud billing application designed for rapid retail counter checkouts and recurring subscription invoices.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    features: ['Instant thermal receipt printing', 'Dynamic QR code payments (UPI)', 'Customer credit ledger tracking', 'Offline checkout caching'],
    technologies: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
    demoUrl: 'https://billing.aarniktechnology.com',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    faqs: [],
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Cloud Invoicing & Billing Software - Aarnik Technology',
    metaKeywords: 'billing software, pos system, gst invoice, barcode checkout',
    metaDescription: 'Fast, secure cloud billing and retail point-of-sale software engineered by Aarnik Technology.',
    createdAt: '2026-10-22T16:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
  },
];

const INITIAL_PORTFOLIO_CATEGORIES_STORE: AdminPortfolioCategory[] = [
  { id: 1, name: 'STRATEGY & CONSULTATION', slug: 'strategy-consultation', description: 'Digital roadmaps and enterprise tech architecture consulting', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Strategy & Consultation - Aarnik Technology', metaKeywords: 'tech consulting, it strategy, digital roadmap', metaDescription: 'Enterprise digital strategy and architectural consulting.', createdAt: '2026-10-01T10:00:00Z' },
  { id: 2, name: 'AUDIT & IDEATION', slug: 'audit-ideation', description: 'Code quality audits, UX reviews, and technical scoping', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Audit & Ideation - Aarnik Technology', metaKeywords: 'software audit, code review, ideation', metaDescription: 'Technical software audits and conceptual architecture design.', createdAt: '2026-10-02T10:00:00Z' },
  { id: 3, name: 'STORYTELLING & PROMOTION', slug: 'storytelling-promotion', description: 'Brand narratives, visual design, and conversion optimization', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Storytelling & Promotion - Aarnik Technology', metaKeywords: 'brand storytelling, digital promotion, conversion design', metaDescription: 'Engaging brand narratives and high-impact digital marketing assets.', createdAt: '2026-10-03T10:00:00Z' },
  { id: 4, name: 'WEB & DIGITAL', slug: 'web-digital', description: 'Next.js portals, cloud SaaS applications, and interactive web apps', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Web & Digital Case Studies - Aarnik Technology', metaKeywords: 'web applications, next.js portfolio, web development ahmedabad', metaDescription: 'Award-winning web development and cloud software case studies.', createdAt: '2026-10-04T10:00:00Z' },
  { id: 5, name: 'MOBILE & APP DEVELOPMENT', slug: 'mobile-app-development', description: 'iOS and Android published store applications (Flutter & React Native)', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Mobile App Development Portfolio - Aarnik Technology', metaKeywords: 'mobile app portfolio, flutter case studies, android ios apps', metaDescription: 'Published iOS and Android mobile applications engineered for enterprise scale.', createdAt: '2026-10-05T10:00:00Z' },
  { id: 6, name: 'OUR PRODUCT', slug: 'our-product', description: 'Proprietary enterprise platforms, ERP engines, and SaaS products', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Our Products - Aarnik Technology', metaKeywords: 'proprietary software, saas platforms, aarnik products', metaDescription: 'Proprietary software suites and enterprise applications engineered by Aarnik.', createdAt: '2026-10-06T10:00:00Z' },
];

const INITIAL_PORTFOLIO_PROJECTS_STORE: AdminPortfolioProject[] = [
  {
    id: 1,
    slug: 'best-voyage',
    title: 'Best Voyage',
    categoryId: 4,
    category: { id: 4, name: 'WEB & DIGITAL', slug: 'web-digital' },
    shortDescription: 'International holiday booking portal and visa processing platform with flight itinerary builders.',
    fullDescription: 'Custom travel enterprise portal handling thousands of international tour inquiries, customized package builders, and secure online bookings.',
    clientName: 'Best Voyage Pvt. Ltd.',
    duration: '4 Months',
    liveUrl: 'https://bestvoyage.example.com',
    thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Next.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
    images: Array.from({ length: 11 }, (_, i) => ({ id: i + 1, url: `https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80&sig=${i}`, title: `Screenshot ${i + 1}`, alt: 'Best Voyage screen', sequence: i + 1, status: 'Active' })),
    imageCount: 11,
    faqs: [],
    faqCount: 0,
    sequence: 1,
    status: 'Active',
    isFeatured: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Best Voyage Portal Case Study - Aarnik Technology',
    metaKeywords: 'travel portal, holiday booking software, web application',
    metaDescription: 'Case study of Best Voyage enterprise travel portal built by Aarnik Technology.',
    createdAt: '2026-10-10T12:00:00Z',
  },
  {
    id: 2,
    slug: 'akashsir-com',
    title: 'AkashSir.com',
    categoryId: 4,
    category: { id: 4, name: 'WEB & DIGITAL', slug: 'web-digital' },
    shortDescription: 'Educational e-learning portal with student registration, video courses, and test series.',
    fullDescription: 'Comprehensive academic coaching and test preparation portal featuring gated video tutorials and automated mock examination grading.',
    clientName: 'Akash Education Group',
    duration: '3 Months',
    liveUrl: 'https://akashsir.example.com',
    thumbnail: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
    images: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, url: `https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80&sig=${i}`, title: `Slide ${i + 1}`, alt: 'AkashSir screen', sequence: i + 1, status: 'Active' })),
    imageCount: 8,
    faqs: [],
    faqCount: 0,
    sequence: 2,
    status: 'Active',
    isFeatured: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'AkashSir.com E-Learning Platform - Aarnik Technology',
    metaKeywords: 'elearning portal, video course platform, academic website',
    metaDescription: 'High-traffic educational coaching and test prep portal engineered by Aarnik Technology.',
    createdAt: '2026-10-12T14:00:00Z',
  },
  {
    id: 3,
    slug: 'execura-staffing-recruitment',
    title: 'Execura Staffing and Recruitment Consultancy',
    categoryId: 4,
    category: { id: 4, name: 'WEB & DIGITAL', slug: 'web-digital' },
    shortDescription: 'Executive headhunting and corporate recruitment portal with automated applicant tracking (ATS).',
    fullDescription: 'Corporate HR talent search portal with interactive candidate profiles, client talent requisition forms, and resume parsers.',
    clientName: 'Execura Human Capital',
    duration: '3.5 Months',
    liveUrl: 'https://execura.example.com',
    thumbnail: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Next.js', 'Laravel', 'MySQL'],
    images: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, url: `https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80&sig=${i}`, title: `App Screen ${i + 1}`, sequence: i + 1, status: 'Active' })),
    imageCount: 8,
    faqs: [],
    faqCount: 0,
    sequence: 3,
    status: 'Active',
    isFeatured: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Execura Staffing Web Platform - Aarnik Technology',
    metaKeywords: 'recruitment portal, hr software, ats system',
    metaDescription: 'Executive talent search and ATS staffing portal engineered by Aarnik Technology.',
    createdAt: '2026-10-14T15:00:00Z',
  },
  {
    id: 4,
    slug: 'dreamz-consultants',
    title: 'Dreamz Consultants',
    categoryId: 4,
    category: { id: 4, name: 'WEB & DIGITAL', slug: 'web-digital' },
    shortDescription: 'Overseas education & immigration visa consulting website with automated eligibility calculators.',
    fullDescription: 'Modern immigration advisory web portal showcasing international study destinations and point-based visa eligibility tools.',
    clientName: 'Dreamz Global Immigration',
    duration: '2.5 Months',
    liveUrl: 'https://dreamz.example.com',
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React.js', 'PHP', 'MySQL', 'Tailwind CSS'],
    images: [],
    imageCount: 0,
    faqs: [],
    faqCount: 0,
    sequence: 4,
    status: 'Active',
    isFeatured: false,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Dreamz Consultants Portal - Aarnik Technology',
    metaKeywords: 'immigration website, visa consulting web portal',
    metaDescription: 'High-conversion overseas education and visa portal developed by Aarnik Technology.',
    createdAt: '2026-10-16T11:00:00Z',
  },
  {
    id: 5,
    slug: 'm-k-jewellers',
    title: 'M K Jewellers',
    categoryId: 4,
    category: { id: 4, name: 'WEB & DIGITAL', slug: 'web-digital' },
    shortDescription: 'Luxury gold and diamond jewelry catalogue website with live gold rate tickers.',
    fullDescription: 'High-end visual showcase for heritage and modern bridal jewelry collections with WhatsApp inquiry integration.',
    clientName: 'M K Jewellers Group',
    duration: '2 Months',
    liveUrl: 'https://mkjewellers.example.com',
    thumbnail: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Next.js', 'Tailwind CSS', 'MySQL'],
    images: Array.from({ length: 4 }, (_, i) => ({ id: i + 1, url: `https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80&sig=${i}`, title: `Jewelry Shot ${i + 1}`, sequence: i + 1, status: 'Active' })),
    imageCount: 4,
    faqs: [],
    faqCount: 0,
    sequence: 0,
    status: 'Active',
    isFeatured: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'M K Jewellers Digital Catalogue - Aarnik Technology',
    metaKeywords: 'jewelry website, luxury retail portal, bridal jewelry catalogue',
    metaDescription: 'Luxury jewelry digital catalogue engineered with live rates and WhatsApp ordering.',
    createdAt: '2026-10-18T10:00:00Z',
  },
  {
    id: 6,
    slug: 'fast-hanuman-chalisa-player',
    title: 'Fast Hanuman Chalisa Player',
    categoryId: 5,
    category: { id: 5, name: 'MOBILE & APP DEVELOPMENT', slug: 'mobile-app-development' },
    shortDescription: 'High-speed audio player mobile application with bilingual synchronized lyrics and offline caching.',
    fullDescription: 'Lightweight devotional mobile audio application built with Flutter, downloaded by over 100,000 users worldwide.',
    clientName: 'Spiritual Apps Studio',
    duration: '1.5 Months',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.chalisa.player',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Flutter', 'Dart', 'AudioPlayers', 'SQLite'],
    images: Array.from({ length: 5 }, (_, i) => ({ id: i + 1, url: `https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80&sig=${i}`, title: `Mobile Screen ${i + 1}`, sequence: i + 1, status: 'Active' })),
    imageCount: 5,
    faqs: [],
    faqCount: 0,
    sequence: 0,
    status: 'Active',
    isFeatured: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Fast Hanuman Chalisa App - Aarnik Technology',
    metaKeywords: 'flutter mobile app, audio player app, devotional app development',
    metaDescription: 'High-performance audio playback mobile application engineered with Flutter.',
    createdAt: '2026-10-20T12:00:00Z',
  },
];

const INITIAL_BLOG_CATEGORIES_STORE: AdminBlogCategory[] = [
  { id: 1, name: 'Web Development', slug: 'web-development', description: 'Next.js, React, Node.js, and modern full-stack web architectures', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Web Development Articles - Aarnik Technology', metaKeywords: 'web development, nextjs, react, frontend backend', metaDescription: 'Expert web development articles and guides from Aarnik Technology.', createdAt: '2026-10-01T10:00:00Z' },
  { id: 2, name: 'Mobile App Development', slug: 'mobile-app-development', description: 'Flutter, React Native, Swift, Kotlin, and cross-platform mobile engineering', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Mobile App Development Insights - Aarnik Technology', metaKeywords: 'mobile apps, flutter, ios android development', metaDescription: 'Practical mobile engineering tutorials and architectural insights.', createdAt: '2026-10-02T10:00:00Z' },
  { id: 3, name: 'AI & Automation', slug: 'ai-automation', description: 'Generative AI, machine learning pipelines, and business workflow automation', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'AI & Automation Tech Guides - Aarnik Technology', metaKeywords: 'artificial intelligence, business automation, machine learning', metaDescription: 'Enterprise artificial intelligence and automation strategies.', createdAt: '2026-10-03T10:00:00Z' },
  { id: 4, name: 'SEO & Digital Marketing', slug: 'seo-digital-marketing', description: 'Search engine optimization, Core Web Vitals, and lead generation', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'SEO & Digital Marketing - Aarnik Technology', metaKeywords: 'seo optimization, digital marketing, conversion rate', metaDescription: 'Data-driven SEO techniques and digital marketing methodologies.', createdAt: '2026-10-04T10:00:00Z' },
  { id: 5, name: 'Internship & Training', slug: 'internship-training', description: 'Career pathways, student capstone guidelines, and technical career advice', sequence: 0, status: 'Active', metaAuthor: 'Aarnik Technology', metaTitle: 'Internship & IT Training Guide - Aarnik Technology', metaKeywords: 'it internship guide, student project guidance, career in tech', metaDescription: 'Guidance and advice for engineering students entering the software industry.', createdAt: '2026-10-05T10:00:00Z' },
];

const INITIAL_BLOG_POSTS_STORE: AdminBlogPost[] = [
  {
    id: 1,
    slug: 'why-laravel-is-the-best-php-framework-for-business-websites-in-2026',
    title: 'Why Laravel is the Best PHP Framework for Business Websites in 2026',
    categoryId: 1,
    category: { id: 1, name: 'Web Development', slug: 'web-development' },
    authorName: 'Akash Padhiyar',
    authorRole: 'Chief Technology Officer',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    excerpt: 'Explore why Laravel continues to dominate enterprise web applications with elegant MVC architecture, built-in security, and robust ORM.',
    content: 'Laravel remains the gold standard for robust, maintainable PHP backends, providing built-in authentication, database migrations, queue management, and an ecosystem that accelerates enterprise delivery.',
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    readTime: '6 min read',
    publishedAt: '2026-02-10',
    displayDate: '10-02-2026',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Why Laravel is the Best PHP Framework in 2026 | Aarnik Technology',
    metaKeywords: 'laravel 2026, php framework, enterprise laravel development',
    metaDescription: 'Detailed architectural breakdown of why Laravel is the premier PHP framework for enterprise business websites.',
    createdAt: '2026-02-10T10:00:00Z',
  },
  {
    id: 2,
    slug: 'full-stack-development-building-complete-digital-solutions-from-frontend-to-backend',
    title: 'Full Stack Development: Building Complete Digital Solutions from Frontend to Backend',
    categoryId: 1,
    category: { id: 1, name: 'Web Development', slug: 'web-development' },
    authorName: 'Mittu Prajapati',
    authorRole: 'Lead Software Architect',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    excerpt: 'A comprehensive roadmap for architecting end-to-end full stack web applications utilizing Next.js, Node.js, and relational databases.',
    content: 'Full stack development requires a unified approach toward client interactivity, server-side caching, relational integrity, and automated CI/CD deployments.',
    featuredImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    readTime: '8 min read',
    publishedAt: '2026-03-08',
    displayDate: '08-03-2026',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Full Stack Development Complete Architecture Guide | Aarnik Technology',
    metaKeywords: 'full stack development, nextjs nodejs mysql, software architecture',
    metaDescription: 'Learn how to architect high-performance full stack web applications with modern frameworks.',
    createdAt: '2026-03-08T12:00:00Z',
  },
  {
    id: 3,
    slug: 'artificial-intelligence-machine-learning-complete-business-guide',
    title: 'Artificial Intelligence & Machine Learning: Complete Business Guide',
    categoryId: 3,
    category: { id: 3, name: 'AI & Automation', slug: 'ai-automation' },
    authorName: 'Aarnik Data Labs',
    authorRole: 'AI Research Team',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    excerpt: 'How modern enterprises can harness machine learning, predictive analytics, and automated decision engines to boost profitability.',
    content: 'Implementing AI in business starts with high-quality data pipelines, automated ETL workflows, and targeted machine learning models that solve specific operational friction points.',
    featuredImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    readTime: '7 min read',
    publishedAt: '2026-04-10',
    displayDate: '10-04-2026',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'AI & Machine Learning Business Guide | Aarnik Technology',
    metaKeywords: 'ai in business, machine learning guide, enterprise predictive analytics',
    metaDescription: 'A pragmatic executive guide to integrating artificial intelligence and machine learning into business operations.',
    createdAt: '2026-04-10T14:00:00Z',
  },
  {
    id: 4,
    slug: 'ai-automation-transforming-business-operations-with-intelligent-solutions',
    title: 'AI Automation: Transforming Business Operations with Intelligent Solutions',
    categoryId: 3,
    category: { id: 3, name: 'AI & Automation', slug: 'ai-automation' },
    authorName: 'Aarnik Solutions Team',
    authorRole: 'Enterprise Automation Team',
    authorAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    excerpt: 'Streamline repetitive administrative workflows, customer support, and financial reporting with modern automation bots.',
    content: 'Intelligent automation eliminates manual data entry, synchronizes disparate SaaS tools, and provides real-time alerting for operational anomalies.',
    featuredImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    readTime: '5 min read',
    publishedAt: '2026-05-05',
    displayDate: '05-05-2026',
    sequence: 0,
    status: 'Active',
    isPublished: true,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'AI Automation in Business Operations | Aarnik Technology',
    metaKeywords: 'business automation, workflow automation, rpa intelligent bots',
    metaDescription: 'Discover how intelligent AI automation transforms business operations, cuts overhead, and drives scale.',
    createdAt: '2026-05-05T16:00:00Z',
  },
];

const INITIAL_HIRING_POSITIONS_STORE: AdminHiringPosition[] = [
  {
    id: 1,
    slug: 'graphic-designer',
    title: 'Graphic Designer',
    department: 'Creative & Design',
    location: 'Ahmedabad, Gujarat (On-site)',
    type: 'Full-Time',
    experienceLevel: '2 - 4 Years',
    description: 'Design brand identities, marketing collateral, social media banners, and digital advertising graphics.',
    requirements: ['Adobe Photoshop, Illustrator, InDesign proficiency', 'Strong typography and color sense', 'Portfolio of digital and print designs'],
    responsibilities: ['Create marketing collateral', 'Design social media campaigns', 'Collaborate with marketing teams'],
    benefits: ['Competitive compensation', 'Creative freedom', 'Health insurance'],
    salaryRange: '₹30,000 - ₹45,000 / month',
    vacancies: 2,
    sequence: 0,
    status: 'Active',
    isActive: true,
    faqs: [
      { id: 1, question: 'What design tools are primarily used in the office?', answer: 'We primarily utilize Figma, Adobe Creative Cloud (Photoshop, Illustrator), and After Effects.', sequence: 1, status: 'Active' },
      { id: 2, question: 'Is a portfolio mandatory during application?', answer: 'Yes, an active Behance, Dribbble, or PDF portfolio link is required.', sequence: 2, status: 'Active' },
      { id: 3, question: 'What is the working schedule for this role?', answer: 'Monday to Friday, 9:30 AM to 6:30 PM with alternate Saturdays.', sequence: 3, status: 'Active' },
    ],
    faqCount: 3,
    applicationCount: 4,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Graphic Designer Job Opening in Ahmedabad - Aarnik Technology',
    metaKeywords: 'graphic designer jobs ahmedabad, visual designer career, aarnik technology careers',
    metaDescription: 'Apply for the Graphic Designer position in Ahmedabad at Aarnik Technology. Work on brand campaigns and digital assets.',
    createdAt: '2026-10-01T10:00:00Z',
  },
  {
    id: 2,
    slug: 'content-writer',
    title: 'Content Writer',
    department: 'Marketing & Strategy',
    location: 'Ahmedabad, Gujarat (Hybrid)',
    type: 'Full-Time',
    experienceLevel: '1 - 3 Years',
    description: 'Write technical blog posts, website copywriting, client proposals, and marketing content.',
    requirements: ['Excellent written English', 'Basic SEO keyword knowledge', 'Research skills for software topics'],
    responsibilities: ['Publish weekly tech blogs', 'Write landing page copy', 'Draft case studies and PR releases'],
    benefits: ['Flexible hybrid work', 'Learning allowance', 'Performance incentives'],
    salaryRange: '₹25,000 - ₹40,000 / month',
    vacancies: 2,
    sequence: 0,
    status: 'Active',
    isActive: true,
    faqs: [],
    faqCount: 0,
    applicationCount: 2,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Content Writer Job Opening - Aarnik Technology',
    metaKeywords: 'content writer jobs, tech copywriter ahmedabad, it content writing',
    metaDescription: 'Join Aarnik Technology as a Technical Content Writer in Ahmedabad. Write compelling tech articles and case studies.',
    createdAt: '2026-10-02T10:00:00Z',
  },
  {
    id: 3,
    slug: 'social-media-manager',
    title: 'Social Media Manager',
    department: 'Digital Marketing',
    location: 'Ahmedabad, Gujarat (On-site)',
    type: 'Full-Time',
    experienceLevel: '2 - 5 Years',
    description: 'Manage corporate social presence across LinkedIn, Instagram, Twitter, and YouTube to drive inbound inquiries.',
    requirements: ['Demonstrated growth of corporate social accounts', 'Knowledge of video hooks and copywriting', 'Analytics reporting skills'],
    responsibilities: ['Plan editorial calendar', 'Engage tech community', 'Track engagement KPIs'],
    benefits: ['Bonus on lead growth', 'Event passes', 'Friendly team environment'],
    salaryRange: '₹35,000 - ₹50,000 / month',
    vacancies: 1,
    sequence: 0,
    status: 'Active',
    isActive: true,
    faqs: [],
    faqCount: 0,
    applicationCount: 3,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Social Media Manager Jobs in Ahmedabad - Aarnik Technology',
    metaKeywords: 'social media manager, b2b linkedin growth, digital marketing jobs',
    metaDescription: 'Lead social media strategy and community growth at Aarnik Technology in Ahmedabad.',
    createdAt: '2026-10-03T10:00:00Z',
  },
  {
    id: 4,
    slug: 'back-office-executive',
    title: 'Back Office Executive',
    department: 'Operations & Admin',
    location: 'Ahmedabad, Gujarat (On-site)',
    type: 'Full-Time',
    experienceLevel: 'Fresher / 1 - 2 Years',
    description: 'Handle data entry, operational reporting, client follow-ups, and documentation.',
    requirements: ['Proficiency in MS Excel / Google Sheets', 'Good communication skills', 'Detail-oriented approach'],
    responsibilities: ['Maintain daily records', 'Process internal documentation', 'Coordinate with departments'],
    benefits: ['Stable work environment', 'Timely salary', 'Annual bonuses'],
    salaryRange: '₹18,000 - ₹28,000 / month',
    vacancies: 3,
    sequence: 0,
    status: 'Active',
    isActive: true,
    faqs: [],
    faqCount: 0,
    applicationCount: 2,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Back Office Executive Careers - Aarnik Technology',
    metaKeywords: 'back office jobs ahmedabad, data entry operator, office administration',
    metaDescription: 'Exciting opportunity for Back Office Executives to join Aarnik Technology in Ahmedabad.',
    createdAt: '2026-10-04T10:00:00Z',
  },
  {
    id: 5,
    slug: 'business-development-executive',
    title: 'Business Development Executive',
    department: 'Sales & Growth',
    location: 'Ahmedabad, Gujarat (On-site)',
    type: 'Full-Time',
    experienceLevel: '1 - 4 Years',
    description: 'Generate and nurture B2B leads, conduct technical demos, and close software project deals.',
    requirements: ['Experience selling IT services / software products', 'Strong communication and pitch skills', 'Proficiency in CRM tools'],
    responsibilities: ['Inbound lead qualification', 'Client proposal preparation', 'Revenue target achievement'],
    benefits: ['Attractive uncapped commissions', 'Travel allowance', 'High-growth trajectory'],
    salaryRange: '₹30,000 - ₹55,000 + Commissions',
    vacancies: 2,
    sequence: 0,
    status: 'Active',
    isActive: true,
    faqs: [],
    faqCount: 0,
    applicationCount: 3,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'Business Development Executive Jobs - Aarnik Technology',
    metaKeywords: 'bde jobs ahmedabad, it sales executive, software project sales',
    metaDescription: 'High-earning career opportunity for B2B IT Business Development Executives in Ahmedabad.',
    createdAt: '2026-10-05T10:00:00Z',
  },
  {
    id: 6,
    slug: 'php-laravel-developer',
    title: 'PHP/Laravel Developer',
    department: 'Engineering',
    location: 'Ahmedabad, Gujarat (On-site / Hybrid)',
    type: 'Full-Time',
    experienceLevel: '2 - 5 Years',
    description: 'Develop enterprise web applications, REST APIs, and database architectures using modern PHP 8 and Laravel.',
    requirements: ['2+ years Laravel experience', 'Strong MySQL indexing & query design', 'REST API and payment gateway integration'],
    responsibilities: ['Build modular Laravel services', 'Design database schemas', 'Troubleshoot and optimize queries'],
    benefits: ['Top compensation', 'Modern hardware', 'Learning stipend'],
    salaryRange: '₹40,000 - ₹70,000 / month',
    vacancies: 4,
    sequence: 0,
    status: 'Active',
    isActive: true,
    faqs: [],
    faqCount: 0,
    applicationCount: 6,
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'PHP Laravel Developer Job in Ahmedabad - Aarnik Technology',
    metaKeywords: 'laravel developer ahmedabad, php software engineer, web development jobs',
    metaDescription: 'We are hiring experienced PHP Laravel Developers in Ahmedabad. Work on enterprise software systems.',
    createdAt: '2026-10-06T10:00:00Z',
  },
];

const INITIAL_CAREER_APPLICATIONS_STORE: AdminCareerApplication[] = [
  {
    id: 1,
    jobId: 3,
    jobTitle: 'Social Media Manager',
    applicantName: 'Aryadi Suthar',
    email: 'davitadvisory@gmail.com',
    phone: '7984854581',
    experience: '2 Year',
    noticePeriod: '1 Month',
    reasonForChange: 'For getting be improve career',
    currentSalary: '30000',
    expectedSalary: '40000',
    resumeUrl: 'https://aarniktechnology.com/resumes/aryadi_resume.pdf',
    coverLetter: 'Interested in leading organic social growth for B2B IT projects.',
    status: 'Pending',
    createdAt: '2026-11-25T16:30:00Z',
    displayDate: '25 Nov, 2026 04:30 PM',
  },
  {
    id: 2,
    jobId: 1,
    jobTitle: 'Graphic Designer',
    applicantName: 'Aayush Padhiyar',
    email: 'test.akashtechnolabs@gmail.com',
    phone: '9586248516',
    experience: 'Fresher',
    noticePeriod: 'Immediate',
    reasonForChange: 'Entry-level full time career opportunity',
    currentSalary: '0',
    expectedSalary: '25000',
    resumeUrl: 'https://aarniktechnology.com/resumes/aayush_resume.pdf',
    coverLetter: 'Proficient in Photoshop, Illustrator, and visual branding.',
    status: 'Pending',
    createdAt: '2026-11-20T10:15:00Z',
    displayDate: '20 Nov, 2026 10:15 AM',
  },
  {
    id: 3,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Riya Prajapati',
    email: 'prajapatiriya2609@gmail.com',
    phone: '8980466180',
    experience: '2 Years',
    noticePeriod: '15 Days',
    reasonForChange: 'I want to explore more knowledge and work on enterprise APIs',
    currentSalary: '25000',
    expectedSalary: '35000',
    resumeUrl: 'https://aarniktechnology.com/resumes/riya_dev_resume.pdf',
    coverLetter: 'Handled multi-tenant database migrations and REST API integrations.',
    status: 'Shortlisted',
    createdAt: '2026-11-18T14:40:00Z',
    displayDate: '18 Nov, 2026 02:40 PM',
  },
  {
    id: 4,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Aryan Dharmani',
    email: 'aryan@gmail.com',
    phone: '78905412',
    experience: '3 Years',
    noticePeriod: 'Immediate',
    reasonForChange: 'Company relocation & seeking advanced cloud environment',
    currentSalary: '35000',
    expectedSalary: '50000',
    resumeUrl: 'https://aarniktechnology.com/resumes/aryan_resume.pdf',
    status: 'Selected',
    createdAt: '2026-11-15T11:20:00Z',
    displayDate: '15 Nov, 2026 11:20 AM',
  },
  {
    id: 5,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Bharat Kaneriya',
    email: 'bharat.k@gmail.com',
    phone: '9898030026',
    experience: '2 Years',
    noticePeriod: '1 Month',
    reasonForChange: 'Previous project end due to client budget cut',
    currentSalary: '30000',
    expectedSalary: '42000',
    resumeUrl: 'https://aarniktechnology.com/resumes/bharat_resume.pdf',
    status: 'Pending',
    createdAt: '2026-11-12T16:10:00Z',
    displayDate: '12 Nov, 2026 04:10 PM',
  },
  {
    id: 6,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Chhatrasinh Ninama',
    email: 'chhatrasinh747@gmail.com',
    phone: '6354622848',
    experience: '1 Year',
    noticePeriod: '15 Days',
    reasonForChange: 'Seeking career growth, new challenges, and opportunities to enhance technical skills.',
    currentSalary: '20000',
    expectedSalary: '30000',
    resumeUrl: 'https://aarniktechnology.com/resumes/chhatra_resume.pdf',
    status: 'Under Review',
    createdAt: '2026-11-10T09:30:00Z',
    displayDate: '10 Nov, 2026 09:30 AM',
  },
  {
    id: 7,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Krishna Mali',
    email: 'malikrishna15@gmail.com',
    phone: '8205754845',
    experience: '2 Years',
    noticePeriod: '1 Month',
    reasonForChange: 'Looking for new opportunity in software development',
    currentSalary: '25000',
    expectedSalary: '35000',
    resumeUrl: 'https://aarniktechnology.com/resumes/krishna_resume.pdf',
    status: 'Pending',
    createdAt: '2026-11-05T13:45:00Z',
    displayDate: '05 Nov, 2026 01:45 PM',
  },
  {
    id: 8,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Jaymin Suthar',
    email: 'jaymin.suthar@gmail.com',
    phone: '9825441200',
    experience: '3 Years',
    noticePeriod: '1 Month',
    reasonForChange: 'Looking for a better career opportunity to enhance my technical skills, work on challenging projects, and contribute to an organization growth',
    currentSalary: '35000',
    expectedSalary: '45000',
    resumeUrl: 'https://aarniktechnology.com/resumes/jaymin_resume.pdf',
    status: 'Shortlisted',
    createdAt: '2026-10-28T15:20:00Z',
    displayDate: '28 Oct, 2026 03:20 PM',
  },
  {
    id: 9,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Jaymin Makwana',
    email: 'makwana.jaymin@gmail.com',
    phone: '9909066778',
    experience: '2 Years',
    noticePeriod: '1 Month',
    reasonForChange: 'Seeking better career growth opportunities, to enhance my individual skills, and to work on challenging projects where I can contribute my experience in HTML5, CSS3, Javascript/JQuery, Bootstrap, Laravel, and MySQL',
    currentSalary: '28000',
    expectedSalary: '40000',
    resumeUrl: 'https://aarniktechnology.com/resumes/jaymin_m_resume.pdf',
    status: 'Pending',
    createdAt: '2026-10-25T11:00:00Z',
    displayDate: '25 Oct, 2026 11:00 AM',
  },
  {
    id: 10,
    jobId: 4,
    jobTitle: 'Back Office Executive',
    applicantName: 'Radhika Patel',
    email: 'radhika@gmail.com',
    phone: '9426055443',
    experience: '1 Year',
    noticePeriod: '15 Days',
    reasonForChange: 'Personal growth and corporate exposure',
    currentSalary: '18000',
    expectedSalary: '24000',
    resumeUrl: 'https://aarniktechnology.com/resumes/radhika_resume.pdf',
    status: 'Selected',
    createdAt: '2026-10-22T14:15:00Z',
    displayDate: '22 Oct, 2026 02:15 PM',
  },
  {
    id: 11,
    jobId: 2,
    jobTitle: 'Content Writer',
    applicantName: 'Siddharth Vora',
    email: 'siddharth@enterprises.in',
    phone: '9825441200',
    experience: 'Fresher',
    noticePeriod: 'Immediate',
    reasonForChange: 'Starting professional tech writing career',
    currentSalary: '0',
    expectedSalary: '25000',
    resumeUrl: 'https://aarniktechnology.com/resumes/siddharth_resume.pdf',
    status: 'Pending',
    createdAt: '2026-10-20T10:30:00Z',
    displayDate: '20 Oct, 2026 10:30 AM',
  },
  {
    id: 12,
    jobId: 1,
    jobTitle: 'Graphic Designer',
    applicantName: 'Mehul Thakkar',
    email: 'mehul.thakkar@fintech.co',
    phone: '9898012345',
    experience: 'Fresher',
    noticePeriod: 'Immediate',
    reasonForChange: 'Completed diploma in graphic design',
    currentSalary: '0',
    expectedSalary: '22000',
    resumeUrl: 'https://aarniktechnology.com/resumes/mehul_resume.pdf',
    status: 'Pending',
    createdAt: '2026-10-18T15:45:00Z',
    displayDate: '18 Oct, 2026 03:45 PM',
  },
  {
    id: 13,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Priyanka Patel',
    email: 'priyankapatel98@gmail.com',
    phone: '9664707233',
    experience: '3 Years',
    noticePeriod: '1 Month',
    reasonForChange: 'For looking better growth opportunity and enhancing my technical skills',
    currentSalary: '32000',
    expectedSalary: '45000',
    resumeUrl: 'https://aarniktechnology.com/resumes/priyanka_resume.pdf',
    status: 'Shortlisted',
    createdAt: '2026-10-15T12:00:00Z',
    displayDate: '15 Oct, 2026 12:00 PM',
  },
  {
    id: 14,
    jobId: 6,
    jobTitle: 'PHP/Laravel Developer',
    applicantName: 'Kalyani Suthar',
    email: 'kalyani@gmail.com',
    phone: '9054776152',
    experience: 'Fresher',
    noticePeriod: 'Immediate',
    reasonForChange: 'Campus placement seeking full time developer role',
    currentSalary: '0',
    expectedSalary: '25000',
    resumeUrl: 'https://aarniktechnology.com/resumes/kalyani_resume.pdf',
    status: 'Pending',
    createdAt: '2026-10-12T09:15:00Z',
    displayDate: '12 Oct, 2026 09:15 AM',
  },
];

// Persistent runtime stores (in-memory with disk persistence and MySQL sync)
const STORE_FILE = path.join(process.cwd(), 'data', 'management-store.json');

export interface GlobalManagementStore {
  initialized: boolean;
  products: AdminProduct[];
  portfolioCategories: AdminPortfolioCategory[];
  portfolioProjects: AdminPortfolioProject[];
  blogCategories: AdminBlogCategory[];
  blogPosts: AdminBlogPost[];
  hiringPositions: AdminHiringPosition[];
  careerApplications: AdminCareerApplication[];
}

let productsStore = [...INITIAL_PRODUCTS_STORE];
let portfolioCategoriesStore = [...INITIAL_PORTFOLIO_CATEGORIES_STORE];
let portfolioProjectsStore = [...INITIAL_PORTFOLIO_PROJECTS_STORE];
let blogCategoriesStore = [...INITIAL_BLOG_CATEGORIES_STORE];
let blogPostsStore = [...INITIAL_BLOG_POSTS_STORE];
let hiringPositionsStore = [...INITIAL_HIRING_POSITIONS_STORE];
let careerApplicationsStore = [...INITIAL_CAREER_APPLICATIONS_STORE];

export function getGlobalManagementStore(): GlobalManagementStore {
  const g = globalThis as any;
  let fileMtime = 0;
  try {
    if (fs.existsSync(STORE_FILE)) {
      fileMtime = fs.statSync(STORE_FILE).mtimeMs;
    }
  } catch (e) {}

  if (!g.__managementStore || (fileMtime > 0 && fileMtime > (g.__managementStoreMtime || 0))) {
    let loaded: any = null;
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf-8');
        loaded = JSON.parse(raw);
        g.__managementStoreMtime = fileMtime;
      }
    } catch (e) {
      console.warn('[ManagementStore] Could not read disk store:', e);
    }

    g.__managementStore = {
      initialized: true,
      products: loaded?.products && Array.isArray(loaded.products) && loaded.products.length > 0 ? loaded.products : [...INITIAL_PRODUCTS_STORE],
      portfolioCategories: loaded?.portfolioCategories && Array.isArray(loaded.portfolioCategories) && loaded.portfolioCategories.length > 0 ? loaded.portfolioCategories : [...INITIAL_PORTFOLIO_CATEGORIES_STORE],
      portfolioProjects: loaded?.portfolioProjects && Array.isArray(loaded.portfolioProjects) && loaded.portfolioProjects.length > 0 ? loaded.portfolioProjects : [...INITIAL_PORTFOLIO_PROJECTS_STORE],
      blogCategories: loaded?.blogCategories && Array.isArray(loaded.blogCategories) && loaded.blogCategories.length > 0 ? loaded.blogCategories : [...INITIAL_BLOG_CATEGORIES_STORE],
      blogPosts: loaded?.blogPosts && Array.isArray(loaded.blogPosts) && loaded.blogPosts.length > 0 ? loaded.blogPosts : [...INITIAL_BLOG_POSTS_STORE],
      hiringPositions: loaded?.hiringPositions && Array.isArray(loaded.hiringPositions) && loaded.hiringPositions.length > 0 ? loaded.hiringPositions : [...INITIAL_HIRING_POSITIONS_STORE],
      careerApplications: loaded?.careerApplications && Array.isArray(loaded.careerApplications) && loaded.careerApplications.length > 0 ? loaded.careerApplications : [...INITIAL_CAREER_APPLICATIONS_STORE],
    };

    productsStore = g.__managementStore.products;
    portfolioCategoriesStore = g.__managementStore.portfolioCategories;
    portfolioProjectsStore = g.__managementStore.portfolioProjects;
    blogCategoriesStore = g.__managementStore.blogCategories;
    blogPostsStore = g.__managementStore.blogPosts;
    hiringPositionsStore = g.__managementStore.hiringPositions;
    careerApplicationsStore = g.__managementStore.careerApplications;

    if (!loaded) {
      persistManagementStoreToDisk();
    }
  }
  return g.__managementStore;
}

export function persistManagementStoreToDisk() {
  try {
    const g = globalThis as any;
    if (!g.__managementStore) {
      g.__managementStore = {
        initialized: true,
        products: productsStore,
        portfolioCategories: portfolioCategoriesStore,
        portfolioProjects: portfolioProjectsStore,
        blogCategories: blogCategoriesStore,
        blogPosts: blogPostsStore,
        hiringPositions: hiringPositionsStore,
        careerApplications: careerApplicationsStore,
      };
    } else {
      g.__managementStore.products = productsStore;
      g.__managementStore.portfolioCategories = portfolioCategoriesStore;
      g.__managementStore.portfolioProjects = portfolioProjectsStore;
      g.__managementStore.blogCategories = blogCategoriesStore;
      g.__managementStore.blogPosts = blogPostsStore;
      g.__managementStore.hiringPositions = hiringPositionsStore;
      g.__managementStore.careerApplications = careerApplicationsStore;
    }

    const dir = path.dirname(STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(g.__managementStore, null, 2), 'utf-8');
    try {
      g.__managementStoreMtime = fs.statSync(STORE_FILE).mtimeMs;
    } catch (e) {}
  } catch (err) {
    console.warn('[ManagementStore] Failed to persist to disk:', err);
  }
}

export function ensureManagementStoreFresh() {
  const store = getGlobalManagementStore();
  productsStore = store.products;
  portfolioCategoriesStore = store.portfolioCategories;
  portfolioProjectsStore = store.portfolioProjects;
  blogCategoriesStore = store.blogCategories;
  blogPostsStore = store.blogPosts;
  hiringPositionsStore = store.hiringPositions;
  careerApplicationsStore = store.careerApplications;
}

// ==========================================
// 1. PRODUCTS MANAGEMENT FUNCTIONS
// ==========================================

export async function getProductsAdmin(): Promise<AdminProduct[]> {
  ensureManagementStoreFresh();
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM products ORDER BY `order` ASC, id DESC');
      if (rows && rows.length > 0) {
        // Merge with memory store details
        return rows.map((r: any) => {
          const mem = productsStore.find((m) => m.id === r.id || m.slug === r.slug);
          return {
            id: r.id,
            slug: r.slug,
            name: r.name || r.title || mem?.name || 'Product',
            tagline: r.tagline || mem?.tagline || '',
            category: r.category || mem?.category || 'Products',
            shortDescription: r.shortDescription || mem?.shortDescription || '',
            fullDescription: r.fullDescription || mem?.fullDescription || '',
            image: r.image || mem?.image || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
            features: typeof r.features === 'string' ? JSON.parse(r.features) : (r.features || mem?.features || []),
            technologies: typeof r.technologies === 'string' ? JSON.parse(r.technologies) : (r.technologies || mem?.technologies || []),
            demoUrl: r.demoUrl || mem?.demoUrl || '',
            sequence: r.order !== undefined ? r.order : (mem?.sequence || 0),
            status: (r.isPublished ? 'Active' : 'Inactive') as 'Active' | 'Inactive',
            isPublished: Boolean(r.isPublished),
            faqs: mem?.faqs || [],
            metaAuthor: mem?.metaAuthor || 'Aarnik Technology',
            metaTitle: mem?.metaTitle || `${r.name || 'Product'} - Aarnik Technology`,
            metaKeywords: mem?.metaKeywords || '',
            metaDescription: mem?.metaDescription || r.shortDescription || '',
            createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          };
        });
      }
    } catch (e) {}
  }
  return productsStore;
}

export async function getProductById(id: number): Promise<AdminProduct | null> {
  const products = await getProductsAdmin();
  return products.find((p) => p.id === id) || productsStore.find((p) => p.id === id) || null;
}

export async function createProduct(data: Partial<AdminProduct>): Promise<AdminProduct> {
  ensureManagementStoreFresh();
  const newId = productsStore.length > 0 ? Math.max(...productsStore.map((p) => p.id)) + 1 : 1;
  const name = data.name || 'New Product';
  const slug = (data.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')) || `product-${newId}`;

  const newProduct: AdminProduct = {
    id: newId,
    slug,
    name,
    tagline: data.tagline || '',
    category: data.category || 'Products',
    shortDescription: data.shortDescription || '',
    fullDescription: data.fullDescription || '',
    image: data.image || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    features: data.features || [],
    technologies: data.technologies || [],
    demoUrl: data.demoUrl || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    isPublished: data.status !== 'Inactive',
    faqs: data.faqs || [],
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${name} - Aarnik Technology`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || data.shortDescription || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const p = getDbPool();
  if (p) {
    try {
      await p.query(
        'INSERT INTO products (slug, name, tagline, category, shortDescription, fullDescription, image, features, technologies, demoUrl, `order`, isPublished) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          newProduct.slug,
          newProduct.name,
          newProduct.tagline,
          newProduct.category,
          newProduct.shortDescription,
          newProduct.fullDescription,
          newProduct.image,
          JSON.stringify(newProduct.features),
          JSON.stringify(newProduct.technologies),
          newProduct.demoUrl,
          newProduct.sequence,
          newProduct.isPublished ? 1 : 0,
        ]
      );
    } catch (e) {}
  }

  productsStore.unshift(newProduct);
  persistManagementStoreToDisk();
  return newProduct;
}

export async function updateProduct(id: number, data: Partial<AdminProduct>): Promise<AdminProduct | null> {
  ensureManagementStoreFresh();
  const index = productsStore.findIndex((p) => p.id === id);
  const current = index !== -1 ? productsStore[index] : await getProductById(id);
  if (!current) return null;

  const updated: AdminProduct = {
    ...current,
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : current.sequence,
    status: data.status !== undefined ? data.status : (data.isPublished !== undefined ? (data.isPublished ? 'Active' : 'Inactive') : current.status),
    isPublished: data.status !== undefined ? data.status === 'Active' : (data.isPublished !== undefined ? Boolean(data.isPublished) : current.isPublished),
    updatedAt: new Date().toISOString(),
  };

  const p = getDbPool();
  if (p) {
    try {
      await p.query(
        'UPDATE products SET name = ?, tagline = ?, category = ?, shortDescription = ?, fullDescription = ?, image = ?, `order` = ?, isPublished = ? WHERE id = ?',
        [
          updated.name,
          updated.tagline,
          updated.category,
          updated.shortDescription,
          updated.fullDescription,
          updated.image,
          updated.sequence,
          updated.isPublished ? 1 : 0,
          id,
        ]
      );
    } catch (e) {}
  }

  if (index !== -1) {
    productsStore[index] = updated;
  } else {
    productsStore.push(updated);
  }

  persistManagementStoreToDisk();
  return updated;
}

export async function deleteProduct(id: number): Promise<boolean> {
  ensureManagementStoreFresh();
  const p = getDbPool();
  if (p) {
    try {
      await p.query('DELETE FROM products WHERE id = ?', [id]);
    } catch (e) {}
  }
  productsStore = productsStore.filter((p) => p.id !== id);
  persistManagementStoreToDisk();
  return true;
}

// ==========================================
// 2. PORTFOLIO CATEGORY MANAGEMENT FUNCTIONS
// ==========================================

export async function getPortfolioCategoriesAdmin(): Promise<AdminPortfolioCategory[]> {
  ensureManagementStoreFresh();
  // calculate project counts
  return portfolioCategoriesStore.map((cat) => {
    const projectCount = portfolioProjectsStore.filter((p) => p.categoryId === cat.id || p.category?.name === cat.name).length;
    return {
      ...cat,
      projectCount,
    };
  });
}

export async function getPortfolioCategoryById(id: number): Promise<AdminPortfolioCategory | null> {
  const cats = await getPortfolioCategoriesAdmin();
  return cats.find((c) => c.id === id) || portfolioCategoriesStore.find((c) => c.id === id) || null;
}

export async function createPortfolioCategory(data: Partial<AdminPortfolioCategory>): Promise<AdminPortfolioCategory> {
  ensureManagementStoreFresh();
  const newId = portfolioCategoriesStore.length > 0 ? Math.max(...portfolioCategoriesStore.map((c) => c.id)) + 1 : 1;
  const name = data.name || 'New Category';
  const slug = data.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const newCat: AdminPortfolioCategory = {
    id: newId,
    name,
    slug,
    description: data.description || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${name} - Aarnik Technology`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || data.description || '',
    projectCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  portfolioCategoriesStore.push(newCat);
  persistManagementStoreToDisk();
  return newCat;
}

export async function updatePortfolioCategory(id: number, data: Partial<AdminPortfolioCategory>): Promise<AdminPortfolioCategory | null> {
  ensureManagementStoreFresh();
  const idx = portfolioCategoriesStore.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const current = portfolioCategoriesStore[idx];
  const updated: AdminPortfolioCategory = {
    ...current,
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : current.sequence,
    status: data.status || current.status,
    updatedAt: new Date().toISOString(),
  };

  portfolioCategoriesStore[idx] = updated;
  persistManagementStoreToDisk();
  return updated;
}

export async function deletePortfolioCategory(id: number): Promise<{ success: boolean; error?: string }> {
  ensureManagementStoreFresh();
  // Relationship protection check
  const associatedProjects = portfolioProjectsStore.filter((p) => p.categoryId === id);
  if (associatedProjects.length > 0) {
    return {
      success: false,
      error: `Cannot delete category "${portfolioCategoriesStore.find((c) => c.id === id)?.name}" because it contains ${associatedProjects.length} portfolio project(s). Please reassign or remove them first.`,
    };
  }
  portfolioCategoriesStore = portfolioCategoriesStore.filter((c) => c.id !== id);
  persistManagementStoreToDisk();
  return { success: true };
}

// ==========================================
// 3. PORTFOLIO (PROJECTS) MANAGEMENT FUNCTIONS
// ==========================================

export async function getPortfolioAdmin(): Promise<AdminPortfolioProject[]> {
  ensureManagementStoreFresh();
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM projects ORDER BY `order` ASC, id DESC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => {
          const mem = portfolioProjectsStore.find((m) => m.id === r.id || m.slug === r.slug);
          const categoryName = r.categoryName || mem?.category?.name || 'WEB & DIGITAL';
          const cat = portfolioCategoriesStore.find((c) => c.name.toLowerCase() === categoryName.toLowerCase()) || {
            id: 4,
            name: categoryName,
            slug: r.categorySlug || 'web-digital',
          };
          return {
            id: r.id,
            slug: r.slug,
            title: r.title,
            categoryId: cat.id,
            category: { id: cat.id, name: cat.name, slug: cat.slug },
            shortDescription: r.shortDescription || mem?.shortDescription || '',
            fullDescription: r.fullDescription || mem?.fullDescription || '',
            clientName: r.clientName || mem?.clientName || 'Confidential Client',
            duration: r.duration || mem?.duration || '3 Months',
            liveUrl: r.liveUrl || mem?.liveUrl || '',
            githubUrl: r.githubUrl || mem?.githubUrl || '',
            thumbnail: r.thumbnail || mem?.thumbnail || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
            technologies: typeof r.technologies === 'string' ? JSON.parse(r.technologies) : (r.technologies || mem?.technologies || []),
            images: mem?.images || [],
            imageCount: mem?.images?.length || mem?.imageCount || 0,
            faqs: mem?.faqs || [],
            faqCount: mem?.faqs?.length || mem?.faqCount || 0,
            sequence: r.order !== undefined ? r.order : (mem?.sequence || 0),
            status: (r.isFeatured !== false ? 'Active' : 'Inactive') as 'Active' | 'Inactive',
            isFeatured: Boolean(r.isFeatured),
            metaAuthor: mem?.metaAuthor || 'Aarnik Technology',
            metaTitle: mem?.metaTitle || `${r.title} - Aarnik Portfolio`,
            metaKeywords: mem?.metaKeywords || '',
            metaDescription: mem?.metaDescription || r.shortDescription || '',
            createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          };
        });
      }
    } catch (e) {}
  }
  return portfolioProjectsStore;
}

export async function getPortfolioById(id: number): Promise<AdminPortfolioProject | null> {
  const list = await getPortfolioAdmin();
  return list.find((p) => p.id === id) || portfolioProjectsStore.find((p) => p.id === id) || null;
}

export async function createPortfolio(data: Partial<AdminPortfolioProject>): Promise<AdminPortfolioProject> {
  ensureManagementStoreFresh();
  const newId = portfolioProjectsStore.length > 0 ? Math.max(...portfolioProjectsStore.map((p) => p.id)) + 1 : 1;
  const title = data.title || 'New Project';
  const slug = data.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const categoryId = Number(data.categoryId) || 4;
  const cat = portfolioCategoriesStore.find((c) => c.id === categoryId) || { id: 4, name: 'WEB & DIGITAL', slug: 'web-digital' };

  const newProject: AdminPortfolioProject = {
    id: newId,
    slug,
    title,
    categoryId: cat.id,
    category: { id: cat.id, name: cat.name, slug: cat.slug },
    shortDescription: data.shortDescription || '',
    fullDescription: data.fullDescription || '',
    clientName: data.clientName || 'Confidential Client',
    duration: data.duration || '3 Months',
    liveUrl: data.liveUrl || '',
    githubUrl: data.githubUrl || '',
    thumbnail: data.thumbnail || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    technologies: data.technologies || ['React', 'Next.js', 'MySQL'],
    images: data.images || [],
    imageCount: data.images?.length || 0,
    faqs: data.faqs || [],
    faqCount: data.faqs?.length || 0,
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    isFeatured: data.status !== 'Inactive',
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${title} - Aarnik Portfolio`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || data.shortDescription || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  portfolioProjectsStore.unshift(newProject);
  persistManagementStoreToDisk();
  return newProject;
}

export async function updatePortfolio(id: number, data: Partial<AdminPortfolioProject>): Promise<AdminPortfolioProject | null> {
  ensureManagementStoreFresh();
  const idx = portfolioProjectsStore.findIndex((p) => p.id === id);
  const current = idx !== -1 ? portfolioProjectsStore[idx] : await getPortfolioById(id);
  if (!current) return null;

  let category = current.category;
  if (data.categoryId) {
    const cat = portfolioCategoriesStore.find((c) => c.id === Number(data.categoryId));
    if (cat) {
      category = { id: cat.id, name: cat.name, slug: cat.slug };
    }
  }

  const updated: AdminPortfolioProject = {
    ...current,
    ...data,
    id,
    category,
    imageCount: data.images !== undefined ? data.images.length : current.imageCount,
    faqCount: data.faqs !== undefined ? data.faqs.length : current.faqCount,
    sequence: data.sequence !== undefined ? Number(data.sequence) : current.sequence,
    status: data.status || current.status,
    updatedAt: new Date().toISOString(),
  };

  if (idx !== -1) {
    portfolioProjectsStore[idx] = updated;
  } else {
    portfolioProjectsStore.push(updated);
  }

  persistManagementStoreToDisk();
  return updated;
}

export async function deletePortfolio(id: number): Promise<boolean> {
  ensureManagementStoreFresh();
  portfolioProjectsStore = portfolioProjectsStore.filter((p) => p.id !== id);
  persistManagementStoreToDisk();
  return true;
}

// Aliases for Portfolio
export const getPortfolioProjectsAdmin = getPortfolioAdmin;
export const getPortfolioProjectById = getPortfolioById;
export const createPortfolioProject = createPortfolio;
export const updatePortfolioProject = updatePortfolio;
export const deletePortfolioProject = deletePortfolio;

// ==========================================
// 4. BLOG CATEGORY MANAGEMENT FUNCTIONS
// ==========================================

export async function getBlogCategoriesAdmin(): Promise<AdminBlogCategory[]> {
  ensureManagementStoreFresh();
  return blogCategoriesStore.map((cat) => {
    const postCount = blogPostsStore.filter((b) => b.categoryId === cat.id || b.category?.name === cat.name).length;
    return {
      ...cat,
      postCount,
    };
  });
}

export async function getBlogCategoryById(id: number): Promise<AdminBlogCategory | null> {
  const cats = await getBlogCategoriesAdmin();
  return cats.find((c) => c.id === id) || blogCategoriesStore.find((c) => c.id === id) || null;
}

export async function createBlogCategory(data: Partial<AdminBlogCategory>): Promise<AdminBlogCategory> {
  ensureManagementStoreFresh();
  const newId = blogCategoriesStore.length > 0 ? Math.max(...blogCategoriesStore.map((c) => c.id)) + 1 : 1;
  const name = data.name || 'New Category';
  const slug = data.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const newCat: AdminBlogCategory = {
    id: newId,
    name,
    slug,
    description: data.description || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${name} - Aarnik Blog`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || data.description || '',
    postCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  blogCategoriesStore.push(newCat);
  persistManagementStoreToDisk();
  return newCat;
}

export async function updateBlogCategory(id: number, data: Partial<AdminBlogCategory>): Promise<AdminBlogCategory | null> {
  ensureManagementStoreFresh();
  const idx = blogCategoriesStore.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const current = blogCategoriesStore[idx];
  const updated: AdminBlogCategory = {
    ...current,
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : current.sequence,
    status: data.status || current.status,
    updatedAt: new Date().toISOString(),
  };

  blogCategoriesStore[idx] = updated;
  persistManagementStoreToDisk();
  return updated;
}

export async function deleteBlogCategory(id: number): Promise<{ success: boolean; error?: string }> {
  ensureManagementStoreFresh();
  // Relationship protection
  const associatedPosts = blogPostsStore.filter((p) => p.categoryId === id);
  if (associatedPosts.length > 0) {
    return {
      success: false,
      error: `Cannot delete blog category "${blogCategoriesStore.find((c) => c.id === id)?.name}" because it contains ${associatedPosts.length} article(s). Please reassign or delete them first.`,
    };
  }
  blogCategoriesStore = blogCategoriesStore.filter((c) => c.id !== id);
  persistManagementStoreToDisk();
  return { success: true };
}

// ==========================================
// 5. BLOG POSTS MANAGEMENT FUNCTIONS
// ==========================================

export async function getBlogPostsAdmin(): Promise<AdminBlogPost[]> {
  ensureManagementStoreFresh();
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM blog_posts ORDER BY id DESC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => {
          const mem = blogPostsStore.find((m) => m.id === r.id || m.slug === r.slug);
          const rawDate = r.publishedAt ? new Date(r.publishedAt) : new Date();
          const day = String(rawDate.getDate()).padStart(2, '0');
          const month = String(rawDate.getMonth() + 1).padStart(2, '0');
          const year = rawDate.getFullYear();
          const displayDate = `${day}-${month}-${year}`;

          return {
            id: r.id,
            slug: r.slug,
            title: r.title,
            categoryId: mem?.categoryId || 1,
            category: {
              id: mem?.categoryId || 1,
              name: r.categoryName || mem?.category?.name || 'Web Development',
              slug: r.categorySlug || mem?.category?.slug || 'web-development',
            },
            authorName: r.authorName || mem?.authorName || 'Aarnik Tech Team',
            authorRole: r.authorRole || mem?.authorRole || 'Solutions Architect',
            authorAvatar: r.authorAvatar || mem?.authorAvatar || '',
            excerpt: r.excerpt || mem?.excerpt || '',
            content: r.content || mem?.content || '',
            featuredImage: r.featuredImage || mem?.featuredImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
            readTime: r.readTime || mem?.readTime || '5 min read',
            publishedAt: String(r.publishedAt || '').substring(0, 10),
            displayDate,
            sequence: mem?.sequence || 0,
            status: (r.isPublished ? 'Active' : 'Inactive') as 'Active' | 'Inactive',
            isPublished: Boolean(r.isPublished),
            metaAuthor: mem?.metaAuthor || 'Aarnik Technology',
            metaTitle: mem?.metaTitle || `${r.title} - Aarnik Blog`,
            metaKeywords: mem?.metaKeywords || '',
            metaDescription: mem?.metaDescription || r.excerpt || '',
            createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          };
        });
      }
    } catch (e) {}
  }
  return blogPostsStore;
}

export async function getBlogPostById(id: number): Promise<AdminBlogPost | null> {
  const posts = await getBlogPostsAdmin();
  return posts.find((p) => p.id === id) || blogPostsStore.find((p) => p.id === id) || null;
}

export async function createBlogPost(data: Partial<AdminBlogPost>): Promise<AdminBlogPost> {
  ensureManagementStoreFresh();
  const newId = blogPostsStore.length > 0 ? Math.max(...blogPostsStore.map((b) => b.id)) + 1 : 1;
  const title = data.title || 'New Blog Article';
  const slug = data.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const categoryId = Number(data.categoryId) || 1;
  const cat = blogCategoriesStore.find((c) => c.id === categoryId) || { id: 1, name: 'Web Development', slug: 'web-development' };

  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();
  const displayDate = data.displayDate || `${day}-${month}-${year}`;
  const publishedAt = data.publishedAt || `${year}-${month}-${day}`;

  const newPost: AdminBlogPost = {
    id: newId,
    slug,
    title,
    categoryId: cat.id,
    category: { id: cat.id, name: cat.name, slug: cat.slug },
    authorName: data.authorName || 'Aarnik Tech Team',
    authorRole: data.authorRole || 'Solutions Architect',
    authorAvatar: data.authorAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    excerpt: data.excerpt || '',
    content: data.content || '',
    featuredImage: data.featuredImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    readTime: data.readTime || '5 min read',
    publishedAt,
    displayDate,
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    isPublished: data.status !== 'Inactive',
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${title} - Aarnik Blog`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || data.excerpt || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  blogPostsStore.unshift(newPost);
  persistManagementStoreToDisk();
  return newPost;
}

export async function updateBlogPost(id: number, data: Partial<AdminBlogPost>): Promise<AdminBlogPost | null> {
  ensureManagementStoreFresh();
  const idx = blogPostsStore.findIndex((b) => b.id === id);
  const current = idx !== -1 ? blogPostsStore[idx] : await getBlogPostById(id);
  if (!current) return null;

  let category = current.category;
  if (data.categoryId) {
    const cat = blogCategoriesStore.find((c) => c.id === Number(data.categoryId));
    if (cat) category = { id: cat.id, name: cat.name, slug: cat.slug };
  }

  const updated: AdminBlogPost = {
    ...current,
    ...data,
    id,
    category,
    sequence: data.sequence !== undefined ? Number(data.sequence) : current.sequence,
    status: data.status || current.status,
    isPublished: data.status ? data.status === 'Active' : current.isPublished,
    updatedAt: new Date().toISOString(),
  };

  if (idx !== -1) {
    blogPostsStore[idx] = updated;
  } else {
    blogPostsStore.push(updated);
  }

  persistManagementStoreToDisk();
  return updated;
}

export async function deleteBlogPost(id: number): Promise<boolean> {
  ensureManagementStoreFresh();
  blogPostsStore = blogPostsStore.filter((b) => b.id !== id);
  persistManagementStoreToDisk();
  return true;
}

// ==========================================
// 6. HIRING POSITION MANAGEMENT FUNCTIONS
// ==========================================

export async function getHiringPositionsAdmin(): Promise<AdminHiringPosition[]> {
  ensureManagementStoreFresh();
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM job_openings ORDER BY id DESC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => {
          const mem = hiringPositionsStore.find((m) => m.id === r.id || m.slug === r.slug);
          const appCount = careerApplicationsStore.filter((a) => a.jobId === r.id || a.jobTitle?.toLowerCase() === r.title?.toLowerCase()).length;
          return {
            id: r.id,
            slug: r.slug,
            title: r.title,
            department: r.department || mem?.department || 'Engineering',
            location: r.location || mem?.location || 'Ahmedabad, Gujarat',
            type: r.type || mem?.type || 'Full-Time',
            experienceLevel: r.experienceLevel || mem?.experienceLevel || '2+ Years',
            description: r.description || mem?.description || '',
            requirements: typeof r.requirements === 'string' ? JSON.parse(r.requirements) : (r.requirements || mem?.requirements || []),
            responsibilities: typeof r.responsibilities === 'string' ? JSON.parse(r.responsibilities) : (r.responsibilities || mem?.responsibilities || []),
            benefits: typeof r.benefits === 'string' ? JSON.parse(r.benefits) : (r.benefits || mem?.benefits || []),
            salaryRange: mem?.salaryRange || 'Competitive',
            vacancies: mem?.vacancies || 2,
            sequence: mem?.sequence || 0,
            status: (r.isActive ? 'Active' : 'Inactive') as 'Active' | 'Inactive',
            isActive: Boolean(r.isActive),
            faqs: mem?.faqs || [],
            faqCount: mem?.faqs?.length || mem?.faqCount || 0,
            applicationCount: appCount,
            metaAuthor: mem?.metaAuthor || 'Aarnik Technology',
            metaTitle: mem?.metaTitle || `${r.title} Opening - Aarnik Careers`,
            metaKeywords: mem?.metaKeywords || '',
            metaDescription: mem?.metaDescription || r.description || '',
            createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          };
        });
      }
    } catch (e) {}
  }
  return hiringPositionsStore.map((pos) => {
    const appCount = careerApplicationsStore.filter((a) => a.jobId === pos.id || a.jobTitle?.toLowerCase() === pos.title?.toLowerCase()).length;
    return {
      ...pos,
      applicationCount: appCount,
    };
  });
}

export async function getHiringPositionById(id: number): Promise<AdminHiringPosition | null> {
  const positions = await getHiringPositionsAdmin();
  return positions.find((p) => p.id === id) || hiringPositionsStore.find((p) => p.id === id) || null;
}

export async function createHiringPosition(data: Partial<AdminHiringPosition>): Promise<AdminHiringPosition> {
  ensureManagementStoreFresh();
  const newId = hiringPositionsStore.length > 0 ? Math.max(...hiringPositionsStore.map((h) => h.id)) + 1 : 1;
  const title = data.title || 'New Position';
  const slug = data.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const newPos: AdminHiringPosition = {
    id: newId,
    slug,
    title,
    department: data.department || 'Engineering',
    location: data.location || 'Ahmedabad, Gujarat (On-site)',
    type: data.type || 'Full-Time',
    experienceLevel: data.experienceLevel || '2 - 4 Years',
    description: data.description || '',
    requirements: data.requirements || [],
    responsibilities: data.responsibilities || [],
    benefits: data.benefits || ['Competitive salary', 'Friendly culture', 'Growth opportunities'],
    salaryRange: data.salaryRange || 'Competitive',
    vacancies: data.vacancies || 1,
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    isActive: data.status !== 'Inactive',
    faqs: data.faqs || [],
    faqCount: data.faqs?.length || 0,
    applicationCount: 0,
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${title} Opening - Aarnik Careers`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || data.description || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  hiringPositionsStore.unshift(newPos);
  persistManagementStoreToDisk();
  return newPos;
}

export async function updateHiringPosition(id: number, data: Partial<AdminHiringPosition>): Promise<AdminHiringPosition | null> {
  ensureManagementStoreFresh();
  const idx = hiringPositionsStore.findIndex((h) => h.id === id);
  const current = idx !== -1 ? hiringPositionsStore[idx] : await getHiringPositionById(id);
  if (!current) return null;

  const updated: AdminHiringPosition = {
    ...current,
    ...data,
    id,
    faqCount: data.faqs !== undefined ? data.faqs.length : current.faqCount,
    sequence: data.sequence !== undefined ? Number(data.sequence) : current.sequence,
    status: data.status || current.status,
    isActive: data.status ? data.status === 'Active' : current.isActive,
    updatedAt: new Date().toISOString(),
  };

  if (idx !== -1) {
    hiringPositionsStore[idx] = updated;
  } else {
    hiringPositionsStore.push(updated);
  }

  persistManagementStoreToDisk();
  return updated;
}

export async function deleteHiringPosition(id: number): Promise<{ success: boolean; error?: string }> {
  ensureManagementStoreFresh();
  // Relationship protection check
  const applications = careerApplicationsStore.filter((a) => a.jobId === id);
  if (applications.length > 0) {
    return {
      success: false,
      error: `Cannot delete position "${hiringPositionsStore.find((h) => h.id === id)?.title}" because it has ${applications.length} candidate application(s) linked. Please close or archive the position instead.`,
    };
  }
  hiringPositionsStore = hiringPositionsStore.filter((h) => h.id !== id);
  persistManagementStoreToDisk();
  return { success: true };
}

// ==========================================
// 7. CAREER APPLICATIONS MANAGEMENT FUNCTIONS
// ==========================================

export async function getCareerApplicationsAdmin(): Promise<AdminCareerApplication[]> {
  ensureManagementStoreFresh();
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM job_applications ORDER BY id DESC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => {
          const mem = careerApplicationsStore.find((m) => m.id === r.id);
          const rawDate = r.createdAt ? new Date(r.createdAt) : new Date();
          const displayDate = `${rawDate.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })} ${rawDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;

          return {
            id: r.id,
            jobId: r.jobId || mem?.jobId || 1,
            jobTitle: r.jobTitle || mem?.jobTitle || 'General Position',
            applicantName: r.applicantName || mem?.applicantName || 'Applicant',
            email: r.email || mem?.email || '',
            phone: r.phone || mem?.phone || '',
            experience: r.experience || mem?.experience || '1 Year',
            noticePeriod: mem?.noticePeriod || '1 Month',
            reasonForChange: mem?.reasonForChange || r.coverLetter || 'Better career growth opportunity',
            currentSalary: mem?.currentSalary || '30000',
            expectedSalary: mem?.expectedSalary || '40000',
            resumeUrl: r.resumeUrl || mem?.resumeUrl || 'https://aarniktechnology.com/resumes/default_resume.pdf',
            coverLetter: r.coverLetter || mem?.coverLetter || '',
            status: r.status || mem?.status || 'Pending',
            createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
            displayDate,
          };
        });
      }
    } catch (e) {}
  }
  return careerApplicationsStore;
}

export async function getCareerApplicationById(id: number): Promise<AdminCareerApplication | null> {
  const apps = await getCareerApplicationsAdmin();
  return apps.find((a) => a.id === id) || careerApplicationsStore.find((a) => a.id === id) || null;
}

export async function updateCareerApplicationStatus(id: number, status: string): Promise<boolean> {
  ensureManagementStoreFresh();
  const idx = careerApplicationsStore.findIndex((a) => a.id === id);
  if (idx !== -1) {
    careerApplicationsStore[idx].status = status;
  }
  persistManagementStoreToDisk();

  const p = getDbPool();
  if (p) {
    try {
      await p.query('UPDATE job_applications SET status = ? WHERE id = ?', [status, id]);
    } catch (e) {}
  }
  return true;
}

export async function deleteCareerApplication(id: number): Promise<boolean> {
  ensureManagementStoreFresh();
  careerApplicationsStore = careerApplicationsStore.filter((a) => a.id !== id);
  persistManagementStoreToDisk();
  const p = getDbPool();
  if (p) {
    try {
      await p.query('DELETE FROM job_applications WHERE id = ?', [id]);
    } catch (e) {}
  }
  return true;
}
