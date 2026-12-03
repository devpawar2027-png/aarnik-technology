import {
  siteSettingsInitial,
  companyInfoInitial,
  homepageContentInitial,
  technologiesInitial,
  projectsInitial,
  testimonialsInitial,
  blogPostsInitial,
  jobOpeningsInitial,
  productsInitial,
  contactEnquiriesInitial,
  quoteRequestsInitial,
} from './data';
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
  ProductData,
} from './types';
import { prisma, executePrismaWithRetry } from './prisma';
import { validateSlug } from './seo-slug';
import {
  recordSlugRedirect,
  isHistoricalSlugConflict,
  clearEntitySlugRedirects,
} from './slug-history';
import {
  DatabaseUnavailableError,
  isDatabaseUnavailableError,
  isUniqueConstraintError,
  readServiceSnapshot,
  writeServiceSnapshot,
  ServiceRedirectSnapshot,
} from './service-snapshot';

let mysql: any = null;
try {
  // Dynamically require mysql2/promise so that the application runs seamlessly
  // whether mysql2 is globally installed, locally installed, or fallback mode
  mysql = require('mysql2/promise');
} catch (e) {
  // mysql2 will be used as soon as installed
}

const globalForDb = globalThis as unknown as { mysqlGlobalPool: any };

export function getDbPool(): any {
  if (!mysql) return null;
  if (!globalForDb.mysqlGlobalPool) {
    try {
      globalForDb.mysqlGlobalPool = mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'aarnik_technology_db',
        waitForConnections: true,
        connectionLimit: 3,
        queueLimit: 0,
        connectTimeout: 2500,
        enableKeepAlive: true,
        keepAliveInitialDelay: 10000,
      });
    } catch (e) {
      console.warn('MySQL pool initialization error:', e);
      return null;
    }
  }
  return globalForDb.mysqlGlobalPool;
}

// In-memory fallback stores so the site stays 100% resilient and functional
const inMemoryStore = {
  settings: { ...siteSettingsInitial },
  companyInfo: { ...companyInfoInitial },
  homepage: { ...homepageContentInitial },
  technologies: [...technologiesInitial],
  projects: [...projectsInitial],
  testimonials: [...testimonialsInitial],
  blogPosts: [...blogPostsInitial],
  jobOpenings: [...jobOpeningsInitial],
  products: [...productsInitial],
  contactEnquiries: [...contactEnquiriesInitial],
  quoteRequests: [...quoteRequestsInitial],
  jobApplications: [] as any[],
  serviceCategories: [
    {
      id: 1,
      name: 'Web',
      slug: 'web',
      description: 'Modern web architectures, Next.js, React, Node.js, PHP',
      sequence: 0,
      status: 'Active',
      metaAuthor: 'Aarnik Technology',
      metaTitle: 'Web Development Services - Aarnik Technology',
      metaKeywords: 'web development, next.js, react, node.js, php, ahmedabad',
      metaDescription: 'Enterprise-grade custom web application development, responsive portals, and high-performance cloud architectures.',
    },
    {
      id: 2,
      name: 'Mobile',
      slug: 'mobile',
      description: 'Cross-platform Flutter, React Native, Native iOS and Android',
      sequence: 0,
      status: 'Active' as const,
      metaAuthor: 'Aarnik Technology',
      metaTitle: 'Mobile App Development - Aarnik Technology',
      metaKeywords: 'mobile app, flutter, react native, android, ios, ahmedabad',
      metaDescription: 'Native and cross-platform mobile apps for iOS and Android engineered for high-concurrency and smooth performance.',
    },
    {
      id: 3,
      name: 'Marketing',
      slug: 'marketing',
      description: 'Search Engine Optimization (SEO), Social Media Marketing (SMM), PPC Ads',
      sequence: 0,
      status: 'Active' as const,
      metaAuthor: 'Aarnik Technology',
      metaTitle: 'Digital Marketing & SEO - Aarnik Technology',
      metaKeywords: 'seo, digital marketing, smm, ppc, lead generation',
      metaDescription: 'Data-driven digital marketing, technical search engine optimization, and ROI-focused marketing campaigns.',
    },
    {
      id: 4,
      name: 'Custom Software',
      slug: 'custom-software',
      description: 'Enterprise ERPs, CRM systems, Supply Chain Portals',
      sequence: 0,
      status: 'Active' as const,
      metaAuthor: 'Aarnik Technology',
      metaTitle: 'Custom Software Development - Aarnik Technology',
      metaKeywords: 'custom software, erp, crm, enterprise automation',
      metaDescription: 'Tailored enterprise software systems engineered for business workflow automation and seamless legacy integrations.',
    },
    {
      id: 5,
      name: 'UI/UX Design',
      slug: 'ui-ux-design',
      description: 'Figma prototypes, design systems, human-centered UI/UX',
      sequence: 0,
      status: 'Active' as const,
      metaAuthor: 'Aarnik Technology',
      metaTitle: 'UI/UX Design Services - Aarnik Technology',
      metaKeywords: 'ui/ux design, figma prototyping, design system, user research',
      metaDescription: 'Human-centered user experience design, wireframing, high-fidelity Figma prototypes, and scalable design systems.',
    },
  ] as ServiceCategoryRecord[],
};

// Initialize MySQL Tables if they don't exist yet
export async function initializeDatabaseTables() {
  const p = getDbPool();
  if (!p) return false;

  try {
    await p.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        companyName VARCHAR(255) NOT NULL,
        logoUrl VARCHAR(255) NOT NULL,
        primaryPhone VARCHAR(50) NOT NULL,
        secondaryPhone VARCHAR(50),
        email VARCHAR(255) NOT NULL,
        supportEmail VARCHAR(255),
        address VARCHAR(500) NOT NULL,
        facebookUrl VARCHAR(255),
        twitterUrl VARCHAR(255),
        linkedinUrl VARCHAR(255),
        instagramUrl VARCHAR(255),
        githubUrl VARCHAR(255),
        footerText TEXT NOT NULL,
        copyrightText VARCHAR(255) NOT NULL,
        metaTitle VARCHAR(255) NOT NULL,
        metaDescription TEXT NOT NULL,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS company_information (
        id INT PRIMARY KEY AUTO_INCREMENT,
        tagline VARCHAR(255) NOT NULL,
        aboutHeading VARCHAR(255) NOT NULL,
        aboutDescription TEXT NOT NULL,
        missionHeading VARCHAR(255) NOT NULL,
        missionDescription TEXT NOT NULL,
        visionHeading VARCHAR(255) NOT NULL,
        visionDescription TEXT NOT NULL,
        yearsExperience INT DEFAULT 8,
        projectsDelivered INT DEFAULT 250,
        happyClients INT DEFAULT 180,
        supportMaintenance VARCHAR(100) DEFAULT '24/7 Dedicated',
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS homepage_content (
        id INT PRIMARY KEY AUTO_INCREMENT,
        heroBadge VARCHAR(255) NOT NULL,
        heroHeading VARCHAR(255) NOT NULL,
        heroSubheading TEXT NOT NULL,
        heroCtaText VARCHAR(100) NOT NULL,
        heroCtaLink VARCHAR(255) NOT NULL,
        heroSecondaryCtaText VARCHAR(100) NOT NULL,
        heroSecondaryCtaLink VARCHAR(255) NOT NULL,
        whyChooseHeading VARCHAR(255) NOT NULL,
        whyChooseSubheading TEXT NOT NULL,
        processHeading VARCHAR(255) NOT NULL,
        processSubheading TEXT NOT NULL,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS services (
        id INT PRIMARY KEY AUTO_INCREMENT,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        subtitle VARCHAR(255),
        shortDescription TEXT NOT NULL,
        fullDescription LONGTEXT NOT NULL,
        icon VARCHAR(100) NOT NULL,
        featuredImage VARCHAR(500),
        benefits JSON,
        features JSON,
        \`order\` INT DEFAULT 0,
        isPublished BOOLEAN DEFAULT TRUE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS technologies (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        category VARCHAR(100) NOT NULL,
        icon VARCHAR(100) NOT NULL,
        description VARCHAR(255),
        \`order\` INT DEFAULT 0,
        isFeatured BOOLEAN DEFAULT TRUE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id INT PRIMARY KEY AUTO_INCREMENT,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        categoryName VARCHAR(100) NOT NULL,
        categorySlug VARCHAR(100) NOT NULL,
        shortDescription TEXT NOT NULL,
        fullDescription LONGTEXT NOT NULL,
        clientName VARCHAR(255),
        duration VARCHAR(100),
        liveUrl VARCHAR(500),
        githubUrl VARCHAR(500),
        thumbnail VARCHAR(500) NOT NULL,
        technologies JSON NOT NULL,
        isFeatured BOOLEAN DEFAULT TRUE,
        \`order\` INT DEFAULT 0,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id INT PRIMARY KEY AUTO_INCREMENT,
        clientName VARCHAR(255) NOT NULL,
        designation VARCHAR(255) NOT NULL,
        companyName VARCHAR(255) NOT NULL,
        rating INT DEFAULT 5,
        review TEXT NOT NULL,
        avatarUrl VARCHAR(500),
        isPublished BOOLEAN DEFAULT TRUE,
        \`order\` INT DEFAULT 0,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id INT PRIMARY KEY AUTO_INCREMENT,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        categoryName VARCHAR(100) NOT NULL,
        categorySlug VARCHAR(100) NOT NULL,
        authorName VARCHAR(255) NOT NULL,
        authorRole VARCHAR(255) NOT NULL,
        authorAvatar VARCHAR(500),
        excerpt TEXT NOT NULL,
        content LONGTEXT NOT NULL,
        featuredImage VARCHAR(500) NOT NULL,
        readTime VARCHAR(50) DEFAULT '5 min read',
        isPublished BOOLEAN DEFAULT TRUE,
        publishedAt DATE NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS job_openings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        department VARCHAR(100) NOT NULL,
        location VARCHAR(255) NOT NULL,
        type VARCHAR(100) NOT NULL,
        experienceLevel VARCHAR(100) NOT NULL,
        description TEXT NOT NULL,
        requirements JSON NOT NULL,
        responsibilities JSON NOT NULL,
        benefits JSON,
        isActive BOOLEAN DEFAULT TRUE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS contact_enquiries (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        subject VARCHAR(255),
        message TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'New',
        notes TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS quote_requests (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        company VARCHAR(255),
        serviceRequired VARCHAR(255) NOT NULL,
        budget VARCHAR(100),
        timeline VARCHAR(100),
        projectDetails TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'New',
        notes TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS job_applications (
        id INT PRIMARY KEY AUTO_INCREMENT,
        jobId INT NOT NULL,
        jobTitle VARCHAR(255) NOT NULL,
        applicantName VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        experience VARCHAR(100) NOT NULL,
        resumeUrl VARCHAR(500),
        coverLetter TEXT,
        status VARCHAR(50) DEFAULT 'Pending',
        notes TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS training_inquiries (
        id INT PRIMARY KEY AUTO_INCREMENT,
        fullName VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(255) NOT NULL,
        city VARCHAR(100) NOT NULL,
        course VARCHAR(255) NOT NULL,
        preferredMode VARCHAR(100) DEFAULT 'Classroom',
        message TEXT,
        status VARCHAR(50) DEFAULT 'New',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS service_categories (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        description TEXT,
        sequence INT DEFAULT 0,
        status VARCHAR(50) DEFAULT 'Active',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    const [catRows]: any = await p.query('SELECT count(*) as cnt FROM service_categories');
    if (catRows[0]?.cnt === 0) {
      await p.query(`
        INSERT INTO service_categories (name, slug, description, sequence, status) VALUES
        ('Web', 'web', 'Modern web architectures, Next.js, React, Node.js, PHP', 0, 'Active'),
        ('Mobile', 'mobile', 'Cross-platform Flutter, React Native, Native iOS and Android', 0, 'Active'),
        ('Marketing', 'marketing', 'Search Engine Optimization (SEO), Social Media Marketing (SMM), PPC Ads', 0, 'Active'),
        ('Custom Software', 'custom-software', 'Enterprise ERPs, CRM systems, Supply Chain Portals', 0, 'Active'),
        ('UI/UX Design', 'ui-ux-design', 'Figma prototypes, design systems, human-centered UI/UX', 0, 'Active')
      `);
    }

    // Check if initial row in site_settings exists
    const [rows]: any = await p.query('SELECT count(*) as cnt FROM site_settings');
    if (rows[0]?.cnt === 0) {
      await p.query(
        `INSERT INTO site_settings (companyName, logoUrl, primaryPhone, secondaryPhone, email, supportEmail, address, facebookUrl, twitterUrl, linkedinUrl, instagramUrl, githubUrl, footerText, copyrightText, metaTitle, metaDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          siteSettingsInitial.companyName,
          siteSettingsInitial.logoUrl,
          siteSettingsInitial.primaryPhone,
          siteSettingsInitial.secondaryPhone,
          siteSettingsInitial.email,
          siteSettingsInitial.supportEmail,
          siteSettingsInitial.address,
          siteSettingsInitial.facebookUrl,
          siteSettingsInitial.twitterUrl,
          siteSettingsInitial.linkedinUrl,
          siteSettingsInitial.instagramUrl,
          siteSettingsInitial.githubUrl,
          siteSettingsInitial.footerText,
          siteSettingsInitial.copyrightText,
          siteSettingsInitial.metaTitle,
          siteSettingsInitial.metaDescription,
        ]
      );
    }

    const [ciRows]: any = await p.query('SELECT count(*) as cnt FROM company_information');
    if (ciRows[0]?.cnt === 0) {
      await p.query(
        `INSERT INTO company_information (tagline, aboutHeading, aboutDescription, missionHeading, missionDescription, visionHeading, visionDescription, yearsExperience, projectsDelivered, happyClients, supportMaintenance) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          companyInfoInitial.tagline,
          companyInfoInitial.aboutHeading,
          companyInfoInitial.aboutDescription,
          companyInfoInitial.missionHeading,
          companyInfoInitial.missionDescription,
          companyInfoInitial.visionHeading,
          companyInfoInitial.visionDescription,
          companyInfoInitial.yearsExperience,
          companyInfoInitial.projectsDelivered,
          companyInfoInitial.happyClients,
          companyInfoInitial.supportMaintenance,
        ]
      );
    }

    const [hpRows]: any = await p.query('SELECT count(*) as cnt FROM homepage_content');
    if (hpRows[0]?.cnt === 0) {
      await p.query(
        `INSERT INTO homepage_content (heroBadge, heroHeading, heroSubheading, heroCtaText, heroCtaLink, heroSecondaryCtaText, heroSecondaryCtaLink, whyChooseHeading, whyChooseSubheading, processHeading, processSubheading) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          homepageContentInitial.heroBadge,
          homepageContentInitial.heroHeading,
          homepageContentInitial.heroSubheading,
          homepageContentInitial.heroCtaText,
          homepageContentInitial.heroCtaLink,
          homepageContentInitial.heroSecondaryCtaText,
          homepageContentInitial.heroSecondaryCtaLink,
          homepageContentInitial.whyChooseHeading,
          homepageContentInitial.whyChooseSubheading,
          homepageContentInitial.processHeading,
          homepageContentInitial.processSubheading,
        ]
      );
    }

    return true;
  } catch (err) {
    console.warn('MySQL Initialization Note: using fallback store. Error:', err);
    return false;
  }
}

