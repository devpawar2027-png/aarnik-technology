import { getDbPool } from './db';
import { getProjectSettings, ProjectSettingsData } from './management-service-phase3';
import { getTechnologiesAdmin, AdminTechnologyItem } from './management-service-phase2';

// ==========================================
// 1. RE-EXPORT TYPES & CLIENT-SAFE HELPERS
// ==========================================
export * from './ceo-types';
import {
  CeoBannerData,
  CeoAboutData,
  CeoStrengthItem,
  CeoTechnologyItem,
  CeoMessageVideoData,
  CeoContactCtaData,
  CeoPageCompleteData,
  parseYoutubeEmbedUrl,
} from './ceo-types';

// ==========================================
// 3. INITIAL SEED DATA (AUTHENTIC REFERENCE CONTENT)
// ==========================================

export const initialCeoData: CeoPageCompleteData = {
  id: 1,
  banner: {
    title: 'CEO',
    subtitle: 'Visionary Leadership & Scalable Engineering Craftsmanship',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'CEO',
    bannerImage: '/images/ceo/ceo-banner.svg',
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'CEO & Founder - Akash Padhiyar | Aarnik Technology Leadership',
    metaKeywords: 'akash padhiyar, ceo aarnik technology, ceo akash technolabs, akashsir, software architect, it consulting ahmedabad',
    metaDescription: 'Meet Akash Padhiyar, CEO & Founder of Aarnik Technology and Akash Technolabs. Discover his 15+ years of IT leadership, full-stack engineering, and mentorship journey.',
  },
  about: {
    name: 'Akash Padhiyar',
    designation: 'CEO & Founder',
    heading: 'Architecting Digital Transformation with Precision, Agility & Integrity',
    profileImage: '/images/ceo/akash-padhiyar-ceo.svg',
    altText: 'Akash Padhiyar - Founder & CEO',
    shortBio: 'Akash Padhiyar is a seasoned IT entrepreneur, corporate consultant, and tech mentor with over 15 years of industry leadership in software engineering, mobile architectures, digital marketing, and business strategy.',
    detailedBio: 'Starting his technology journey with a clear vision to bridge academic computer science with high-standard production software engineering, Akash Padhiyar has spearheaded hundreds of mission-critical web, mobile, and cloud solutions for international and domestic enterprises.',
    paragraphs: [
      'Akash Padhiyar is a seasoned IT entrepreneur, technology consultant, and digital education pioneer with over 15 years of hands-on experience in the software engineering sector. Over the past decade and a half, he has specialized in end-to-end full-stack development, mobile ecosystem architectures, digital brand acceleration, and enterprise business operations.',
      'Under his strategic governance, the organization has engineered and successfully deployed more than 250+ enterprise digital products across India, North America, Europe, and the Middle East. His hands-on leadership spans Next.js web applications, scalable microservice APIs, iOS and Android mobile platforms, and secure database workflows.',
      'Beyond commercial software engineering, Akash is widely renowned as the chief mentor behind AkashSir.com, where he has directly coached, trained, and certified over 15,000+ students, computer science graduates, and working software professionals across modern frameworks including Python, PHP, Laravel, Node.js, React.js, and Flutter.',
      'He regularly serves as a keynote speaker and technical panellist at universities, engineering colleges, and developer bootcamps, conducting 500+ expert seminars designed to empower the next generation of software engineers.',
    ],
    yearsExperience: 15,
    projectsCount: 250,
    studentsCount: 15000,
    talksCount: 500,
    knowMoreLabel: 'Know More',
    knowMoreUrl: 'https://akashsir.com',
    knowMoreTarget: '_blank',
    isVisible: true,
  },
  strengths: [
    {
      id: 1,
      title: 'Team Building',
      image: '/images/ceo/strength-team-building.svg',
      altText: 'Team Building Core Strength',
      description: 'Cultivating agile, cross-functional engineering teams, fostering collaborative code reviews, sprint transparency, and engineering ownership that consistently exceeds project milestones.',
      sequence: 1,
      status: 'Active',
      createdAt: '2026-10-01T10:00:00Z',
    },
    {
      id: 2,
      title: 'Web And Mobile App Development',
      image: '/images/ceo/strength-app-development.svg',
      altText: 'Web And Mobile App Development Strength',
      description: 'Architecting high-concurrency cloud backends, resilient RESTful microservices, reactive Next.js web applications, and smooth 60fps Flutter/React Native mobile solutions with biometric security.',
      sequence: 2,
      status: 'Active',
      createdAt: '2026-10-02T10:00:00Z',
    },
    {
      id: 3,
      title: 'Digital Marketing',
      image: '/images/ceo/strength-digital-marketing.svg',
      altText: 'Digital Marketing Core Strength',
      description: 'Deploying high-impact organic SEO authority, targeted performance marketing funnels, technical search visibility dominance, and strategic digital brand positioning that delivers tangible commercial ROI.',
      sequence: 3,
      status: 'Active',
      createdAt: '2026-10-03T10:00:00Z',
    },
    {
      id: 4,
      title: 'Expert Talk',
      image: '/images/ceo/strength-expert-talk.svg',
      altText: 'Expert Talk Keynote Speaker Strength',
      description: 'Delivering inspirational technical keynotes, university seminars, academic syllabus advisory sessions, and executive tech bootcamps to elevate software engineering skills across institutions.',
      sequence: 4,
      status: 'Active',
      createdAt: '2026-10-04T10:00:00Z',
    },
  ],
  technologies: [
    { id: 1, name: 'Python', logoUrl: '/images/technologies/python.svg', category: 'Backend & AI', sequence: 1, status: 'Active' },
    { id: 7, name: 'PHP', logoUrl: '/images/technologies/php.svg', category: 'Backend', sequence: 2, status: 'Active' },
    { id: 8, name: 'Laravel', logoUrl: '/images/technologies/laravel.svg', category: 'Backend Framework', sequence: 3, status: 'Active' },
    { id: 9, name: 'Node.js', logoUrl: '/images/technologies/nodejs.svg', category: 'Backend Runtime', sequence: 4, status: 'Active' },
    { id: 10, name: 'Express.js', logoUrl: '/images/technologies/express.svg', category: 'Backend Framework', sequence: 5, status: 'Active' },
    { id: 11, name: 'React.js', logoUrl: '/images/technologies/react.svg', category: 'Frontend', sequence: 6, status: 'Active' },
    { id: 12, name: 'Flutter', logoUrl: '/images/technologies/flutter.svg', category: 'Mobile App', sequence: 7, status: 'Active' },
  ],
  messageVideo: {
    heading: 'Message From CEO',
    subtitle: 'A personal address outlining our organizational mission, leadership principles, and unwavering commitment to client value.',
    videoTitle: 'Message From CEO | Akash Technolabs & Aarnik Technology',
    videoUrl: 'https://youtu.be/jf4-3x7ybNc',
    embedUrl: 'https://www.youtube.com/embed/jF4-3x7ybNc',
    thumbnail: '/images/ceo/strength-app-development.svg',
    description: 'Watch the CEO message addressing our vision for scalable software development, high-standards industrial training, and transformative global digital partnerships.',
    isVisible: true,
  },
  contactCta: {
    contactHeading: 'Contact Us',
    mailHeading: 'Mail Us',
    subtitle: 'Ready to build high-performance software or discuss a strategic technology initiative? Connect with our executive desk directly.',
    isVisible: true,
  },
  projectSettings: {} as any,
  status: 'Active',
  updatedAt: new Date().toISOString(),
};

