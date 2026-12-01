import type { CounterItem, ProjectSettingsData, AdminTechnologyItem } from './management-types';

// ==========================================
// 1. TYPES & DATA INTERFACES FOR ABOUT US
// ==========================================

export interface AboutBannerData {
  title: string;
  subtitle: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  bannerImage: string;
  metaAuthor: string;
  metaTitle: string;
  metaKeywords: string;
  metaDescription: string;
}

export interface AboutIntroductionData {
  badge: string;
  heading: string;
  description: string;
  yearsExperience: number;
  experienceBadgeTitle: string;
  experienceBadgeLocation: string;
  image: string;
  checkpoints: string[];
}

export interface AboutProfileData {
  label: string;
  heading: string;
  contentHtml: string;
  paragraphs: string[];
}

export interface AboutWhatWeDoItem {
  id: number;
  title: string;
  shortDescription: string;
  icon: string;
  link?: string;
  sequence: number;
}

export interface AboutWhatWeDoData {
  label: string;
  heading: string;
  subtitle: string;
  image: string;
  services: AboutWhatWeDoItem[];
}

export interface AboutWhyChooseUsItem {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: string;
  sequence: number;
}

export interface AboutWhyChooseUsData {
  label: string;
  heading: string;
  subtitle: string;
  items: AboutWhyChooseUsItem[];
}

export interface AboutPrincipleItem {
  number: string;
  heading: string;
  description: string;
  image: string;
  badge: string;
}

export interface AboutPrinciplesData {
  label: string;
  heading: string;
  subtitle: string;
  vision: AboutPrincipleItem;
  mission: AboutPrincipleItem;
  values: AboutPrincipleItem;
}

export interface AboutProcessStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface AboutDevelopmentProcessData {
  label: string;
  heading: string;
  subtitle: string;
  steps: AboutProcessStep[];
}

export interface AboutIndustryServeData {
  label: string;
  heading: string;
  subtitle: string;
  image: string;
  industries: string[];
}

export interface AboutCtaData {
  portfolioButton: { text: string; link: string };
  quoteButton: { text: string; link: string };
  contactCta: {
    heading: string;
    subtitle: string;
    buttonText: string;
    buttonLink: string;
  };
}

export interface AboutPageCompleteData {
  id: number;
  banner: AboutBannerData;
  introduction: AboutIntroductionData;
  profile: AboutProfileData;
  counters: CounterItem[];
  ctaButtons: AboutCtaData;
  whatWeDo: AboutWhatWeDoData;
  whyChooseUs: AboutWhyChooseUsData;
  principles: AboutPrinciplesData;
  developmentProcess: AboutDevelopmentProcessData;
  industryServe: AboutIndustryServeData;
  technologies: AdminTechnologyItem[];
  projectSettings: ProjectSettingsData;
  status: 'Active' | 'Inactive';
  updatedAt: string;
}