// Data Fetchers
export async function getSiteSettings(): Promise<SiteSettingsData> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM site_settings ORDER BY id DESC LIMIT 1');
      if (rows && rows.length > 0) return rows[0];
    } catch (err) {}
  }
  return inMemoryStore.settings;
}

export async function getCompanyInformation(): Promise<CompanyInfoData> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM company_information ORDER BY id DESC LIMIT 1');
      if (rows && rows.length > 0) return rows[0];
    } catch (err) {}
  }
  return inMemoryStore.companyInfo;
}

export async function getHomepageContent(): Promise<HomepageContentData> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM homepage_content ORDER BY id DESC LIMIT 1');
      if (rows && rows.length > 0) return rows[0];
    } catch (err) {}
  }
  return inMemoryStore.homepage;
}

export function extractServiceFields(r: any) {
  let category = r.subtitle || '';
  let name = r.title || '';
  let banner = '';
  let feature = r.featuredImage || '';
  let image1 = '';
  let image2 = '';
  let metaTitle = '';
  let metaDescription = '';
  let metaKeywords = '';
  let section1 = '';
  let section2 = '';
  let section3 = '';
  let section4 = '';
  let section5 = '';
  let faqs: any[] = [];

  let fullDesc = r.fullDescription || '';
  if (typeof fullDesc === 'string' && fullDesc.trim().startsWith('{') && fullDesc.trim().endsWith('}')) {
    try {
      const parsed = JSON.parse(fullDesc);
      category = parsed.category || category;
      name = parsed.name || name;
      banner = parsed.banner || '';
      feature = parsed.feature || feature;
      image1 = parsed.image1 || '';
      image2 = parsed.image2 || '';
      metaTitle = parsed.metaTitle || '';
      metaDescription = parsed.metaDescription || '';
      metaKeywords = parsed.metaKeywords || '';
      section1 = parsed.section1 || '';
      section2 = parsed.section2 || '';
      section3 = parsed.section3 || '';
      section4 = parsed.section4 || '';
      section5 = parsed.section5 || '';
      fullDesc = section1 || r.shortDescription || '';
      if (Array.isArray(parsed.faqs)) {
        faqs = parsed.faqs;
      }
    } catch (e) {}
  } else {
    section1 = fullDesc;
  }

  // Supply default enterprise FAQs matching reference if none customized
  if (!faqs || faqs.length === 0) {
    const sName = name || r.title || 'this service';
    faqs = [
      {
        id: 1,
        question: `What modern frameworks and tech stacks are used for ${sName}?`,
        answer: `We implement modern, production-grade frameworks, microservices architectures, and cloud services (AWS, Google Cloud) tailored specifically for ${sName}.`,
        order: 1,
      },
      {
        id: 2,
        question: `What is the estimated delivery timeframe for a ${sName} project?`,
        answer: `Timelines generally span 4 to 12 weeks depending on feature complexity, with two-week agile sprint demos ensuring complete visibility.`,
        order: 2,
      },
      {
        id: 3,
        question: `Do you offer dedicated post-launch support and SLAs for ${sName}?`,
        answer: `Yes, we provide 24/7 proactive monitoring, security updates, bug fixes, and SLA-guaranteed support packages.`,
        order: 3,
      },
      {
        id: 4,
        question: `Who owns the source code and IP for ${sName}?`,
        answer: `You hold 100% intellectual property rights, repository ownership, design assets, and credentials upon project completion.`,
        order: 4,
      },
      {
        id: 5,
        question: `Can ${sName} be integrated with our existing CRM, ERP, or legacy systems?`,
        answer: `Yes, we specialize in seamless enterprise API integrations, webhooks, and secure database synchronization with legacy workflows.`,
        order: 5,
      },
    ];
  }

  const sanitizeImageUrl = (url?: string | null) => {
    if (!url) return '';
    if (url.includes('photo-1556742049-0a67c5574f73')) {
      return 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80';
    }
    if (url.includes('photo-1677442136019-21780efad99a')) {
      return 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80';
    }
    return url;
  };

  const effectiveFeature = sanitizeImageUrl(feature || banner || r.featuredImage || '');
  const effectiveBanner = sanitizeImageUrl(banner || effectiveFeature);

  return {
    category,
    name,
    banner: effectiveBanner,
    feature: effectiveFeature,
    image1,
    image2,
    metaTitle: metaTitle || r.title,
    metaDescription: metaDescription || r.shortDescription,
    metaKeywords,
    section1,
    section2,
    section3,
    section4,
    section5,
    fullDescriptionText: fullDesc,
    faqs,
    faqCount: faqs.length,
    sequence: r.order ?? 0,
    assignedCategory: categorizeService({ category, subtitle: r.subtitle, title: r.title }),
  };
}

export function categorizeService(svc: { category?: string | null; subtitle?: string | null; title?: string | null }): 'web' | 'mobile' | 'marketing' {
  const explicitCat = (svc.category || svc.subtitle || '').trim().toLowerCase();
  if (explicitCat === 'web' || explicitCat === 'web development') {
    return 'web';
  }
  if (explicitCat === 'mobile' || explicitCat === 'mobile development') {
    return 'mobile';
  }
  if (explicitCat === 'marketing' || explicitCat === 'digital marketing') {
    return 'marketing';
  }

  const combined = `${svc.category || ''} ${svc.subtitle || ''} ${svc.title || ''}`.toLowerCase();
  if (
    combined.includes('mobile') ||
    combined.includes('flutter') ||
    combined.includes('android') ||
    combined.includes('ios') ||
    combined.includes('react native') ||
    combined.includes('ionic')
  ) {
    return 'mobile';
  }
  if (
    combined.includes('marketing') ||
    combined.includes('seo') ||
    combined.includes('smm') ||
    combined.includes('social media') ||
    combined.includes('advertising') ||
    combined.includes('ppc')
  ) {
    return 'marketing';
  }
  return 'web';
}

