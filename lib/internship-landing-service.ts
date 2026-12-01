import { getDbPool } from './db';
import { getProjectSettings, ProjectSettingsData, getCountersSettings, CounterItem } from './management-service-phase3';
import { getInternshipCategories, getAllInternshipsAdmin } from './internship-service';
import { getGalleryItemsAdmin, AdminGalleryItem } from './management-service-phase2';
import { InternshipCategoryData, InternshipData } from './types';
import fs from 'fs';
import path from 'path';

const STORE_FILE = path.join(process.cwd(), 'data', 'internship-landing-store.json');

// ==========================================
// 1. RE-EXPORT TYPES FOR LANDING PAGE
// ==========================================
export * from './internship-landing-types';
import type {
  LandingBannerData,
  LandingIntroData,
  WhyChooseUsCard,
  InternshipTypeCard,
  InternshipModelCard,
  InternshipHighlightCard,
  LandingFAQItem,
  CareerGuidanceData,
  InternshipLandingCompleteData,
} from './internship-landing-types';

// ==========================================
// 2. DEFAULT SEED DATA MATCHING REFERENCE
// ==========================================

const DEFAULT_LANDING_DATA = {
  banner: {
    title: 'Internship In Ahmedabad',
    subtitle: 'Kickstart your professional engineering career with live client project training, 1-on-1 industry mentorship, university project approvals, and 100% placement support at Aarnik Technology.',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Internship',
    metaTitle: 'Internship In Ahmedabad | Live Project IT Training - Aarnik Technology',
    metaDescription: 'Join premier live project IT internship in Ahmedabad at Aarnik Technology. Hands-on corporate training in Python, React, Next.js, Flutter, MERN, Node.js, and AI/ML with placement support.',
    metaKeywords: 'internship in ahmedabad, it internship ahmedabad, live project training ahmedabad, python internship, react internship, flutter internship, gtu project internship',
  },
  intro: {
    badge: 'Premier Corporate IT Internship',
    heading: 'Looking for a Practical, Industry-Oriented Internship in Ahmedabad?',
    subheading: 'Bridge the gap between college academics and commercial software engineering standards.',
    description: 'Aarnik Technology provides intensive corporate internship and live project training designed specifically for BE, B.Tech, MCA, BCA, MSc IT, and Diploma students. Under the direct 1-on-1 guidance of experienced senior developers, interns work on real client-grade production web and mobile software codebases, REST APIs, and modern database architectures.',
    checkpoints: [
      '100% Practical & Real-Time Production Project Exposure',
      '1-on-1 Mentorship from Senior Solutions Architects (8+ Years Experience)',
      'Official University / GTU Project Documentation (SRS, DFD, UML, Review Sign-offs)',
      'Verified Experience Certificate, Letter of Recommendation (LOR) & Pre-Placement Offers (PPO)',
    ],
  },
  whyChooseUs: [
    {
      id: 1,
      number: '01',
      title: 'Real-time Live Projects',
      description: 'Contribute to actual production-ready software solutions with authentic database schemas, third-party APIs, and deployment pipelines.',
      icon: 'Laptop',
    },
    {
      id: 2,
      number: '02',
      title: 'Experienced Technical Mentors',
      description: 'Receive personalized daily mentoring and architecture guidance from senior software engineers with 8+ years of commercial development experience.',
      icon: 'Users',
    },
    {
      id: 3,
      number: '03',
      title: 'Current Technology Skills',
      description: 'Master in-demand, modern technologies including Next.js, React 19, Python, Django, Flutter, Node.js, TypeScript, and AI automation.',
      icon: 'Code2',
    },
    {
      id: 4,
      number: '04',
      title: 'Flexible Durations & Modes',
      description: 'Choose from 1-Month, 3-Month, and 6-Month programs available in classroom lab mode at Navrangpura, Ahmedabad or flexible Hybrid engagement.',
      icon: 'Calendar',
    },
    {
      id: 5,
      number: '05',
      title: 'Certification & Placement Assistance',
      description: 'Receive verifiable corporate internship certificates, LinkedIn recommendations, resume optimization, and mock technical interview rounds.',
      icon: 'Award',
    },
    {
      id: 6,
      number: '06',
      title: 'Corporate IT Work Environment',
      description: 'Experience Agile sprint cycles, Git code reviews, collaborative pull requests, standups, and enterprise software engineering culture.',
      icon: 'Building2',
    },
  ],
  internshipTypes: [
    {
      id: 1,
      title: 'Summer Internship',
      description: 'Intensive 4 to 8-week summer break accelerator designed for pre-final and final-year engineering students to master modern web or mobile stacks.',
      icon: 'Sun',
      badge: 'Fast Track',
      duration: '1 - 2 Months',
      status: 'Active',
    },
    {
      id: 2,
      title: 'Final Year Project (BE / B.Tech / MCA)',
      description: 'Comprehensive 6th & 8th semester university capstone project training including complete SRS, DFD, UML documentation, and live demo verification.',
      icon: 'GraduationCap',
      badge: 'University Approved',
      duration: '3 - 6 Months',
      status: 'Active',
    },
    {
      id: 3,
      title: 'NEP 120-Hours Internship',
      description: 'Structured university credit compliance program meticulously designed to fulfill the National Education Policy (NEP) mandatory internship requirements.',
      icon: 'BookOpen',
      badge: 'NEP Compliant',
      duration: '120 Hours',
      status: 'Active',
    },
    {
      id: 4,
      title: 'Industrial Training Program',
      description: 'In-depth commercial software development immersion for fresh technical graduates seeking transition into high-paying junior developer roles.',
      icon: 'Briefcase',
      badge: 'Career Oriented',
      duration: '6 Months',
      status: 'Active',
    },
    {
      id: 5,
      title: 'Winter Internship',
      description: 'Short-duration December/January winter vacation immersion focusing on hands-on full-stack development and portfolio enhancement.',
      icon: 'Snowflake',
      badge: 'Vacation Batch',
      duration: '1 Month',
      status: 'Active',
    },
    {
      id: 6,
      title: 'Hybrid / Remote Internship',
      description: 'Self-paced remote project development with weekend interactive syncs, code review workshops, and on-site lab access in Navrangpura, Ahmedabad.',
      icon: 'Wifi',
      badge: 'Flexible Mode',
      duration: '3 - 6 Months',
      status: 'Active',
    },
  ],
  internshipModels: [
    {
      id: 1,
      title: 'Skill Booster Program',
      duration: '1 - 3 Months',
      tagline: 'Ideal for 2nd and 3rd-year students aiming to build strong core development fundamentals.',
      features: [
        'Core Language & Framework Fundamentals',
        'Relational Database Schema Design (MySQL)',
        'Building 2 Hands-on Milestone Web / Mobile Apps',
        'Git Version Control & Repository Best Practices',
        'Verified Internship Experience Certificate',
      ],
      buttonText: 'Start Now',
    },
    {
      id: 2,
      title: 'Industry Readiness Track',
      duration: '3 - 6 Months',
      tagline: 'Mandatory final-semester university project and commercial engineering training.',
      badge: 'Most Popular',
      popular: true,
      features: [
        'Everything in Skill Booster Program',
        'End-to-End Live Client Production Codebase',
        'RESTful API Architecture & Token Authentication',
        'GTU / University Project Documentation (SRS, UML, DFD)',
        'Performance-Based Monthly Stipend Eligibility',
        'Letter of Recommendation (LOR) for Top Performers',
      ],
      buttonText: 'Apply For Track',
    },
    {
      id: 3,
      title: 'Corporate Incubation & PPO',
      duration: '6 - 12 Months',
      tagline: 'Full-time immersive internship with direct pathways to full-time junior developer employment.',
      features: [
        'Everything in Industry Readiness Track',
        'Enterprise Microservices & Cloud Server Deployment',
        'Direct Client Communication & Agile Sprints',
        'Guaranteed Monthly Stipend & Bonus Milestones',
        'Pre-Placement Offer (PPO) Conversion Opportunity',
        'Dedicated 100% Placement Support Across Partner IT Firms',
      ],
      buttonText: 'Join Incubation',
    },
  ],
  highlights: [
    {
      id: 1,
      number: '01',
      title: '1-on-1 Dedicated Mentorship',
      description: 'Never get stuck. Experienced technical architects guide your code daily through personalized code reviews and architecture feedback.',
      icon: 'UserCheck',
    },
    {
      id: 2,
      number: '02',
      title: 'Production Server Deployments',
      description: 'Deploy and test your full-stack web and mobile applications live on cloud Linux servers, Vercel, and modern containerized platforms.',
      icon: 'CloudLightning',
    },
    {
      id: 3,
      number: '03',
      title: 'Official University Documentation',
      description: 'Receive university joining letters, weekly logbook sign-offs, mid-term reviews, SRS/DFD documentation, and project completion certificates.',
      icon: 'FileCheck',
    },
    {
      id: 4,
      number: '04',
      title: 'Performance-Based Monthly Stipends',
      description: 'Deserving candidates working on commercial client deliverables receive competitive monthly stipends evaluated on milestone contributions.',
      icon: 'DollarSign',
    },
    {
      id: 5,
      number: '05',
      title: 'Technical Mock Interviews',
      description: 'Simulate real software company technical rounds, system design discussions, and coding assessments to build interview confidence.',
      icon: 'MessageSquare',
    },
    {
      id: 6,
      number: '06',
      title: 'Modern Development Labs',
      description: 'Access high-speed workstations, ergonomic labs, and collaborative team zones in the heart of Navrangpura, Ahmedabad.',
      icon: 'Monitor',
    },
    {
      id: 7,
      number: '07',
      title: 'Real Git & Pull Request Workflows',
      description: 'Learn industry Git conventions: feature branches, PR reviews, resolving merge conflicts, and automated GitHub CI/CD actions.',
      icon: 'GitBranch',
    },
    {
      id: 8,
      number: '08',
      title: '100% Placement Network Support',
      description: 'Direct recruitment access across our network of 50+ hiring technology companies and enterprise clients across Gujarat and pan-India.',
      icon: 'TrendingUp',
    },
  ],
  faqs: [
    {
      id: 1,
      question: 'Who is eligible to apply for this internship program?',
      answer: 'Students pursuing BE, B.Tech, MCA, BCA, MSc IT, BSc IT, or Diploma engineering degrees, as well as fresh graduates looking for mandatory final-semester live project training or practical IT corporate experience, are eligible to apply.',
      sequence: 1,
      status: 'Active',
    },
    {
      id: 2,
      question: 'Will I work on live production projects or dummy demo apps?',
      answer: 'At Aarnik Technology, 100% of our training emphasizes commercial software engineering standards. Interns contribute to real client-grade production web, mobile, and backend codebases, writing real APIs and connecting to live relational databases.',
      sequence: 2,
      status: 'Active',
    },
    {
      id: 3,
      question: 'Is a monthly stipend provided during the internship?',
      answer: 'Yes, we provide performance-based stipends ranging from ₹8,000 to ₹15,000/month for candidates demonstrating strong foundational skills, consistency, and productive contribution to milestone client deliverables.',
      sequence: 3,
      status: 'Active',
    },
    {
      id: 4,
      question: 'Do you provide verified University Project Reports (SRS, DFD, UML)?',
      answer: 'Yes. We provide official internship joining letters on corporate letterhead, bi-weekly progress reviews, mid-term sign-offs, and verified university capstone documentation (SRS, DFD, ERD, and UML diagrams) meeting GTU and private university requirements.',
      sequence: 4,
      status: 'Active',
    },
    {
      id: 5,
      question: 'What are the training modes available (Classroom / Hybrid)?',
      answer: 'We provide both on-site In-Office training at our Navrangpura, Ahmedabad development center and flexible Hybrid training options with scheduled code review sessions and lab workstations.',
      sequence: 5,
      status: 'Active',
    },
    {
      id: 6,
      question: 'What technologies can I choose for my internship?',
      answer: 'You can specialize in Python & Django, React.js & Next.js, MERN Stack (MongoDB, Express, React, Node), Flutter Mobile Development, PHP & Laravel, Java & Spring Boot, AI/ML, Data Science, or UI/UX Design.',
      sequence: 6,
      status: 'Active',
    },
    {
      id: 7,
      question: 'Is there a pre-placement offer (PPO) or full-time hiring opportunity?',
      answer: 'Yes. Outstanding interns with high technical competence and dedication are regularly offered full-time Junior Software Developer positions at Aarnik Technology upon completing their college graduation.',
      sequence: 7,
      status: 'Active',
    },
    {
      id: 8,
      question: 'What is the application and selection process?',
      answer: 'The process involves: 1) Online Application Submission, 2) Brief Technical Aptitude / Programming Discussion with a Tech Lead, 3) Program & Technology Allocation, and 4) Issuance of Offer Letter and Project Onboarding.',
      sequence: 8,
      status: 'Active',
    },
  ],
  careerGuidance: {
    heading: 'Confused About Which Technology or Program to Choose?',
    description: 'Speak directly with our senior technical career counselors to find the ideal specialization based on your academic semester, career aspirations, and current programming skills.',
    phoneLabel: 'Call Senior Counselor',
    whatsappLabel: 'WhatsApp Chat Support',
  },
};

