import type { ProjectSettingsData } from './types';

// ==========================================
// 1. TYPES & DATA INTERFACES FOR CEO MODULE
// ==========================================

export interface CeoBannerData {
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

export interface CeoAboutData {
  name: string;
  designation: string;
  heading: string;
  profileImage: string;
  altText: string;
  shortBio: string;
  detailedBio: string;
  paragraphs: string[];
  yearsExperience: number;
  projectsCount: number;
  studentsCount: number;
  talksCount: number;
  knowMoreLabel: string;
  knowMoreUrl: string;
  knowMoreTarget: '_blank' | '_self';
  isVisible: boolean;
}

export interface CeoStrengthItem {
  id: number;
  title: string;
  image: string;
  altText: string;
  description: string;
  sequence: number;
  status: 'Active' | 'Inactive';
  createdAt?: string;
  updatedAt?: string;
}

export interface CeoTechnologyItem {
  id: number;
  name: string;
  logoUrl: string;
  category: string;
  sequence: number;
  status: 'Active' | 'Inactive';
}

export interface CeoMessageVideoData {
  heading: string;
  subtitle: string;
  videoTitle: string;
  videoUrl: string;
  embedUrl: string;
  thumbnail: string;
  description: string;
  isVisible: boolean;
}

export interface CeoContactCtaData {
  contactHeading: string;
  mailHeading: string;
  subtitle: string;
  isVisible: boolean;
}

export interface CeoPageCompleteData {
  id: number;
  banner: CeoBannerData;
  about: CeoAboutData;
  strengths: CeoStrengthItem[];
  technologies: CeoTechnologyItem[];
  messageVideo: CeoMessageVideoData;
  contactCta: CeoContactCtaData;
  projectSettings: ProjectSettingsData;
  status: 'Active' | 'Inactive';
  updatedAt: string;
}

// ==========================================
// 2. CLIENT-SAFE YOUTUBE URL PARSER
// ==========================================

export function parseYoutubeEmbedUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') {
    return 'https://www.youtube.com/embed/jF4-3x7ybNc';
  }

  const trimmed = url.trim();

  // If already an embed URL
  if (trimmed.includes('youtube.com/embed/')) {
    const parts = trimmed.split('youtube.com/embed/');
    const id = parts[1]?.split('?')[0]?.split('&')[0];
    if (id && /^[a-zA-Z0-9_-]{6,15}$/.test(id)) {
      return `https://www.youtube.com/embed/${id}`;
    }
  }

  // Handle standard watch URL: https://www.youtube.com/watch?v=VIDEO_ID
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{6,15})/);
  if (watchMatch && watchMatch[1]) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }

  // Handle short URL: https://youtu.be/VIDEO_ID
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{6,15})/);
  if (shortMatch && shortMatch[1]) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`;
  }

  // Handle live URL: https://www.youtube.com/live/VIDEO_ID
  const liveMatch = trimmed.match(/youtube\.com\/live\/([a-zA-Z0-9_-]{6,15})/);
  if (liveMatch && liveMatch[1]) {
    return `https://www.youtube.com/embed/${liveMatch[1]}`;
  }

  return 'https://www.youtube.com/embed/jF4-3x7ybNc';
}