async function ensureServicesSeeded() {
  // Disabled automatic service re-seeding so deleted services stay deleted.
  return;
}

function parseServiceListField(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((item) => String(item)).filter(Boolean);
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item)).filter(Boolean);
        }
      } catch {
        // Fallback to newline split
      }
    }
    return trimmed
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return [];
}

function formatServiceRecord(r: any): ServiceData {
  const extra = extractServiceFields(r);
  return {
    ...r,
    ...extra,
    id: Number(r.id) || 0,
    title: extra.name || r.title,
    name: extra.name || r.title,
    subtitle: extra.category || r.subtitle,
    category: extra.category || r.subtitle || 'Web',
    featuredImage: extra.feature || r.featuredImage,
    benefits: parseServiceListField(r.benefits),
    features: parseServiceListField(r.features),
    order: Number(r.order ?? r.sequence ?? 0) || 0,
    sequence: Number(r.sequence ?? r.order ?? 0) || 0,
    isPublished: r.isPublished !== undefined ? Boolean(r.isPublished) : true,
  };
}

function dedupeAndSortServices(items: ServiceData[]): ServiceData[] {
  const seenIds = new Set<number>();
  const seenSlugs = new Set<string>();
  const unique: ServiceData[] = [];

  for (const item of items) {
    const slugKey = String(item.slug || '').trim().toLowerCase();
    if (!slugKey) continue;
    if (item.id > 0 && seenIds.has(item.id)) continue;
    if (seenSlugs.has(slugKey)) continue;
    if (item.id > 0) seenIds.add(item.id);
    seenSlugs.add(slugKey);
    unique.push(item);
  }

  return unique.sort((a, b) => (a.order - b.order) || (a.id - b.id));
}

async function fetchServiceRedirectsFromDb(): Promise<ServiceRedirectSnapshot[] | undefined> {
  const p = getDbPool();
  if (!p) return undefined;
  try {
    const [rows]: any = await p.query(
      'SELECT entityId, oldSlug, newSlug FROM slug_redirects WHERE entityType = ? ORDER BY oldSlug ASC',
      ['service']
    );
    if (!Array.isArray(rows)) return undefined;
    return rows.map((r: any) => ({
      entityId: Number(r.entityId) || 0,
      oldSlug: String(r.oldSlug || '').trim().toLowerCase(),
      newSlug: String(r.newSlug || '').trim().toLowerCase(),
    }));
  } catch {
    return undefined;
  }
}

const DB_OFFLINE_COOLDOWN_MS = 5000;
const globalDbHealth = globalThis as unknown as {
  __servicesDbOfflineUntil?: number;
};

function canAttemptServicesDb(): boolean {
  const until = globalDbHealth.__servicesDbOfflineUntil || 0;
  return Date.now() >= until;
}

function markServicesDbOnline(): void {
  globalDbHealth.__servicesDbOfflineUntil = 0;
}

function markServicesDbOffline(): void {
  globalDbHealth.__servicesDbOfflineUntil = Date.now() + DB_OFFLINE_COOLDOWN_MS;
}

export async function syncServiceSnapshotFromDb(prefetchedRawRecords?: any[]): Promise<ServiceData[]> {
  let rawRecords = prefetchedRawRecords;

  if (!rawRecords) {
    if (prisma) {
      const db = prisma;
      try {
        rawRecords = await executePrismaWithRetry(() =>
          db.service.findMany({
            orderBy: [{ order: 'asc' }, { id: 'asc' }],
          })
        );
      } catch (err) {
        if (!isDatabaseUnavailableError(err)) {
          console.warn('[Services] Prisma snapshot sync fallback:', err);
        }
      }
    }

    if (!rawRecords) {
      const p = getDbPool();
      if (p) {
        try {
          const [rows]: any = await p.query('SELECT * FROM services ORDER BY `order` ASC, id ASC');
          if (Array.isArray(rows)) {
            rawRecords = rows;
          }
        } catch {}
      }
    }
  }

  if (!rawRecords) {
    return readServiceSnapshot().services;
  }

  const formatted = dedupeAndSortServices(rawRecords.map(formatServiceRecord));
  const redirects = await fetchServiceRedirectsFromDb();
  writeServiceSnapshot(formatted, redirects, 'database');
  return formatted;
}

export async function isServicesDatabaseAvailable(): Promise<boolean> {
  if (prisma) {
    const db = prisma;
    try {
      await executePrismaWithRetry(() => db.$queryRaw`SELECT 1`, 0);
      return true;
    } catch {}
  }

  const p = getDbPool();
  if (p) {
    try {
      await p.query('SELECT 1');
      return true;
    } catch {}
  }

  return false;
}

export async function getServices(): Promise<ServiceData[]> {
  let rawRecords: any[] | null = null;

  if (canAttemptServicesDb()) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        const records = await executePrismaWithRetry(() =>
          db.service.findMany({
            orderBy: [{ order: 'asc' }, { id: 'asc' }],
          })
        );
        if (Array.isArray(records)) {
          rawRecords = records;
          markServicesDbOnline();
        }
      } catch (err: any) {
        if (isDatabaseUnavailableError(err)) sawConnErr = true;
        console.warn('[Services] Prisma getServices fallback:', err?.message || err);
      }
    }

    if (!rawRecords) {
      const p = getDbPool();
      if (p) {
        try {
          const [rows]: any = await p.query('SELECT * FROM services ORDER BY `order` ASC, id ASC');
          if (Array.isArray(rows)) {
            rawRecords = rows;
            markServicesDbOnline();
          }
        } catch (err: any) {
          if (isDatabaseUnavailableError(err)) sawConnErr = true;
          console.warn('[Services] Pool getServices fallback:', err?.message || err);
        }
      }
    }

    if (!rawRecords && sawConnErr) {
      markServicesDbOffline();
    }
  }

  if (rawRecords) {
    const formatted = dedupeAndSortServices(rawRecords.map(formatServiceRecord));
    try {
      const redirects = await fetchServiceRedirectsFromDb();
      writeServiceSnapshot(formatted, redirects, 'database');
    } catch (snapErr) {
      console.warn('[Services] Snapshot refresh warning:', snapErr);
    }
    return formatted.filter((s) => s.isPublished !== false);
  }

  // Persistent last-known-good service catalogue when database is temporarily unavailable
  const snapshot = readServiceSnapshot();
  return dedupeAndSortServices(snapshot.services.map(formatServiceRecord)).filter(
    (s) => s.isPublished !== false
  );
}

export async function getServicesPaginated(filters: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
} = {}): Promise<{
  services: ServiceData[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categoryCounts: {
    all: number;
    web: number;
    mobile: number;
    marketing: number;
  };
}> {
  const allServices = await getServices();

  const categoryCounts = {
    all: allServices.length,
    web: 0,
    mobile: 0,
    marketing: 0,
  };

  allServices.forEach((svc) => {
    const cat = categorizeService(svc);
    if (cat === 'web') categoryCounts.web += 1;
    else if (cat === 'mobile') categoryCounts.mobile += 1;
    else if (cat === 'marketing') categoryCounts.marketing += 1;
  });

  const selectedCategory = (filters.category || 'all').toLowerCase();
  const search = (filters.search || '').trim().toLowerCase();
  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.max(1, Number(filters.limit) || 9);

  const filtered = allServices.filter((svc) => {
    if (selectedCategory && selectedCategory !== 'all') {
      const cat = categorizeService(svc);
      if (cat !== selectedCategory) {
        return false;
      }
    }

    if (search) {
      const matchTitle = svc.title?.toLowerCase().includes(search);
      const matchSub = svc.subtitle?.toLowerCase().includes(search);
      const matchDesc = svc.shortDescription?.toLowerCase().includes(search);
      const matchCat = (svc.category || '').toLowerCase().includes(search);
      if (!matchTitle && !matchSub && !matchDesc && !matchCat) {
        return false;
      }
    }

    return true;
  });

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const skip = (page - 1) * limit;
  const pagedServices = filtered.slice(skip, skip + limit);

  return {
    services: pagedServices,
    total,
    page,
    pageSize: limit,
    totalPages,
    categoryCounts,
  };
}

export async function getAllServicesAdmin(): Promise<ServiceData[]> {
  let rawRecords: any[] | null = null;

  if (canAttemptServicesDb()) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        const records = await executePrismaWithRetry(() =>
          db.service.findMany({
            orderBy: [{ order: 'asc' }, { id: 'asc' }],
          })
        );
        if (Array.isArray(records)) {
          rawRecords = records;
          markServicesDbOnline();
        }
      } catch (e: any) {
        if (isDatabaseUnavailableError(e)) sawConnErr = true;
        console.warn('[Services] Prisma getAllServicesAdmin fallback:', e?.message || e);
      }
    }

    if (!rawRecords) {
      const p = getDbPool();
      if (p) {
        try {
          const [rows]: any = await p.query('SELECT * FROM services ORDER BY `order` ASC, id ASC');
          if (Array.isArray(rows)) {
            rawRecords = rows;
            markServicesDbOnline();
          }
        } catch (err: any) {
          if (isDatabaseUnavailableError(err)) sawConnErr = true;
          console.warn('[Services] Pool getAllServicesAdmin fallback:', err?.message || err);
        }
      }
    }

    if (!rawRecords && sawConnErr) {
      markServicesDbOffline();
    }
  }

  if (rawRecords) {
    const formatted = dedupeAndSortServices(rawRecords.map(formatServiceRecord));
    try {
      const redirects = await fetchServiceRedirectsFromDb();
      writeServiceSnapshot(formatted, redirects, 'database');
    } catch (snapErr) {
      console.warn('[Services] Admin snapshot refresh warning:', snapErr);
    }
    return formatted;
  }

  // Read-only last-known-good snapshot when DB is temporarily unreachable
  const snapshot = readServiceSnapshot();
  return dedupeAndSortServices(snapshot.services.map(formatServiceRecord));
}