// ==========================================
// 3. STORAGE & HYDRATION ENGINE
// ==========================================

export function getGlobalLandingStore(): any {
  const g = globalThis as any;
  let fileMtime = 0;
  try {
    if (fs.existsSync(STORE_FILE)) {
      fileMtime = fs.statSync(STORE_FILE).mtimeMs;
    }
  } catch (e) {}

  if (!g.__internshipLandingStore || (fileMtime > 0 && fileMtime > (g.__internshipLandingStoreMtime || 0))) {
    let loaded: any = null;
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf-8');
        loaded = JSON.parse(raw);
        g.__internshipLandingStoreMtime = fileMtime;
      }
    } catch (e) {
      console.warn('[InternshipLandingStore] Could not read disk store:', e);
    }

    g.__internshipLandingStore = {
      banner: loaded?.banner || { ...DEFAULT_LANDING_DATA.banner },
      intro: loaded?.intro || { ...DEFAULT_LANDING_DATA.intro },
      whyChooseUs: loaded?.whyChooseUs && Array.isArray(loaded.whyChooseUs) ? loaded.whyChooseUs : [...DEFAULT_LANDING_DATA.whyChooseUs],
      internshipTypes: loaded?.internshipTypes && Array.isArray(loaded.internshipTypes) ? loaded.internshipTypes : [...DEFAULT_LANDING_DATA.internshipTypes],
      internshipModels: loaded?.internshipModels && Array.isArray(loaded.internshipModels) ? loaded.internshipModels : [...DEFAULT_LANDING_DATA.internshipModels],
      highlights: loaded?.highlights && Array.isArray(loaded.highlights) ? loaded.highlights : [...DEFAULT_LANDING_DATA.highlights],
      faqs: loaded?.faqs && Array.isArray(loaded.faqs) ? loaded.faqs : [...DEFAULT_LANDING_DATA.faqs],
      careerGuidance: loaded?.careerGuidance || { ...DEFAULT_LANDING_DATA.careerGuidance },
    };

    if (!loaded) {
      persistLandingStoreToDisk();
    }
  }
  return g.__internshipLandingStore;
}