// Global in-memory singleton store
const globalForCeo = globalThis as unknown as { ceoPageStore: CeoPageCompleteData };
if (!globalForCeo.ceoPageStore) {
  globalForCeo.ceoPageStore = { ...initialCeoData };
}

// ==========================================
// 4. DATABASE INITIALIZATION & SYNCHRONIZATION
// ==========================================

export async function ensureCeoTable(): Promise<void> {
  const pool = getDbPool();
  if (!pool) return;

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS ceo_page_content (
        id INT PRIMARY KEY AUTO_INCREMENT,
        section_key VARCHAR(100) UNIQUE NOT NULL DEFAULT 'ceo_main',
        data_json LONGTEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Active',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    const [rows]: any = await pool.query('SELECT id, data_json FROM ceo_page_content WHERE section_key = "ceo_main" LIMIT 1');
    if (!rows || rows.length === 0) {
      await pool.query(
        'INSERT INTO ceo_page_content (section_key, data_json, status, updated_at) VALUES ("ceo_main", ?, "Active", NOW())',
        [JSON.stringify(globalForCeo.ceoPageStore)]
      );
    }
  } catch (err) {
    console.warn('[ceo-service] ensureCeoTable error:', err);
  }
}

// ==========================================
// 5. MAIN DATA FETCHER (PUBLIC & ADMIN)
// ==========================================