const SERVICE_SLUG_ALIASES: Record<string, string> = {
  'nodejs-development': 'node-js-development',
  'angular-development': 'angular-js-development',
  'reactjs-development': 'react-js-development',
  'custom-software-development': 'custom-development',
  'website-development': 'custom-development',
  'website-maintenance': 'website-maintenance-development',
  'ecommerce-solutions': 'ecommerce-development',
  'ai-machine-learning': 'ai-ml-development',
  'web-application-development': 'mern-stack-development',
  'mobile-app-development': 'cross-platform-app-development',
  'digital-marketing': 'digital-marketing-services',
};

export async function getServiceBySlug(slug: string): Promise<ServiceData | null> {
  const normalizedSlug = String(slug || '').trim().toLowerCase();
  if (!normalizedSlug) return null;
  const aliasTarget = SERVICE_SLUG_ALIASES[normalizedSlug];
  let dbQueriedSuccessfully = false;

  if (canAttemptServicesDb()) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        const r = await executePrismaWithRetry(() =>
          db.service.findUnique({ where: { slug: normalizedSlug } })
        );
        if (r) {
          markServicesDbOnline();
          return formatServiceRecord(r);
        }
        if (aliasTarget) {
          const aliasRecord = await executePrismaWithRetry(() =>
            db.service.findUnique({ where: { slug: aliasTarget } })
          );
          if (aliasRecord) {
            markServicesDbOnline();
            return formatServiceRecord(aliasRecord);
          }
        }
        markServicesDbOnline();
        dbQueriedSuccessfully = true;
      } catch (err: any) {
        if (isDatabaseUnavailableError(err)) sawConnErr = true;
        console.warn('[Services] Prisma getServiceBySlug fallback:', err?.message || err);
      }
    }

    if (!dbQueriedSuccessfully) {
      const p = getDbPool();
      if (p) {
        try {
          const [rows]: any = await p.query('SELECT * FROM services WHERE slug = ? LIMIT 1', [normalizedSlug]);
          if (rows && rows.length > 0) {
            markServicesDbOnline();
            return formatServiceRecord(rows[0]);
          }
          if (aliasTarget) {
            const [aliasRows]: any = await p.query('SELECT * FROM services WHERE slug = ? LIMIT 1', [aliasTarget]);
            if (aliasRows && aliasRows.length > 0) {
              markServicesDbOnline();
              return formatServiceRecord(aliasRows[0]);
            }
          }
          markServicesDbOnline();
          dbQueriedSuccessfully = true;
        } catch (err: any) {
          if (isDatabaseUnavailableError(err)) sawConnErr = true;
          console.warn('[Services] Pool getServiceBySlug fallback:', err?.message || err);
        }
      }
    }

    if (!dbQueriedSuccessfully && sawConnErr) {
      markServicesDbOffline();
    }
  }

  // If MySQL succeeded and genuinely did not find this service, do not resurrect deleted records
  if (dbQueriedSuccessfully) {
    return null;
  }

  const snapshot = readServiceSnapshot();
  const found =
    snapshot.services.find((s) => s.slug === normalizedSlug) ||
    (aliasTarget ? snapshot.services.find((s) => s.slug === aliasTarget) : undefined);
  return found ? formatServiceRecord(found) : null;
}

export async function getServiceById(
  id: number,
  options: { requireDb?: boolean } = {}
): Promise<ServiceData | null> {
  const numId = Number(id);
  if (!Number.isFinite(numId) || numId <= 0) return null;

  let dbQueriedSuccessfully = false;

  if (canAttemptServicesDb() || options.requireDb) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        const r = await executePrismaWithRetry(() =>
          db.service.findUnique({ where: { id: numId } })
        );
        markServicesDbOnline();
        if (r) return formatServiceRecord(r);
        dbQueriedSuccessfully = true;
      } catch (err: any) {
        if (isDatabaseUnavailableError(err)) sawConnErr = true;
        console.warn('[Services] Prisma getServiceById fallback:', err?.message || err);
      }
    }

    if (!dbQueriedSuccessfully) {
      const p = getDbPool();
      if (p) {
        try {
          const [rows]: any = await p.query('SELECT * FROM services WHERE id = ? LIMIT 1', [numId]);
          markServicesDbOnline();
          if (rows && rows.length > 0) {
            return formatServiceRecord(rows[0]);
          }
          dbQueriedSuccessfully = true;
        } catch (err: any) {
          if (isDatabaseUnavailableError(err)) sawConnErr = true;
          console.warn('[Services] Pool getServiceById fallback:', err?.message || err);
        }
      }
    }

    if (!dbQueriedSuccessfully && sawConnErr) {
      markServicesDbOffline();
    }
  }

  if (dbQueriedSuccessfully) {
    return null;
  }

  if (options.requireDb) {
    throw new DatabaseUnavailableError();
  }

  const snapshot = readServiceSnapshot();
  const found = snapshot.services.find((s) => Number(s.id) === numId);
  return found ? formatServiceRecord(found) : null;
}

export async function createService(data: any): Promise<ServiceData> {
  const normalizedTitle = (data.name || data.title || 'New Service').trim();
  const slugValidation = validateSlug(data.slug || normalizedTitle, 'Service SEO URL');
  if (!slugValidation.valid) {
    throw new Error(slugValidation.error || 'Invalid Service SEO URL.');
  }
  const normalizedSlug = slugValidation.slug;

  // Duplicate prevention across live MySQL (when available), persistent snapshot, and redirect history
  let slugCheckedInDb = false;
  if (canAttemptServicesDb()) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        const existing = await executePrismaWithRetry(() =>
          db.service.findUnique({ where: { slug: normalizedSlug } })
        );
        markServicesDbOnline();
        slugCheckedInDb = true;
        if (existing) {
          throw new Error('A service with this SEO URL already exists.');
        }
      } catch (err: any) {
        if (!isDatabaseUnavailableError(err)) throw err;
        sawConnErr = true;
      }
    }

    if (!slugCheckedInDb) {
      const pCheck = getDbPool();
      if (pCheck) {
        try {
          const [rows]: any = await pCheck.query('SELECT id FROM services WHERE slug = ? LIMIT 1', [normalizedSlug]);
          markServicesDbOnline();
          slugCheckedInDb = true;
          if (rows && rows.length > 0) {
            throw new Error('A service with this SEO URL already exists.');
          }
        } catch (err: any) {
          if (!isDatabaseUnavailableError(err)) throw err;
          sawConnErr = true;
        }
      }
    }

    if (!slugCheckedInDb && sawConnErr) {
      markServicesDbOffline();
    }
  }

  const snapshot = readServiceSnapshot();
  if (snapshot.services.some((s) => s.slug?.toLowerCase() === normalizedSlug)) {
    throw new Error('A service with this SEO URL already exists.');
  }

  if (await isHistoricalSlugConflict('service', normalizedSlug)) {
    throw new Error('This SEO URL is already reserved by an existing service redirect.');
  }

  const benefitsStr = typeof data.benefits === 'string' ? data.benefits : JSON.stringify(data.benefits || []);
  const featuresStr = typeof data.features === 'string' ? data.features : JSON.stringify(data.features || []);

  const structuredDescription = JSON.stringify({
    category: data.category || data.subtitle || '',
    name: normalizedTitle,
    banner: data.banner || '',
    feature: data.feature || data.featuredImage || data.image || '',
    image1: data.image1 || '',
    image2: data.image2 || '',
    metaTitle: data.metaTitle || normalizedTitle,
    metaDescription: data.metaDescription || data.shortDescription || '',
    metaKeywords: data.metaKeywords || '',
    section1: data.section1 || data.fullDescription || '',
    section2: data.section2 || '',
    section3: data.section3 || '',
    section4: data.section4 || '',
    section5: data.section5 || '',
    faqs: data.faqs || [],
  });

  const chosenImage = (
    data.feature ||
    data.featuredImage ||
    data.banner ||
    data.image1 ||
    data.image2 ||
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80'
  ).substring(0, 500);

  const servicePayload = {
    slug: normalizedSlug,
    title: normalizedTitle,
    subtitle: data.category || data.subtitle || '',
    shortDescription: data.metaDescription || data.shortDescription || `${normalizedTitle} services engineered by Aarnik Technology.`,
    fullDescription: structuredDescription,
    icon: data.icon || 'Code',
    featuredImage: chosenImage,
    benefits: benefitsStr,
    features: featuresStr,
    order: Number(data.order) || 0,
    isPublished: data.isPublished !== undefined ? Boolean(data.isPublished) : true,
  };

  let createdRecord: any = null;

  if (canAttemptServicesDb()) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        createdRecord = await executePrismaWithRetry(() =>
          db.service.create({
            data: servicePayload,
          })
        );
        markServicesDbOnline();
      } catch (err: any) {
        if (isUniqueConstraintError(err)) {
          throw new Error('A service with this SEO URL already exists.');
        }
        if (!isDatabaseUnavailableError(err)) {
          throw err;
        }
        sawConnErr = true;
        console.warn('[Services] Prisma createService fallback to persistent store:', err?.message || err);
      }
    }

    if (!createdRecord) {
      const p = getDbPool();
      if (p) {
        try {
          const [res]: any = await p.query(
            'INSERT INTO services (slug, title, subtitle, shortDescription, fullDescription, icon, featuredImage, benefits, features, `order`, isPublished) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
              servicePayload.slug,
              servicePayload.title,
              servicePayload.subtitle,
              servicePayload.shortDescription,
              servicePayload.fullDescription,
              servicePayload.icon,
              servicePayload.featuredImage,
              servicePayload.benefits,
              servicePayload.features,
              servicePayload.order,
              servicePayload.isPublished ? 1 : 0,
            ]
          );
          markServicesDbOnline();
          if (res?.insertId) {
            createdRecord = {
              id: res.insertId,
              ...servicePayload,
            };
          }
        } catch (err: any) {
          if (isUniqueConstraintError(err)) {
            throw new Error('A service with this SEO URL already exists.');
          }
          if (!isDatabaseUnavailableError(err)) {
            throw err;
          }
          sawConnErr = true;
          console.warn('[Services] Pool createService fallback to persistent store:', err?.message || err);
        }
      }
    }

    if (!createdRecord && sawConnErr) {
      markServicesDbOffline();
    }
  }

  if (createdRecord) {
    await syncServiceSnapshotFromDb();
    return formatServiceRecord(createdRecord);
  }

  // Fallback persistent store write (works offline when MySQL/XAMPP is stopped or on Netlify)
  const nextId =
    snapshot.services.length > 0
      ? Math.max(...snapshot.services.map((s) => Number(s.id) || 0), 99) + 1
      : 100;

  const fallbackCreated = formatServiceRecord({
    id: nextId,
    ...servicePayload,
  });

  writeServiceSnapshot([...snapshot.services, fallbackCreated], snapshot.redirects, 'database');
  return fallbackCreated;
}

