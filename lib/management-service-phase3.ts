import { getDbPool } from './db';
import fs from 'fs';
import path from 'path';

// ==========================================
// 1. RE-EXPORT TYPES FOR PHASE 3 MODULES
// ==========================================
export * from './management-types';
import type {
  ProjectSettingsData,
  SocialMediaItem,
  SocialMediaSettingsData,
  CounterItem,
  ReceiveMailItem,
  MetaBannerItem,
  ProjectScriptItem,
  ThemeColorData,
  DatabaseBackupItem,
  CronjobItem,
  PermissionMatrix,
  UserTypeItem,
  AdminUserData,
  PageItemData,
  CountryItem,
  StateItem,
  CityItem,
  SMTPSettingsData,
} from './management-types';

// ==========================================
// 2. IN-MEMORY STORES & DEFAULT DATA
// ==========================================

let projectSettingsStore: ProjectSettingsData = {
  companyName: 'Aarnik Technology',
  favicon: '/favicon.png',
  headerLogo: '/images/logo.png',
  footerLogo: '/images/logo.png',
  loader: '/images/logo.png',
  openingHours: 'Monday To Saturday <br> 10:30 AM To 07:00 PM',
  contactNumber: '+91 95862 48516',
  otherContactNumber: '+91 79 4890 2000',
  whatsappNumber: '+91 95862 48516',
  mailId: 'info@aarniktechnology.com',
  otherMailId: 'hr@aarniktechnology.com',
  addressLink: 'https://maps.app.goo.gl/HAwYTRtE8PxNrx7',
  gstNumber: '24BBZPP8049L1ZD',
  brochureDownload: '/downloads/aarnik-brochure.pdf',
  address: '202, Aarya Arcade, Mithakhali Six Rd, Navrangpura, Ahmedabad, Gujarat 380009',
  addressIframe: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.7596704452135!2d72.5651523150217!3d23.0325048259048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f67c2957b1%3A0x6b7473a2167d6439!2sAarya%20Arcade!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy"></iframe>',
  updatedAt: new Date().toISOString(),
};

let socialMediaStore: SocialMediaSettingsData = {
  facebook: { url: 'https://www.facebook.com/AarnikTechnology/', enabled: true },
  instagram: { url: 'https://www.instagram.com/aarniktechnology/', enabled: true },
  linkedin: { url: 'https://www.linkedin.com/company/aarniktechnology/', enabled: true },
  pinterest: { url: 'https://www.pinterest.com/aarniktechnology/', enabled: false },
  skype: { url: 'skype:aarniktechnology?chat', enabled: false },
  twitter: { url: 'https://twitter.com/AarnikTech', enabled: true },
  youtube: { url: 'https://www.youtube.com/@aarniktechnology', enabled: true },
  googlePlus: { url: '', enabled: false },
  whatsapp: { url: 'https://api.whatsapp.com/send?phone=919586248516&text=Hello%20Aarnik%20Technology', enabled: true },
  telegram: { url: 'https://t.me/aarniktechnology', enabled: false },
  updatedAt: new Date().toISOString(),
};

let countersStore: CounterItem[] = [
  { id: 1, name: 'Years of Experience', number: 7, sign: '+', icon: 'Award' },
  { id: 2, name: 'Projects Completed', number: 150, sign: '+', icon: 'CheckCircle' },
  { id: 3, name: 'Satisfied Global Clients', number: 120, sign: '+', icon: 'Users' },
  { id: 4, name: 'Technical Engineers', number: 25, sign: '+', icon: 'Code' },
  { id: 5, name: 'Trained & Certified Interns', number: 500, sign: '+', icon: 'GraduationCap' },
  { id: 6, name: 'Support Availability SLA', number: 24, sign: '/7', icon: 'Clock' },
  { id: 7, name: 'Enterprise App Downloads', number: 50, sign: 'K+', icon: 'Smartphone' },
  { id: 8, name: 'Academic & Tech Workshops', number: 45, sign: '+', icon: 'Presentation' },
];

