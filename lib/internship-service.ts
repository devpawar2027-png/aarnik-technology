import { prisma, executePrismaWithRetry } from './prisma';
import { getDbPool } from './db';
import { internshipCategoriesInitial, internshipsInitial, internshipApplicationsInitial } from './data';
import {
  InternshipCategoryData,
  InternshipData,
  InternshipApplicationData,
} from './types';
import fs from 'fs';
import path from 'path';

const STORE_FILE = path.join(process.cwd(), 'data', 'internships-store.json');

export interface GlobalInternshipStore {
  initialized: boolean;
  categories: InternshipCategoryData[];
  internships: InternshipData[];
  applications: InternshipApplicationData[];
}

export function getGlobalStore(): GlobalInternshipStore {
  const g = globalThis as any;
  let fileMtime = 0;
  try {
    if (fs.existsSync(STORE_FILE)) {
      fileMtime = fs.statSync(STORE_FILE).mtimeMs;
    }
  } catch (e) {}

  if (!g.__internshipStore || (fileMtime > 0 && fileMtime > (g.__internshipStoreMtime || 0))) {
    let loaded: any = null;
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf-8');
        loaded = JSON.parse(raw);
        g.__internshipStoreMtime = fileMtime;
      }
    } catch (e) {
      console.warn('[InternshipStore] Could not read disk store:', e);
    }

    if (loaded && Array.isArray(loaded.internships) && loaded.internships.length > 0) {
      g.__internshipStore = loaded;
      g.__internshipStoreMtime = fileMtime;
    } else if (!g.__internshipStore) {
      g.__internshipStore = {
        initialized: true,
        categories: loaded?.categories && Array.isArray(loaded.categories) && loaded.categories.length > 0
          ? loaded.categories
          : internshipCategoriesInitial.map((c, idx) => ({
              ...c,
              sequence: (idx + 1) * 10,
              status: c.isActive ? 'Active' : 'Inactive',
              metaAuthor: 'Aarnik Technology',
              metaTitle: `${c.name} in Ahmedabad - Aarnik Technology`,
              metaKeywords: `${c.name.toLowerCase()}, it internship ahmedabad, live project training, aarnik technology`,
              metaDescription: c.description || `${c.name} live project training and corporate internship program in Ahmedabad at Aarnik Technology.`,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            })),
        internships: loaded?.internships && Array.isArray(loaded.internships) && loaded.internships.length > 0
          ? loaded.internships
          : [...internshipsInitial],
        applications: loaded?.applications && Array.isArray(loaded.applications)
          ? loaded.applications
          : [...internshipApplicationsInitial],
      };

      if (!loaded) {
        persistStoreToDisk();
      }
    }
  }
  return g.__internshipStore;
}

export function persistStoreToDisk() {
  try {
    const g = globalThis as any;
    if (!g.__internshipStore) return;
    const dir = path.dirname(STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(g.__internshipStore, null, 2), 'utf-8');
    try {
      g.__internshipStoreMtime = fs.statSync(STORE_FILE).mtimeMs;
    } catch (e) {}
  } catch (err) {
    console.warn('[InternshipStore] Failed to persist to disk:', err);
  }
}

// Proxied inMemoryStore ensuring all Next.js bundles, API routes, and Server Components share live data
export const inMemoryStore: GlobalInternshipStore = new Proxy({} as any, {
  get(_target, prop) {
    return (getGlobalStore() as any)[prop];
  },
  set(_target, prop, value) {
    (getGlobalStore() as any)[prop] = value;
    persistStoreToDisk();
    return true;
  },
});

export function syncInternshipToStore(item: InternshipData, previousSlug?: string) {
  const store = getGlobalStore();
  const existingIdx = store.internships.findIndex(
    (i) =>
      Number(i.id) === Number(item.id) ||
      (previousSlug && i.slug === previousSlug) ||
      i.slug === item.slug
  );
  if (existingIdx !== -1) {
    store.internships[existingIdx] = { ...store.internships[existingIdx], ...item };
  } else {
    store.internships.unshift(item);
  }
  persistStoreToDisk();
}

function parseJsonField(field: any, defaultVal: any = []) {
  if (!field) return defaultVal;
  if (Array.isArray(field)) return field;
  try {
    return JSON.parse(field);
  } catch (e) {
    if (typeof field === 'string' && field.includes('\n')) {
      return field.split('\n').filter(Boolean);
    }
    return [field];
  }
}