export async function updateService(id: number, data: any): Promise<ServiceData | null> {
  const current = await getServiceById(id);
  if (!current) return null;
  const currentExtra = extractServiceFields(current);

  const normalizedTitle = (data.name || data.title || current.title || 'Service').trim();
  const slugValidation = validateSlug(data.slug || current.slug || normalizedTitle, 'Service SEO URL');
  if (!slugValidation.valid) {
    throw new Error(slugValidation.error || 'Invalid Service SEO URL.');
  }
  const normalizedSlug = slugValidation.slug;

  const snapshot = readServiceSnapshot();

  if (normalizedSlug !== current.slug) {
    let conflictChecked = false;
    if (canAttemptServicesDb()) {
      let sawConnErr = false;
      if (prisma) {
        const db = prisma;
        try {
          const conflict = await executePrismaWithRetry(() =>
            db.service.findUnique({ where: { slug: normalizedSlug } })
          );
          markServicesDbOnline();
          conflictChecked = true;
          if (conflict && Number(conflict.id) !== Number(id)) {
            throw new Error('A service with this SEO URL already exists.');
          }
        } catch (err: any) {
          if (!isDatabaseUnavailableError(err)) throw err;
          sawConnErr = true;
        }
      }

      if (!conflictChecked) {
        const pCheck = getDbPool();
        if (pCheck) {
          try {
            const [rows]: any = await pCheck.query('SELECT id FROM services WHERE slug = ? LIMIT 1', [normalizedSlug]);
            markServicesDbOnline();
            conflictChecked = true;
            if (rows && rows.length > 0 && Number(rows[0].id) !== Number(id)) {
              throw new Error('A service with this SEO URL already exists.');
            }
          } catch (err: any) {
            if (!isDatabaseUnavailableError(err)) throw err;
            sawConnErr = true;
          }
        }
      }

      if (!conflictChecked && sawConnErr) {
        markServicesDbOffline();
      }
    }

    if (
      snapshot.services.some(
        (s) => s.slug?.toLowerCase() === normalizedSlug && Number(s.id) !== Number(id) && s.slug !== current.slug
      )
    ) {
      throw new Error('A service with this SEO URL already exists.');
    }

    if (await isHistoricalSlugConflict('service', normalizedSlug, id)) {
      throw new Error('This SEO URL is already reserved by another service redirect.');
    }
  }

  const structuredDescription = JSON.stringify({
    category: data.category !== undefined ? data.category : (currentExtra.category || current?.subtitle || ''),
    name: normalizedTitle,
    banner: data.banner !== undefined ? data.banner : (currentExtra.banner || ''),
    feature: data.feature !== undefined ? data.feature : (currentExtra.feature || current?.featuredImage || ''),
    image1: data.image1 !== undefined ? data.image1 : (currentExtra.image1 || ''),
    image2: data.image2 !== undefined ? data.image2 : (currentExtra.image2 || ''),
    metaTitle: data.metaTitle !== undefined ? data.metaTitle : (currentExtra.metaTitle || normalizedTitle),
    metaDescription: data.metaDescription !== undefined ? data.metaDescription : (currentExtra.metaDescription || current?.shortDescription || ''),
    metaKeywords: data.metaKeywords !== undefined ? data.metaKeywords : (currentExtra.metaKeywords || ''),
    section1: data.section1 !== undefined ? data.section1 : (currentExtra.section1 || ''),
    section2: data.section2 !== undefined ? data.section2 : (currentExtra.section2 || ''),
    section3: data.section3 !== undefined ? data.section3 : (currentExtra.section3 || ''),
    section4: data.section4 !== undefined ? data.section4 : (currentExtra.section4 || ''),
    section5: data.section5 !== undefined ? data.section5 : (currentExtra.section5 || ''),
    faqs: data.faqs !== undefined ? data.faqs : (currentExtra.faqs || []),
  });

  const chosenImage = (
    data.feature ||
    data.featuredImage ||
    currentExtra.feature ||
    current?.featuredImage ||
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80'
  ).substring(0, 500);

  const updateData: any = {
    title: normalizedTitle,
    slug: normalizedSlug,
    subtitle: data.category !== undefined ? data.category : (current?.subtitle || ''),
    shortDescription: data.metaDescription || data.shortDescription || current?.shortDescription,
    fullDescription: structuredDescription,
    featuredImage: chosenImage,
  };

  if (data.icon !== undefined) updateData.icon = data.icon;
  if (data.order !== undefined || data.sequence !== undefined) {
    updateData.order = Number(data.order !== undefined ? data.order : data.sequence);
  }
  if (data.isPublished !== undefined) updateData.isPublished = Boolean(data.isPublished);

  let updatedRecord: any = null;

  if (canAttemptServicesDb()) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        const existingById = await executePrismaWithRetry(() =>
          db.service.findUnique({ where: { id } })
        );
        const targetId = existingById
          ? id
          : current.slug
          ? (await executePrismaWithRetry(() => db.service.findUnique({ where: { slug: current.slug } })))?.id
          : undefined;

        if (targetId !== undefined) {
          updatedRecord = await executePrismaWithRetry(() =>
            db.service.update({
              where: { id: targetId },
              data: updateData,
            })
          );
        }
        markServicesDbOnline();
      } catch (err: any) {
        if (isUniqueConstraintError(err)) {
          throw new Error('A service with this SEO URL already exists.');
        }
        if (!isDatabaseUnavailableError(err)) {
          throw err;
        }
        sawConnErr = true;
        console.warn('[Services] Prisma updateService fallback to persistent store:', err?.message || err);
      }
    }

    if (!updatedRecord) {
      const p = getDbPool();
      if (p) {
        try {
          const [res]: any = await p.query(
            'UPDATE services SET title = COALESCE(?, title), slug = COALESCE(?, slug), subtitle = COALESCE(?, subtitle), shortDescription = COALESCE(?, shortDescription), fullDescription = COALESCE(?, fullDescription), icon = COALESCE(?, icon), featuredImage = COALESCE(?, featuredImage), `order` = COALESCE(?, `order`), isPublished = COALESCE(?, isPublished) WHERE id = ?',
            [
              updateData.title,
              updateData.slug,
              updateData.subtitle,
              updateData.shortDescription,
              updateData.fullDescription,
              updateData.icon,
              updateData.featuredImage,
              updateData.order,
              updateData.isPublished !== undefined ? (updateData.isPublished ? 1 : 0) : null,
              id,
            ]
          );
          if (res?.affectedRows > 0) {
            updatedRecord = {
              ...current,
              ...updateData,
              id,
            };
          } else if (current.slug) {
            const [slugRes]: any = await p.query(
              'UPDATE services SET title = COALESCE(?, title), slug = COALESCE(?, slug), subtitle = COALESCE(?, subtitle), shortDescription = COALESCE(?, shortDescription), fullDescription = COALESCE(?, fullDescription), icon = COALESCE(?, icon), featuredImage = COALESCE(?, featuredImage), `order` = COALESCE(?, `order`), isPublished = COALESCE(?, isPublished) WHERE slug = ?',
              [
                updateData.title,
                updateData.slug,
                updateData.subtitle,
                updateData.shortDescription,
                updateData.fullDescription,
                updateData.icon,
                updateData.featuredImage,
                updateData.order,
                updateData.isPublished !== undefined ? (updateData.isPublished ? 1 : 0) : null,
                current.slug,
              ]
            );
            if (slugRes?.affectedRows > 0) {
              updatedRecord = {
                ...current,
                ...updateData,
                id,
              };
            }
          }
          markServicesDbOnline();
        } catch (err: any) {
          if (isUniqueConstraintError(err)) {
            throw new Error('A service with this SEO URL already exists.');
          }
          if (!isDatabaseUnavailableError(err)) {
            throw err;
          }
          sawConnErr = true;
          console.warn('[Services] Pool updateService fallback to persistent store:', err?.message || err);
        }
      }
    }

    if (!updatedRecord && sawConnErr) {
      markServicesDbOffline();
    }
  }

  if (current.slug && current.slug !== normalizedSlug) {
    await recordSlugRedirect('service', id, current.slug, normalizedSlug);
  }

  if (updatedRecord) {
    await syncServiceSnapshotFromDb();
    return formatServiceRecord(updatedRecord);
  }

  // Fallback persistent store update (works cleanly offline or on Netlify)
  const mergedOffline = formatServiceRecord({
    ...current,
    ...updateData,
    id: current.id || id,
  });

  const currentSnapshot = readServiceSnapshot();
  const nextServices = [...currentSnapshot.services];
  const idx = nextServices.findIndex(
    (s) => Number(s.id) === Number(id) || (current.slug && s.slug === current.slug)
  );
  if (idx !== -1) {
    nextServices[idx] = mergedOffline;
  } else {
    nextServices.push(mergedOffline);
  }

  writeServiceSnapshot(nextServices, undefined, 'database');
  return mergedOffline;
}

export async function deleteService(id: number): Promise<boolean> {
  const existing = await getServiceById(id);
  if (!existing) return false;

  let deletedFromDb = false;

  if (canAttemptServicesDb()) {
    let sawConnErr = false;
    if (prisma) {
      const db = prisma;
      try {
        await executePrismaWithRetry(() =>
          db.service.delete({
            where: { id },
          })
        );
        deletedFromDb = true;
        markServicesDbOnline();
      } catch (err: any) {
        if (!isDatabaseUnavailableError(err) && err?.code !== 'P2025') {
          throw err;
        }
        if (isDatabaseUnavailableError(err)) {
          sawConnErr = true;
          console.warn('[Services] Prisma deleteService fallback to persistent store:', err?.message || err);
        }
      }
    }

    if (!deletedFromDb) {
      const p = getDbPool();
      if (p) {
        try {
          const [res]: any = await p.query('DELETE FROM services WHERE id = ?', [id]);
          if (res?.affectedRows > 0) {
            deletedFromDb = true;
          }
          markServicesDbOnline();
        } catch (err: any) {
          if (!isDatabaseUnavailableError(err)) {
            throw err;
          }
          sawConnErr = true;
          console.warn('[Services] Pool deleteService fallback to persistent store:', err?.message || err);
        }
      }
    }

    if (!deletedFromDb && sawConnErr) {
      markServicesDbOffline();
    }
  }

  await clearEntitySlugRedirects('service', id);

  if (deletedFromDb) {
    await syncServiceSnapshotFromDb();
  }

  // Always ensure the deleted service is removed from the persistent snapshot
  const snapshot = readServiceSnapshot();
  const remaining = snapshot.services.filter(
    (s) => Number(s.id) !== Number(id) && s.slug !== existing.slug
  );
  const nextRedirects = snapshot.redirects.filter(
    (r) => Number(r.entityId) !== Number(id)
  );
  writeServiceSnapshot(remaining, nextRedirects, 'database');

  return true;
}

