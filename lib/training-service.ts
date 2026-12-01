import {
  TrainingCourseData,
  TrainingInquiryData,
  TrainingGalleryItem,
  initialTrainingCourses,
  initialTrainingGallery,
  trainingStatistics,
} from './training-data';
import { getDbPool } from './db';

// In-memory fallback store to ensure zero downtime and high resilience
const inMemoryStore = {
  courses: [...initialTrainingCourses],
  gallery: [...initialTrainingGallery],
  inquiries: [
    {
      id: 1,
      fullName: 'Rahul Sharma',
      phone: '+91 98250 12345',
      email: 'rahul.sharma@example.com',
      city: 'Ahmedabad',
      course: 'Full Stack Web Development Masterclass',
      preferredMode: 'Classroom',
      message: 'Looking to join the upcoming weekend batch for Full Stack Web Development.',
      status: 'New' as const,
      createdAt: '2026-11-20T10:15:00Z',
    },
    {
      id: 2,
      fullName: 'Pooja Patel',
      phone: '+91 98790 67890',
      email: 'pooja.patel@example.com',
      city: 'Gandhinagar',
      course: 'Flutter & Dart Cross-Platform Mobile Development',
      preferredMode: 'Hybrid',
      message: 'Interested in Flutter mobile app course. Please share curriculum and fee details.',
      status: 'Contacted' as const,
      createdAt: '2026-11-19T14:30:00Z',
    },
    {
      id: 3,
      fullName: 'Vikram Desai',
      phone: '+91 97250 44556',
      email: 'vikram.desai@gmail.com',
      city: 'Ahmedabad',
      course: 'Python Data Science & Machine Learning Bootcamp',
      preferredMode: 'Classroom',
      message: 'Requesting syllabus details for the Python Data Science track.',
      status: 'In Progress' as const,
      createdAt: '2026-11-18T16:45:00Z',
    },
    {
      id: 4,
      fullName: 'Snehal Joshi',
      phone: '+91 98980 33445',
      email: 'snehal.joshi@outlook.com',
      city: 'Surat',
      course: 'AWS Cloud Architecture & DevOps Engineer',
      preferredMode: 'Online',
      message: 'Looking for weekday online batch with live hands-on AWS laboratory training.',
      status: 'New' as const,
      createdAt: '2026-11-17T09:20:00Z',
    },
    {
      id: 5,
      fullName: 'Harshil Shah',
      phone: '+91 94260 77889',
      email: 'harshil.shah@yahoo.com',
      city: 'Ahmedabad',
      course: 'React.js & Next.js Frontend Accelerator',
      preferredMode: 'Hybrid',
      message: 'Need 3-month fast track for frontend engineering with Next.js.',
      status: 'Shortlisted' as const,
      createdAt: '2026-11-16T11:00:00Z',
    },
    {
      id: 6,
      fullName: 'Kavita Trivedi',
      phone: '+91 96010 88990',
      email: 'kavita.trivedi@gmail.com',
      city: 'Vadodara',
      course: 'Java Enterprise Full Stack Track',
      preferredMode: 'Classroom',
      message: 'Inquiring about Spring Boot and microservices live industry project training.',
      status: 'Contacted' as const,
      createdAt: '2026-11-14T15:10:00Z',
    },
    {
      id: 7,
      fullName: 'Deepak Parmar',
      phone: '+91 98240 66778',
      email: 'deepak.parmar@rediffmail.com',
      city: 'Rajkot',
      course: 'Cybersecurity & Ethical Hacking Certified',
      preferredMode: 'Online',
      message: 'Looking for certification exam preparation and defensive security lab access.',
      status: 'New' as const,
      createdAt: '2026-11-12T13:40:00Z',
    },
    {
      id: 8,
      fullName: 'Manish Vaghela',
      phone: '+91 99090 11223',
      email: 'manish.vaghela@gmail.com',
      city: 'Ahmedabad',
      course: 'MERN Stack Complete Development',
      preferredMode: 'Classroom',
      message: 'Requesting counseling appointment for upcoming career placement batch.',
      status: 'Resolved' as const,
      createdAt: '2026-11-10T17:25:00Z',
    },
  ] as TrainingInquiryData[],
};

