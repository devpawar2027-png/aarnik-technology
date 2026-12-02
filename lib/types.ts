export interface SiteSettingsData {
  id?: number;
  companyName: string;
  logoUrl: string;
  primaryPhone: string;
  secondaryPhone?: string | null;
  email: string;
  supportEmail?: string | null;
  address: string;
  facebookUrl?: string | null;
  twitterUrl?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  githubUrl?: string | null;
  footerText: string;
  copyrightText: string;
  metaTitle: string;
  metaDescription: string;
}

export interface CompanyInfoData {
  id?: number;
  tagline: string;
  aboutHeading: string;
  aboutDescription: string;
  missionHeading: string;
  missionDescription: string;
  visionHeading: string;
  visionDescription: string;
  yearsExperience: number;
  projectsDelivered: number;
  happyClients: number;
  supportMaintenance: string;
}

export interface HomepageContentData {
  id?: number;
  heroBadge: string;
  heroHeading: string;
  heroSubheading: string;
  heroCtaText: string;
  heroCtaLink: string;
  heroSecondaryCtaText: string;
  heroSecondaryCtaLink: string;
  whyChooseHeading: string;
  whyChooseSubheading: string;
  processHeading: string;
  processSubheading: string;
}

export interface ServiceCategoryData {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  sequence: number;
  status: 'Active' | 'Inactive';
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaKeywords?: string | null;
  metaAuthor?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ServiceFAQItem {
  id: string | number;
  question: string;
  answer: string;
  order: number;
}

export interface ServiceData {
  id: number;
  slug: string;
  title: string;
  subtitle?: string | null;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  featuredImage?: string | null;
  benefits?: string[] | string | null;
  features?: string[] | string | null;
  order: number;
  sequence?: number;
  isPublished: boolean;
  category?: string;
  assignedCategory?: 'web' | 'mobile' | 'marketing';
  name?: string;
  banner?: string;
  feature?: string;
  image1?: string;
  image2?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  section1?: string;
  section2?: string;
  section3?: string;
  section4?: string;
  section5?: string;
  fullDescriptionText?: string;
  faqs?: ServiceFAQItem[];
  faqCount?: number;
}

export interface TechnologyData {
  id: number;
  name: string;
  category: string;
  icon: string;
  description?: string | null;
  order: number;
  isFeatured: boolean;
}

export interface ProjectData {
  id: number;
  slug: string;
  title: string;
  category: {
    id: number;
    name: string;
    slug: string;
  };
  shortDescription: string;
  fullDescription: string;
  clientName?: string | null;
  duration?: string | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  thumbnail: string;
  technologies: string[];
  isFeatured: boolean;
  order: number;
}

export interface TestimonialData {
  id: number;
  clientName: string;
  designation: string;
  companyName: string;
  rating: number;
  review: string;
  avatarUrl?: string | null;
  isPublished: boolean;
  order: number;
}

export interface BlogPostData {
  id: number;
  slug: string;
  title: string;
  category: {
    id: number;
    name: string;
    slug: string;
  };
  authorName: string;
  authorRole: string;
  authorAvatar?: string | null;
  excerpt: string;
  content: string;
  featuredImage: string;
  readTime: string;
  isPublished: boolean;
  publishedAt: string;
}

export interface JobOpeningData {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experienceLevel: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits?: string[];
  isActive: boolean;
  image?: string;
  banner?: string;
}

export interface ContactEnquiryData {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  notes?: string | null;
  createdAt: string;
}

export interface QuoteRequestData {
  id: number;
  name: string;
  email: string;
  phone: string;
  company?: string | null;
  serviceRequired: string;
  budget?: string | null;
  timeline?: string | null;
  projectDetails: string;
  status: string;
  notes?: string | null;
  createdAt: string;
}

export interface InternshipCategoryData {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  icon: string;
  isActive: boolean;
  internshipCount?: number;
  sequence?: number;
  status?: 'Active' | 'Inactive' | string;
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface InternshipData {
  id: number;
  title: string;
  slug: string;
  companyName: string;
  companyLogo: string;
  image: string;
  categoryId: number;
  category: {
    id: number;
    name: string;
    slug: string;
  };
  shortDescription: string;
  description: string;
  responsibilities: string[] | string;
  requirements: string[] | string;
  eligibility: string[] | string;
  duration: string;
  mode: 'Online' | 'Offline' | 'Hybrid' | string;
  location: string;
  internshipType: 'Paid' | 'Unpaid' | string;
  stipend?: string | null;
  availablePositions: number;
  applicationDeadline?: string | null;
  selectionProcess?: string[] | string | null;
  benefits?: string[] | string | null;
  certificateDetails?: string | null;
  status: 'Active' | 'Upcoming' | 'Closed' | 'Expired' | string;
  isPublished: boolean;
  sequence?: number;
  metaAuthor?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaKeywords?: string | null;
  banner?: string | null;
  thumbnail?: string | null;
  brochure?: string | null;
  youtubeImage?: string | null;
  youtubeLink?: string | null;
  overview?: string | null;
  section1Title?: string | null;
  section1Content?: string | null;
  section2Title?: string | null;
  section2Content?: string | null;
  section3Title?: string | null;
  section3Content?: string | null;
  faqs?: Array<{
    id: number;
    question: string;
    answer: string;
    order?: number;
    status?: string;
  }>;
  faqCount?: number;
  applicationCount?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface ProductData {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
  technologies: string[];
  demoUrl?: string | null;
  status: string;
  isPublished: boolean;
  order: number;
}

export interface InternshipApplicationData {
  id: number;
  internshipId: number;
  internship?: {
    id: number;
    title: string;
    slug: string;
  };
  fullName: string;
  email: string;
  phone: string;
  college: string;
  qualification: string;
  course: string;
  graduationYear: string;
  skills: string;
  resume: string;
  portfolioUrl?: string | null;
  linkedInUrl?: string | null;
  message?: string | null;
  status: 'Pending' | 'Under Review' | 'Shortlisted' | 'Selected' | 'Rejected' | string;
  adminNotes?: string | null;
  createdAt: string;
}

export * from './management-types';