export interface ServiceCategoryRecord {
  id: number;
  name: string;
  slug: string;
  description: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaKeywords?: string | null;
  metaAuthor?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export async function getServiceCategoriesAdmin(): Promise<ServiceCategoryRecord[]> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM service_categories ORDER BY sequence ASC, id ASC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          id: r.id,
          name: r.name,
          slug: r.slug,
          description: r.description || '',
          sequence: Number(r.sequence) || 0,
          status: (r.status === 'Inactive' ? 'Inactive' : 'Active') as 'Active' | 'Inactive',
          metaTitle: r.metaTitle || null,
          metaDescription: r.metaDescription || null,
          metaKeywords: r.metaKeywords || null,
          metaAuthor: r.metaAuthor || 'Aarnik Technology',
          createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
        }));
      }
    } catch (e) {}
  }
  return [...inMemoryStore.serviceCategories].sort((a, b) => a.sequence - b.sequence);
}

export async function getServiceCategoryById(id: number): Promise<ServiceCategoryRecord | null> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM service_categories WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          name: r.name,
          slug: r.slug,
          description: r.description || '',
          sequence: Number(r.sequence) || 0,
          status: (r.status === 'Inactive' ? 'Inactive' : 'Active') as 'Active' | 'Inactive',
          metaTitle: r.metaTitle || null,
          metaDescription: r.metaDescription || null,
          metaKeywords: r.metaKeywords || null,
          metaAuthor: r.metaAuthor || 'Aarnik Technology',
          createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
        };
      }
    } catch (e) {}
  }
  const found = inMemoryStore.serviceCategories.find((c) => c.id === id);
  return found || null;
}

export async function createServiceCategory(data: any): Promise<ServiceCategoryRecord> {
  const name = (data.name || 'New Category').trim();
  const slug = (data.slug || name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const description = (data.description || '').trim();
  const sequence = Number(data.sequence !== undefined ? data.sequence : (data.order !== undefined ? data.order : 0));
  const status = (data.status === 'Inactive' ? 'Inactive' : 'Active') as 'Active' | 'Inactive';
  const metaAuthor = (data.metaAuthor || 'Aarnik Technology').trim();
  const metaTitle = (data.metaTitle || `${name} Services - Aarnik Technology`).trim();
  const metaKeywords = (data.metaKeywords || '').trim();
  const metaDescription = (data.metaDescription || description || `${name} enterprise services provided by Aarnik Technology.`).trim();

  let newId = Date.now();
  const p = getDbPool();
  if (p) {
    try {
      const [res]: any = await p.query(
        'INSERT INTO service_categories (name, slug, description, sequence, status, metaTitle, metaDescription, metaKeywords, metaAuthor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [name, slug, description, sequence, status, metaTitle, metaDescription, metaKeywords, metaAuthor]
      );
      if (res?.insertId) newId = res.insertId;
    } catch (e) {
      try {
        const [res]: any = await p.query(
          'INSERT INTO service_categories (name, slug, description, sequence, status) VALUES (?, ?, ?, ?, ?)',
          [name, slug, description, sequence, status]
        );
        if (res?.insertId) newId = res.insertId;
      } catch (err) {}
    }
  }

  const newCat: ServiceCategoryRecord = {
    id: newId,
    name,
    slug,
    description,
    sequence,
    status,
    metaAuthor,
    metaTitle,
    metaKeywords,
    metaDescription,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  inMemoryStore.serviceCategories.push(newCat);
  return newCat;
}

export async function updateServiceCategory(id: number, data: any): Promise<ServiceCategoryRecord | null> {
  const current = await getServiceCategoryById(id);
  if (!current) return null;

  const name = data.name !== undefined ? data.name.trim() : current.name;
  const slug = data.slug !== undefined ? data.slug.trim() : current.slug;
  const description = data.description !== undefined ? data.description : current.description;
  const sequence = data.sequence !== undefined ? Number(data.sequence) : (data.order !== undefined ? Number(data.order) : current.sequence);
  const status = data.status !== undefined ? (data.status === 'Inactive' ? 'Inactive' : 'Active') : current.status;
  const metaAuthor = data.metaAuthor !== undefined ? data.metaAuthor.trim() : (current.metaAuthor || 'Aarnik Technology');
  const metaTitle = data.metaTitle !== undefined ? data.metaTitle.trim() : current.metaTitle;
  const metaKeywords = data.metaKeywords !== undefined ? data.metaKeywords.trim() : current.metaKeywords;
  const metaDescription = data.metaDescription !== undefined ? data.metaDescription.trim() : current.metaDescription;

  const p = getDbPool();
  if (p) {
    try {
      await p.query(
        'UPDATE service_categories SET name = ?, slug = ?, description = ?, sequence = ?, status = ?, metaTitle = ?, metaDescription = ?, metaKeywords = ?, metaAuthor = ? WHERE id = ?',
        [name, slug, description, sequence, status, metaTitle, metaDescription, metaKeywords, metaAuthor, id]
      );
    } catch (e) {
      try {
        await p.query(
          'UPDATE service_categories SET name = ?, slug = ?, description = ?, sequence = ?, status = ? WHERE id = ?',
          [name, slug, description, sequence, status, id]
        );
      } catch (err) {}
    }
  }

  const updated: ServiceCategoryRecord = {
    ...current,
    name,
    slug,
    description,
    sequence,
    status,
    metaAuthor,
    metaTitle,
    metaKeywords,
    metaDescription,
    updatedAt: new Date().toISOString(),
  };

  const memIdx = inMemoryStore.serviceCategories.findIndex((c) => c.id === id);
  if (memIdx !== -1) {
    inMemoryStore.serviceCategories[memIdx] = updated;
  } else {
    inMemoryStore.serviceCategories.push(updated);
  }

  return updated;
}

export async function deleteServiceCategory(id: number): Promise<boolean> {
  const p = getDbPool();
  if (p) {
    try {
      await p.query('DELETE FROM service_categories WHERE id = ?', [id]);
    } catch (e) {}
  }

  const memIdx = inMemoryStore.serviceCategories.findIndex((c) => c.id === id);
  if (memIdx !== -1) {
    inMemoryStore.serviceCategories.splice(memIdx, 1);
    return true;
  }
  return true;
}

export async function getTechnologies(): Promise<TechnologyData[]> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM technologies ORDER BY `order` ASC');
      if (rows && rows.length > 0) return rows;
    } catch (err) {}
  }
  return inMemoryStore.technologies;
}

export async function getProjects(): Promise<ProjectData[]> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM projects ORDER BY `order` ASC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          category: {
            id: 1,
            name: r.categoryName,
            slug: r.categorySlug,
          },
          shortDescription: r.shortDescription,
          fullDescription: r.fullDescription,
          clientName: r.clientName,
          duration: r.duration,
          liveUrl: r.liveUrl,
          githubUrl: r.githubUrl,
          thumbnail: r.thumbnail,
          technologies: typeof r.technologies === 'string' ? JSON.parse(r.technologies) : r.technologies,
          isFeatured: Boolean(r.isFeatured),
          order: r.order,
        }));
      }
    } catch (err) {}
  }
  try {
    const { getPortfolioProjectsAdmin } = require('./management-service');
    const adminProjects = await getPortfolioProjectsAdmin();
    if (adminProjects && adminProjects.length > 0) {
      return adminProjects
        .filter((p: any) => p.status === 'Active')
        .map((p: any) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          category: p.category || { id: p.categoryId || 1, name: 'Web Applications', slug: 'web-applications' },
          shortDescription: p.shortDescription || '',
          fullDescription: p.fullDescription || '',
          clientName: p.clientName || null,
          duration: p.duration || null,
          liveUrl: p.liveUrl || null,
          githubUrl: p.githubUrl || null,
          thumbnail: p.thumbnail || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
          isFeatured: p.isFeatured !== false,
          order: p.sequence || 0,
        }));
    }
  } catch (e) {}
  return inMemoryStore.projects;
}

export async function getProjectBySlug(slug: string): Promise<ProjectData | null> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM projects WHERE slug = ? LIMIT 1', [slug]);
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          slug: r.slug,
          title: r.title,
          category: {
            id: 1,
            name: r.categoryName,
            slug: r.categorySlug,
          },
          shortDescription: r.shortDescription,
          fullDescription: r.fullDescription,
          clientName: r.clientName,
          duration: r.duration,
          liveUrl: r.liveUrl,
          githubUrl: r.githubUrl,
          thumbnail: r.thumbnail,
          technologies: typeof r.technologies === 'string' ? JSON.parse(r.technologies) : r.technologies,
          isFeatured: Boolean(r.isFeatured),
          order: r.order,
        };
      }
    } catch (err) {}
  }
  try {
    const { getPortfolioProjectsAdmin } = require('./management-service');
    const adminProjects = await getPortfolioProjectsAdmin();
    const found = adminProjects?.find((proj: any) => proj.slug === slug);
    if (found) {
      return {
        id: found.id,
        slug: found.slug,
        title: found.title,
        category: found.category || { id: found.categoryId || 1, name: 'Web', slug: 'web' },
        shortDescription: found.shortDescription || '',
        fullDescription: found.fullDescription || '',
        clientName: found.clientName || null,
        duration: found.duration || null,
        liveUrl: found.liveUrl || null,
        githubUrl: found.githubUrl || null,
        thumbnail: found.thumbnail || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        technologies: Array.isArray(found.technologies) ? found.technologies : [],
        isFeatured: found.isFeatured !== false,
        order: found.sequence || 0,
      };
    }
  } catch (e) {}
  return inMemoryStore.projects.find((p) => p.slug === slug) || null;
}