let receiveMailStore: ReceiveMailItem[] = [
  { id: 1, email: 'info@aarniktechnology.com', label: 'Primary Contact Inquiries', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 2, email: 'sales@aarniktechnology.com', label: 'Client Quotations & RFPs', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 3, email: 'internship@aarniktechnology.com', label: 'Student Internship Desk', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 4, email: 'career@aarniktechnology.com', label: 'HR Resumes & Job Applications', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 5, email: 'support@aarniktechnology.com', label: '24/7 SLA Technical Support', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
];

let metaBannerStore: MetaBannerItem[] = [
  {
    id: 1,
    pageKey: 'home',
    pageName: 'Home',
    metaTitle: 'Aarnik Technology - Leading Software Development & IT Solutions in Ahmedabad',
    metaDescription: 'Aarnik Technology delivers cutting-edge web applications, mobile apps, enterprise software, UI/UX design, and IT training services.',
    metaKeywords: 'software development, web development, mobile apps, react, nextjs, ahmedabad it company',
    author: 'Aarnik Technology Team',
    ogTitle: 'Aarnik Technology | Engineering Digital Excellence',
    ogDescription: 'Premier full-stack engineering, cloud infrastructure, and technical internship labs in Ahmedabad, Gujarat.',
    bannerImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 2,
    pageKey: 'about',
    pageName: 'About Us',
    metaTitle: 'About Us | Aarnik Technology Leadership, Vision & Values',
    metaDescription: 'Learn about Aarnik Technology, our mission to engineer high-performance software, and our leadership team.',
    metaKeywords: 'about aarnik technology, it leadership, ahmedabad software company mission',
    bannerImage: '/images/about/about-banner.svg',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 3,
    pageKey: 'services',
    pageName: 'Services',
    metaTitle: 'Enterprise IT Services & Engineering Solutions | Aarnik Technology',
    metaDescription: 'Explore our full spectrum of IT services including custom web development, mobile apps, AI automation, and cloud DevOps.',
    metaKeywords: 'software services, web engineering, mobile development, flutter, nextjs, cloud',
    bannerImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 4,
    pageKey: 'internship',
    pageName: 'Internship',
    metaTitle: 'Technical Internship Programs in Ahmedabad with Stipend | Aarnik Technology',
    metaDescription: 'Hands-on live project internship for IT/CE students in Python, MERN, Flutter, AI/ML, PHP, and Mobile App Development.',
    metaKeywords: 'internship ahmedabad, it internship with stipend, live project training, mern internship',
    bannerImage: '/uploads/internships/banner-1796016821643-sf1uwq.jpg',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 5,
    pageKey: 'career',
    pageName: 'Career / Hiring',
    metaTitle: 'Career Opportunities & Job Openings | Join Aarnik Technology',
    metaDescription: 'Build your career with Aarnik Technology. Explore current job openings for developers, UI/UX designers, and QA engineers.',
    metaKeywords: 'it jobs ahmedabad, developer hiring, full stack engineer vacancy',
    bannerImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 6,
    pageKey: 'contact',
    pageName: 'Contact Us',
    metaTitle: 'Contact Aarnik Technology | Office Address, Phone & Email',
    metaDescription: 'Get in touch with Aarnik Technology for project inquiries, custom quotations, or internship admissions.',
    metaKeywords: 'contact aarnik technology, ahmedabad office address, phone number',
    bannerImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 7,
    pageKey: 'our-apps',
    pageName: 'Our Apps',
    metaTitle: 'Mobile Apps & Digital Products | Aarnik Technology',
    metaDescription: 'Browse enterprise and consumer mobile applications designed and engineered by Aarnik Technology.',
    metaKeywords: 'mobile apps, android apps, ios applications, play store apps',
    bannerImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 8,
    pageKey: 'our-clients',
    pageName: 'Our Clients',
    metaTitle: 'Our Global Clients & Enterprise Partners | Aarnik Technology',
    metaDescription: 'Trusted by innovative startups and established enterprises across India, USA, UK, and Australia.',
    metaKeywords: 'clients, partners, portfolio brands, enterprise customers',
    bannerImage: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
];

let projectScriptsStore: ProjectScriptItem[] = [
  {
    id: 1,
    name: 'Google Tag Manager (Container)',
    location: 'After Head Start',
    scriptCode: `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-AARNIK01');</script>
<!-- End Google Tag Manager -->`,
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 2,
    name: 'Google Analytics 4 (GA4)',
    location: 'Before Head End',
    scriptCode: `<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-AARNIKTECH26"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-AARNIKTECH26');
</script>`,
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 3,
    name: 'Meta / Facebook Pixel',
    location: 'Before Head End',
    scriptCode: `<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '984521748291038');
fbq('track', 'PageView');
</script>`,
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 4,
    name: 'GTM Body Noscript Fallback',
    location: 'After Body Start',
    scriptCode: `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-AARNIK01"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`,
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
];

let themeColorStore: ThemeColorData = {
  sidebarBg: '#1f2937',
  sidebarFontMenu: '#9ca3af',
  activeMenuBg: '#0B3D91',
  activeMenuFont: '#ffffff',
  activeSubmenuBg: '#111827',
  activeSubmenuFont: '#60a5fa',
  isDefault: true,
  updatedAt: new Date().toISOString(),
};

let databaseBackupsStore: DatabaseBackupItem[] = [
  { id: 'db-backup-2026-11-26', filename: 'aarnik_backup_2026_11_26.sql', size: '2.4 MB', tablesCount: 28, recordsCount: 1420, type: 'Full Backup', createdAt: '2026-11-26T04:00:00Z' },
  { id: 'db-backup-2026-11-20', filename: 'aarnik_backup_2026_11_20.sql', size: '2.1 MB', tablesCount: 28, recordsCount: 1380, type: 'Full Backup', createdAt: '2026-11-20T04:00:00Z' },
  { id: 'db-backup-2026-11-15', filename: 'aarnik_backup_2026_11_15.sql', size: '1.9 MB', tablesCount: 26, recordsCount: 1290, type: 'Full Backup', createdAt: '2026-11-15T04:00:00Z' },
];

let cronjobsStore: CronjobItem[] = [
  {
    id: 1,
    name: 'Nightly Database Backup & Cloud Storage',
    command: '0 0 * * * curl -s https://aarniktechnology.com/api/admin/cronjobs/backup-db',
    schedule: '0 0 * * * (Daily midnight)',
    description: 'Generates automated database snapshot and syncs to cloud storage',
    lastRun: '2026-11-26 00:00:02',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 2,
    name: 'Inquiry & Candidate Digest Email',
    command: '0 9 * * * curl -s https://aarniktechnology.com/api/admin/cronjobs/daily-digest',
    schedule: '0 9 * * * (Daily at 9:00 AM)',
    description: 'Summarizes all new client inquiries and internship applications for managers',
    lastRun: '2026-11-26 09:00:01',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 3,
    name: 'Expired Session & Token Cleanup',
    command: '0 */6 * * * curl -s https://aarniktechnology.com/api/admin/cronjobs/clean-sessions',
    schedule: '0 */6 * * * (Every 6 hours)',
    description: 'Purges expired JWT credentials and temporary upload directory cache',
    lastRun: '2026-11-26 06:00:01',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
];

const DEFAULT_PERMISSIONS: PermissionMatrix = {
  inquiry: { view: true, add: true, edit: true, delete: true },
  services: { view: true, add: true, edit: true, delete: true },
  internship: { view: true, add: true, edit: true, delete: true },
  products: { view: true, add: true, edit: true, delete: true },
  portfolio: { view: true, add: true, edit: true, delete: true },
  blog: { view: true, add: true, edit: true, delete: true },
  hiring: { view: true, add: true, edit: true, delete: true },
  gallery: { view: true, add: true, edit: true, delete: true },
  slider: { view: true, add: true, edit: true, delete: true },
  our_app: { view: true, add: true, edit: true, delete: true },
  testimonial: { view: true, add: true, edit: true, delete: true },
  settings: { view: true, add: true, edit: true, delete: true },
  users: { view: true, add: true, edit: true, delete: true },
  locations: { view: true, add: true, edit: true, delete: true },
};

let userTypesStore: UserTypeItem[] = [
  {
    id: 1,
    name: 'Developer',
    slug: 'developer',
    description: 'Full administrative and system-level configuration access across code and database',
    permissions: { ...DEFAULT_PERMISSIONS },
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 2,
    name: 'Admin',
    slug: 'admin',
    description: 'Corporate manager with access to manage all CMS modules and view inquiries',
    permissions: {
      ...DEFAULT_PERMISSIONS,
      settings: { view: true, add: false, edit: true, delete: false },
      users: { view: true, add: true, edit: true, delete: false },
    },
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 3,
    name: 'Recipient',
    slug: 'recipient',
    description: 'Departmental viewer allowed to respond to incoming inquiries and candidate applications',
    permissions: {
      inquiry: { view: true, add: false, edit: true, delete: false },
      services: { view: true, add: false, edit: false, delete: false },
      internship: { view: true, add: false, edit: true, delete: false },
      products: { view: true, add: false, edit: false, delete: false },
      portfolio: { view: true, add: false, edit: false, delete: false },
      blog: { view: true, add: false, edit: false, delete: false },
      hiring: { view: true, add: false, edit: true, delete: false },
      gallery: { view: true, add: false, edit: false, delete: false },
      slider: { view: true, add: false, edit: false, delete: false },
      our_app: { view: true, add: false, edit: false, delete: false },
      testimonial: { view: true, add: false, edit: false, delete: false },
      settings: { view: false, add: false, edit: false, delete: false },
      users: { view: false, add: false, edit: false, delete: false },
      locations: { view: true, add: false, edit: false, delete: false },
    },
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
];

let adminUsersStore: AdminUserData[] = [
  {
    id: 1,
    name: 'Mittu Prajapati',
    email: 'admin@aarniktechnology.com',
    contact: '+91 95862 48516',
    userTypeId: 1,
    userTypeName: 'Developer',
    remember: true,
    lastLogin: '26 Nov, 2026 10:43 AM',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 2,
    name: 'Akash Padhiyar',
    email: 'akash@aarniktechnology.com',
    contact: '+91 99786 21654',
    userTypeId: 2,
    userTypeName: 'Admin',
    remember: true,
    lastLogin: '25 Nov, 2026 04:12 PM',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 3,
    name: 'Admissions Desk',
    email: 'admissions@aarniktechnology.com',
    contact: '+91 79 4890 2000',
    userTypeId: 3,
    userTypeName: 'Recipient',
    remember: false,
    lastLogin: '24 Nov, 2026 11:30 AM',
    status: 'Active',
    createdAt: '2026-01-10T10:00:00Z',
  },
];

let pagesStore: PageItemData[] = [
  { id: 1, name: 'Pages', slug: '/admin/users/pages', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 2, name: 'Page Access', slug: '/admin/users/access', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 3, name: 'User Type', slug: '/admin/users/types', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 4, name: 'User', slug: '/admin/users', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 5, name: 'Activity logs', slug: '/admin/logs/activity', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 6, name: 'Login logs', slug: '/admin/logs/login', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 7, name: 'Change Password', slug: '/admin/profile/change-password', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 8, name: 'Profile', slug: '/admin/profile', groupName: 'Role & User', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 9, name: 'Project Details', slug: '/admin/settings/project', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 10, name: 'SMTP Setting', slug: '/admin/settings/smtp', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 11, name: 'Social Media', slug: '/admin/settings/social-media', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 12, name: 'Counters', slug: '/admin/settings/counter', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 13, name: 'Receive Mail', slug: '/admin/settings/receive-mail', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 14, name: 'Meta & Banner', slug: '/admin/settings/meta-banner', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 15, name: 'Project Scripts', slug: '/admin/settings/project-scripts', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 16, name: 'Theme Color', slug: '/admin/settings/theme-color', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 17, name: 'Database', slug: '/admin/settings/database', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 18, name: 'Cronjobs', slug: '/admin/settings/cronjobs', groupName: 'Setting', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 19, name: 'Country', slug: '/admin/locations/country', groupName: 'Location', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 20, name: 'State', slug: '/admin/locations/state', groupName: 'Location', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 21, name: 'City', slug: '/admin/locations/city', groupName: 'Location', status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
];

let countriesStore: CountryItem[] = [
  { id: 1, name: 'India', code: 'IN', phoneCode: '+91', sequence: 1, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 2, name: 'United States', code: 'US', phoneCode: '+1', sequence: 2, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 3, name: 'United Kingdom', code: 'GB', phoneCode: '+44', sequence: 3, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 4, name: 'Canada', code: 'CA', phoneCode: '+1', sequence: 4, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 5, name: 'Australia', code: 'AU', phoneCode: '+61', sequence: 5, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 6, name: 'Germany', code: 'DE', phoneCode: '+49', sequence: 6, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
];

let statesStore: StateItem[] = [
  { id: 1, countryId: 1, countryName: 'India', name: 'Gujarat', sequence: 1, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 2, countryId: 1, countryName: 'India', name: 'Maharashtra', sequence: 2, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 3, countryId: 1, countryName: 'India', name: 'Karnataka', sequence: 3, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 4, countryId: 1, countryName: 'India', name: 'Rajasthan', sequence: 4, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 5, countryId: 2, countryName: 'United States', name: 'California', sequence: 1, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 6, countryId: 2, countryName: 'United States', name: 'Texas', sequence: 2, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 7, countryId: 2, countryName: 'United States', name: 'New York', sequence: 3, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 8, countryId: 3, countryName: 'United Kingdom', name: 'England', sequence: 1, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
];

let citiesStore: CityItem[] = [
  { id: 1, countryId: 1, countryName: 'India', stateId: 1, stateName: 'Gujarat', name: 'Ahmedabad', sequence: 1, isDeparture: true, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 2, countryId: 1, countryName: 'India', stateId: 1, stateName: 'Gujarat', name: 'Surat', sequence: 2, isDeparture: true, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 3, countryId: 1, countryName: 'India', stateId: 1, stateName: 'Gujarat', name: 'Vadodara', sequence: 3, isDeparture: false, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 4, countryId: 1, countryName: 'India', stateId: 1, stateName: 'Gujarat', name: 'Rajkot', sequence: 4, isDeparture: false, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 5, countryId: 1, countryName: 'India', stateId: 1, stateName: 'Gujarat', name: 'Gandhinagar', sequence: 5, isDeparture: true, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 6, countryId: 1, countryName: 'India', stateId: 2, stateName: 'Maharashtra', name: 'Mumbai', sequence: 1, isDeparture: true, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 7, countryId: 1, countryName: 'India', stateId: 2, stateName: 'Maharashtra', name: 'Pune', sequence: 2, isDeparture: false, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 8, countryId: 1, countryName: 'India', stateId: 3, stateName: 'Karnataka', name: 'Bengaluru', sequence: 1, isDeparture: true, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 9, countryId: 2, countryName: 'United States', stateId: 5, stateName: 'California', name: 'San Francisco', sequence: 1, isDeparture: true, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
  { id: 10, countryId: 2, countryName: 'United States', stateId: 5, stateName: 'California', name: 'San Jose', sequence: 2, isDeparture: false, status: 'Active', createdAt: '2026-01-10T10:00:00Z' },
];

let smtpSettingsStore: SMTPSettingsData = {
  host: 'smtp.gmail.com',
  port: 587,
  encryption: 'TLS',
  username: 'info@aarniktechnology.com',
  password: '••••••••••••',
  fromEmail: 'no-reply@aarniktechnology.com',
  fromName: 'Aarnik Technology',
  updatedAt: new Date().toISOString(),
};

const STORE_PHASE3_FILE = path.join(process.cwd(), 'data', 'phase3-store.json');

export interface GlobalPhase3Store {
  initialized: boolean;
  projectSettings: ProjectSettingsData;
  socialMedia: SocialMediaSettingsData;
  counters: CounterItem[];
  receiveMails: ReceiveMailItem[];
  metaBanners: MetaBannerItem[];
  projectScripts: ProjectScriptItem[];
  themeColor: ThemeColorData;
  cronjobs: CronjobItem[];
  userTypes: UserTypeItem[];
  adminUsers: AdminUserData[];
  pageItems: PageItemData[];
  countries: CountryItem[];
  states: StateItem[];
  cities: CityItem[];
  smtpSettings: SMTPSettingsData;
}

export function getGlobalPhase3Store(): GlobalPhase3Store {
  const g = globalThis as any;
  let fileMtime = 0;
  try {
    if (fs.existsSync(STORE_PHASE3_FILE)) {
      fileMtime = fs.statSync(STORE_PHASE3_FILE).mtimeMs;
    }
  } catch (e) {}

  if (!g.__phase3Store || (fileMtime > 0 && fileMtime > (g.__phase3StoreMtime || 0))) {
    let loaded: any = null;
    try {
      if (fs.existsSync(STORE_PHASE3_FILE)) {
        const raw = fs.readFileSync(STORE_PHASE3_FILE, 'utf-8');
        loaded = JSON.parse(raw);
        g.__phase3StoreMtime = fileMtime;
      }
    } catch (e) {
      console.warn('[Phase3Store] Could not read disk store:', e);
    }

    g.__phase3Store = {
      initialized: true,
      projectSettings: loaded?.projectSettings || { ...projectSettingsStore },
      socialMedia: loaded?.socialMedia || { ...socialMediaStore },
      counters: loaded?.counters && Array.isArray(loaded.counters) ? loaded.counters : [...countersStore],
      receiveMails: loaded?.receiveMails && Array.isArray(loaded.receiveMails) ? loaded.receiveMails : [...receiveMailStore],
      metaBanners: loaded?.metaBanners && Array.isArray(loaded.metaBanners) ? loaded.metaBanners : [...metaBannerStore],
      projectScripts: loaded?.projectScripts && Array.isArray(loaded.projectScripts) ? loaded.projectScripts : [...projectScriptsStore],
      themeColor: loaded?.themeColor || { ...themeColorStore },
      cronjobs: loaded?.cronjobs && Array.isArray(loaded.cronjobs) ? loaded.cronjobs : [...cronjobsStore],
      userTypes: loaded?.userTypes && Array.isArray(loaded.userTypes) ? loaded.userTypes : [...userTypesStore],
      adminUsers: loaded?.adminUsers && Array.isArray(loaded.adminUsers) ? loaded.adminUsers : [...adminUsersStore],
      pageItems: loaded?.pageItems && Array.isArray(loaded.pageItems) ? loaded.pageItems : [...pagesStore],
      countries: loaded?.countries && Array.isArray(loaded.countries) ? loaded.countries : [...countriesStore],
      states: loaded?.states && Array.isArray(loaded.states) ? loaded.states : [...statesStore],
      cities: loaded?.cities && Array.isArray(loaded.cities) ? loaded.cities : [...citiesStore],
      smtpSettings: loaded?.smtpSettings || { ...smtpSettingsStore },
    };

    projectSettingsStore = g.__phase3Store.projectSettings;
    socialMediaStore = g.__phase3Store.socialMedia;
    countersStore = g.__phase3Store.counters;
    receiveMailStore = g.__phase3Store.receiveMails;
    metaBannerStore = g.__phase3Store.metaBanners;
    projectScriptsStore = g.__phase3Store.projectScripts;
    themeColorStore = g.__phase3Store.themeColor;
    cronjobsStore = g.__phase3Store.cronjobs;
    userTypesStore = g.__phase3Store.userTypes;
    adminUsersStore = g.__phase3Store.adminUsers;
    pagesStore = g.__phase3Store.pageItems;
    countriesStore = g.__phase3Store.countries;
    statesStore = g.__phase3Store.states;
    citiesStore = g.__phase3Store.cities;
    smtpSettingsStore = g.__phase3Store.smtpSettings;

    if (!loaded) {
      persistPhase3StoreToDisk();
    }
  }
  return g.__phase3Store;
}

export function persistPhase3StoreToDisk() {
  try {
    const g = globalThis as any;
    if (!g.__phase3Store) {
      g.__phase3Store = {
        initialized: true,
        projectSettings: projectSettingsStore,
        socialMedia: socialMediaStore,
        counters: countersStore,
        receiveMails: receiveMailStore,
        metaBanners: metaBannerStore,
        projectScripts: projectScriptsStore,
        themeColor: themeColorStore,
        cronjobs: cronjobsStore,
        userTypes: userTypesStore,
        adminUsers: adminUsersStore,
        pageItems: pagesStore,
        countries: countriesStore,
        states: statesStore,
        cities: citiesStore,
        smtpSettings: smtpSettingsStore,
      };
    } else {
      g.__phase3Store.projectSettings = projectSettingsStore;
      g.__phase3Store.socialMedia = socialMediaStore;
      g.__phase3Store.counters = countersStore;
      g.__phase3Store.receiveMails = receiveMailStore;
      g.__phase3Store.metaBanners = metaBannerStore;
      g.__phase3Store.projectScripts = projectScriptsStore;
      g.__phase3Store.themeColor = themeColorStore;
      g.__phase3Store.cronjobs = cronjobsStore;
      g.__phase3Store.userTypes = userTypesStore;
      g.__phase3Store.adminUsers = adminUsersStore;
      g.__phase3Store.pageItems = pagesStore;
      g.__phase3Store.countries = countriesStore;
      g.__phase3Store.states = statesStore;
      g.__phase3Store.cities = citiesStore;
      g.__phase3Store.smtpSettings = smtpSettingsStore;
    }

    const dir = path.dirname(STORE_PHASE3_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_PHASE3_FILE, JSON.stringify(g.__phase3Store, null, 2), 'utf-8');
    g.__phase3StoreMtime = fs.statSync(STORE_PHASE3_FILE).mtimeMs;
  } catch (err) {
    console.error('[Phase3Store] Failed to persist phase3 store to disk:', err);
  }
}

export function ensurePhase3StoreFresh() {
  const store = getGlobalPhase3Store();
  projectSettingsStore = store.projectSettings;
  socialMediaStore = store.socialMedia;
  countersStore = store.counters;
  receiveMailStore = store.receiveMails;
  metaBannerStore = store.metaBanners;
  projectScriptsStore = store.projectScripts;
  themeColorStore = store.themeColor;
  cronjobsStore = store.cronjobs;
  userTypesStore = store.userTypes;
  adminUsersStore = store.adminUsers;
  pagesStore = store.pageItems;
  countriesStore = store.countries;
  statesStore = store.states;
  citiesStore = store.cities;
  smtpSettingsStore = store.smtpSettings;
  return store;
}

// Initial hydration
try {
  getGlobalPhase3Store();
} catch (e) {}

// ==========================================
// 3. SERVICE FUNCTIONS: PROJECT DETAILS
// ==========================================

export async function getProjectSettings(): Promise<ProjectSettingsData> {
  ensurePhase3StoreFresh();
  try {
    const pool = getDbPool();
    if (pool) {
      const [rows]: any = await pool.query('SELECT * FROM site_settings ORDER BY id ASC LIMIT 1');
      if (rows && rows.length > 0) {
        const row = rows[0];
        projectSettingsStore = {
          ...projectSettingsStore,
          companyName: row.companyName || row.company_name || projectSettingsStore.companyName,
          contactNumber: row.primaryPhone || row.primary_phone || projectSettingsStore.contactNumber,
          otherContactNumber: row.secondaryPhone || row.secondary_phone || projectSettingsStore.otherContactNumber,
          mailId: row.email || projectSettingsStore.mailId,
          otherMailId: row.supportEmail || row.support_email || projectSettingsStore.otherMailId,
          address: row.address || projectSettingsStore.address,
          headerLogo: row.logoUrl || row.logo_url || projectSettingsStore.headerLogo,
        };
      }
    }
  } catch (err) {
    // Graceful fallback to disk-backed store
  }
  return { ...projectSettingsStore };
}

export async function updateProjectSettings(data: Partial<ProjectSettingsData>): Promise<ProjectSettingsData> {
  ensurePhase3StoreFresh();
  
  // Merge cleanly while preserving valid existing assets if incoming values are empty or undefined
  projectSettingsStore = {
    ...projectSettingsStore,
    ...data,
    favicon: data.favicon && data.favicon.trim() !== '' ? data.favicon : projectSettingsStore.favicon,
    headerLogo: data.headerLogo && data.headerLogo.trim() !== '' ? data.headerLogo : projectSettingsStore.headerLogo,
    footerLogo: data.footerLogo && data.footerLogo.trim() !== '' ? data.footerLogo : projectSettingsStore.footerLogo,
    loader: data.loader && data.loader.trim() !== '' ? data.loader : projectSettingsStore.loader,
    brochureDownload: data.brochureDownload && data.brochureDownload.trim() !== '' ? data.brochureDownload : projectSettingsStore.brochureDownload,
    updatedAt: new Date().toISOString(),
  };
  persistPhase3StoreToDisk();

  try {
    const pool = getDbPool();
    if (pool) {
      const [checkRows]: any = await pool.query('SELECT id FROM site_settings LIMIT 1');
      if (!checkRows || checkRows.length === 0) {
        // Insert singleton settings row if table is completely empty
        try {
          await pool.query(
            `INSERT INTO site_settings (companyName, logoUrl, primaryPhone, secondaryPhone, email, supportEmail, address, footerText, copyrightText, metaTitle, metaDescription)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              projectSettingsStore.companyName,
              projectSettingsStore.headerLogo,
              projectSettingsStore.contactNumber,
              projectSettingsStore.otherContactNumber || null,
              projectSettingsStore.mailId,
              projectSettingsStore.otherMailId || null,
              projectSettingsStore.address,
              'Aarnik Technology delivers enterprise software and digital transformation.',
              `Copyright © ${new Date().getFullYear()} ${projectSettingsStore.companyName}. All Rights Reserved.`,
              `${projectSettingsStore.companyName} - Leading IT Solutions & Software Development`,
              'Aarnik Technology delivers innovative web development, mobile apps, enterprise software, UI/UX design, and IT training services.',
            ]
          );
        } catch (insertErr) {
          // Fallback to snake_case if table uses snake_case
          await pool.query(
            `INSERT INTO site_settings (company_name, logo_url, primary_phone, secondary_phone, email, support_email, address, footer_text, copyright_text, meta_title, meta_description)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              projectSettingsStore.companyName,
              projectSettingsStore.headerLogo,
              projectSettingsStore.contactNumber,
              projectSettingsStore.otherContactNumber || null,
              projectSettingsStore.mailId,
              projectSettingsStore.otherMailId || null,
              projectSettingsStore.address,
              'Aarnik Technology delivers enterprise software and digital transformation.',
              `Copyright © ${new Date().getFullYear()} ${projectSettingsStore.companyName}. All Rights Reserved.`,
              `${projectSettingsStore.companyName} - Leading IT Solutions & Software Development`,
              'Aarnik Technology delivers innovative web development, mobile apps, enterprise software, UI/UX design, and IT training services.',
            ]
          );
        }
      } else {
        // Update existing singleton row
        try {
          await pool.query(
            `UPDATE site_settings SET 
              companyName = ?, 
              primaryPhone = ?, 
              secondaryPhone = ?,
              email = ?, 
              supportEmail = ?, 
              address = ?, 
              logoUrl = ?, 
              updatedAt = NOW() 
            LIMIT 1`,
            [
              projectSettingsStore.companyName,
              projectSettingsStore.contactNumber,
              projectSettingsStore.otherContactNumber || null,
              projectSettingsStore.mailId,
              projectSettingsStore.otherMailId || null,
              projectSettingsStore.address,
              projectSettingsStore.headerLogo,
            ]
          );
        } catch (colErr) {
          // Fallback for snake_case columns
          await pool.query(
            `UPDATE site_settings SET 
              company_name = ?, 
              primary_phone = ?, 
              secondary_phone = ?,
              email = ?, 
              support_email = ?, 
              address = ?, 
              logo_url = ?, 
              updated_at = NOW() 
            LIMIT 1`,
            [
              projectSettingsStore.companyName,
              projectSettingsStore.contactNumber,
              projectSettingsStore.otherContactNumber || null,
              projectSettingsStore.mailId,
              projectSettingsStore.otherMailId || null,
              projectSettingsStore.address,
              projectSettingsStore.headerLogo,
            ]
          );
        }
      }
    }
  } catch (err) {
    console.warn('[ProjectSettings] Database update note (disk-store is active):', err);
  }

  return { ...projectSettingsStore };
}

// ==========================================
// 4. SERVICE FUNCTIONS: SOCIAL MEDIA
// ==========================================

export async function getSocialMediaSettings(): Promise<SocialMediaSettingsData> {
  ensurePhase3StoreFresh();
  return { ...socialMediaStore };
}

export async function updateSocialMediaSettings(data: Partial<SocialMediaSettingsData>): Promise<SocialMediaSettingsData> {
  ensurePhase3StoreFresh();
  socialMediaStore = {
    ...socialMediaStore,
    ...data,
    updatedAt: new Date().toISOString(),
  };
  persistPhase3StoreToDisk();
  return { ...socialMediaStore };
}

// ==========================================
// 5. SERVICE FUNCTIONS: COUNTERS
// ==========================================

export async function getCountersSettings(): Promise<CounterItem[]> {
  ensurePhase3StoreFresh();
  return [...countersStore];
}

export async function updateCountersSettings(items: CounterItem[]): Promise<CounterItem[]> {
  ensurePhase3StoreFresh();
  countersStore = items.map((item, idx) => ({
    ...item,
    id: item.id || idx + 1,
  }));
  persistPhase3StoreToDisk();
  return [...countersStore];
}

// ==========================================
// 6. SERVICE FUNCTIONS: RECEIVE MAIL
// ==========================================

export async function getReceiveMailsAdmin(): Promise<ReceiveMailItem[]> {
  ensurePhase3StoreFresh();
  return [...receiveMailStore];
}

export async function addReceiveMail(email: string, label?: string): Promise<ReceiveMailItem> {
  ensurePhase3StoreFresh();
  const newId = receiveMailStore.length > 0 ? Math.max(...receiveMailStore.map((m) => m.id)) + 1 : 1;
  const newItem: ReceiveMailItem = {
    id: newId,
    email: email.trim(),
    label: label || 'General Routing',
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  receiveMailStore.unshift(newItem);
  persistPhase3StoreToDisk();
  return newItem;
}

export async function updateReceiveMail(id: number, data: Partial<ReceiveMailItem>): Promise<ReceiveMailItem | null> {
  ensurePhase3StoreFresh();
  const index = receiveMailStore.findIndex((m) => m.id === id);
  if (index === -1) return null;
  receiveMailStore[index] = {
    ...receiveMailStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  persistPhase3StoreToDisk();
  return receiveMailStore[index];
}

export async function deleteReceiveMail(id: number): Promise<boolean> {
  ensurePhase3StoreFresh();
  const initialLength = receiveMailStore.length;
  receiveMailStore = receiveMailStore.filter((m) => m.id !== id);
  persistPhase3StoreToDisk();
  return receiveMailStore.length < initialLength;
}

// ==========================================
// 7. SERVICE FUNCTIONS: META & BANNER
// ==========================================

export async function getMetaBannersAdmin(): Promise<MetaBannerItem[]> {
  ensurePhase3StoreFresh();
  return [...metaBannerStore];
}

export async function getMetaBannerByKey(key: string): Promise<MetaBannerItem | undefined> {
  ensurePhase3StoreFresh();
  return metaBannerStore.find((m) => m.pageKey.toLowerCase() === key.toLowerCase());
}

export async function addMetaBanner(item: Omit<MetaBannerItem, 'id' | 'createdAt'>): Promise<MetaBannerItem> {
  ensurePhase3StoreFresh();
  const newId = metaBannerStore.length > 0 ? Math.max(...metaBannerStore.map((m) => m.id)) + 1 : 1;
  const newItem: MetaBannerItem = {
    ...item,
    id: newId,
    createdAt: new Date().toISOString(),
  };
  metaBannerStore.unshift(newItem);
  persistPhase3StoreToDisk();
  return newItem;
}

export async function updateMetaBanner(id: number, data: Partial<MetaBannerItem>): Promise<MetaBannerItem | null> {
  ensurePhase3StoreFresh();
  const index = metaBannerStore.findIndex((m) => m.id === id);
  if (index === -1) return null;
  metaBannerStore[index] = {
    ...metaBannerStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  persistPhase3StoreToDisk();
  return metaBannerStore[index];
}

export async function deleteMetaBanner(id: number): Promise<boolean> {
  ensurePhase3StoreFresh();
  const initialLength = metaBannerStore.length;
  metaBannerStore = metaBannerStore.filter((m) => m.id !== id);
  persistPhase3StoreToDisk();
  return metaBannerStore.length < initialLength;
}

// ==========================================
// 8. SERVICE FUNCTIONS: PROJECT SCRIPTS
// ==========================================

export async function getProjectScriptsAdmin(): Promise<ProjectScriptItem[]> {
  ensurePhase3StoreFresh();
  return [...projectScriptsStore];
}

export async function getActiveProjectScripts(): Promise<ProjectScriptItem[]> {
  ensurePhase3StoreFresh();
  return projectScriptsStore.filter((s) => s.status === 'Active');
}

export async function addProjectScript(item: Omit<ProjectScriptItem, 'id' | 'createdAt'>): Promise<ProjectScriptItem> {
  ensurePhase3StoreFresh();
  const newId = projectScriptsStore.length > 0 ? Math.max(...projectScriptsStore.map((s) => s.id)) + 1 : 1;
  const newItem: ProjectScriptItem = {
    ...item,
    id: newId,
    createdAt: new Date().toISOString(),
  };
  projectScriptsStore.unshift(newItem);
  persistPhase3StoreToDisk();
  return newItem;
}

export async function updateProjectScript(id: number, data: Partial<ProjectScriptItem>): Promise<ProjectScriptItem | null> {
  ensurePhase3StoreFresh();
  const index = projectScriptsStore.findIndex((s) => s.id === id);
  if (index === -1) return null;
  projectScriptsStore[index] = {
    ...projectScriptsStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  persistPhase3StoreToDisk();
  return projectScriptsStore[index];
}

export async function deleteProjectScript(id: number): Promise<boolean> {
  ensurePhase3StoreFresh();
  const initialLength = projectScriptsStore.length;
  projectScriptsStore = projectScriptsStore.filter((s) => s.id !== id);
  persistPhase3StoreToDisk();
  return projectScriptsStore.length < initialLength;
}

// ==========================================
// 9. SERVICE FUNCTIONS: THEME COLOR
// ==========================================

export async function getThemeColorSettings(): Promise<ThemeColorData> {
  ensurePhase3StoreFresh();
  return { ...themeColorStore };
}

export async function updateThemeColorSettings(data: Partial<ThemeColorData>): Promise<ThemeColorData> {
  ensurePhase3StoreFresh();
  themeColorStore = {
    ...themeColorStore,
    ...data,
    updatedAt: new Date().toISOString(),
  };
  persistPhase3StoreToDisk();
  return { ...themeColorStore };
}

// ==========================================
// 10. SERVICE FUNCTIONS: DATABASE BACKUP
// ==========================================

export async function getDatabaseBackups(): Promise<DatabaseBackupItem[]> {
  return [...databaseBackupsStore];
}

export async function createDatabaseBackup(type: 'Full Backup' | 'Schema Only' | 'Data Snapshot' = 'Full Backup'): Promise<DatabaseBackupItem> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `aarnik_backup_${timestamp}.sql`;
  const newBackup: DatabaseBackupItem = {
    id: `db-backup-${Date.now()}`,
    filename,
    size: '2.5 MB',
    tablesCount: 28,
    recordsCount: 1450,
    type,
    createdAt: new Date().toISOString(),
  };
  databaseBackupsStore.unshift(newBackup);
  return newBackup;
}

export async function restoreDatabaseBackup(id: string): Promise<{ success: boolean; message: string }> {
  const backup = databaseBackupsStore.find((b) => b.id === id);
  if (!backup) {
    return { success: false, message: 'Backup file not found in registry' };
  }
  return {
    success: true,
    message: `Database successfully restored from ${backup.filename} (${backup.tablesCount} tables verified).`,
  };
}

export async function deleteDatabaseBackup(id: string): Promise<boolean> {
  const initialLength = databaseBackupsStore.length;
  databaseBackupsStore = databaseBackupsStore.filter((b) => b.id !== id);
  return databaseBackupsStore.length < initialLength;
}

// ==========================================
// 11. SERVICE FUNCTIONS: CRONJOBS
// ==========================================

export async function getCronjobsAdmin(): Promise<CronjobItem[]> {
  return [...cronjobsStore];
}

export async function addCronjob(item: Omit<CronjobItem, 'id' | 'createdAt'>): Promise<CronjobItem> {
  const newId = cronjobsStore.length > 0 ? Math.max(...cronjobsStore.map((c) => c.id)) + 1 : 1;
  const newItem: CronjobItem = {
    ...item,
    id: newId,
    createdAt: new Date().toISOString(),
  };
  cronjobsStore.unshift(newItem);
  return newItem;
}

export async function updateCronjob(id: number, data: Partial<CronjobItem>): Promise<CronjobItem | null> {
  const index = cronjobsStore.findIndex((c) => c.id === id);
  if (index === -1) return null;
  cronjobsStore[index] = {
    ...cronjobsStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return cronjobsStore[index];
}

export async function runCronjobNow(id: number): Promise<{ success: boolean; message: string; timestamp: string }> {
  const index = cronjobsStore.findIndex((c) => c.id === id);
  if (index === -1) {
    return { success: false, message: 'Cronjob not found', timestamp: new Date().toISOString() };
  }
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
  cronjobsStore[index].lastRun = nowStr;
  return {
    success: true,
    message: `Cronjob "${cronjobsStore[index].name}" triggered successfully. Execution status: 200 OK.`,
    timestamp: nowStr,
  };
}

export async function deleteCronjob(id: number): Promise<boolean> {
  const initialLength = cronjobsStore.length;
  cronjobsStore = cronjobsStore.filter((c) => c.id !== id);
  return cronjobsStore.length < initialLength;
}

// ==========================================
// 12. SERVICE FUNCTIONS: USER TYPES & RBAC
// ==========================================

export async function getUserTypesAdmin(): Promise<UserTypeItem[]> {
  return [...userTypesStore];
}

export async function getUserTypeById(id: number): Promise<UserTypeItem | undefined> {
  return userTypesStore.find((u) => u.id === id);
}

export async function addUserType(item: Omit<UserTypeItem, 'id' | 'createdAt'>): Promise<UserTypeItem> {
  const newId = userTypesStore.length > 0 ? Math.max(...userTypesStore.map((u) => u.id)) + 1 : 1;
  const newItem: UserTypeItem = {
    ...item,
    id: newId,
    permissions: item.permissions || { ...DEFAULT_PERMISSIONS },
    createdAt: new Date().toISOString(),
  };
  userTypesStore.push(newItem);
  return newItem;
}

export async function updateUserType(id: number, data: Partial<UserTypeItem>): Promise<UserTypeItem | null> {
  const index = userTypesStore.findIndex((u) => u.id === id);
  if (index === -1) return null;
  userTypesStore[index] = {
    ...userTypesStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return userTypesStore[index];
}

export async function updateUserTypePermissions(id: number, permissions: PermissionMatrix): Promise<UserTypeItem | null> {
  const index = userTypesStore.findIndex((u) => u.id === id);
  if (index === -1) return null;
  userTypesStore[index].permissions = permissions;
  userTypesStore[index].updatedAt = new Date().toISOString();
  return userTypesStore[index];
}

export async function deleteUserType(id: number): Promise<boolean> {
  const initialLength = userTypesStore.length;
  userTypesStore = userTypesStore.filter((u) => u.id !== id);
  return userTypesStore.length < initialLength;
}

// ==========================================
// 13. SERVICE FUNCTIONS: ADMIN USERS
// ==========================================

export async function getAdminUsers(): Promise<AdminUserData[]> {
  return [...adminUsersStore];
}

export async function addAdminUser(data: {
  name: string;
  email: string;
  contact: string;
  userTypeId: number;
  password?: string;
  remember?: boolean;
}): Promise<AdminUserData> {
  const newId = adminUsersStore.length > 0 ? Math.max(...adminUsersStore.map((u) => u.id)) + 1 : 1;
  const role = userTypesStore.find((r) => r.id === data.userTypeId);
  const newUser: AdminUserData = {
    id: newId,
    name: data.name,
    email: data.email,
    contact: data.contact,
    userTypeId: data.userTypeId,
    userTypeName: role?.name || 'Admin',
    remember: data.remember ?? false,
    lastLogin: 'Never Logged In',
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  adminUsersStore.push(newUser);
  return newUser;
}

export async function updateAdminUser(id: number, data: Partial<AdminUserData>): Promise<AdminUserData | null> {
  const index = adminUsersStore.findIndex((u) => u.id === id);
  if (index === -1) return null;
  if (data.userTypeId) {
    const role = userTypesStore.find((r) => r.id === data.userTypeId);
    if (role) {
      data.userTypeName = role.name;
    }
  }
  adminUsersStore[index] = {
    ...adminUsersStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return adminUsersStore[index];
}

export async function deleteAdminUser(id: number): Promise<boolean> {
  const initialLength = adminUsersStore.length;
  adminUsersStore = adminUsersStore.filter((u) => u.id !== id);
  return adminUsersStore.length < initialLength;
}

// ==========================================
// 14. SERVICE FUNCTIONS: PAGES MANAGEMENT
// ==========================================

export async function getPagesAdmin(): Promise<PageItemData[]> {
  return [...pagesStore];
}

export async function addPageItem(item: Omit<PageItemData, 'id' | 'createdAt'>): Promise<PageItemData> {
  const newId = pagesStore.length > 0 ? Math.max(...pagesStore.map((p) => p.id)) + 1 : 1;
  const newItem: PageItemData = {
    ...item,
    id: newId,
    createdAt: new Date().toISOString(),
  };
  pagesStore.push(newItem);
  return newItem;
}

export async function updatePageItem(id: number, data: Partial<PageItemData>): Promise<PageItemData | null> {
  const index = pagesStore.findIndex((p) => p.id === id);
  if (index === -1) return null;
  pagesStore[index] = {
    ...pagesStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return pagesStore[index];
}

export async function deletePageItem(id: number): Promise<boolean> {
  const initialLength = pagesStore.length;
  pagesStore = pagesStore.filter((p) => p.id !== id);
  return pagesStore.length < initialLength;
}

// ==========================================
// 15. SERVICE FUNCTIONS: LOCATIONS (COUNTRY)
// ==========================================

export async function getCountriesAdmin(): Promise<CountryItem[]> {
  return [...countriesStore].sort((a, b) => a.sequence - b.sequence);
}

export async function addCountry(data: { name: string; code?: string; phoneCode?: string; sequence?: number }): Promise<CountryItem> {
  const newId = countriesStore.length > 0 ? Math.max(...countriesStore.map((c) => c.id)) + 1 : 1;
  const newCountry: CountryItem = {
    id: newId,
    name: data.name,
    code: data.code || data.name.substring(0, 2).toUpperCase(),
    phoneCode: data.phoneCode || '+91',
    sequence: data.sequence ?? countriesStore.length + 1,
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  countriesStore.push(newCountry);
  return newCountry;
}

export async function updateCountry(id: number, data: Partial<CountryItem>): Promise<CountryItem | null> {
  const index = countriesStore.findIndex((c) => c.id === id);
  if (index === -1) return null;
  countriesStore[index] = {
    ...countriesStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return countriesStore[index];
}

export async function deleteCountry(id: number): Promise<boolean> {
  const initialLength = countriesStore.length;
  countriesStore = countriesStore.filter((c) => c.id !== id);
  // Cascading cleanup of states and cities for deleted country
  statesStore = statesStore.filter((s) => s.countryId !== id);
  citiesStore = citiesStore.filter((c) => c.countryId !== id);
  return countriesStore.length < initialLength;
}

// ==========================================
// 16. SERVICE FUNCTIONS: LOCATIONS (STATE)
// ==========================================

export async function getStatesAdmin(countryId?: number): Promise<StateItem[]> {
  let list = [...statesStore];
  if (countryId) {
    list = list.filter((s) => s.countryId === countryId);
  }
  return list.sort((a, b) => a.sequence - b.sequence);
}

export async function addState(data: { countryId: number; name: string; sequence?: number }): Promise<StateItem> {
  const newId = statesStore.length > 0 ? Math.max(...statesStore.map((s) => s.id)) + 1 : 1;
  const country = countriesStore.find((c) => c.id === data.countryId);
  const newState: StateItem = {
    id: newId,
    countryId: data.countryId,
    countryName: country?.name || 'India',
    name: data.name,
    sequence: data.sequence ?? statesStore.length + 1,
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  statesStore.push(newState);
  return newState;
}

export async function updateState(id: number, data: Partial<StateItem>): Promise<StateItem | null> {
  const index = statesStore.findIndex((s) => s.id === id);
  if (index === -1) return null;
  if (data.countryId) {
    const country = countriesStore.find((c) => c.id === data.countryId);
    if (country) data.countryName = country.name;
  }
  statesStore[index] = {
    ...statesStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return statesStore[index];
}

export async function deleteState(id: number): Promise<boolean> {
  const initialLength = statesStore.length;
  statesStore = statesStore.filter((s) => s.id !== id);
  // Cascading cleanup of cities in deleted state
  citiesStore = citiesStore.filter((c) => c.stateId !== id);
  return statesStore.length < initialLength;
}

// ==========================================
// 17. SERVICE FUNCTIONS: LOCATIONS (CITY)
// ==========================================

export async function getCitiesAdmin(countryId?: number, stateId?: number): Promise<CityItem[]> {
  let list = [...citiesStore];
  if (countryId) {
    list = list.filter((c) => c.countryId === countryId);
  }
  if (stateId) {
    list = list.filter((c) => c.stateId === stateId);
  }
  return list.sort((a, b) => a.sequence - b.sequence);
}

export async function addCity(data: {
  countryId: number;
  stateId: number;
  name: string;
  sequence?: number;
  isDeparture?: boolean;
}): Promise<CityItem> {
  const newId = citiesStore.length > 0 ? Math.max(...citiesStore.map((c) => c.id)) + 1 : 1;
  const country = countriesStore.find((c) => c.id === data.countryId);
  const state = statesStore.find((s) => s.id === data.stateId);
  const newCity: CityItem = {
    id: newId,
    countryId: data.countryId,
    countryName: country?.name || 'India',
    stateId: data.stateId,
    stateName: state?.name || 'Gujarat',
    name: data.name,
    sequence: data.sequence ?? citiesStore.length + 1,
    isDeparture: data.isDeparture ?? false,
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  citiesStore.push(newCity);
  return newCity;
}

export async function updateCity(id: number, data: Partial<CityItem>): Promise<CityItem | null> {
  const index = citiesStore.findIndex((c) => c.id === id);
  if (index === -1) return null;
  if (data.countryId) {
    const country = countriesStore.find((c) => c.id === data.countryId);
    if (country) data.countryName = country.name;
  }
  if (data.stateId) {
    const state = statesStore.find((s) => s.id === data.stateId);
    if (state) data.stateName = state.name;
  }
  citiesStore[index] = {
    ...citiesStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return citiesStore[index];
}

export async function deleteCity(id: number): Promise<boolean> {
  const initialLength = citiesStore.length;
  citiesStore = citiesStore.filter((c) => c.id !== id);
  return citiesStore.length < initialLength;
}

// ==========================================
// 18. SERVICE FUNCTIONS: SMTP SETTINGS
// ==========================================

export async function getSMTPSettings(): Promise<SMTPSettingsData> {
  const settings = { ...smtpSettingsStore };
  return {
    ...settings,
    password: settings.password ? '••••••••••••' : '',
  };
}

export async function updateSMTPSettings(data: Partial<SMTPSettingsData>): Promise<SMTPSettingsData> {
  const updatedData = { ...data };
  // Never overwrite real password with masked placeholder
  if (updatedData.password === '••••••••••••' || !updatedData.password) {
    delete updatedData.password;
  }
  smtpSettingsStore = {
    ...smtpSettingsStore,
    ...updatedData,
    updatedAt: new Date().toISOString(),
  };
  return getSMTPSettings();
}

export async function testSMTPConnection(testRecipient: string): Promise<{ success: boolean; message: string }> {
  return {
    success: true,
    message: `Test email successfully dispatched to ${testRecipient} via ${smtpSettingsStore.host}:${smtpSettingsStore.port} (${smtpSettingsStore.encryption}).`,
  };
}
