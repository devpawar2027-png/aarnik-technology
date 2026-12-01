import { getDbPool } from './db';
import { getProjectSettings, getCountersSettings, CounterItem, ProjectSettingsData } from './management-service-phase3';
import { getTechnologiesAdmin, AdminTechnologyItem } from './management-service-phase2';

// ==========================================
// 1. RE-EXPORT TYPES FOR ABOUT US
// ==========================================
export * from './about-types';
import type {
  AboutBannerData,
  AboutIntroductionData,
  AboutProfileData,
  AboutWhatWeDoItem,
  AboutWhatWeDoData,
  AboutWhyChooseUsItem,
  AboutWhyChooseUsData,
  AboutPrincipleItem,
  AboutPrinciplesData,
  AboutProcessStep,
  AboutDevelopmentProcessData,
  AboutIndustryServeData,
  AboutCtaData,
  AboutPageCompleteData,
} from './about-types';

// ==========================================
// 2. INITIAL SEED DATA (AARNIK APPROVED CONTENT)
// ==========================================

export const initialAboutData: AboutPageCompleteData = {
  id: 1,
  banner: {
    title: 'About Us',
    subtitle: 'Architecting High-Performance Digital Solutions with Engineering Craftsmanship & Integrity.',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'About Us',
    bannerImage: '/images/about/about-banner.svg',
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'About Us - Aarnik Technology | Leading Software Engineering Company',
    metaKeywords: 'about aarnik technology, it company ahmedabad, software engineering, nextjs, react, flutter, enterprise solutions',
    metaDescription: 'Learn about Aarnik Technology, our engineering values, company profile, guiding principles, and our commitment to building transformative digital products.',
  },
  introduction: {
    badge: 'Who We Are',
    heading: 'Innovative IT Helping Service All Over the World',
    description: 'Aarnik Technology has emerged as a premier technology engineering firm and digital innovation partner for startups, enterprises, and global brands. We bridge the gap between ambitious business ideas and scalable production systems with battle-tested agile workflows, transparent communication, and senior tech mentorship.',
    yearsExperience: 8,
    experienceBadgeTitle: 'Years in Industry',
    experienceBadgeLocation: 'Ahmedabad, Gujarat',
    image: '/images/about/about-intro-illustration.svg',
    checkpoints: [
      'Full-cycle digital delivery: from ideation, UX prototyping, to cloud-native microservices.',
      'Battle-tested modern tech stacks: Next.js 15, MySQL, Flutter, Node.js, and AWS architecture.',
      'Transparent agile collaboration with dedicated sprint managers and guaranteed SLAs.',
    ],
  },
  profile: {
    label: 'Company Profile',
    heading: 'We Are Committed to Delivering Measurable Digital Value & Lasting Technical Excellence',
    contentHtml: `<p>Founded in Ahmedabad, Gujarat, <strong>Aarnik Technology</strong> holds a reputed standing among modern software engineering firms. Our team delivers original, scalable, and high-concurrency digital solutions tailored to international and domestic enterprise requirements.</p><p>We specialize in full-stack web platforms, cross-platform mobile apps (Flutter, iOS, Android), AI/ML workflows, and enterprise ERP systems. Every project we engineer adheres to strict coding guidelines, continuous integration, and proactive maintenance retainers.</p>`,
    paragraphs: [
      'Founded in Ahmedabad, Gujarat, Aarnik Technology holds a reputed standing among modern software engineering firms. Our team delivers original, scalable, and high-concurrency digital solutions tailored to international and domestic enterprise requirements.',
      'We specialize in full-stack web platforms, cross-platform mobile apps (Flutter, iOS, Android), AI/ML workflows, and enterprise ERP systems. Every project we engineer adheres to strict coding guidelines, continuous integration, and proactive maintenance retainers.',
      'Our team is driven by client success, measurable return on investment, and technical craftsmanship, helping forward-looking businesses conquer complex market opportunities.',
    ],
  },
  counters: [], // Dynamically populated from getCountersSettings()
  ctaButtons: {
    portfolioButton: {
      text: 'Explore Portfolio',
      link: '/portfolio',
    },
    quoteButton: {
      text: 'Request a Quote',
      link: '/contact',
    },
    contactCta: {
      heading: 'Have a Project in Mind? Let’s Build Something Great Together.',
      subtitle: 'Schedule a discovery session with our senior solution architects for an initial technical blueprint and timeline estimate.',
      buttonText: 'Get in Touch',
      buttonLink: '/contact',
    },
  },
  whatWeDo: {
    label: 'What We Do',
    heading: 'Comprehensive Web & Mobile Application Development Solutions',
    subtitle: 'From responsive corporate web portals to native mobile apps and enterprise APIs, we cover your complete digital lifecycle.',
    image: '/images/about/what-we-do-illustration.svg',
    services: [
      {
        id: 1,
        title: 'Dynamic Website Development',
        shortDescription: 'High-speed, SEO-optimized dynamic websites built with Next.js, React, and headless content architectures.',
        icon: 'Globe',
        link: '/services',
        sequence: 1,
      },
      {
        id: 2,
        title: 'PHP Development',
        shortDescription: 'Reliable backend architectures, secure API integrations, and database-driven business logic with modern PHP 8.',
        icon: 'Server',
        link: '/services',
        sequence: 2,
      },
      {
        id: 3,
        title: 'Laravel Development',
        shortDescription: 'Enterprise MVC architectures, Eloquent ORM modeling, asynchronous queue workers, and RESTful APIs with Laravel.',
        icon: 'Layers',
        link: '/services',
        sequence: 3,
      },
      {
        id: 4,
        title: 'Node.js Development',
        shortDescription: 'Event-driven, low-latency microservices, real-time WebSocket communications, and high-concurrency APIs.',
        icon: 'Cpu',
        link: '/services',
        sequence: 4,
      },
      {
        id: 5,
        title: 'Angular Development',
        shortDescription: 'Type-safe single-page enterprise web applications utilizing modular components and RxJS reactive streams.',
        icon: 'Code2',
        link: '/services',
        sequence: 5,
      },
      {
        id: 6,
        title: 'React Native & Flutter Development',
        shortDescription: 'Smooth 60fps native performance across iOS and Android from single shared codebases with biometric security.',
        icon: 'Smartphone',
        link: '/services',
        sequence: 6,
      },
    ],
  },
  whyChooseUs: {
    label: 'Why Choose Us',
    heading: 'We Achieved People’s Trust by Our Great Service & Engineering Precision',
    subtitle: 'Our clients stay with us because we combine deep technical capability with unwavering professional reliability.',
    items: [
      {
        id: 1,
        number: '01',
        title: 'Professional Coding Practices',
        description: 'Writing clean, scalable code following industry-best benchmarks, design patterns, and automated test coverage.',
        icon: 'Code',
        sequence: 1,
      },
      {
        id: 2,
        number: '02',
        title: 'Reliable & Secure Solutions',
        description: 'Delivering secure, robust, and dependable technical architectures built for zero downtime and data protection.',
        icon: 'ShieldCheck',
        sequence: 2,
      },
      {
        id: 3,
        number: '03',
        title: 'Productive Development Environments',
        description: 'Maintaining transparent collaboration, weekly agile sprint demos, and proactive client communication.',
        icon: 'MessageSquare',
        sequence: 3,
      },
      {
        id: 4,
        number: '04',
        title: 'Integrity & Consistency',
        description: 'Total commitment to intellectual property protection, reliable milestones, and consistent code quality.',
        icon: 'CheckCircle2',
        sequence: 4,
      },
      {
        id: 5,
        number: '05',
        title: 'Experienced Development Teams',
        description: 'Senior software engineers, UX designers, and cloud architects ready to solve complex technical bottlenecks.',
        icon: 'Users',
        sequence: 5,
      },
      {
        id: 6,
        number: '06',
        title: 'Adoption of New Technologies',
        description: 'Continuous upgrading to modern frameworks including Next.js 15, Flutter, AI/ML pipelines, and cloud native tools.',
        icon: 'Sparkles',
        sequence: 6,
      },
      {
        id: 7,
        number: '07',
        title: 'Disciplined Timely Delivery',
        description: 'Predictable sprint velocity, disciplined timeline management, and guaranteed on-time product releases.',
        icon: 'Clock',
        sequence: 7,
      },
    ],
  },
  principles: {
    label: 'Our Foundation',
    heading: 'Our Guiding Principles & Organizational Values',
    subtitle: 'The core tenets that steer our engineering standards, company culture, and customer relationships.',
    vision: {
      number: '01',
      heading: 'Our Vision',
      badge: 'Future-Focused',
      description: 'Our group has always been delivering the most revolutionary, cost-effective, and well-timed solutions. Our work continually marks the business growth of our clients—from agile startups to global enterprises—by deploying experienced specialists who assist progressive companies in accomplishing and outshining their strategic objectives.',
      image: '/images/about/vision-illustration.svg',
    },
    mission: {
      number: '02',
      heading: 'Our Mission',
      badge: 'Purpose-Driven',
      description: 'Our roadmap starts with our mission, which is enduring. It declares our purpose as a technology company and serves as the benchmark against which we weigh our actions and decisions: To engineer digital solutions that refresh the world, inspire moments of optimism and innovation, and create lasting value that makes a tangible difference.',
      image: '/images/about/mission-illustration.svg',
    },
    values: {
      number: '03',
      heading: 'Our Values',
      badge: 'Integrity & Trust',
      description: 'Our values serve as a compass for our actions and describe how we behave in the digital world: Leadership (the courage to shape a better future through code), Collaboration (leveraging collective genius), Integrity, Passion for Craftsmanship, and Uncompromising Commitment to Quality.',
      image: '/images/about/values-illustration.svg',
    },
  },
  developmentProcess: {
    label: 'Working Methodology',
    heading: 'Our 4-Stage Development Process',
    subtitle: 'A structured, transparent methodology engineered for engineering quality, predictability, and velocity.',
    steps: [
      {
        step: '01',
        title: 'Discover',
        description: 'Understanding your business goals, target audience, technical scope, and core functional requirements through in-depth collaborative sessions.',
        icon: 'Search',
      },
      {
        step: '02',
        title: 'Design',
        description: 'Crafting intuitive UI/UX wireframes, interactive Figma prototypes, and engaging visual component architectures aligned with your brand.',
        icon: 'Palette',
      },
      {
        step: '03',
        title: 'Develop',
        description: 'Writing clean, scalable code following industry-best coding conventions, security patterns, and rigorous continuous integration testing.',
        icon: 'Code2',
      },
      {
        step: '04',
        title: 'Deploy',
        description: 'Seamless live cloud launch into production environments with zero downtime, complemented by proactive 24/7 SLA maintenance and monitoring.',
        icon: 'Rocket',
      },
    ],
  },
  industryServe: {
    label: 'Industry Serve',
    heading: 'Tailored Digital Solutions Across Diverse Global Sectors',
    subtitle: 'Deep domain expertise powering transformative digital workflows across specialized vertical industries.',
    image: '/images/about/industry-serve-illustration.svg',
    industries: [
      'E-Commerce & Retail Marketplaces',
      'Healthcare, Telemedicine & Digital Health',
      'Automotive, Telematics & Fleet Logistics',
      'Manufacturing, Supply Chain & Industrial ERP',
      'Food, Dairy & Quick Service Retail',
      'EdTech, University Portals & Certifications',
    ],
  },
  technologies: [], // Dynamically populated from getTechnologiesAdmin()
  projectSettings: {} as any, // Dynamically populated from getProjectSettings()
  status: 'Active',
  updatedAt: new Date().toISOString(),
};