export async function getCeoPageData(): Promise<CeoPageCompleteData> {
  await ensureCeoTable();

  let storedData: CeoPageCompleteData = globalForCeo.ceoPageStore;

  // Attempt reading from MySQL
  const pool = getDbPool();
  if (pool) {
    try {
      const [rows]: any = await pool.query('SELECT data_json, status, updated_at FROM ceo_page_content WHERE section_key = "ceo_main" LIMIT 1');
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
      console.warn('[ceo-service] Error reading ceo_page_content from MySQL:', err);
    }
  }

  // Live dependency merging
  // 1. Live Project Settings from Settings -> Project (phone, email, address)
  let liveSettings: ProjectSettingsData = {} as any;
  try {
    liveSettings = await getProjectSettings();
  } catch (e) {
    liveSettings = {} as any;
  }

  // 2. Live Technologies from Technologies Module
  let liveTechs: AdminTechnologyItem[] = [];
  try {
    liveTechs = await getTechnologiesAdmin();
  } catch (e) {
    liveTechs = [];
  }

  // Filter or map technologies to ensure 7 reference technologies have high-res SVGs
  const techLogosMap: Record<string, string> = {
    python: '/images/technologies/python.svg',
    php: '/images/technologies/php.svg',
    laravel: '/images/technologies/laravel.svg',
    'node js': '/images/technologies/nodejs.svg',
    'node.js': '/images/technologies/nodejs.svg',
    'express js': '/images/technologies/express.svg',
    'express.js': '/images/technologies/express.svg',
    'react js': '/images/technologies/react.svg',
    'react.js': '/images/technologies/react.svg',
    flutter: '/images/technologies/flutter.svg',
  };

  const mergedTechs: CeoTechnologyItem[] =
    storedData.technologies && storedData.technologies.length > 0
      ? storedData.technologies.map((t) => {
          const key = t.name.toLowerCase().trim();
          return {
            ...t,
            logoUrl: t.logoUrl || techLogosMap[key] || '/images/technologies/python.svg',
          };
        })
      : initialCeoData.technologies;

  return {
    ...storedData,
    technologies: mergedTechs,
    projectSettings: liveSettings && liveSettings.companyName ? liveSettings : storedData.projectSettings,
  };
}

// ==========================================
// 6. UPDATE FUNCTION (ADMIN CRUD)
// ==========================================

export async function updateCeoPageData(
  updates: Partial<CeoPageCompleteData>
): Promise<CeoPageCompleteData> {
  const current = await getCeoPageData();

  // Validate and parse embed URL if videoUrl changed
  let embedUrl = current.messageVideo.embedUrl;
  if (updates.messageVideo?.videoUrl) {
    embedUrl = parseYoutubeEmbedUrl(updates.messageVideo.videoUrl);
  } else if (updates.messageVideo?.embedUrl) {
    embedUrl = parseYoutubeEmbedUrl(updates.messageVideo.embedUrl);
  }

  const merged: CeoPageCompleteData = {
    ...current,
    ...updates,
    banner: { ...current.banner, ...(updates.banner || {}) },
    about: { ...current.about, ...(updates.about || {}) },
    strengths: updates.strengths || current.strengths,
    technologies: updates.technologies || current.technologies,
    messageVideo: {
      ...current.messageVideo,
      ...(updates.messageVideo || {}),
      embedUrl,
    },
    contactCta: { ...current.contactCta, ...(updates.contactCta || {}) },
    status: updates.status || current.status || 'Active',
    updatedAt: new Date().toISOString(),
  };

  // Update in-memory singleton
  globalForCeo.ceoPageStore = merged;

  // Persist to MySQL
  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query(
        `INSERT INTO ceo_page_content (section_key, data_json, status, updated_at)
         VALUES ("ceo_main", ?, ?, NOW())
         ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), status = VALUES(status), updated_at = NOW()`,
        [JSON.stringify(merged), merged.status]
      );
    } catch (err) {
      console.warn('[ceo-service] Error persisting to ceo_page_content:', err);
    }
  }

  // Invalidate paths


  return merged;
}

// Strength item CRUD helpers
export async function addCeoStrength(item: Partial<CeoStrengthItem>): Promise<CeoPageCompleteData> {
  const current = await getCeoPageData();
  const nextId = current.strengths.length > 0 ? Math.max(...current.strengths.map((s) => s.id)) + 1 : 1;
  const newStrength: CeoStrengthItem = {
    id: nextId,
    title: item.title || 'New Strength',
    image: item.image || '/images/ceo/strength-team-building.svg',
    altText: item.altText || item.title || 'Strength Image',
    description: item.description || '',
    sequence: item.sequence !== undefined ? Number(item.sequence) : current.strengths.length + 1,
    status: item.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  const updatedStrengths = [...current.strengths, newStrength];
  return updateCeoPageData({ strengths: updatedStrengths });
}

export async function updateCeoStrength(
  id: number,
  updates: Partial<CeoStrengthItem>
): Promise<CeoPageCompleteData> {
  const current = await getCeoPageData();
  const updatedStrengths = current.strengths.map((s) =>
    s.id === id ? { ...s, ...updates, updatedAt: new Date().toISOString() } : s
  );
  return updateCeoPageData({ strengths: updatedStrengths });
}

export async function deleteCeoStrength(id: number): Promise<CeoPageCompleteData> {
  const current = await getCeoPageData();
  const updatedStrengths = current.strengths.filter((s) => s.id !== id);
  return updateCeoPageData({ strengths: updatedStrengths });
}