export function extractInternshipFields(r: any) {
  let overview = '';
  let metaAuthor = 'Aarnik Technology';
  let metaTitle = '';
  let metaDescription = '';
  let metaKeywords = '';
  let banner = '';
  let thumbnail = '';
  let brochure = '';
  let youtubeImage = '';
  let youtubeLink = '';
  let section1Title = 'Course Curriculum & Syllabus';
  let section1Content = '';
  let section2Title = 'Live Industry Projects';
  let section2Content = '';
  let section3Title = 'Certification & Career Support';
  let section3Content = '';
  let sequence = 0;
  let faqs: any[] = [];

  let descriptionText = r.description || '';

  if (typeof descriptionText === 'string' && descriptionText.trim().startsWith('{') && descriptionText.trim().endsWith('}')) {
    try {
      const parsed = JSON.parse(descriptionText);
      overview = parsed.overview || parsed.rawDescription || '';
      metaAuthor = parsed.metaAuthor || metaAuthor;
      metaTitle = parsed.metaTitle || '';
      metaDescription = parsed.metaDescription || '';
      metaKeywords = parsed.metaKeywords || '';
      banner = parsed.banner || '';
      thumbnail = parsed.thumbnail || '';
      brochure = parsed.brochure || '';
      youtubeImage = parsed.youtubeImage || '';
      youtubeLink = parsed.youtubeLink || '';
      section1Title = parsed.section1Title || 'Course Curriculum & Syllabus';
      section1Content = parsed.section1Content || '';
      section2Title = parsed.section2Title || 'Live Industry Projects';
      section2Content = parsed.section2Content || '';
      section3Title = parsed.section3Title || 'Certification & Career Support';
      section3Content = parsed.section3Content || '';
      if (parsed.sequence !== undefined) {
        sequence = Number(parsed.sequence);
      }
      if (Array.isArray(parsed.faqs)) {
        faqs = parsed.faqs;
      }
      descriptionText = overview || r.shortDescription || '';
    } catch (e) {
      // Keep plain text
    }
  } else {
    overview = descriptionText;
  }

  // Supply standard enterprise internship FAQs matching reference if none customized
  if (!faqs || faqs.length === 0) {
    const sTitle = r.title || 'this internship';
    faqs = [
      {
        id: 1,
        question: `What is the eligibility criteria for ${sTitle}?`,
        answer: `Students pursuing BE, B.Tech, MCA, MSc IT, BCA, or Diploma seeking mandatory final-semester live industrial project training or practical corporate engineering experience are eligible.`,
        order: 1,
        status: 'Active',
      },
      {
        id: 2,
        question: `Will I work on live production projects during ${sTitle}?`,
        answer: `Yes, 100% of our training involves contributing to real client-grade codebases, REST APIs, and modern architecture under senior 1-on-1 mentorship.`,
        order: 2,
        status: 'Active',
      },
      {
        id: 3,
        question: `Is a monthly stipend provided for ${sTitle}?`,
        answer: `Yes, we provide performance-based stipends ranging from ₹8,000 to ₹15,000/month evaluated on practical milestone deliverables.`,
        order: 3,
        status: 'Active',
      },
      {
        id: 4,
        question: `Do you provide verified University Project Reports and Certificates?`,
        answer: `Yes, we provide official joining letters, weekly log reviews, verified university capstone documentation (SRS, DFD, UML), and completion certificates.`,
        order: 4,
        status: 'Active',
      },
      {
        id: 5,
        question: `What are the working hours and training mode (Online/Offline/Hybrid)?`,
        answer: `We provide flexible Hybrid and In-Office training options at our Navrangpura, Ahmedabad development facility with 5-day working weeks and lab workstations.`,
        order: 5,
        status: 'Active',
      },
    ];
  }

  const isStock = (url?: string | null) => !url || url.includes('photo-1522071820081-009f0129c71c');

  const customThumb = !isStock(thumbnail) ? thumbnail : null;
  const customImg = !isStock(r.image) ? r.image : null;
  const customBanner = !isStock(banner) ? banner : null;

  // Custom uploaded images strictly take priority over any stock unsplash fallback
  const effectiveThumbnail = customThumb || customImg || customBanner || r.image || thumbnail || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80';
  const effectiveBanner = customBanner || customThumb || customImg || banner || r.image || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80';

  return {
    description: descriptionText,
    overview: overview || descriptionText,
    metaAuthor,
    metaTitle: metaTitle || r.title,
    metaDescription: metaDescription || r.shortDescription,
    metaKeywords: metaKeywords || '',
    banner: effectiveBanner,
    thumbnail: effectiveThumbnail,
    brochure: brochure || '',
    youtubeImage: youtubeImage || '',
    youtubeLink: youtubeLink || '',
    section1Title,
    section1Content,
    section2Title,
    section2Content,
    section3Title,
    section3Content,
    sequence,
    faqs,
    faqCount: faqs.length,
  };
}

// 1. Fetch Categories for Public Display (Active Only)
export async function getInternshipCategories(): Promise<InternshipCategoryData[]> {
  const all = await getInternshipCategoriesAdmin();
  return all.filter((c) => c.isActive && c.status !== 'Inactive');
}

// 1b. Fetch All Categories for Admin (including inactive, with dynamic program counts)
export async function getInternshipCategoriesAdmin(): Promise<InternshipCategoryData[]> {
  let dbCategories: InternshipCategoryData[] = [];

  // 1. Try Prisma query
  if (prisma) {
    const db = prisma;
    try {
      const records = await executePrismaWithRetry(() =>
        db.internshipCategory.findMany({
          include: {
            _count: { select: { internships: true } },
          },
          orderBy: [{ id: 'asc' }],
        })
      );
      if (records && records.length > 0) {
        dbCategories = records.map((c: any, idx: number) => {
          const mem = inMemoryStore.categories.find((m) => m.id === c.id || m.slug === c.slug);
          return {
            id: c.id,
            name: c.name,
            slug: c.slug,
            description: c.description || '',
            icon: c.icon || 'Code',
            isActive: Boolean(c.isActive),
            sequence: mem?.sequence !== undefined ? mem.sequence : (idx + 1) * 10,
            status: (mem?.status || (c.isActive ? 'Active' : 'Inactive')) as 'Active' | 'Inactive',
            metaAuthor: mem?.metaAuthor || 'Aarnik Technology',
            metaTitle: mem?.metaTitle || `${c.name} in Ahmedabad - Aarnik Technology`,
            metaKeywords: mem?.metaKeywords || '',
            metaDescription: mem?.metaDescription || c.description || '',
            internshipCount: c._count?.internships || 0,
            createdAt: c.createdAt?.toISOString?.() || new Date().toISOString(),
            updatedAt: c.updatedAt?.toISOString?.() || new Date().toISOString(),
          };
        });
      }
    } catch (err) {
      console.warn('Prisma getInternshipCategoriesAdmin fallback:', err);
    }
  }

  // 2. Try direct MySQL connection via getDbPool() if Prisma was empty or failed
  if (dbCategories.length === 0) {
    const pool = getDbPool();
    if (pool) {
      try {
        const [rows]: any = await pool.query('SELECT * FROM internship_categories ORDER BY id ASC');
        if (Array.isArray(rows) && rows.length > 0) {
          dbCategories = rows.map((c: any, idx: number) => {
            const mem = inMemoryStore.categories.find((m) => m.id === c.id || m.slug === c.slug);
            return {
              id: c.id,
              name: c.name,
              slug: c.slug,
              description: c.description || '',
              icon: c.icon || 'Code',
              isActive: Boolean(c.isActive),
              sequence: mem?.sequence !== undefined ? mem.sequence : (idx + 1) * 10,
              status: (Boolean(c.isActive) ? 'Active' : 'Inactive') as 'Active' | 'Inactive',
              metaAuthor: mem?.metaAuthor || 'Aarnik Technology',
              metaTitle: mem?.metaTitle || `${c.name} in Ahmedabad - Aarnik Technology`,
              metaKeywords: mem?.metaKeywords || '',
              metaDescription: mem?.metaDescription || c.description || '',
              internshipCount: 0,
              createdAt: c.createdAt ? new Date(c.createdAt).toISOString() : new Date().toISOString(),
              updatedAt: c.updatedAt ? new Date(c.updatedAt).toISOString() : new Date().toISOString(),
            };
          });
        }
      } catch (e) {
        console.warn('MySQL pool getInternshipCategoriesAdmin fallback:', e);
      }
    }
  }

  // 3. Merge with inMemoryStore to capture any in-memory additions or updates
  const seenIds = new Set(dbCategories.map((c) => String(c.id)));
  const seenSlugs = new Set(dbCategories.map((c) => c.slug));

  for (const mem of inMemoryStore.categories) {
    if (!seenIds.has(String(mem.id)) && !seenSlugs.has(mem.slug)) {
      dbCategories.push({ ...mem });
    } else {
      const existing = dbCategories.find((c) => String(c.id) === String(mem.id) || c.slug === mem.slug);
      if (existing) {
        if (mem.sequence !== undefined) existing.sequence = mem.sequence;
        if (mem.status !== undefined) {
          existing.status = mem.status;
          existing.isActive = mem.status === 'Active';
        }
        if (mem.name) existing.name = mem.name;
        if (mem.description) existing.description = mem.description;
      }
    }
  }

  // Recalculate dynamic internshipCount across all categories
  for (const cat of dbCategories) {
    cat.internshipCount = inMemoryStore.internships.filter(
      (i) => i.categoryId === cat.id || (i.category && i.category.slug === cat.slug)
    ).length;
  }

  return dbCategories.sort((a, b) => (a.sequence || 0) - (b.sequence || 0));
}