// Global in-memory singleton store
const globalForAbout = globalThis as unknown as { aboutPageStore: AboutPageCompleteData };
if (!globalForAbout.aboutPageStore) {
  globalForAbout.aboutPageStore = { ...initialAboutData };
}

// ==========================================
// 3. DATABASE INITIALIZATION & SYNCHRONIZATION
// ==========================================

export async function ensureAboutTable(): Promise<void> {
  const pool = getDbPool();
  if (!pool) return;

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS about_page_content (
        id INT PRIMARY KEY AUTO_INCREMENT,
        section_key VARCHAR(100) UNIQUE NOT NULL DEFAULT 'about_main',
        data_json LONGTEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Active',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    const [rows]: any = await pool.query('SELECT id, data_json FROM about_page_content WHERE section_key = "about_main" LIMIT 1');
    if (!rows || rows.length === 0) {
      await pool.query(
        'INSERT INTO about_page_content (section_key, data_json, status, updated_at) VALUES ("about_main", ?, "Active", NOW())',
        [JSON.stringify(globalForAbout.aboutPageStore)]
      );
    }
  } catch (err) {
    console.warn('[about-service] ensureAboutTable error:', err);
  }
}

// ==========================================
// 4. MAIN DATA FETCHER (PUBLIC & ADMIN)
// ==========================================

