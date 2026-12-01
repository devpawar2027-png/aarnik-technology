// ==========================================
// CLIENT-SAFE TYPES FOR INFRASTRUCTURE,
// ENGAGEMENT MODELS, AND TEAM PAGES
// ==========================================

export interface FacilityItem {
  id: number;
  title: string;
  icon: string;
  description: string;
  sequence: number;
  status: 'Active' | 'Inactive';
}

export interface FacilityGalleryImage {
  id: number;
  title: string;
  imageUrl: string;
  altText: string;
  sequence: number;
}

export interface InfrastructurePageData {
  id: number;
  banner: {
    title: string;
    subtitle: string;
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    bannerImage: string;
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
  };
  intro: {
    badge: string;
    heading: string;
    description: string;
    highlights: string[];
  };
  facilities: FacilityItem[];
  gallery: FacilityGalleryImage[];
  isVisible: boolean;
  status: 'Active' | 'Inactive';
  updatedAt: string;
}

export interface EngagementModelItem {
  id: number;
  modelNumber: string;
  title: string;
  tagline: string;
  badge: string;
  colorScheme: 'blue' | 'red' | 'purple' | 'emerald';
  description: string;
  features: string[];
  bestFor: string;
  buttonText: string;
  buttonUrl: string;
  sequence: number;
  status: 'Active' | 'Inactive';
}

export interface EngagementModelPageData {
  id: number;
  banner: {
    title: string;
    subtitle: string;
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    bannerImage: string;
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
  };
  intro: {
    badge: string;
    heading: string;
    description: string;
  };
  models: EngagementModelItem[];
  isVisible: boolean;
  status: 'Active' | 'Inactive';
  updatedAt: string;
}

export interface TeamMemberItem {
  id: number;
  name: string;
  designation: string;
  department: string;
  avatarUrl: string;
  altText?: string;
  bio?: string;
  linkedInUrl?: string;
  githubUrl?: string;
  twitterUrl?: string;
  experienceYears?: number;
  sequence: number;
  status: 'Active' | 'Inactive';
}

export interface TeamPageData {
  id: number;
  banner: {
    title: string;
    subtitle: string;
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    bannerImage: string;
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
  };
  intro: {
    badge: string;
    heading: string;
    description: string;
  };
  members: TeamMemberItem[];
  isVisible: boolean;
  status: 'Active' | 'Inactive';
  updatedAt: string;
}

export interface ClientStatsData {
  totalClients: string;
  projectsDelivered: string;
  clientRetention: string;
  globalReach: string;
}
