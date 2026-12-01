import { getDbPool } from './db';
import fs from 'fs';
import path from 'path';
import { getProjectSettings, ProjectSettingsData } from './management-service-phase3';
import { getClientsAdmin, getTechnologiesAdmin, getOurAppsAdmin, getGalleryItemsAdmin } from './management-service-phase2';

// ==========================================
// 1. RE-EXPORT TYPES FOR COMPANY PAGES
// ==========================================
export * from './company-pages-types';
import type {
  FacilityItem,
  FacilityGalleryImage,
  InfrastructurePageData,
  EngagementModelItem,
  EngagementModelPageData,
  TeamMemberItem,
  TeamPageData,
  ClientStatsData,
} from './company-pages-types';

// ==========================================
// 2. INITIAL SEED DATA (AUTHENTIC REFERENCE CONTENT)
// ==========================================

export const initialInfrastructureData: InfrastructurePageData = {
  id: 1,
  banner: {
    title: 'Infrastructure',
    subtitle: 'High-Performance Facilities, Secure Laboratories & Agile Engineering Workstations',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Infrastructure',
    bannerImage: '/images/about/about-banner.svg',
    metaTitle: 'Our Infrastructure & Tech Labs - Aarnik Technology',
    metaDescription: 'Explore Aarnik Technology’s modern development infrastructure, CCTV security, redundant internet leased lines, and automated cloud backup protocols.',
    metaKeywords: 'infrastructure, software development labs, tech center ahmedabad, cctv security, automated backups, agile workspaces',
  },
  intro: {
    badge: 'Enterprise Workplace Standards',
    heading: 'High-Availability Development Infrastructure & Engineering Environments',
    description: 'Constructed to guarantee uninterrupted agile execution, multi-layered data protection, zero-downtime client communication, and reliable software delivery cycles.',
    highlights: [
      'State-of-the-art dual-display developer workstations powered by Intel Core i9 and Apple Silicon rigs.',
      'Tier-1 dual Gigabit fiber leased lines with sub-second automated failover for zero sprint disruption.',
      'Multi-factor biometric access controls with 24/7 high-definition CCTV coverage across all floors.',
    ],
  },
  facilities: [
    {
      id: 1,
      title: 'Customized Software',
      icon: 'Cpu',
      description: 'Dedicated enterprise development environments, proprietary testing frameworks, and custom CI/CD pipelines tailored to each client’s technical specifications.',
      sequence: 1,
      status: 'Active',
    },
    {
      id: 2,
      title: '24/7 CCTV Camera Monitoring',
      icon: 'ShieldCheck',
      description: 'Comprehensive 24/7 digital surveillance and monitored physical security safeguards ensuring total confidentiality and safety of project intellectual property.',
      sequence: 2,
      status: 'Active',
    },
    {
      id: 3,
      title: 'Multiple High-Speed Internet',
      icon: 'Wifi',
      description: 'Dual redundant Gigabit fiber leased-line internet connections with automatic load balancing and instantaneous failover to prevent communication bottlenecks.',
      sequence: 3,
      status: 'Active',
    },
    {
      id: 4,
      title: 'Client Communication Tools',
      icon: 'MessageSquare',
      description: 'Dedicated, secure collaboration channels via Slack, Jira, GitHub Enterprise, and Zoom configured for transparent daily sprint syncs and milestone reviews.',
      sequence: 4,
      status: 'Active',
    },
    {
      id: 5,
      title: 'Project Updates Within 24 Hours',
      icon: 'Clock',
      description: 'Guaranteed 24-hour turnaround SLA for ticket reviews, progress reports, sprint status dashboards, and proactive technical risk mitigation.',
      sequence: 5,
      status: 'Active',
    },
    {
      id: 6,
      title: 'Source-Code Daily Backups',
      icon: 'HardDrive',
      description: 'Automated daily snapshot backups and version control redundancies encrypted with AES-256 at rest and securely mirrored across geo-distributed cloud clusters.',
      sequence: 6,
      status: 'Active',
    },
  ],
  gallery: [
    { id: 1, title: 'Workstation Floor', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', altText: 'Engineering Workstations Floor', sequence: 1 },
    { id: 2, title: 'Collaborative Lab', imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80', altText: 'Agile Collaborative Lab', sequence: 2 },
    { id: 3, title: 'Meeting & Presentation Suite', imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80', altText: 'Executive Meeting Suite', sequence: 3 },
    { id: 4, title: 'Development Floor', imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80', altText: 'Development Floor', sequence: 4 },
  ],
  isVisible: true,
  status: 'Active',
  updatedAt: new Date().toISOString(),
};

export const initialEngagementModelData: EngagementModelPageData = {
  id: 1,
  banner: {
    title: 'Engagement Model',
    subtitle: 'Transparent, Scalable & Cost-Effective Technology Collaboration Tiers',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Engagement Model',
    bannerImage: '/images/about/about-banner.svg',
    metaTitle: 'Client Engagement Models - Aarnik Technology',
    metaDescription: 'Explore our flexible engagement models: Fixed Cost, Hourly Rate, Project-Based, and Dedicated Developer Partnership tailored to your business roadmap.',
    metaKeywords: 'engagement models, fixed price model, hourly developer rate, hire dedicated developers, time and material, IT outsourcing',
  },
  intro: {
    badge: 'Adaptable Collaboration',
    heading: 'Engagement Models Tailored to Your Business Goals, Timeline & Budget',
    description: 'Every organization has unique financial, operational, and technological requirements. We provide flexible engagement tiers engineered to maximize return on investment while maintaining code quality.',
  },
  models: [
    {
      id: 1,
      modelNumber: '01',
      title: 'Fixed Cost Model',
      tagline: 'Best suited for projects with well-defined scopes and predetermined deadlines.',
      badge: 'Guaranteed Budget',
      colorScheme: 'blue',
      description: 'Our Fixed Cost model guarantees delivery of complete project deliverables within an agreed timeline for a predetermined price. Perfect for startups and established enterprises that have fully documented requirements.',
      features: [
        'Detailed scope and architectural blueprint agreed upfront before code is written',
        'Milestone-based delivery with phased progress approvals and acceptance tests',
        'Predictable, zero-surprise billing tied directly to verifiable deliverable releases',
        'Post-launch warranty and bug-fix period included in the contract agreement',
        'Ideal for MVPs, dynamic web portals, and clearly specified software projects',
      ],
      bestFor: 'Startups and businesses with clearly scoped specifications and fixed budgets.',
      buttonText: 'Request Fixed Estimate',
      buttonUrl: '/contact',
      sequence: 1,
      status: 'Active',
    },
    {
      id: 2,
      modelNumber: '02',
      title: 'Hourly Based Model',
      tagline: 'Pay-as-you-go flexibility based on the actual development hours rendered.',
      badge: 'Maximum Flexibility',
      colorScheme: 'purple',
      description: 'The Hourly Based Model allows you to commission software development hours on demand. Team bandwidth is dedicated during billable hours, giving you continuous control over ongoing costs and tasks.',
      features: [
        'Pay strictly for the actual engineering hours logged on your specific tasks',
        'Detailed timesheet logs and ticket-by-ticket transparency via Jira and Clockify',
        'Easily pivot technical priorities, feature backlog, or UX flows sprint by sprint',
        'Direct access to specialized developers (Next.js, Flutter, Node.js, AI/ML)',
        'Great for feature additions, performance tuning, and code maintenance retainers',
      ],
      bestFor: 'Projects requiring ongoing feature iterations, technical audits, and maintenance.',
      buttonText: 'Hire On Hourly Basis',
      buttonUrl: '/contact',
      sequence: 2,
      status: 'Active',
    },
    {
      id: 3,
      modelNumber: '03',
      title: 'Project Based Model',
      tagline: 'End-to-end agile management aligned with company core technology expertise.',
      badge: 'Agile Milestones',
      colorScheme: 'red',
      description: 'Under this model, projects are mapped directly to our senior engineering teams and project managers who manage the full lifecycle from architectural discovery to cloud deployment with weekly demos.',
      features: [
        'Dedicated senior solution architect and technical team leader assigned to project',
        'Bi-weekly agile sprint demos with live staging server deployments',
        'Rigorous automated test coverage and quality assurance benchmarks before releases',
        'Continuous integration (CI/CD) pipelines pushing code to client private repos',
        'Transparent sprint burndown charts and risk assessment reports',
      ],
      bestFor: 'Medium-to-large custom software applications and complex web/mobile platforms.',
      buttonText: 'Discuss Your Project',
      buttonUrl: '/contact',
      sequence: 3,
      status: 'Active',
    },
    {
      id: 4,
      modelNumber: '04',
      title: 'Dedicated Resource / Partner With Us',
      tagline: 'Extend your in-house team with full-time dedicated senior engineers.',
      badge: 'Team Augmentation',
      colorScheme: 'emerald',
      description: 'Partner with us to scale your engineering bandwidth instantly. Our full-time developers work as seamless extensions of your internal software team, adhering to your tools, schedules, and workflows.',
      features: [
        'Full-time dedicated developers (160 hours/month per engineer) focused exclusively on your tasks',
        'Direct daily collaboration via Slack, GitHub, daily standups, and video syncs',
        'Rapid developer onboarding and environment integration within 48 to 72 hours',
        'Zero administrative overhead: hardware, software licenses, and HR managed by us',
        'Option to scale team size up or down based on your roadmap milestones',
      ],
      bestFor: 'Scaling engineering teams, funded startups, and enterprise tech divisions.',
      buttonText: 'Hire Dedicated Team',
      buttonUrl: '/contact',
      sequence: 4,
      status: 'Active',
    },
  ],
  isVisible: true,
  status: 'Active',
  updatedAt: new Date().toISOString(),
};

export const initialTeamData: TeamPageData = {
  id: 1,
  banner: {
    title: 'Our Team',
    subtitle: 'Passionate Architects, Senior Engineers, UI/UX Craftsmen & Tech Mentors',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Our Team',
    bannerImage: '/images/about/about-banner.svg',
    metaTitle: 'Our Team - Aarnik Technology Leadership & Engineers',
    metaDescription: 'Meet the executive leadership and senior software engineering team at Aarnik Technology driving digital transformation across global markets.',
    metaKeywords: 'aarnik technology team, software developers ahmedabad, tech leaders, web architects, mobile engineers',
  },
  intro: {
    badge: 'Human-Centered Engineering',
    heading: 'Meet The Dedicated Minds Powering Our Digital Solutions',
    description: 'Our team unites seasoned software architects, full-stack developers, mobile specialists, and UI/UX designers committed to engineering precision, agile speed, and client success.',
  },
  members: [
    {
      id: 1,
      name: 'Akash Padhiyar',
      designation: 'CEO & Founder',
      department: 'Executive Leadership',
      avatarUrl: '/images/ceo/akash-padhiyar-ceo.svg',
      bio: 'IT entrepreneur, corporate consultant, and tech educator with 15+ years of software leadership, full-stack architecture, and corporate mentorship.',
      linkedInUrl: 'https://www.linkedin.com/in/akashpadhiyar',
      experienceYears: 15,
      sequence: 1,
      status: 'Active',
    },
    {
      id: 2,
      name: 'Mittu Prajapati',
      designation: 'Technical Project Lead & Architect',
      department: 'Solution Architecture',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      bio: 'Senior full-stack architect specializing in Next.js 15, microservices, cloud deployments, and high-concurrency database design.',
      linkedInUrl: 'https://www.linkedin.com/',
      experienceYears: 9,
      sequence: 2,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Senior Full Stack Engineer',
      designation: 'Lead Node.js & React Developer',
      department: 'Web Engineering',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      bio: 'Full-stack specialist engineering scalable event-driven backend APIs, real-time WebSocket communication, and responsive React frontend components.',
      linkedInUrl: 'https://www.linkedin.com/',
      experienceYears: 7,
      sequence: 3,
      status: 'Active',
    },
    {
      id: 4,
      name: 'Lead Mobile App Developer',
      designation: 'Senior Flutter & iOS Engineer',
      department: 'Mobile Engineering',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      bio: 'Cross-platform mobile architect crafting fluid 60fps Flutter apps, offline synchronization protocols, and enterprise biometric authentication.',
      linkedInUrl: 'https://www.linkedin.com/',
      experienceYears: 6,
      sequence: 4,
      status: 'Active',
    },
    {
      id: 5,
      name: 'Senior UI/UX Designer',
      designation: 'Product Design Lead',
      department: 'Creative & UI/UX',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      bio: 'Human-computer interaction specialist designing intuitive design systems, interactive Figma prototypes, and conversion-optimized digital workflows.',
      linkedInUrl: 'https://www.linkedin.com/',
      experienceYears: 6,
      sequence: 5,
      status: 'Active',
    },
    {
      id: 6,
      name: 'Senior QA & DevOps Specialist',
      designation: 'Quality Assurance & CI/CD Lead',
      department: 'QA & Cloud Operations',
      avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      bio: 'Automated test suite architect and cloud security specialist ensuring zero-downtime container releases and rigid OWASP vulnerability protection.',
      linkedInUrl: 'https://www.linkedin.com/',
      experienceYears: 8,
      sequence: 6,
      status: 'Active',
    },
  ],
  isVisible: true,
  status: 'Active',
  updatedAt: new Date().toISOString(),
};

export const initialClientStats: ClientStatsData = {
  totalClients: '100+',
  projectsDelivered: '250+',
  clientRetention: '99%',
  globalReach: 'Global',
};

// ==========================================
// 3. SINGLETON STORAGE ON GLOBALTHIS WITH DISK PERSISTENCE
// ==========================================

const STORE_COMPANY_PAGES_FILE = path.join(process.cwd(), 'data', 'company-pages-store.json');

const globalForCompany = globalThis as unknown as {
  infraStore: InfrastructurePageData;
  engagementStore: EngagementModelPageData;
  teamStore: TeamPageData;
  clientStatsStore: ClientStatsData;
  companyPagesMtime?: number;
};

export function ensureCompanyPagesFresh() {
  let fileMtime = 0;
  try {
    if (fs.existsSync(STORE_COMPANY_PAGES_FILE)) {
      fileMtime = fs.statSync(STORE_COMPANY_PAGES_FILE).mtimeMs;
    }
  } catch (e) {}

  if (!globalForCompany.infraStore || (fileMtime > 0 && fileMtime > (globalForCompany.companyPagesMtime || 0))) {
    let loaded: any = null;
    try {
      if (fs.existsSync(STORE_COMPANY_PAGES_FILE)) {
        const raw = fs.readFileSync(STORE_COMPANY_PAGES_FILE, 'utf-8');
        loaded = JSON.parse(raw);
        globalForCompany.companyPagesMtime = fileMtime;
      }
    } catch (e) {}

    globalForCompany.infraStore = loaded?.infra || { ...initialInfrastructureData };
    globalForCompany.engagementStore = loaded?.engagement || { ...initialEngagementModelData };
    globalForCompany.teamStore = loaded?.team || { ...initialTeamData };
    globalForCompany.clientStatsStore = loaded?.clientStats || { ...initialClientStats };

    if (!loaded) {
      persistCompanyPagesToDisk();
    }
  }
}

export function persistCompanyPagesToDisk() {
  try {
    const dir = path.dirname(STORE_COMPANY_PAGES_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const payload = {
      infra: globalForCompany.infraStore,
      engagement: globalForCompany.engagementStore,
      team: globalForCompany.teamStore,
      clientStats: globalForCompany.clientStatsStore,
    };
    fs.writeFileSync(STORE_COMPANY_PAGES_FILE, JSON.stringify(payload, null, 2), 'utf-8');
    globalForCompany.companyPagesMtime = fs.statSync(STORE_COMPANY_PAGES_FILE).mtimeMs;
  } catch (e) {
    console.warn('[CompanyPagesStore] Failed to persist to disk:', e);
  }
}

try {
  ensureCompanyPagesFresh();
} catch (e) {}

// ==========================================
// 4. DATABASE INITIALIZATION
// ==========================================

export async function ensureCompanyPagesTables(): Promise<void> {
  const pool = getDbPool();
  if (!pool) return;

  try {
    // 1. Infrastructure Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS infrastructure_content (
        id INT PRIMARY KEY AUTO_INCREMENT,
        section_key VARCHAR(100) UNIQUE NOT NULL DEFAULT 'infra_main',
        data_json LONGTEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Active',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 2. Engagement Model Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS engagement_model_content (
        id INT PRIMARY KEY AUTO_INCREMENT,
        section_key VARCHAR(100) UNIQUE NOT NULL DEFAULT 'engagement_main',
        data_json LONGTEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Active',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 3. Team Members Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS team_page_content (
        id INT PRIMARY KEY AUTO_INCREMENT,
        section_key VARCHAR(100) UNIQUE NOT NULL DEFAULT 'team_main',
        data_json LONGTEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Active',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 4. Client Stats Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS client_stats (
        id INT PRIMARY KEY AUTO_INCREMENT,
        total_clients VARCHAR(50) DEFAULT '100+',
        projects_delivered VARCHAR(50) DEFAULT '250+',
        client_retention VARCHAR(50) DEFAULT '99%',
        global_reach VARCHAR(50) DEFAULT 'Global',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
  } catch (err) {
    console.warn('[company-pages-service] ensureCompanyPagesTables error:', err);
  }
}

// ==========================================
// 5. GETTERS & UPDATERS: INFRASTRUCTURE
// ==========================================

export async function getInfrastructureData(): Promise<InfrastructurePageData> {
  ensureCompanyPagesFresh();
  await ensureCompanyPagesTables();
  let data = globalForCompany.infraStore;

  const pool = getDbPool();
  if (pool) {
    try {
      const [rows]: any = await pool.query('SELECT data_json, status, updated_at FROM infrastructure_content WHERE section_key = "infra_main" LIMIT 1');
      if (rows && rows.length > 0 && rows[0].data_json) {
        const parsed = JSON.parse(rows[0].data_json);
        data = { ...data, ...parsed, status: rows[0].status || parsed.status || 'Active' };
      }
    } catch (err) {
      //
    }
  }

  return data;
}

export async function updateInfrastructureData(
  updates: Partial<InfrastructurePageData>
): Promise<InfrastructurePageData> {
  const current = await getInfrastructureData();
  const merged: InfrastructurePageData = {
    ...current,
    ...updates,
    banner: { ...current.banner, ...(updates.banner || {}) },
    intro: { ...current.intro, ...(updates.intro || {}) },
    facilities: updates.facilities || current.facilities,
    gallery: updates.gallery || current.gallery,
    status: updates.status || current.status || 'Active',
    updatedAt: new Date().toISOString(),
  };

  globalForCompany.infraStore = merged;
  persistCompanyPagesToDisk();

  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query(
        `INSERT INTO infrastructure_content (section_key, data_json, status, updated_at)
         VALUES ("infra_main", ?, ?, NOW())
         ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), status = VALUES(status), updated_at = NOW()`,
        [JSON.stringify(merged), merged.status]
      );
    } catch (err) {
      //
    }
  }



  return merged;
}

// ==========================================
// 6. GETTERS & UPDATERS: ENGAGEMENT MODEL
// ==========================================

export async function getEngagementModelData(): Promise<EngagementModelPageData> {
  ensureCompanyPagesFresh();
  await ensureCompanyPagesTables();
  let data = globalForCompany.engagementStore;

  const pool = getDbPool();
  if (pool) {
    try {
      const [rows]: any = await pool.query('SELECT data_json, status, updated_at FROM engagement_model_content WHERE section_key = "engagement_main" LIMIT 1');
      if (rows && rows.length > 0 && rows[0].data_json) {
        const parsed = JSON.parse(rows[0].data_json);
        data = { ...data, ...parsed, status: rows[0].status || parsed.status || 'Active' };
      }
    } catch (err) {
      //
    }
  }

  return data;
}

export async function updateEngagementModelData(
  updates: Partial<EngagementModelPageData>
): Promise<EngagementModelPageData> {
  const current = await getEngagementModelData();
  const merged: EngagementModelPageData = {
    ...current,
    ...updates,
    banner: { ...current.banner, ...(updates.banner || {}) },
    intro: { ...current.intro, ...(updates.intro || {}) },
    models: updates.models || current.models,
    status: updates.status || current.status || 'Active',
    updatedAt: new Date().toISOString(),
  };

  globalForCompany.engagementStore = merged;
  persistCompanyPagesToDisk();

  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query(
        `INSERT INTO engagement_model_content (section_key, data_json, status, updated_at)
         VALUES ("engagement_main", ?, ?, NOW())
         ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), status = VALUES(status), updated_at = NOW()`,
        [JSON.stringify(merged), merged.status]
      );
    } catch (err) {
      //
    }
  }



  return merged;
}

// ==========================================
// 7. GETTERS & UPDATERS: OUR TEAM
// ==========================================

export async function getTeamData(): Promise<TeamPageData> {
  ensureCompanyPagesFresh();
  await ensureCompanyPagesTables();
  let data = globalForCompany.teamStore;

  const pool = getDbPool();
  if (pool) {
    try {
      const [rows]: any = await pool.query('SELECT data_json, status, updated_at FROM team_page_content WHERE section_key = "team_main" LIMIT 1');
      if (rows && rows.length > 0 && rows[0].data_json) {
        const parsed = JSON.parse(rows[0].data_json);
        data = { ...data, ...parsed, status: rows[0].status || parsed.status || 'Active' };
      }
    } catch (err) {
      //
    }
  }

  return data;
}

export async function updateTeamData(
  updates: Partial<TeamPageData>
): Promise<TeamPageData> {
  const current = await getTeamData();
  const merged: TeamPageData = {
    ...current,
    ...updates,
    banner: { ...current.banner, ...(updates.banner || {}) },
    intro: { ...current.intro, ...(updates.intro || {}) },
    members: updates.members || current.members,
    status: updates.status || current.status || 'Active',
    updatedAt: new Date().toISOString(),
  };

  globalForCompany.teamStore = merged;
  persistCompanyPagesToDisk();

  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query(
        `INSERT INTO team_page_content (section_key, data_json, status, updated_at)
         VALUES ("team_main", ?, ?, NOW())
         ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), status = VALUES(status), updated_at = NOW()`,
        [JSON.stringify(merged), merged.status]
      );
    } catch (err) {
      //
    }
  }



  return merged;
}