export async function getAboutPageData(): Promise<AboutPageCompleteData> {
  await ensureAboutTable();

  let storedData: AboutPageCompleteData = globalForAbout.aboutPageStore;

  // Attempt reading from MySQL
  const pool = getDbPool();
  if (pool) {
    try {
      const [rows]: any = await pool.query('SELECT data_json, status, updated_at FROM about_page_content WHERE section_key = "about_main" LIMIT 1');
      if (rows && rows.length > 0 && rows[0].data_json) {
        const parsed = JSON.parse(rows[0].data_json);
        storedData = {
          ...storedData,
          ...parsed,
          status: rows[0].status || parsed.status || 'Active',
          updatedAt: rows[0].updated_at ? new Date(rows[0].updated_at).toISOString() : storedData.updatedAt,
        };
      }
    } catch (err) {
      console.warn('[about-service] Error reading about_page_content from MySQL:', err);
    }
  }

  // Merge live dynamic dependencies:
  // 1. Live Counters from Settings -> Counter
  let liveCounters: CounterItem[] = [];
  try {
    liveCounters = await getCountersSettings();
  } catch (e) {
    liveCounters = [];
  }

  // 2. Live Project Settings from Settings -> Project (phone, email, address)
  let liveSettings: ProjectSettingsData = {} as any;
  try {
    liveSettings = await getProjectSettings();
  } catch (e) {
    liveSettings = {} as any;
  }

  // 3. Live Technologies from Technologies Module
  let liveTechnologies: AdminTechnologyItem[] = [];
  try {
    liveTechnologies = await getTechnologiesAdmin();
  } catch (e) {
    liveTechnologies = [];
  }

  return {
    ...storedData,
    counters: liveCounters && liveCounters.length > 0 ? liveCounters : storedData.counters,
    projectSettings: liveSettings && liveSettings.companyName ? liveSettings : storedData.projectSettings,
    technologies: liveTechnologies && liveTechnologies.length > 0 ? liveTechnologies : storedData.technologies,
  };
}

