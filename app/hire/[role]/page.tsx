import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Palette,
  BookOpen,
  TrendingUp,
  Briefcase,
  Users,
  FileCode,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import QuoteForm from '@/components/forms/QuoteForm';

interface HireRoleConfig {
  title: string;
  tagline: string;
  category: string;
  experience: string;
  onboardingTime: string;
  iconName: string;
  overview: string;
  coreSkills: string[];
  responsibilities: string[];
  deliverables: string[];
}

const hireRolesData: Record<string, HireRoleConfig> = {
  'graphic-designer': {
    title: 'Hire Expert Graphic & UI Designers',
    tagline: 'Transform your brand vision into stunning visual identities, marketing collateral, and UI assets',
    category: 'Creative Design & Branding',
    experience: '3 - 6+ Years',
    onboardingTime: 'Within 24 - 48 Hours',
    iconName: 'Palette',
    overview:
      'Our dedicated graphic and UI designers craft high-impact marketing materials, social media creatives, corporate pitch decks, brand guidelines, and vector iconography tailored to your corporate aesthetic.',
    coreSkills: [
      'Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
      'Figma & Modern Design Systems',
      'Corporate Branding & Vector Typography',
      'Social Media Ads & Campaign Visuals',
      'Infographics & Pitch Deck Slide Decks',
      'Print Media & Packaging Layouts',
    ],
    responsibilities: [
      'Design cohesive social media campaign assets and promotional banners',
      'Develop modern brand books, typography guidelines, and logo marks',
      'Collaborate with developers to deliver production-ready SVG and WebP assets',
      'Produce print-ready brochures, annual reports, and corporate stationery',
    ],
    deliverables: [
      'High-resolution print and web asset packages',
      'Figma design tokens and component libraries',
      'Fully layered source files (AI, PSD, FIG)',
      'Fast turnaround on revision requests',
    ],
  },
  'content-writer': {
    title: 'Hire Professional Technical & Content Writers',
    tagline: 'Compelling SEO-optimized articles, technical documentation, and high-converting marketing copy',
    category: 'Content Marketing & Technical Copy',
    experience: '2 - 5+ Years',
    onboardingTime: 'Within 24 - 48 Hours',
    iconName: 'BookOpen',
    overview:
      'Hire dedicated content strategists proficient in technical software blogging, whitepapers, email newsletter sequences, landing page copywriting, and search engine optimization.',
    coreSkills: [
      'SEO Keyword Research & On-Page Optimization',
      'Technical Software Writing & API Documentation',
      'High-Converting Landing Page & Ad Copywriting',
      'Email Marketing Drip Sequences',
      'B2B Case Studies & Executive Whitepapers',
      'Grammarly & Copyscape 100% Originality Compliance',
    ],
    responsibilities: [
      'Write informative, thoroughly researched software engineering blog posts',
      'Draft persuasive landing page copy that drives user demo signups',
      'Optimize articles to rank for competitive commercial keywords on Google',
      'Produce case studies highlighting client ROI and architectural breakthroughs',
    ],
    deliverables: [
      '100% plagiarism-free, Grammarly-vetted articles',
      'Complete meta titles, descriptions, and OpenGraph tags',
      'Weekly content calendar management and publication schedules',
      'Monthly organic search performance audits',
    ],
  },
  'social-media-manager': {
    title: 'Hire Growth-Focused Social Media Managers',
    tagline: 'Amplify brand reach, foster community engagement, and run performance campaigns across platforms',
    category: 'Digital Growth & Social Strategy',
    experience: '3 - 5+ Years',
    onboardingTime: 'Within 24 - 48 Hours',
    iconName: 'TrendingUp',
    overview:
      'Boost your corporate digital footprint with dedicated social media strategists skilled in organic community growth, LinkedIn thought leadership, Instagram reels, and paid performance ads.',
    coreSkills: [
      'LinkedIn B2B Company Page & Executive Branding',
      'Meta (Facebook & Instagram) Ad Campaigns',
      'Hashtag Strategy, Trend Jacking & Content Scheduling',
      'Community Management & Inbound Comment Triage',
      'Analytics Reporting (Hootsuite, Buffer, Meta Suite)',
      'Influencer Collaboration & PR Outreach',
    ],
    responsibilities: [
      'Formulate and execute a monthly cross-channel social media roadmap',
      'Publish daily curated posts, infographics, customer testimonials, and polls',
      'Actively monitor brand mentions and engage with industry thought leaders',
      'Analyze reach, impression metrics, and conversion rates to refine strategy',
    ],
    deliverables: [
      'Weekly approved content calendars with creative mockups',
      'Comprehensive monthly analytics and ROAS audit reports',
      'Continuous community engagement and response handling',
      'Paid ad copy and audience targeting recommendations',
    ],
  },
  'back-office-executive': {
    title: 'Hire Reliable Back Office & Data Executives',
    tagline: 'Streamline administrative operations, CRM data integrity, and billing workflows with precision',
    category: 'Operations & Business Support',
    experience: '2 - 4+ Years',
    onboardingTime: 'Within 24 Hours',
    iconName: 'Briefcase',
    overview:
      'Ensure flawless daily operations with dedicated back-office executives specializing in CRM data hygiene, order verification, customer email triage, document archiving, and invoice reconciliation.',
    coreSkills: [
      'Advanced Excel, Google Sheets & Pivot Tables',
      'CRM Data Management (Salesforce, HubSpot, Zoho)',
      'Invoice Reconciliation & Basic Accounting Support',
      'Catalog & Inventory Data Entry Verification',
      'Email Correspondence & Ticket Management (Zendesk)',
      'Strict Confidentiality & Data Privacy Adherence',
    ],
    responsibilities: [
      'Maintain error-free records across enterprise databases and CRMs',
      'Verify vendor invoices, purchase orders, and payment receipts',
      'Handle customer support email inquiries and forward urgent escalations',
      'Generate weekly administrative reports and operational summaries',
    ],
    deliverables: [
      'Clean, deduplicated CRM and spreadsheet records',
      'Daily activity timesheets and completed task logs',
      'Timely responses to customer and vendor queries',
      'Streamlined digital filing systems compliant with security protocols',
    ],
  },
  'business-development-executive': {
    title: 'Hire Dynamic Business Development Executives',
    tagline: 'Accelerate your client acquisition, B2B lead generation, and outbound sales pipeline',
    category: 'Sales & Revenue Expansion',
    experience: '3 - 6+ Years',
    onboardingTime: 'Within 48 Hours',
    iconName: 'Users',
    overview:
      'Fuel top-line revenue growth by hiring proactive B2B sales professionals skilled in cold email prospecting, LinkedIn outreach, product demo presentations, and contract negotiations.',
    coreSkills: [
      'B2B Outbound Lead Generation & Cold Email Campaigns',
      'LinkedIn Sales Navigator & Prospect Scraping',
      'Discovery Call Qualification & Pitch Deck Delivery',
      'Deal Negotiation & Contract Closing Strategies',
      'CRM Pipeline Maintenance & Revenue Forecasting',
      'Follow-Up Automation via Email & WhatsApp API',
    ],
    responsibilities: [
      'Identify and qualify high-value corporate decision-makers globally',
      'Conduct introductory discovery calls to unearth client pain points',
      'Coordinate technical demos with software architects and proposal teams',
      'Nurture enterprise leads through structured follow-up sequences',
    ],
    deliverables: [
      'Targeted B2B prospect lists verified for email deliverability',
      'Scheduled discovery appointments on your sales calendar',
      'Daily outreach metrics and pipeline velocity updates',
      'Consistent deal conversions and revenue pipeline contribution',
    ],
  },
  'php-laravel-developer': {
    title: 'Hire Senior PHP & Laravel Developers',
    tagline: 'Build secure, enterprise-grade web applications, REST APIs, and custom CRM systems',
    category: 'Backend & Full-Stack Web Development',
    experience: '3 - 7+ Years',
    onboardingTime: 'Within 48 Hours',
    iconName: 'FileCode',
    overview:
      'Scale your web applications with senior PHP / Laravel engineers experienced in Eloquent ORM, MySQL optimization, queuing services (Redis), payment gateways, and microservice APIs.',
    coreSkills: [
      'PHP 8.2+ & Laravel Framework Mastery',
      'Relational Database Architecture (MySQL / PostgreSQL)',
      'RESTful & GraphQL API Design and Documentation',
      'Queues, Jobs & Caching with Redis / Memcached',
      'Third-Party Payment Gateways (Stripe, Razorpay, PayPal)',
      'Docker, Git Version Control & CI/CD Pipelines',
    ],
    responsibilities: [
      'Architect modular, scalable backend logic adhering to MVC design patterns',
      'Optimize database queries and schema indexes for sub-10ms response times',
      'Integrate third-party SaaS APIs, webhooks, and asynchronous message queues',
      'Write comprehensive unit and feature test suites (PHPUnit / Pest)',
    ],
    deliverables: [
      'Clean, PSR-compliant, well-documented source code',
      'Direct commits to your private GitHub or GitLab repository',
      'Daily Scrum participation and Jira ticket updates',
      'High-performance, secure production deployments',
    ],
  },
};