export function persistLandingStoreToDisk() {
  try {
    const g = globalThis as any;
    if (!g.__internshipLandingStore) return;
    const dir = path.dirname(STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(g.__internshipLandingStore, null, 2), 'utf-8');
    try {
      g.__internshipLandingStoreMtime = fs.statSync(STORE_FILE).mtimeMs;
    } catch (e) {}
  } catch (err) {
    console.warn('[InternshipLandingStore] Failed to persist to disk:', err);
  }
}

// ==========================================
// 4. MAIN SERVICE FUNCTION: FETCH COMPLETE DATA
// ==========================================

export async function getInternshipLandingData(): Promise<InternshipLandingCompleteData> {
  const store = getGlobalLandingStore();

  // Try MySQL synchronization if table exists
  try {
    const pool = getDbPool();
    if (pool) {
      const [rows]: any = await pool.query(
        "SELECT data_json FROM about_page_content WHERE section_key = 'internship_landing' LIMIT 1"
      );
      if (rows && rows.length > 0 && rows[0].data_json) {
        const parsed = JSON.parse(rows[0].data_json);
        if (parsed.banner) store.banner = parsed.banner;
        if (parsed.intro) store.intro = parsed.intro;
        if (parsed.whyChooseUs) store.whyChooseUs = parsed.whyChooseUs;
        if (parsed.internshipTypes) store.internshipTypes = parsed.internshipTypes;
        if (parsed.internshipModels) store.internshipModels = parsed.internshipModels;
        if (parsed.highlights) store.highlights = parsed.highlights;
        if (parsed.faqs) store.faqs = parsed.faqs;
        if (parsed.careerGuidance) store.careerGuidance = parsed.careerGuidance;
      }
    }
  } catch (dbErr) {
    // Graceful fallback to persistent JSON store
  }

  // Live dependency merges
  const [counters, projectSettings, categories, allInternships, galleryPhotos] = await Promise.all([
    getCountersSettings(),
    getProjectSettings(),
    getInternshipCategories(),
    getAllInternshipsAdmin(),
    getGalleryItemsAdmin(),
  ]);

  // Trending internships: prioritize active with posters
  const trending = allInternships
    .filter((i) => i.isPublished !== false && (i.status === 'Active' || i.status === 'Upcoming'))
    .slice(0, 8);

  return {
    banner: store.banner,
    intro: store.intro,
    whyChooseUs: store.whyChooseUs,
    counters: counters.slice(0, 4),
    internshipTypes: store.internshipTypes.filter((t: any) => t.status !== 'Inactive'),
    technologies: categories,
    internshipModels: store.internshipModels,
    highlights: store.highlights,
    trendingInternships: trending,
    galleryPhotos: galleryPhotos.slice(0, 8),
    faqs: store.faqs.filter((f: any) => f.status !== 'Inactive').sort((a: any, b: any) => a.sequence - b.sequence),
    careerGuidance: store.careerGuidance,
    projectSettings,
  };
}