// ==========================================
// 5. UPDATE FUNCTION (ADMIN CRUD)
// ==========================================

export async function updateAboutPageData(
  updates: Partial<AboutPageCompleteData>
): Promise<AboutPageCompleteData> {
  const current = await getAboutPageData();

  const merged: AboutPageCompleteData = {
    ...current,
    ...updates,
    banner: { ...current.banner, ...(updates.banner || {}) },
    introduction: { ...current.introduction, ...(updates.introduction || {}) },
    profile: { ...current.profile, ...(updates.profile || {}) },
    ctaButtons: { ...current.ctaButtons, ...(updates.ctaButtons || {}) },
    whatWeDo: { ...current.whatWeDo, ...(updates.whatWeDo || {}) },
    whyChooseUs: { ...current.whyChooseUs, ...(updates.whyChooseUs || {}) },
    principles: { ...current.principles, ...(updates.principles || {}) },
    developmentProcess: { ...current.developmentProcess, ...(updates.developmentProcess || {}) },
    industryServe: { ...current.industryServe, ...(updates.industryServe || {}) },
    status: updates.status || current.status || 'Active',
    updatedAt: new Date().toISOString(),
  };

  // Update in-memory singleton
  globalForAbout.aboutPageStore = merged;

  // Persist to MySQL
  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query(
        `INSERT INTO about_page_content (section_key, data_json, status, updated_at)
         VALUES ("about_main", ?, ?, NOW())
         ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), status = VALUES(status), updated_at = NOW()`,
        [JSON.stringify(merged), merged.status]
      );
    } catch (err) {
      console.warn('[about-service] Error persisting to about_page_content:', err);
    }
  }



  return merged;
}
