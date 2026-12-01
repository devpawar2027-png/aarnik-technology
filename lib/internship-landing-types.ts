import type { CounterItem, ProjectSettingsData, AdminGalleryItem } from './management-types';
import type { InternshipCategoryData, InternshipData } from './types';

// ==========================================
// 1. DATA INTERFACES FOR LANDING PAGE
// ==========================================

export interface LandingBannerData {
  title: string;
  subtitle: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface LandingIntroData {
  badge: string;
  heading: string;
  subheading: string;
  description: string;
  checkpoints: string[];
}

export interface WhyChooseUsCard {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface InternshipTypeCard {
  id: number;
  title: string;
  description: string;
  icon: string;
  badge: string;
  duration: string;
  status: 'Active' | 'Inactive';
}

export interface InternshipModelCard {
  id: number;
  title: string;
  duration: string;
  tagline: string;
  badge?: string;
  popular?: boolean;
  features: string[];
  buttonText: string;
}

export interface InternshipHighlightCard {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface LandingFAQItem {
  id: number;
  question: string;
  answer: string;
  sequence: number;
  status: 'Active' | 'Inactive';
}

export interface CareerGuidanceData {
  heading: string;
  description: string;
  phoneLabel: string;
  whatsappLabel: string;
}

export interface InternshipLandingCompleteData {
  banner: LandingBannerData;
  intro: LandingIntroData;
  whyChooseUs: WhyChooseUsCard[];
  counters: CounterItem[];
  internshipTypes: InternshipTypeCard[];
  technologies: InternshipCategoryData[];
  internshipModels: InternshipModelCard[];
  highlights: InternshipHighlightCard[];
  trendingInternships: InternshipData[];
  galleryPhotos: AdminGalleryItem[];
  faqs: LandingFAQItem[];
  careerGuidance: CareerGuidanceData;
  projectSettings: ProjectSettingsData;
}