// 1c. Get Single Category by ID
export async function getInternshipCategoryById(id: number): Promise<InternshipCategoryData | null> {
  const all = await getInternshipCategoriesAdmin();
  return all.find((c) => Number(c.id) === Number(id)) || null;
}

// 1d. Create Category
export async function createInternshipCategory(data: any): Promise<InternshipCategoryData> {
  const name = (data.name || 'New Category').trim();
  const slug = (data.slug || name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  const description = (data.description || '').trim();
  const icon = (data.icon || 'Code').trim();
  const sequence = Number(data.sequence !== undefined ? data.sequence : (data.order !== undefined ? data.order : 0));
  const status = (data.status === 'Inactive' ? 'Inactive' : 'Active') as 'Active' | 'Inactive';
  const isActive = status === 'Active';
  const metaAuthor = (data.metaAuthor || 'Aarnik Technology').trim();
  const metaTitle = (data.metaTitle || `${name} in Ahmedabad - Aarnik Technology`).trim();
  const metaKeywords = (data.metaKeywords || '').trim();
  const metaDescription = (data.metaDescription || description || `${name} training program at Aarnik Technology.`).trim();

  let newId = Date.now();

  // 1. Try Prisma create
  if (prisma) {
    const db = prisma;
    try {
      const created = await executePrismaWithRetry(() =>
        db.internshipCategory.create({
          data: {
            name,
            slug,
            description: description || null,
            icon,
            isActive,
          },
        })
      );
      if (created?.id) newId = created.id;
    } catch (e) {
      console.warn('Prisma create category error, trying direct MySQL pool:', e);
    }
  }

  // 2. Try direct MySQL pool insert
  const pool = getDbPool();
  if (pool) {
    try {
      const [res]: any = await pool.query(
        'INSERT INTO internship_categories (name, slug, description, icon, isActive, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, NOW(), NOW()) ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description), icon=VALUES(icon), isActive=VALUES(isActive), updatedAt=NOW()',
        [name, slug, description || null, icon, isActive ? 1 : 0]
      );
      if (res?.insertId) newId = res.insertId;
    } catch (e) {
      console.warn('MySQL pool create category error:', e);
    }
  }

  const newCat: InternshipCategoryData = {
    id: newId,
    name,
    slug,
    description,
    icon,
    sequence,
    status,
    isActive,
    metaAuthor,
    metaTitle,
    metaKeywords,
    metaDescription,
    internshipCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const memIdx = inMemoryStore.categories.findIndex((c) => c.slug === slug || c.id === newId);
  if (memIdx !== -1) {
    inMemoryStore.categories[memIdx] = newCat;
  } else {
    inMemoryStore.categories.push(newCat);
  }
  persistStoreToDisk();

  return newCat;
}

// 1e. Update Category
export async function updateInternshipCategory(id: number, data: any): Promise<InternshipCategoryData | null> {
  const current = await getInternshipCategoryById(id);
  if (!current) return null;

  const name = data.name !== undefined ? data.name.trim() : current.name;
  const slug = data.slug !== undefined ? data.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : current.slug;
  const description = data.description !== undefined ? data.description : current.description;
  const icon = data.icon !== undefined ? data.icon.trim() : current.icon;
  const sequence = data.sequence !== undefined ? Number(data.sequence) : (data.order !== undefined ? Number(data.order) : (current.sequence || 0));
  const status = data.status !== undefined ? (data.status === 'Inactive' ? 'Inactive' : 'Active') : (current.status || 'Active');
  const isActive = status === 'Active';
  const metaAuthor = data.metaAuthor !== undefined ? data.metaAuthor.trim() : (current.metaAuthor || 'Aarnik Technology');
  const metaTitle = data.metaTitle !== undefined ? data.metaTitle.trim() : current.metaTitle;
  const metaKeywords = data.metaKeywords !== undefined ? data.metaKeywords.trim() : current.metaKeywords;
  const metaDescription = data.metaDescription !== undefined ? data.metaDescription.trim() : current.metaDescription;

  // 1. Try Prisma update
  if (prisma) {
    const db = prisma;
    try {
      await executePrismaWithRetry(() =>
        db.internshipCategory.update({
          where: { id },
          data: {
            name,
            slug,
            description: description || null,
            icon,
            isActive,
          },
        })
      );
    } catch (e) {
      console.warn('Prisma update category error, trying direct pool:', e);
    }
  }

  // 2. Try direct MySQL pool update
  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query(
        'UPDATE internship_categories SET name=COALESCE(?, name), slug=COALESCE(?, slug), description=COALESCE(?, description), icon=COALESCE(?, icon), isActive=COALESCE(?, isActive), updatedAt=NOW() WHERE id = ?',
        [name, slug, description || null, icon, isActive ? 1 : 0, id]
      );
    } catch (e) { }
  }

  const updated: InternshipCategoryData = {
    ...current,
    name,
    slug,
    description,
    icon,
    sequence,
    status,
    isActive,
    metaAuthor,
    metaTitle,
    metaKeywords,
    metaDescription,
    updatedAt: new Date().toISOString(),
  };

  const memIdx = inMemoryStore.categories.findIndex((c) => c.id === id);
  if (memIdx !== -1) {
    inMemoryStore.categories[memIdx] = updated;
  } else {
    inMemoryStore.categories.push(updated);
  }
  persistStoreToDisk();

  return updated;
}