// ==========================================
// 5. UPDATE LANDING DATA
// ==========================================

export async function updateInternshipLandingData(data: Partial<any>): Promise<InternshipLandingCompleteData> {
  const store = getGlobalLandingStore();

  if (data.banner) store.banner = { ...store.banner, ...data.banner };
  if (data.intro) store.intro = { ...store.intro, ...data.intro };
  if (data.whyChooseUs) store.whyChooseUs = data.whyChooseUs;
  if (data.internshipTypes) store.internshipTypes = data.internshipTypes;
  if (data.internshipModels) store.internshipModels = data.internshipModels;
  if (data.highlights) store.highlights = data.highlights;
  if (data.faqs) store.faqs = data.faqs;
  if (data.careerGuidance) store.careerGuidance = { ...store.careerGuidance, ...data.careerGuidance };

  persistLandingStoreToDisk();

  // Try persisting to MySQL
  try {
    const pool = getDbPool();
    if (pool) {
      await pool.query(
        `INSERT INTO about_page_content (section_key, data_json, status, updated_at) 
         VALUES ('internship_landing', ?, 'Active', NOW())
         ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), updated_at = NOW()`,
        [JSON.stringify(store)]
      );
    }
  } catch (e) {
    console.warn('[updateInternshipLandingData] MySQL sync note (disk store is active):', e);
  }


  return getInternshipLandingData();
}