interface HireRolePageProps {
  params: Promise<{ role: string }>;
}

export async function generateMetadata({ params }: HireRolePageProps) {
  const { role } = await params;
  const config = hireRolesData[role];

  if (!config) {
    return { title: 'Hire Dedicated Professionals - Aarnik Technology' };
  }

  return {
    title: `${config.title} | Aarnik Technology Ahmedabad`,
    description: config.overview,
  };
}

export default async function HireRolePage({ params }: HireRolePageProps) {
  const { role } = await params;
  const config = hireRolesData[role];

  if (!config) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>{config.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              {config.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {config.tagline}
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center space-x-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                <Clock className="w-3.5 h-3.5 text-[#0B3D91]" />
                <span>Onboarding: {config.onboardingTime}</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                <Briefcase className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>Experience: {config.experience}</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Strict Non-Disclosure Agreement</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Hiring Form */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Skills & Inclusions */}
            <div className="lg:col-span-7 space-y-12">
              {/* Role Overview */}
              <div>
                <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider">
                  Role Capabilities &amp; Expertise
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-4">
                  Why Hire From Aarnik Technology?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {config.overview}
                </p>
              </div>

              {/* Core Skill Matrix */}
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Core Technical &amp; Operational Proficiencies
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {config.coreSkills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-start space-x-2.5 text-xs sm:text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Responsibilities & Deliverables */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-slate-900">
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    {config.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0B3D91] mt-2 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-bold text-slate-900">
                    Direct Deliverables
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    {config.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] mt-2 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Assurances Banner */}
              <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 space-y-3">
                <h4 className="text-sm font-bold text-[#0B3D91] uppercase tracking-wider">
                  The Aarnik Hiring Guarantee
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700">
                  <div>
                    <span className="font-bold block text-slate-900">100% Risk Free</span>
                    <span>1-week risk-free trial to evaluate code quality and pace.</span>
                  </div>
                  <div>
                    <span className="font-bold block text-slate-900">Easy Replacement</span>
                    <span>Instant replacement if team dynamics require changes.</span>
                  </div>
                  <div>
                    <span className="font-bold block text-slate-900">Direct Contact</span>
                    <span>Seamless communication via your favorite tools (Slack, Teams).</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry / Hiring Form */}
            <div className="lg:col-span-5" id="hire-form">
              <div className="sticky top-28 bg-white rounded-3xl p-8 border border-slate-200 shadow-2xl space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-1.5 bg-red-50 text-[#EF4444] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3 h-3" />
                    <span>Instant Candidate Profiles</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Hire Dedicated {config.title.replace('Hire Expert ', '').replace('Hire Professional ', '').replace('Hire Growth-Focused ', '').replace('Hire Reliable ', '').replace('Hire Dynamic ', '').replace('Hire Senior ', '')}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Receive vetted CVs and schedule technical video interviews today.
                  </p>
                </div>

                <QuoteForm initialService={`Hire: ${config.title}`} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

