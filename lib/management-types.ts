// ==========================================
// CLIENT-SAFE TYPES FOR MANAGEMENT MODULES
// (Phase 1, Phase 2, Phase 3)
// ==========================================

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  sequence?: number;
  status?: 'Active' | 'Inactive' | string;
}

export interface PortfolioImageItem {
  id: number;
  url: string;
  title?: string;
  alt?: string;
  sequence?: number;
  status?: 'Active' | 'Inactive' | string;
}

export interface AdminProduct {
  id: number;
  slug: string;
  name: string;
  tagline?: string;
  category?: string;
  shortDescription?: string;
  fullDescription?: string;
  image?: string;
  features?: string[];
  technologies?: string[];
  demoUrl?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  isPublished: boolean;
  faqs: FAQItem[];
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminPortfolioCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  projectCount?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminPortfolioProject {
  id: number;
  slug: string;
  title: string;
  categoryId: number;
  category: {
    id: number;
    name: string;
    slug: string;
  };
  shortDescription?: string;
  fullDescription?: string;
  clientName?: string;
  duration?: string;
  liveUrl?: string;
  githubUrl?: string;
  thumbnail: string;
  technologies?: string[];
  images: PortfolioImageItem[];
  imageCount: number;
  faqs: FAQItem[];
  faqCount: number;
  sequence: number;
  status: 'Active' | 'Inactive';
  isFeatured?: boolean;
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminBlogCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  postCount?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminBlogPost {
  id: number;
  slug: string;
  title: string;
  categoryId: number;
  category: {
    id: number;
    name: string;
    slug: string;
  };
  authorName?: string;
  authorRole?: string;
  authorAvatar?: string;
  excerpt?: string;
  content?: string;
  featuredImage: string;
  readTime?: string;
  publishedAt: string;
  displayDate: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  isPublished: boolean;
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminHiringPosition {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experienceLevel: string;
  description?: string;
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
  salaryRange?: string;
  vacancies?: number;
  deadline?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  isActive: boolean;
  faqs: FAQItem[];
  faqCount: number;
  applicationCount: number;
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminCareerApplication {
  id: number;
  jobId: number;
  jobTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  experience: string;
  noticePeriod: string;
  reasonForChange: string;
  currentSalary: string;
  expectedSalary: string;
  resumeUrl: string;
  coverLetter?: string;
  status: 'Pending' | 'Under Review' | 'Shortlisted' | 'Selected' | 'Rejected' | string;
  createdAt: string;
  displayDate: string;
}

// Phase 2 Types
export interface AdminGalleryCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  imageCount: number;
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminGalleryItem {
  id: number;
  categoryId: number;
  categoryName: string;
  caption: string;
  fileUrl: string;
  altText?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminSliderItem {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  mobileImageUrl?: string;
  altText?: string;
  buttonText: string;
  buttonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminOurAppItem {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  shortDescription?: string;
  fullDescription?: string;
  category?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  websiteUrl?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminFileManagerItem {
  id: string;
  name: string;
  path: string;
  type: 'folder' | 'file';
  mimeType?: string;
  size?: number;
  formattedSize?: string;
  extension?: string;
  url?: string;
  modifiedAt: string;
}

export interface AdminTestimonialItem {
  id: number;
  name: string;
  designation: string;
  companyName: string;
  review: string;
  rating: number;
  avatarUrl?: string;
  companyLogoUrl?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminQRCodeItem {
  id: number;
  name: string;
  type: 'url' | 'text' | 'email' | 'phone' | 'sms' | 'whatsapp' | 'wifi';
  content: string;
  foregroundColor: string;
  backgroundColor: string;
  size: number;
  errorLevel: 'L' | 'M' | 'Q' | 'H';
  qrDataUrl: string;
  createdAt: string;
  updatedAt?: string;
}

export interface WorkshopImageItem {
  id: number;
  url: string;
  caption?: string;
  sequence: number;
}

export interface AdminWorkshopItem {
  id: number;
  name: string;
  title: string;
  description: string;
  organizer: string;
  institute: string;
  speaker: string;
  date: string;
  time?: string;
  venue: string;
  duration?: string;
  type?: string;
  featuredImage?: string;
  images: WorkshopImageItem[];
  imageCount: number;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminClientItem {
  id: number;
  name: string;
  imageUrl: string;
  websiteUrl?: string;
  description?: string;
  industry?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminAboutSection {
  id: number;
  for: string;
  heading: string;
  subtitle?: string;
  companyIntroduction?: string;
  aboutDescription?: string;
  history?: string;
  missionHeading?: string;
  missionDescription?: string;
  visionHeading?: string;
  visionDescription?: string;
  coreValues?: string[];
  whyChooseUs?: string[];
  yearsExperience: number;
  projectsDelivered: number;
  happyClients: number;
  bannerImage?: string;
  aboutImage?: string;
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  status: 'Active' | 'Inactive';
  updatedAt: string;
}

export interface AdminGlobalFAQ {
  id: number;
  moduleType: 'General' | 'Products' | 'Portfolio' | 'Hiring Position' | 'Services' | 'Internship';
  relatedRecordId?: number;
  relatedRecordTitle?: string;
  question: string;
  answer: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminUniversityItem {
  id: number;
  name: string;
  shortName?: string;
  logoUrl?: string;
  websiteUrl?: string;
  location?: string;
  description?: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminTechnologyItem {
  id: number;
  name: string;
  category?: string;
  icon?: string;
  logoUrl?: string;
  description?: string;
  sequence: number;
  isTop: boolean;
  status: 'Active' | 'Inactive';
  metaAuthor?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt?: string;
}

// Phase 3 Types
export interface ProjectSettingsData {
  companyName: string;
  favicon: string;
  headerLogo: string;
  footerLogo: string;
  loader: string;
  openingHours: string;
  contactNumber: string;
  otherContactNumber: string;
  whatsappNumber: string;
  mailId: string;
  otherMailId: string;
  addressLink: string;
  gstNumber: string;
  brochureDownload: string;
  address: string;
  addressIframe: string;
  updatedAt?: string;
}

export interface SocialMediaItem {
  key: string;
  label: string;
  url: string;
  enabled: boolean;
}

export interface SocialMediaSettingsData {
  facebook: { url: string; enabled: boolean };
  instagram: { url: string; enabled: boolean };
  linkedin: { url: string; enabled: boolean };
  pinterest: { url: string; enabled: boolean };
  skype: { url: string; enabled: boolean };
  twitter: { url: string; enabled: boolean };
  youtube: { url: string; enabled: boolean };
  googlePlus: { url: string; enabled: boolean };
  whatsapp: { url: string; enabled: boolean };
  telegram: { url: string; enabled: boolean };
  updatedAt?: string;
}

export interface CounterItem {
  id: number;
  name: string;
  number: number;
  sign: string;
  icon: string;
}

export interface ReceiveMailItem {
  id: number;
  email: string;
  label?: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface MetaBannerItem {
  id: number;
  pageKey: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  author?: string;
  ogTitle?: string;
  ogDescription?: string;
  bannerImage: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface ProjectScriptItem {
  id: number;
  name: string;
  location: 'After Head Start' | 'Before Head End' | 'After Body Start' | 'Before Body End';
  scriptCode: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface ThemeColorData {
  sidebarBg: string;
  sidebarFontMenu: string;
  activeMenuBg: string;
  activeMenuFont: string;
  activeSubmenuBg: string;
  activeSubmenuFont: string;
  isDefault: boolean;
  updatedAt?: string;
}

export interface DatabaseBackupItem {
  id: string;
  filename: string;
  size: string;
  tablesCount: number;
  recordsCount: number;
  type: 'Full Backup' | 'Schema Only' | 'Data Snapshot';
  createdAt: string;
}

export interface CronjobItem {
  id: number;
  name: string;
  command: string;
  schedule: string;
  description?: string;
  lastRun?: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface PermissionMatrix {
  [moduleKey: string]: {
    view: boolean;
    add: boolean;
    edit: boolean;
    delete: boolean;
  };
}

export interface UserTypeItem {
  id: number;
  name: string;
  slug: string;
  description?: string;
  permissions: PermissionMatrix;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface AdminUserData {
  id: number;
  name: string;
  email: string;
  contact: string;
  userTypeId: number;
  userTypeName: string;
  remember: boolean;
  lastLogin: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface PageItemData {
  id: number;
  name: string;
  slug: string;
  groupName: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface CountryItem {
  id: number;
  name: string;
  code: string;
  phoneCode: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface StateItem {
  id: number;
  countryId: number;
  countryName: string;
  name: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface CityItem {
  id: number;
  countryId: number;
  countryName: string;
  stateId: number;
  stateName: string;
  name: string;
  sequence: number;
  isDeparture: boolean;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt?: string;
}

export interface SMTPSettingsData {
  host: string;
  port: number;
  encryption: 'TLS' | 'SSL' | 'None';
  username: string;
  password?: string;
  fromEmail: string;
  fromName: string;
  updatedAt?: string;
}