// ==========================================
// 8. GETTERS & UPDATERS: CLIENT STATS
// ==========================================

export async function getClientStats(): Promise<ClientStatsData> {
  await ensureCompanyPagesTables();
  let stats = globalForCompany.clientStatsStore;

  const pool = getDbPool();
  if (pool) {
    try {
      const [rows]: any = await pool.query('SELECT total_clients, projects_delivered, client_retention, global_reach FROM client_stats LIMIT 1');
      if (rows && rows.length > 0) {
        stats = {
          totalClients: rows[0].total_clients || stats.totalClients,
          projectsDelivered: rows[0].projects_delivered || stats.projectsDelivered,
          clientRetention: rows[0].client_retention || stats.clientRetention,
          globalReach: rows[0].global_reach || stats.globalReach,
        };
      }
    } catch (err) {
      //
    }
  }

  return stats;
}

export async function updateClientStats(updates: Partial<ClientStatsData>): Promise<ClientStatsData> {
  const current = await getClientStats();
  const merged = { ...current, ...updates };
  globalForCompany.clientStatsStore = merged;

  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query(
        `INSERT INTO client_stats (id, total_clients, projects_delivered, client_retention, global_reach, updated_at)
         VALUES (1, ?, ?, ?, ?, NOW())
         ON DUPLICATE KEY UPDATE
           total_clients = VALUES(total_clients),
           projects_delivered = VALUES(projects_delivered),
           client_retention = VALUES(client_retention),
           global_reach = VALUES(global_reach),
           updated_at = NOW()`,
        [merged.totalClients, merged.projectsDelivered, merged.clientRetention, merged.globalReach]
      );
    } catch (err) {
      //
    }
  }



  return merged;
}