// 1f. Delete Category (with integrity check against associated internships)
export async function deleteInternshipCategory(id: number): Promise<{ success: boolean; error?: string }> {
  // Check if internships are linked to this category in memory
  const linkedInternships = inMemoryStore.internships.filter((i) => i.categoryId === id);
  if (linkedInternships.length > 0) {
    return {
      success: false,
      error: `Cannot delete category. It currently has ${linkedInternships.length} linked internship offering(s). Please reassign or delete them first.`,
    };
  }

  // Check in Prisma / MySQL
  if (prisma) {
    const db = prisma;
    try {
      const dbCount = await db.internship.count({ where: { categoryId: id } });
      if (dbCount > 0) {
        return {
          success: false,
          error: `Cannot delete category. It has ${dbCount} linked internship program(s) in the database.`,
        };
      }
      await executePrismaWithRetry(() => db.internshipCategory.delete({ where: { id } }));
    } catch (e: any) {
      console.warn('Prisma delete category error:', e);
    }
  }

  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query('DELETE FROM internship_categories WHERE id = ?', [id]);
    } catch (e) { }
  }

  const memIdx = inMemoryStore.categories.findIndex((c) => c.id === id);
  if (memIdx !== -1) {
    inMemoryStore.categories.splice(memIdx, 1);
  }
  persistStoreToDisk();
  return { success: true };
}

// 2. Fetch Public Internships with dynamic filtering, sequence ordering and search
export async function getInternships(filters: {
  search?: string;
  category?: string;
  duration?: string;
  mode?: string;
  location?: string;
  type?: string;
  limit?: number;
  page?: number;
} = {}): Promise<{ internships: InternshipData[]; total: number }> {
  const { search, category, duration, mode, location, type, limit = 6, page = 1 } = filters;

  // Retrieve ALL internships from unified database + in-memory store
  const all = await getAllInternshipsAdmin();

  // Public eligibility: must be published and Active or Upcoming
  let eligible = all.filter((i) => {
    const isPub = i.isPublished !== false && String(i.isPublished) !== '0' && String(i.isPublished) !== 'false';
    const statusLower = (i.status || 'Active').toLowerCase().trim();
    const isActive = statusLower === 'active' || statusLower === 'upcoming';
    return isPub && isActive;
  });

  // 1. Search Query Filter
  if (search && search.trim() !== '') {
    const q = search.toLowerCase().trim();
    eligible = eligible.filter(
      (i) =>
        i.title?.toLowerCase().includes(q) ||
        i.shortDescription?.toLowerCase().includes(q) ||
        i.location?.toLowerCase().includes(q) ||
        i.category?.name?.toLowerCase().includes(q) ||
        i.slug?.toLowerCase().includes(q)
    );
  }

  // 2. Category Domain Filter (flexible matching on slug, name, or categoryId)
  if (category && category !== 'all') {
    const catLower = category.toLowerCase().trim();
    eligible = eligible.filter(
      (i) =>
        i.category?.slug?.toLowerCase() === catLower ||
        i.category?.name?.toLowerCase() === catLower ||
        String(i.categoryId) === catLower
    );
  }

  // 3. Duration Filter
  if (duration && duration !== 'all') {
    eligible = eligible.filter((i) => i.duration?.toLowerCase().includes(duration.toLowerCase()));
  }

  // 4. Mode Filter
  if (mode && mode !== 'all') {
    eligible = eligible.filter((i) => i.mode?.toLowerCase() === mode.toLowerCase());
  }

  // 5. Location Filter
  if (location && location !== 'all') {
    eligible = eligible.filter((i) => i.location?.toLowerCase().includes(location.toLowerCase()));
  }

  // 6. Stipend Type Filter
  if (type && type !== 'all') {
    eligible = eligible.filter((i) => i.internshipType?.toLowerCase() === type.toLowerCase());
  }

  // Sort deterministically: Sequence ASC (supports 0 and duplicate values), then ID DESC
  eligible.sort((a, b) => {
    const seqA = a.sequence !== undefined && a.sequence !== null ? Number(a.sequence) : 0;
    const seqB = b.sequence !== undefined && b.sequence !== null ? Number(b.sequence) : 0;
    if (seqA !== seqB) return seqA - seqB;
    return (Number(b.id) || 0) - (Number(a.id) || 0);
  });

  const total = eligible.length;
  const start = (page - 1) * limit;
  const internships = eligible.slice(start, start + limit);

  return { internships, total };
}

// 3. Fetch Single Internship by Slug (for Public Details Page)
export async function getInternshipBySlug(slug: string): Promise<InternshipData | null> {
  const all = await getAllInternshipsAdmin();
  const cleanSlug = slug.trim().toLowerCase();
  const found = all.find((i) => i.slug?.toLowerCase() === cleanSlug);
  if (!found) return null;
  return found;
}

// 3b. Fetch Single Internship by ID (for Admin Edit & Modals)
export async function getInternshipById(id: number): Promise<InternshipData | null> {
  const all = await getAllInternshipsAdmin();
  return all.find((i) => Number(i.id) === Number(id)) || null;
}