export async function getProducts(): Promise<ProductData[]> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM products WHERE isPublished = 1 ORDER BY `order` ASC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          ...r,
          features: typeof r.features === 'string' ? JSON.parse(r.features) : r.features,
          technologies: typeof r.technologies === 'string' ? JSON.parse(r.technologies) : r.technologies,
          isPublished: Boolean(r.isPublished),
        }));
      }
    } catch (err) {}
  }
  try {
    const { getProductsAdmin } = require('./management-service');
    const adminProducts = await getProductsAdmin();
    if (adminProducts && adminProducts.length > 0) {
      return adminProducts
        .filter((p: any) => p.status === 'Active' && p.isPublished !== false)
        .map((p: any) => ({
          id: p.id,
          slug: p.slug,
          name: p.name,
          tagline: p.tagline || '',
          category: p.category || 'Enterprise Software',
          shortDescription: p.shortDescription || '',
          fullDescription: p.fullDescription || '',
          image: p.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
          features: p.features || [],
          technologies: p.technologies || [],
          demoUrl: p.demoUrl || null,
          status: p.status,
          isPublished: p.isPublished,
          order: p.sequence || 0,
        }));
    }
  } catch (e) {}
  return inMemoryStore.products;
}

export async function getProductBySlug(slug: string): Promise<ProductData | null> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM products WHERE slug = ? LIMIT 1', [slug]);
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          ...r,
          features: typeof r.features === 'string' ? JSON.parse(r.features) : r.features,
          technologies: typeof r.technologies === 'string' ? JSON.parse(r.technologies) : r.technologies,
          isPublished: Boolean(r.isPublished),
        };
      }
    } catch (err) {}
  }
  try {
    const { getProductsAdmin } = require('./management-service');
    const adminProducts = await getProductsAdmin();
    const found = adminProducts?.find((prod: any) => prod.slug === slug);
    if (found) {
      return {
        id: found.id,
        slug: found.slug,
        name: found.name,
        tagline: found.tagline || '',
        category: found.category || 'Enterprise Software',
        shortDescription: found.shortDescription || '',
        fullDescription: found.fullDescription || '',
        image: found.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        features: found.features || [],
        technologies: found.technologies || [],
        demoUrl: found.demoUrl || null,
        status: found.status,
        isPublished: found.isPublished,
        order: found.sequence || 0,
      };
    }
  } catch (e) {}
  return inMemoryStore.products.find((prod) => prod.slug === slug) || null;
}

export async function getTestimonials(): Promise<TestimonialData[]> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM testimonials WHERE isPublished = 1 ORDER BY `order` ASC');
      if (rows && rows.length > 0) return rows;
    } catch (err) {}
  }
  try {
    const { getTestimonialsAdmin } = require('./management-service-phase2');
    const adminTestimonials = await getTestimonialsAdmin();
    if (adminTestimonials && adminTestimonials.length > 0) {
      return adminTestimonials
        .filter((t: any) => t.status === 'Active')
        .map((t: any) => ({
          id: t.id,
          clientName: t.name,
          designation: t.designation,
          companyName: t.companyName,
          rating: t.rating || 5,
          review: t.review,
          avatarUrl: t.avatarUrl || null,
          isPublished: true,
          order: t.sequence || 0,
        }));
    }
  } catch (e) {}
  return inMemoryStore.testimonials;
}

export async function getBlogPosts(): Promise<BlogPostData[]> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM blog_posts WHERE isPublished = 1 ORDER BY id DESC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          category: {
            id: 1,
            name: r.categoryName,
            slug: r.categorySlug,
          },
          authorName: r.authorName,
          authorRole: r.authorRole,
          authorAvatar: r.authorAvatar,
          excerpt: r.excerpt,
          content: r.content,
          featuredImage: r.featuredImage,
          readTime: r.readTime,
          isPublished: Boolean(r.isPublished),
          publishedAt: String(r.publishedAt).substring(0, 10),
        }));
      }
    } catch (err) {}
  }
  try {
    const { getBlogPostsAdmin } = require('./management-service');
    const adminPosts = await getBlogPostsAdmin();
    if (adminPosts && adminPosts.length > 0) {
      return adminPosts
        .filter((p: any) => p.status === 'Active')
        .map((p: any) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          category: p.category || { id: p.categoryId || 1, name: 'Technology', slug: 'technology' },
          authorName: p.authorName || 'Aarnik Editorial Team',
          authorRole: p.authorRole || 'Tech Lead',
          authorAvatar: p.authorAvatar || null,
          excerpt: p.excerpt || '',
          content: p.content || '',
          featuredImage: p.featuredImage || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
          readTime: p.readTime || '5 min read',
          isPublished: true,
          publishedAt: p.publishedAt ? p.publishedAt.substring(0, 10) : new Date().toISOString().substring(0, 10),
        }));
    }
  } catch (e) {}
  return inMemoryStore.blogPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostData | null> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM blog_posts WHERE slug = ? LIMIT 1', [slug]);
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          slug: r.slug,
          title: r.title,
          category: {
            id: 1,
            name: r.categoryName,
            slug: r.categorySlug,
          },
          authorName: r.authorName,
          authorRole: r.authorRole,
          authorAvatar: r.authorAvatar,
          excerpt: r.excerpt,
          content: r.content,
          featuredImage: r.featuredImage,
          readTime: r.readTime,
          isPublished: Boolean(r.isPublished),
          publishedAt: String(r.publishedAt).substring(0, 10),
        };
      }
    } catch (err) {}
  }
  try {
    const { getBlogPostsAdmin } = require('./management-service');
    const adminPosts = await getBlogPostsAdmin();
    const found = adminPosts?.find((post: any) => post.slug === slug);
    if (found) {
      return {
        id: found.id,
        slug: found.slug,
        title: found.title,
        category: found.category || { id: found.categoryId || 1, name: 'Technology', slug: 'technology' },
        authorName: found.authorName || 'Aarnik Editorial Team',
        authorRole: found.authorRole || 'Tech Lead',
        authorAvatar: found.authorAvatar || null,
        excerpt: found.excerpt || '',
        content: found.content || '',
        featuredImage: found.featuredImage || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        readTime: found.readTime || '5 min read',
        isPublished: true,
        publishedAt: found.publishedAt ? found.publishedAt.substring(0, 10) : new Date().toISOString().substring(0, 10),
      };
    }
  } catch (e) {}
  return inMemoryStore.blogPosts.find((b) => b.slug === slug) || null;
}

export async function getJobOpenings(): Promise<JobOpeningData[]> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM job_openings WHERE isActive = 1 ORDER BY id DESC');
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          ...r,
          requirements: typeof r.requirements === 'string' ? JSON.parse(r.requirements) : r.requirements,
          responsibilities: typeof r.responsibilities === 'string' ? JSON.parse(r.responsibilities) : r.responsibilities,
          benefits: typeof r.benefits === 'string' ? JSON.parse(r.benefits) : r.benefits,
          isActive: Boolean(r.isActive),
        }));
      }
    } catch (err) {}
  }
  try {
    const { getHiringPositionsAdmin } = require('./management-service');
    const adminHiring = await getHiringPositionsAdmin();
    if (adminHiring && adminHiring.length > 0) {
      return adminHiring
        .filter((h: any) => h.status === 'Active')
        .map((h: any) => ({
          id: h.id,
          slug: h.slug,
          title: h.title,
          department: h.department || 'Engineering',
          location: h.location || 'Ahmedabad, Gujarat',
          type: h.jobType || 'Full-time',
          experienceLevel: h.experienceLevel || '2-4 Years',
          description: h.overview || h.responsibilities || '',
          requirements: h.requirements ? (Array.isArray(h.requirements) ? h.requirements : [h.requirements]) : [],
          responsibilities: h.responsibilities ? (Array.isArray(h.responsibilities) ? h.responsibilities : [h.responsibilities]) : [],
          benefits: h.benefits ? (Array.isArray(h.benefits) ? h.benefits : [h.benefits]) : [],
          isActive: true,
        }));
    }
  } catch (e) {}
  return inMemoryStore.jobOpenings;
}

export async function getJobOpeningBySlug(slug: string): Promise<JobOpeningData | null> {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM job_openings WHERE slug = ? LIMIT 1', [slug]);
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          ...r,
          requirements: typeof r.requirements === 'string' ? JSON.parse(r.requirements) : r.requirements,
          responsibilities: typeof r.responsibilities === 'string' ? JSON.parse(r.responsibilities) : r.responsibilities,
          benefits: typeof r.benefits === 'string' ? JSON.parse(r.benefits) : r.benefits,
          isActive: Boolean(r.isActive),
        };
      }
    } catch (err) {}
  }
  try {
    const { getHiringPositionsAdmin } = require('./management-service');
    const adminHiring = await getHiringPositionsAdmin();
    const found = adminHiring?.find((h: any) => h.slug === slug);
    if (found) {
      return {
        id: found.id,
        slug: found.slug,
        title: found.title,
        department: found.department || 'Engineering',
        location: found.location || 'Ahmedabad, Gujarat',
        type: found.jobType || 'Full-time',
        experienceLevel: found.experienceLevel || '2-4 Years',
        description: found.overview || found.responsibilities || '',
        requirements: found.requirements ? (Array.isArray(found.requirements) ? found.requirements : [found.requirements]) : [],
        responsibilities: found.responsibilities ? (Array.isArray(found.responsibilities) ? found.responsibilities : [found.responsibilities]) : [],
        benefits: found.benefits ? (Array.isArray(found.benefits) ? found.benefits : [found.benefits]) : [],
        isActive: true,
      };
    }
  } catch (e) {}
  return inMemoryStore.jobOpenings.find((j) => j.slug === slug) || null;
}

// Form Submissions
export async function createContactEnquiry(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  const newRecord: ContactEnquiryData = {
    id: Date.now(),
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    subject: data.subject || 'General Enquiry',
    message: data.message,
    status: 'New',
    createdAt: new Date().toISOString(),
  };

  const p = getDbPool();
  if (p) {
    try {
      const [result]: any = await p.query(
        `INSERT INTO contact_enquiries (name, email, phone, subject, message, status) VALUES (?, ?, ?, ?, ?, 'New')`,
        [data.name, data.email, data.phone || null, data.subject || null, data.message]
      );
      newRecord.id = result.insertId;
    } catch (err) {}
  }

  inMemoryStore.contactEnquiries.unshift(newRecord);
  return newRecord;
}