// Table Initialization for Training Inquiries & Courses if MySQL is available
let tableInitialized = false;
export async function initializeTrainingTables() {
  if (tableInitialized) return;
  const pool = getDbPool();
  if (!pool) return;

  try {
    await pool.query(`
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
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    tableInitialized = true;
  } catch (e) {
    // Graceful fallback to in-memory store
    console.warn('Training table initialization note:', e);
  }
}

// 1. Get All or Filtered Courses
export async function getTrainingCourses(options?: {
  category?: string;
  search?: string;
  featured?: boolean;
  trending?: boolean;
}): Promise<TrainingCourseData[]> {
  let list = [...inMemoryStore.courses];

  if (options?.category && options.category !== 'all') {
    list = list.filter(
      (c) =>
        c.categorySlug.toLowerCase() === options.category?.toLowerCase() ||
        c.category.toLowerCase().includes(options.category?.toLowerCase() || '')
    );
  }

  if (options?.featured) {
    list = list.filter((c) => c.isFeatured && c.isPublished);
  }

  if (options?.trending) {
    list = list.filter((c) => c.isTrending && c.isPublished);
  }

  if (options?.search && options.search.trim()) {
    const q = options.search.trim().toLowerCase();
    list = list.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.technologies.some((t) => t.toLowerCase().includes(q))
    );
  }

  return list.sort((a, b) => a.order - b.order);
}

// 2. Get Single Course by Slug
export async function getTrainingCourseBySlug(slug: string): Promise<TrainingCourseData | null> {
  const normalized = slug.trim().toLowerCase();
  const found = inMemoryStore.courses.find(
    (c) => c.slug.toLowerCase() === normalized && c.isPublished
  );
  return found ? { ...found } : null;
}

// 3. Get Gallery Items
export async function getTrainingGallery(category?: string): Promise<TrainingGalleryItem[]> {
  if (!category || category === 'All') {
    return inMemoryStore.gallery;
  }
  return inMemoryStore.gallery.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );
}

// 4. Get Statistics
export async function getTrainingStatistics() {
  return trainingStatistics;
}

// 5. Submit Quick Training Inquiry
export async function submitTrainingInquiry(data: {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  course: string;
  preferredMode?: string;
  message?: string;
}): Promise<{ success: boolean; id?: number; error?: string }> {
  await initializeTrainingTables();

  const newRecord: TrainingInquiryData = {
    id: inMemoryStore.inquiries.length > 0 ? Math.max(...inMemoryStore.inquiries.map((i) => i.id)) + 1 : 1,
    fullName: data.fullName.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    city: data.city.trim(),
    course: data.course.trim(),
    preferredMode: data.preferredMode || 'Classroom',
    message: data.message?.trim() || '',
    status: 'New',
    createdAt: new Date().toISOString(),
  };

  // Prevent duplicate spam within recent submissions
  const isDuplicate = inMemoryStore.inquiries.some(
    (i) =>
      i.phone === newRecord.phone &&
      i.course === newRecord.course &&
      new Date().getTime() - new Date(i.createdAt).getTime() < 300000 // 5 minutes
  );

  if (isDuplicate) {
    return {
      success: false,
      error: 'An inquiry for this course from your phone number was recently received. Our advisors will contact you shortly.',
    };
  }

  // Insert into in-memory store
  inMemoryStore.inquiries.unshift(newRecord);

  // If MySQL is active, insert there as well
  const pool = getDbPool();
  if (pool) {
    try {
      const [res]: any = await pool.query(
        `INSERT INTO training_inquiries (fullName, phone, email, city, course, preferredMode, message, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'New')`,
        [
          newRecord.fullName,
          newRecord.phone,
          newRecord.email,
          newRecord.city,
          newRecord.course,
          newRecord.preferredMode,
          newRecord.message,
        ]
      );
      if (res?.insertId) {
        newRecord.id = res.insertId;
      }
    } catch (e) {
      console.warn('MySQL insert inquiry fallback:', e);
    }
  }

  return { success: true, id: newRecord.id };
}

// 6. Get Inquiries for Admin Panel
export async function getTrainingInquiries(status?: string): Promise<TrainingInquiryData[]> {
  await initializeTrainingTables();
  const pool = getDbPool();

  if (pool) {
    try {
      let query = 'SELECT * FROM training_inquiries ORDER BY id DESC';
      const params: any[] = [];
      if (status && status !== 'All') {
        query = 'SELECT * FROM training_inquiries WHERE status = ? ORDER BY id DESC';
        params.push(status);
      }
      const [rows]: any = await pool.query(query, params);
      if (Array.isArray(rows) && rows.length > 0) {
        const mapped = rows.map((r: any) => ({
          id: r.id,
          fullName: r.fullName,
          phone: r.phone,
          email: r.email,
          city: r.city,
          course: r.course,
          preferredMode: r.preferredMode,
          message: r.message,
          status: r.status,
          createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
        }));
        const existingIds = new Set(mapped.map((m: any) => String(m.id)));
        const extras = inMemoryStore.inquiries.filter((i) => !existingIds.has(String(i.id)));
        return [...mapped, ...extras];
      }
    } catch (e) {
      console.warn('MySQL getTrainingInquiries fallback to memory:', e);
    }
  }

  if (status && status !== 'All') {
    return inMemoryStore.inquiries.filter((i) => i.status.toLowerCase() === status.toLowerCase());
  }
  return inMemoryStore.inquiries;
}

// 7. Update Inquiry Status (Admin)
export async function updateTrainingInquiryStatus(id: number, status: string): Promise<boolean> {
  const item = inMemoryStore.inquiries.find((i) => i.id === id);
  if (item) {
    item.status = status as any;
  }

  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query('UPDATE training_inquiries SET status = ? WHERE id = ?', [status, id]);
    } catch (e) {
      console.warn('MySQL update status note:', e);
    }
  }
  return true;
}

// 8. Admin Course Operations
export async function createTrainingCourse(course: Omit<TrainingCourseData, 'id'>): Promise<TrainingCourseData> {
  const newId = inMemoryStore.courses.length > 0 ? Math.max(...inMemoryStore.courses.map((c) => c.id)) + 1 : 1;
  const newCourse: TrainingCourseData = {
    ...course,
    id: newId,
  };
  inMemoryStore.courses.push(newCourse);
  return newCourse;
}

export async function updateTrainingCourse(id: number, data: Partial<TrainingCourseData>): Promise<TrainingCourseData | null> {
  const idx = inMemoryStore.courses.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  inMemoryStore.courses[idx] = {
    ...inMemoryStore.courses[idx],
    ...data,
  };
  return inMemoryStore.courses[idx];
}

export async function deleteTrainingCourse(id: number): Promise<boolean> {
  const idx = inMemoryStore.courses.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  inMemoryStore.courses.splice(idx, 1);
  return true;
}