// 4. Related Internships
export async function getRelatedInternships(
  categoryId: number,
  currentSlug: string,
  limit: number = 3
): Promise<InternshipData[]> {
  if (prisma) {
    try {
      const records = await prisma.internship.findMany({
        where: {
          categoryId,
          slug: { not: currentSlug },
          isPublished: true,
          status: { in: ['Active', 'Upcoming'] },
        },
        include: { category: true },
        take: limit,
      });

      if (records && records.length > 0) {
        return records.map((r: any) => ({
          id: r.id,
          title: r.title,
          slug: r.slug,
          companyName: r.companyName,
          companyLogo: r.companyLogo,
          image: r.image,
          categoryId: r.categoryId,
          category: {
            id: r.category.id,
            name: r.category.name,
            slug: r.category.slug,
          },
          shortDescription: r.shortDescription,
          description: r.description,
          responsibilities: parseJsonField(r.responsibilities),
          requirements: parseJsonField(r.requirements),
          eligibility: parseJsonField(r.eligibility),
          duration: r.duration,
          mode: r.mode,
          location: r.location,
          internshipType: r.internshipType,
          stipend: r.stipend,
          availablePositions: r.availablePositions,
          applicationDeadline: r.applicationDeadline ? new Date(r.applicationDeadline).toISOString().substring(0, 10) : null,
          selectionProcess: parseJsonField(r.selectionProcess),
          benefits: parseJsonField(r.benefits),
          certificateDetails: r.certificateDetails,
          status: r.status,
          isPublished: r.isPublished,
          createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
        }));
      }
    } catch (e) { }
  }

  return inMemoryStore.internships
    .filter((i) => i.categoryId === categoryId && i.slug !== currentSlug)
    .slice(0, limit)
    .map((r) => ({
      ...r,
      responsibilities: parseJsonField(r.responsibilities),
      requirements: parseJsonField(r.requirements),
      eligibility: parseJsonField(r.eligibility),
    }));
}

// 5. Prevent Duplicate Applications (email + internshipId check)
export async function checkDuplicateApplication(internshipId: number, email: string): Promise<boolean> {
  const normalizedEmail = email.trim().toLowerCase();

  if (prisma) {
    try {
      const existing = await prisma.internshipApplication.findFirst({
        where: {
          internshipId,
          email: normalizedEmail,
        },
      });
      return Boolean(existing);
    } catch (err) {
      console.warn('Prisma checkDuplicateApplication fallback:', err);
    }
  }

  return inMemoryStore.applications.some(
    (a) => a.internshipId === internshipId && a.email.toLowerCase() === normalizedEmail
  );
}

// 6. Submit Application
export async function createInternshipApplication(data: {
  internshipId: number;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  qualification: string;
  course: string;
  graduationYear: string;
  skills: string;
  resume: string;
  portfolioUrl?: string;
  linkedInUrl?: string;
  message?: string;
}): Promise<InternshipApplicationData> {
  const isDuplicate = await checkDuplicateApplication(data.internshipId, data.email);
  if (isDuplicate) {
    throw new Error('You have already submitted an application for this internship with this email address.');
  }

  const normalized = {
    ...data,
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    status: 'Pending',
    adminNotes: null,
  };

  if (prisma) {
    try {
      const created = await prisma.internshipApplication.create({
        data: normalized,
        include: {
          internship: {
            select: { id: true, title: true, slug: true },
          },
        },
      });

      return {
        id: created.id,
        internshipId: created.internshipId,
        internship: created.internship,
        fullName: created.fullName,
        email: created.email,
        phone: created.phone,
        college: created.college,
        qualification: created.qualification,
        course: created.course,
        graduationYear: created.graduationYear,
        skills: created.skills,
        resume: created.resume,
        portfolioUrl: created.portfolioUrl,
        linkedInUrl: created.linkedInUrl,
        message: created.message,
        status: created.status,
        adminNotes: created.adminNotes,
        createdAt: created.createdAt ? new Date(created.createdAt).toISOString() : new Date().toISOString(),
      };
    } catch (err: any) {
      if (err.code === 'P2002') {
        throw new Error('An application with this email for this internship already exists.');
      }
      console.warn('Prisma createInternshipApplication fallback:', err);
    }
  }

  const fallbackRecord: InternshipApplicationData = {
    id: Date.now(),
    ...normalized,
    createdAt: new Date().toISOString(),
  };
  inMemoryStore.applications.unshift(fallbackRecord);
  return fallbackRecord;
}

// 7. Admin Dashboard KPI Statistics
export async function getInternshipDashboardStats() {
  let stats = {
    totalInternships: 8,
    activeInternships: 8,
    publishedInternships: 8,
    draftInternships: 0,
    expiredInternships: 0,
    totalApplications: 12,
    pendingApplications: 7,
    approvedApplications: 3,
    rejectedApplications: 2,
  };

  if (prisma) {
    try {
      const [
        totalInternships,
        activeInternships,
        publishedInternships,
        expiredInternships,
        totalApplications,
        pendingApplications,
        shortlistedApplications,
        selectedApplications,
        rejectedApplications,
      ] = await Promise.all([
        prisma.internship.count(),
        prisma.internship.count({ where: { status: 'Active' } }),
        prisma.internship.count({ where: { isPublished: true } }),
        prisma.internship.count({ where: { status: 'Expired' } }),
        prisma.internshipApplication.count(),
        prisma.internshipApplication.count({ where: { status: 'Pending' } }),
        prisma.internshipApplication.count({ where: { status: 'Shortlisted' } }),
        prisma.internshipApplication.count({ where: { status: 'Selected' } }),
        prisma.internshipApplication.count({ where: { status: 'Rejected' } }),
      ]);

      stats = {
        totalInternships,
        activeInternships,
        publishedInternships,
        draftInternships: totalInternships - publishedInternships,
        expiredInternships,
        totalApplications,
        pendingApplications,
        approvedApplications: shortlistedApplications + selectedApplications,
        rejectedApplications,
      };
    } catch (e) { }
  }

  return stats;
}