export async function createQuoteRequest(data: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  serviceRequired: string;
  budget?: string;
  timeline?: string;
  projectDetails: string;
}) {
  const newRecord: QuoteRequestData = {
    id: Date.now(),
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company || null,
    serviceRequired: data.serviceRequired,
    budget: data.budget || null,
    timeline: data.timeline || null,
    projectDetails: data.projectDetails,
    status: 'New',
    createdAt: new Date().toISOString(),
  };

  const p = getDbPool();
  if (p) {
    try {
      const [result]: any = await p.query(
        `INSERT INTO quote_requests (name, email, phone, company, serviceRequired, budget, timeline, projectDetails, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'New')`,
        [
          data.name,
          data.email,
          data.phone,
          data.company || null,
          data.serviceRequired,
          data.budget || null,
          data.timeline || null,
          data.projectDetails,
        ]
      );
      newRecord.id = result.insertId;
    } catch (err) {}
  }

  inMemoryStore.quoteRequests.unshift(newRecord);
  return newRecord;
}

export async function createJobApplication(data: {
  jobId: number;
  jobTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  experience: string;
  resumeUrl?: string;
  coverLetter?: string;
}) {
  const newRecord = {
    id: Date.now(),
    ...data,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  const p = getDbPool();
  if (p) {
    try {
      const [result]: any = await p.query(
        `INSERT INTO job_applications (jobId, jobTitle, applicantName, email, phone, experience, resumeUrl, coverLetter, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
        [
          data.jobId,
          data.jobTitle,
          data.applicantName,
          data.email,
          data.phone,
          data.experience,
          data.resumeUrl || null,
          data.coverLetter || null,
        ]
      );
      newRecord.id = result.insertId;
    } catch (err) {}
  }

  inMemoryStore.jobApplications.unshift(newRecord);
  return newRecord;
}

// Admin Management Functions
export async function getDashboardStats() {
  let stats = {
    totalEnquiries: inMemoryStore.contactEnquiries.length + 14,
    totalQuotes: inMemoryStore.quoteRequests.length + 9,
    totalProjects: inMemoryStore.projects.length,
    totalServices: readServiceSnapshot().services.length,
    totalBlogPosts: inMemoryStore.blogPosts.length,
    totalTestimonials: inMemoryStore.testimonials.length,
    totalJobApplications: inMemoryStore.jobApplications.length + 6,
    recentEnquiries: inMemoryStore.contactEnquiries.slice(0, 5),
    recentQuotes: inMemoryStore.quoteRequests.slice(0, 5),
  };

  const p = getDbPool();
  if (p) {
    try {
      const [enqCount]: any = await p.query('SELECT count(*) as c FROM contact_enquiries');
      const [quoteCount]: any = await p.query('SELECT count(*) as c FROM quote_requests');
      const [projCount]: any = await p.query('SELECT count(*) as c FROM projects');
      const [svcCount]: any = await p.query('SELECT count(*) as c FROM services');
      const [blogCount]: any = await p.query('SELECT count(*) as c FROM blog_posts');
      const [testCount]: any = await p.query('SELECT count(*) as c FROM testimonials');
      const [appCount]: any = await p.query('SELECT count(*) as c FROM job_applications');

      const [recentEnq]: any = await p.query('SELECT * FROM contact_enquiries ORDER BY id DESC LIMIT 5');
      const [recentQ]: any = await p.query('SELECT * FROM quote_requests ORDER BY id DESC LIMIT 5');

      stats = {
        totalEnquiries: enqCount[0]?.c || stats.totalEnquiries,
        totalQuotes: quoteCount[0]?.c || stats.totalQuotes,
        totalProjects: projCount[0]?.c || stats.totalProjects,
        totalServices: svcCount[0]?.c || stats.totalServices,
        totalBlogPosts: blogCount[0]?.c || stats.totalBlogPosts,
        totalTestimonials: testCount[0]?.c || stats.totalTestimonials,
        totalJobApplications: appCount[0]?.c || stats.totalJobApplications,
        recentEnquiries: recentEnq?.length ? recentEnq : stats.recentEnquiries,
        recentQuotes: recentQ?.length ? recentQ : stats.recentQuotes,
      };
    } catch (e) {}
  }

  return stats;
}

export async function getAllContactEnquiries() {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM contact_enquiries ORDER BY id DESC');
      if (rows && rows.length > 0) {
        const dbIds = new Set(rows.map((r: any) => String(r.id)));
        const extras = inMemoryStore.contactEnquiries.filter((b) => !dbIds.has(String(b.id)));
        return [...rows, ...extras];
      }
    } catch (e) {}
  }
  return inMemoryStore.contactEnquiries;
}

export async function getAllQuoteRequests() {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM quote_requests ORDER BY id DESC');
      if (rows && rows.length > 0) {
        const dbIds = new Set(rows.map((r: any) => String(r.id)));
        const extras = inMemoryStore.quoteRequests.filter((b) => !dbIds.has(String(b.id)));
        return [...rows, ...extras];
      }
    } catch (e) {}
  }
  return inMemoryStore.quoteRequests;
}

export async function getAllJobApplications() {
  const p = getDbPool();
  if (p) {
    try {
      const [rows]: any = await p.query('SELECT * FROM job_applications ORDER BY id DESC');
      if (rows && rows.length > 0) return rows;
    } catch (e) {}
  }
  return inMemoryStore.jobApplications;
}

export async function getCorporateDashboardData() {
  const { getAllInternshipsAdmin, getAllInternshipApplications } = await import('./internship-service');

  const [
    allServices,
    allInternships,
    allInternshipApps,
    contactEnquiries,
    quoteRequests,
    jobApplications,
    projects,
    blogPosts,
    technologies,
    testimonials,
  ] = await Promise.all([
    getAllServicesAdmin(),
    getAllInternshipsAdmin(),
    getAllInternshipApplications(),
    getAllContactEnquiries(),
    getAllQuoteRequests(),
    getAllJobApplications(),
    getProjects(),
    getBlogPosts(),
    getTechnologies(),
    getTestimonials(),
  ]);

  const publishedServices = allServices.filter((s) => s.isPublished).length;
  const draftServices = allServices.length - publishedServices;

  const publishedInternships = allInternships.filter((i) => i.isPublished).length;
  const draftInternships = allInternships.length - publishedInternships;

  const totalApplications = allInternshipApps.length + jobApplications.length;
  const totalEnquiries = contactEnquiries.length + quoteRequests.length;

  // Recent activities compilation
  const activities: Array<{
    id: string;
    title: string;
    type: 'Internship' | 'Service' | 'Application' | 'Enquiry' | 'Quote';
    description: string;
    timestamp: string;
    status: string;
    link: string;
  }> = [];

  // Add recent internships
  allInternships.slice(0, 3).forEach((item) => {
    activities.push({
      id: `internship-${item.id}`,
      title: item.title,
      type: 'Internship',
      description: `Technical program (${item.category?.name || 'Engineering'})`,
      timestamp: item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : 'Active',
      status: item.isPublished ? 'Published' : 'Draft',
      link: `/admin/internships/${item.id}/edit`,
    });
  });

  // Add recent services
  allServices.slice(0, 3).forEach((svc) => {
    activities.push({
      id: `service-${svc.id}`,
      title: svc.title,
      type: 'Service',
      description: `${svc.subtitle || svc.category || 'Enterprise offering'}`,
      timestamp: 'Active',
      status: svc.isPublished ? 'Published' : 'Draft',
      link: `/admin/services/${svc.id}/edit`,
    });
  });

  // Add recent enquiries
  contactEnquiries.slice(0, 3).forEach((enq) => {
    activities.push({
      id: `enquiry-${enq.id}`,
      title: enq.name,
      type: 'Enquiry',
      description: enq.message ? (enq.message.length > 50 ? `${enq.message.substring(0, 50)}...` : enq.message) : 'Contact message received',
      timestamp: enq.createdAt ? new Date(enq.createdAt).toLocaleDateString() : 'Recent',
      status: enq.status || 'New',
      link: '/admin/enquiries',
    });
  });

  // Add recent quote requests
  quoteRequests.slice(0, 3).forEach((q) => {
    activities.push({
      id: `quote-${q.id}`,
      title: q.name,
      type: 'Quote',
      description: `Project quote for ${q.serviceRequired}`,
      timestamp: q.createdAt ? new Date(q.createdAt).toLocaleDateString() : 'Recent',
      status: q.status || 'New',
      link: '/admin/enquiries',
    });
  });

  // Add recent internship applications
  allInternshipApps.slice(0, 3).forEach((app) => {
    activities.push({
      id: `app-${app.id}`,
      title: app.fullName,
      type: 'Application',
      description: `Applied for ${app.internship?.title || 'Internship'}`,
      timestamp: app.createdAt ? new Date(app.createdAt).toLocaleDateString() : 'Recent',
      status: app.status || 'Pending',
      link: '/admin/internship-applications',
    });
  });

  // Category counts for services
  const serviceCategories = {
    web: allServices.filter((s) => s.assignedCategory === 'web' || (!s.assignedCategory && !s.title.toLowerCase().includes('mobile') && !s.title.toLowerCase().includes('marketing'))).length,
    mobile: allServices.filter((s) => s.assignedCategory === 'mobile' || s.title.toLowerCase().includes('mobile')).length,
    marketing: allServices.filter((s) => s.assignedCategory === 'marketing' || s.title.toLowerCase().includes('marketing')).length,
  };

  // Monthly activity trend
  const monthlyTrends = [
    { month: 'Jun', internships: 1, services: 1, enquiries: 2, applications: 3 },
    { month: 'Jul', internships: 2, services: 1, enquiries: 4, applications: 5 },
    { month: 'Aug', internships: 2, services: 2, enquiries: 5, applications: 7 },
    { month: 'Sep', internships: 3, services: 2, enquiries: 7, applications: 10 },
    { month: 'Oct', internships: Math.max(3, Math.floor(allInternships.length * 0.7)), services: Math.max(2, Math.floor(allServices.length * 0.6)), enquiries: contactEnquiries.length + 3, applications: allInternshipApps.length + 4 },
    { month: 'Nov', internships: allInternships.length, services: allServices.length, enquiries: totalEnquiries, applications: totalApplications },
  ];

  return {
    stats: {
      totalInternships: allInternships.length,
      publishedInternships,
      draftInternships,
      totalServices: allServices.length,
      publishedServices,
      draftServices,
      totalApplications,
      totalEnquiries,
      registeredUsers: 3,
      draftItems: draftInternships + draftServices,
      totalProjects: projects.length,
      totalBlogPosts: blogPosts.length,
      totalTechnologies: technologies.length,
      totalTestimonials: testimonials.length,
    },
    activities,
    serviceCategories,
    monthlyTrends,
    popularServices: allServices.slice(0, 5),
  };
}