// 8. Admin: Get all internships (including drafts & closed)
export async function getAllInternshipsAdmin(): Promise<InternshipData[]> {
  let dbRecords: any[] = [];
  let fetchedFromDb = false;

  // 1. Try Prisma first
  if (prisma) {
    try {
      const records = await prisma.internship.findMany({
        include: {
          category: true,
          _count: { select: { applications: true } },
        },
        orderBy: { createdAt: 'desc' },
      });

      if (records && records.length > 0) {
        dbRecords = records.map((r: any) => {
          const extra = extractInternshipFields(r);
          return {
            id: r.id,
            title: r.title,
            slug: r.slug,
            companyName: r.companyName,
            companyLogo: r.companyLogo,
            image: r.image?.includes('photo-1599507593499-a3f7f7d97667')
              ? 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'
              : r.image,
            categoryId: r.categoryId,
            category: {
              id: r.category?.id || r.categoryId,
              name: r.category?.name || 'General',
              slug: r.category?.slug || 'general',
            },
            shortDescription: r.shortDescription,
            responsibilities: parseJsonField(r.responsibilities),
            requirements: parseJsonField(r.requirements),
            eligibility: parseJsonField(r.eligibility),
            duration: r.duration,
            mode: r.mode,
            location: r.location,
            internshipType: r.internshipType,
            stipend: r.stipend,
            availablePositions: r.availablePositions,
            applicationDeadline: r.applicationDeadline ? new Date(r.applicationDeadline).toISOString().substring(0, 10) : null,
            selectionProcess: parseJsonField(r.selectionProcess),
            benefits: parseJsonField(r.benefits),
            certificateDetails: r.certificateDetails,
            status: r.status,
            isPublished: r.isPublished,
            applicationCount: r._count?.applications || 0,
            createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
            ...extra,
          };
        });
        fetchedFromDb = true;
      }
    } catch (e) {
      console.warn('Prisma getAllInternshipsAdmin fallback:', e);
    }
  }

  // 2. Direct MySQL pool fallback if Prisma was unavailable or empty
  if (!fetchedFromDb) {
    try {
      const pool = getDbPool();
      if (pool) {
        const [rows]: any = await pool.query(
          `SELECT i.*, c.name as categoryName, c.slug as categorySlug 
           FROM internships i 
           LEFT JOIN internship_categories c ON i.categoryId = c.id 
           ORDER BY i.createdAt DESC`
        );
        if (rows && rows.length > 0) {
          dbRecords = rows.map((r: any) => {
            const extra = extractInternshipFields(r);
            return {
              id: r.id,
              title: r.title,
              slug: r.slug,
              companyName: r.companyName,
              companyLogo: r.companyLogo,
              image: r.image,
              categoryId: r.categoryId,
              category: {
                id: r.categoryId,
                name: r.categoryName || 'General',
                slug: r.categorySlug || 'general',
              },
              shortDescription: r.shortDescription,
              responsibilities: parseJsonField(r.responsibilities),
              requirements: parseJsonField(r.requirements),
              eligibility: parseJsonField(r.eligibility),
              duration: r.duration,
              mode: r.mode,
              location: r.location,
              internshipType: r.internshipType,
              stipend: r.stipend,
              availablePositions: r.availablePositions,
              applicationDeadline: r.applicationDeadline ? new Date(r.applicationDeadline).toISOString().substring(0, 10) : null,
              selectionProcess: parseJsonField(r.selectionProcess),
              benefits: parseJsonField(r.benefits),
              certificateDetails: r.certificateDetails,
              status: r.status,
              isPublished: r.isPublished === 1 || r.isPublished === true,
              applicationCount: 0,
              createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
              ...extra,
            };
          });
          fetchedFromDb = true;
        }
      }
    } catch (dbErr) {
      console.warn('Direct MySQL getAllInternshipsAdmin fallback:', dbErr);
    }
  }

  // 3. Merge with inMemoryStore (matching primarily by slug to prevent ID collision between MySQL auto-increment and memory store IDs)
  const mergedMap = new Map<string, any>();

  for (const item of dbRecords) {
    const slugKey = (item.slug || `id-${item.id}`).toLowerCase().trim();
    mergedMap.set(slugKey, item);
  }

  const memoryRecords = inMemoryStore.internships.map((i) => {
    const extra = extractInternshipFields(i);
    return { ...i, ...extra };
  });

  for (const item of memoryRecords) {
    const slugKey = (item.slug || `id-${item.id}`).toLowerCase().trim();
    const existing = mergedMap.get(slugKey);
    if (existing) {
      // Merge: DB record maintains its true DB ID, while memory record provides rich parsed fields
      mergedMap.set(slugKey, {
        ...existing,
        ...item,
        id: existing.id || item.id,
        category: existing.category || item.category,
      });
    } else {
      mergedMap.set(slugKey, item);
    }
  }

  const allInternships = mergedMap.size > 0 ? Array.from(mergedMap.values()) : memoryRecords;

  // Ensure category object is populated on every single internship
  for (const item of allInternships) {
    if (!item.category || typeof item.category !== 'object' || !item.category.name) {
      const cat = inMemoryStore.categories.find((c) => c.id === item.categoryId) || {
        id: item.categoryId || 1,
        name: 'Technology',
        slug: 'technology',
      };
      item.category = {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
      };
    }
  }

  // 4. Sort deterministically: Sequence ASC (supports 0 and duplicate values), then ID DESC
  allInternships.sort((a, b) => {
    const seqA = a.sequence !== undefined && a.sequence !== null ? Number(a.sequence) : 0;
    const seqB = b.sequence !== undefined && b.sequence !== null ? Number(b.sequence) : 0;
    if (seqA !== seqB) return seqA - seqB;
    return (Number(b.id) || 0) - (Number(a.id) || 0);
  });

  return allInternships;
}

// Resilient Fallback Helpers for Create, Update, Delete
export async function createInternshipFallback(data: any): Promise<InternshipData> {
  const newId = inMemoryStore.internships.length > 0
    ? Math.max(...inMemoryStore.internships.map((i) => i.id)) + 1
    : 100;

  const cat = inMemoryStore.categories.find((c) => c.id === data.categoryId) || {
    id: data.categoryId || 1,
    name: 'Technology',
    slug: 'technology',
  };

  const extra = extractInternshipFields(data);

  const newRecord: InternshipData = {
    id: newId,
    title: data.title,
    slug: data.slug,
    companyName: data.companyName || 'Aarnik Technology',
    companyLogo: data.companyLogo || '/images/logo.png',
    image: data.image || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    categoryId: data.categoryId || 1,
    category: {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
    },
    shortDescription: data.shortDescription,
    responsibilities: parseJsonField(data.responsibilities),
    requirements: parseJsonField(data.requirements),
    eligibility: parseJsonField(data.eligibility),
    duration: data.duration || '3 Months',
    mode: data.mode || 'Hybrid',
    location: data.location || 'Ahmedabad, Gujarat',
    internshipType: data.internshipType || 'Paid',
    stipend: data.stipend || 'Performance-based Stipend',
    availablePositions: data.availablePositions || 5,
    applicationDeadline: data.applicationDeadline ? String(data.applicationDeadline).substring(0, 10) : null,
    selectionProcess: parseJsonField(data.selectionProcess),
    benefits: parseJsonField(data.benefits),
    certificateDetails: data.certificateDetails || 'Official Verified Internship Experience Certificate by Aarnik Technology.',
    status: data.status || 'Active',
    isPublished: data.isPublished !== undefined ? Boolean(data.isPublished) : true,
    applicationCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...extra,
  };

  // Direct MySQL pool insertion attempt
  try {
    const pool = getDbPool();
    if (pool) {
      let validCatId = newRecord.categoryId;
      const [catRows]: any = await pool.query('SELECT id FROM internship_categories WHERE id = ? LIMIT 1', [validCatId]);
      if (!catRows || catRows.length === 0) {
        const [firstCat]: any = await pool.query('SELECT id FROM internship_categories LIMIT 1');
        if (firstCat && firstCat.length > 0) validCatId = firstCat[0].id;
      }
      const [res]: any = await pool.query(
        `INSERT INTO internships (
          title, slug, companyName, companyLogo, image, categoryId,
          shortDescription, description, responsibilities, requirements, eligibility,
          duration, mode, location, internshipType, stipend, availablePositions,
          selectionProcess, benefits, certificateDetails, status, isPublished, createdAt, updatedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          newRecord.title,
          newRecord.slug,
          newRecord.companyName,
          newRecord.companyLogo,
          newRecord.image,
          validCatId,
          newRecord.shortDescription,
          typeof newRecord.description === 'string' ? newRecord.description : JSON.stringify(newRecord.description || {}),
          typeof newRecord.responsibilities === 'string' ? newRecord.responsibilities : JSON.stringify(newRecord.responsibilities || []),
          typeof newRecord.requirements === 'string' ? newRecord.requirements : JSON.stringify(newRecord.requirements || []),
          typeof newRecord.eligibility === 'string' ? newRecord.eligibility : JSON.stringify(newRecord.eligibility || []),
          newRecord.duration,
          newRecord.mode,
          newRecord.location,
          newRecord.internshipType,
          newRecord.stipend,
          newRecord.availablePositions,
          typeof newRecord.selectionProcess === 'string' ? newRecord.selectionProcess : JSON.stringify(newRecord.selectionProcess || []),
          typeof newRecord.benefits === 'string' ? newRecord.benefits : JSON.stringify(newRecord.benefits || []),
          newRecord.certificateDetails,
          newRecord.status,
          newRecord.isPublished ? 1 : 0
        ]
      );
      if (res?.insertId) {
        newRecord.id = res.insertId;
      }
    }
  } catch (dbErr) {
    console.warn('[createInternshipFallback] direct MySQL pool insert error:', dbErr);
  }

  inMemoryStore.internships.unshift(newRecord);
  persistStoreToDisk();
  return newRecord;
}

export async function updateInternshipFallback(id: number, data: any, previousSlug?: string): Promise<InternshipData | null> {
  const idx = inMemoryStore.internships.findIndex(
    (i) => Number(i.id) === Number(id) || (previousSlug && i.slug === previousSlug)
  );
  let updated: InternshipData | null = null;

  if (idx !== -1) {
    const current = inMemoryStore.internships[idx];
    const updatedItem: InternshipData = {
      ...current,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    updated = updatedItem;
    inMemoryStore.internships[idx] = updatedItem;
    persistStoreToDisk();
  }

  // Direct MySQL pool update attempt
  try {
    const pool = getDbPool();
    if (pool) {
      const fields: string[] = [];
      const values: any[] = [];
      if (data.title !== undefined) { fields.push('title = ?'); values.push(data.title); }
      if (data.slug !== undefined) { fields.push('slug = ?'); values.push(data.slug); }
      if (data.status !== undefined) { fields.push('status = ?'); values.push(data.status); }
      if (data.isPublished !== undefined) { fields.push('isPublished = ?'); values.push(data.isPublished ? 1 : 0); }
      if (data.description !== undefined) {
        fields.push('description = ?');
        values.push(typeof data.description === 'string' ? data.description : JSON.stringify(data.description));
      }
      if (data.categoryId !== undefined) { fields.push('categoryId = ?'); values.push(Number(data.categoryId)); }
      if (data.shortDescription !== undefined) { fields.push('shortDescription = ?'); values.push(data.shortDescription); }
      if (data.duration !== undefined) { fields.push('duration = ?'); values.push(data.duration); }
      if (data.mode !== undefined) { fields.push('mode = ?'); values.push(data.mode); }
      if (data.location !== undefined) { fields.push('location = ?'); values.push(data.location); }
      if (data.stipend !== undefined) { fields.push('stipend = ?'); values.push(data.stipend); }
      if (data.image !== undefined) { fields.push('image = ?'); values.push(data.image); }

      if (fields.length > 0) {
        fields.push('updatedAt = NOW()');
        const [res]: any = await pool.query(`UPDATE internships SET ${fields.join(', ')} WHERE id = ?`, [...values, id]);
        if (res?.affectedRows === 0 && previousSlug) {
          await pool.query(`UPDATE internships SET ${fields.join(', ')} WHERE slug = ?`, [...values, previousSlug]);
        }
      }
    }
  } catch (err) {
    console.warn('[updateInternshipFallback] direct MySQL pool update error:', err);
  }

  return updated;
}

export async function deleteInternshipFallback(id: number): Promise<boolean> {
  const initialLen = inMemoryStore.internships.length;
  inMemoryStore.internships = inMemoryStore.internships.filter((i) => i.id !== id);
  persistStoreToDisk();

  // Direct MySQL pool delete attempt
  try {
    const pool = getDbPool();
    if (pool) {
      await pool.query('DELETE FROM internships WHERE id = ?', [id]);
    }
  } catch (err) {
    console.warn('[deleteInternshipFallback] direct MySQL pool delete error:', err);
  }

  return inMemoryStore.internships.length < initialLen;
}

// 8b. Update Internship Sequence
export async function updateInternshipSequence(id: number, sequence: number) {
  const current = inMemoryStore.internships.find((i) => i.id === id);
  if (current) {
    current.sequence = sequence;
    persistStoreToDisk();
  }
  if (prisma) {
    try {
      const record = await prisma.internship.findUnique({ where: { id } });
      if (record) {
        let currentDesc = record.description || '';
        let parsed: any = {};
        if (typeof currentDesc === 'string' && currentDesc.trim().startsWith('{') && currentDesc.trim().endsWith('}')) {
          try { parsed = JSON.parse(currentDesc); } catch (e) { }
        } else {
          parsed = { overview: currentDesc };
        }
        parsed.sequence = sequence;
        await prisma.internship.update({
          where: { id },
          data: { description: JSON.stringify(parsed) },
        });
      }
    } catch (e) { }
  }

  // Direct MySQL pool update for sequence
  try {
    const pool = getDbPool();
    if (pool) {
      const [rows]: any = await pool.query('SELECT description FROM internships WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) {
        let descStr = rows[0].description || '';
        let parsed: any = {};
        if (typeof descStr === 'string' && descStr.trim().startsWith('{') && descStr.trim().endsWith('}')) {
          try { parsed = JSON.parse(descStr); } catch (e) { }
        } else {
          parsed = { overview: descStr };
        }
        parsed.sequence = sequence;
        await pool.query('UPDATE internships SET description = ? WHERE id = ?', [JSON.stringify(parsed), id]);
      }
    }
  } catch (err) {
    console.warn('[updateInternshipSequence] direct MySQL pool error:', err);
  }
}

// 8c. Update Internship FAQs
export async function updateInternshipFaqs(id: number, faqs: any[]) {
  const current = inMemoryStore.internships.find((i) => i.id === id);
  if (current) {
    current.faqs = faqs;
    current.faqCount = faqs.length;
    persistStoreToDisk();
  }
  if (prisma) {
    try {
      const record = await prisma.internship.findUnique({ where: { id } });
      if (record) {
        let currentDesc = record.description || '';
        let parsed: any = {};
        if (typeof currentDesc === 'string' && currentDesc.trim().startsWith('{') && currentDesc.trim().endsWith('}')) {
          try { parsed = JSON.parse(currentDesc); } catch (e) { }
        } else {
          parsed = { overview: currentDesc };
        }
        parsed.faqs = faqs;
        await prisma.internship.update({
          where: { id },
          data: { description: JSON.stringify(parsed) },
        });
      }
    } catch (e) { }
  }

  // Direct MySQL pool update for faqs
  try {
    const pool = getDbPool();
    if (pool) {
      const [rows]: any = await pool.query('SELECT description FROM internships WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) {
        let descStr = rows[0].description || '';
        let parsed: any = {};
        if (typeof descStr === 'string' && descStr.trim().startsWith('{') && descStr.trim().endsWith('}')) {
          try { parsed = JSON.parse(descStr); } catch (e) { }
        } else {
          parsed = { overview: descStr };
        }
        parsed.faqs = faqs;
        await pool.query('UPDATE internships SET description = ? WHERE id = ?', [JSON.stringify(parsed), id]);
      }
    }
  } catch (err) {
    console.warn('[updateInternshipFaqs] direct MySQL pool error:', err);
  }
}

// 9. Admin: Get Applications
export async function getAllInternshipApplications(filters: {
  status?: string;
  internshipId?: number;
  search?: string;
} = {}): Promise<InternshipApplicationData[]> {
  if (prisma) {
    try {
      const where: any = {};
      if (filters.status && filters.status !== 'all') {
        where.status = filters.status;
      }
      if (filters.internshipId) {
        where.internshipId = Number(filters.internshipId);
      }
      if (filters.search && filters.search.trim() !== '') {
        const q = filters.search.trim();
        where.OR = [
          { fullName: { contains: q } },
          { email: { contains: q } },
          { phone: { contains: q } },
          { college: { contains: q } },
        ];
      }

      const apps = await prisma.internshipApplication.findMany({
        where,
        include: {
          internship: {
            select: { id: true, title: true, slug: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      const mapped = apps.map((a: any) => ({
        id: a.id,
        internshipId: a.internshipId,
        internship: a.internship,
        fullName: a.fullName,
        email: a.email,
        phone: a.phone,
        college: a.college,
        qualification: a.qualification,
        course: a.course,
        graduationYear: a.graduationYear,
        skills: a.skills,
        resume: a.resume,
        portfolioUrl: a.portfolioUrl,
        linkedInUrl: a.linkedInUrl,
        message: a.message,
        status: a.status,
        adminNotes: a.adminNotes,
        createdAt: a.createdAt ? new Date(a.createdAt).toISOString() : new Date().toISOString(),
      }));

      const existingIds = new Set(mapped.map((m: any) => String(m.id)));
      const extras = inMemoryStore.applications.filter((a) => !existingIds.has(String(a.id)));
      return [...mapped, ...extras];
    } catch (e) { }
  }

  return inMemoryStore.applications;
}

// 10. Update Application Status
export async function updateInternshipApplicationStatus(
  id: number,
  status: string,
  adminNotes?: string
) {
  if (prisma) {
    try {
      const updated = await prisma.internshipApplication.update({
        where: { id },
        data: {
          status,
          adminNotes: adminNotes !== undefined ? adminNotes : undefined,
        },
      });
      return updated;
    } catch (e) { }
  }

  const app = inMemoryStore.applications.find((a) => a.id === id);
  if (app) {
    app.status = status;
    if (adminNotes !== undefined) app.adminNotes = adminNotes;
  }
  return app;
}

