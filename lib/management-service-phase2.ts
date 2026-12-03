import { getDbPool } from './db';
import fs from 'fs';
import path from 'path';
import {
  getProductsAdmin,
  getProductById,
  updateProduct,
  getPortfolioProjectsAdmin,
  getPortfolioProjectById,
  updatePortfolioProject,
  getHiringPositionsAdmin,
  getHiringPositionById,
  updateHiringPosition,
} from './management-service';

// ==========================================
// 1. RE-EXPORT TYPES FOR PHASE 2 MODULES
// ==========================================
export * from './management-types';
import type {
  AdminGalleryCategory,
  AdminGalleryItem,
  AdminSliderItem,
  AdminOurAppItem,
  AdminFileManagerItem,
  AdminTestimonialItem,
  AdminQRCodeItem,
  WorkshopImageItem,
  AdminWorkshopItem,
  AdminClientItem,
  AdminAboutSection,
  AdminGlobalFAQ,
  AdminUniversityItem,
  AdminTechnologyItem,
} from './management-types';

// ==========================================
// 2. IN-MEMORY STORES WITH PERSISTENT FALLBACK
// ==========================================

const INITIAL_GALLERY_CATEGORIES_STORE: AdminGalleryCategory[] = [
  { id: 1, name: 'Workplace', slug: 'workplace', description: 'Office environment, workstations, meeting spaces', sequence: 0, status: 'Active', imageCount: 7, createdAt: '2026-10-12T10:00:00Z' },
  { id: 2, name: 'Life @ AT', slug: 'life-at-at', description: 'Celebrations, festivals, team lunches, hackathons', sequence: 0, status: 'Active', imageCount: 14, createdAt: '2026-10-14T11:00:00Z' },
  { id: 3, name: 'Team', slug: 'team', description: 'Development teams, leadership, student cohorts', sequence: 0, status: 'Active', imageCount: 4, createdAt: '2026-10-16T12:00:00Z' },
];

const INITIAL_GALLERY_ITEMS_STORE: AdminGalleryItem[] = [
  { id: 1, categoryId: 1, categoryName: 'Workplace', caption: 'Workplace', fileUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-12T17:32:00Z' },
  { id: 2, categoryId: 1, categoryName: 'Workplace', caption: 'Workplace', fileUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-12T17:33:00Z' },
  { id: 3, categoryId: 1, categoryName: 'Workplace', caption: 'Workplace', fileUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-12T17:34:00Z' },
  { id: 4, categoryId: 1, categoryName: 'Workplace', caption: 'Workplace', fileUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-12T17:35:00Z' },
  { id: 5, categoryId: 1, categoryName: 'Workplace', caption: 'Workplace', fileUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-12T17:36:00Z' },
  { id: 6, categoryId: 1, categoryName: 'Workplace', caption: 'Workplace', fileUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-12T17:37:00Z' },
  { id: 7, categoryId: 1, categoryName: 'Workplace', caption: 'Workplace', fileUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-12T17:38:00Z' },
  { id: 8, categoryId: 2, categoryName: 'Life @ AT', caption: 'Party & Celebrations', fileUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-14T18:00:00Z' },
  { id: 9, categoryId: 2, categoryName: 'Life @ AT', caption: 'Party & Celebrations', fileUrl: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-14T18:01:00Z' },
  { id: 10, categoryId: 3, categoryName: 'Team', caption: 'Engineering Team', fileUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80', sequence: 0, status: 'Active', createdAt: '2026-10-16T19:00:00Z' },
];

const INITIAL_SLIDERS_STORE: AdminSliderItem[] = [
  {
    id: 1,
    title: 'Modern Website And Mobile Solutions',
    subtitle: 'High Performance & Scalable Architectures',
    description: 'Transforming enterprise businesses with next-generation web & mobile technologies.',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    buttonText: 'Get Started',
    buttonLink: '/contact',
    sequence: 3,
    status: 'Active',
    createdAt: '2026-10-01T10:00:00Z',
  },
  {
    id: 2,
    title: 'Digital Service For Modern Business',
    subtitle: 'End-to-End Product Engineering',
    description: 'Bespoke custom software, cloud automation, and high-conversion web platforms.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    buttonText: 'Get Started',
    buttonLink: '/contact',
    sequence: 2,
    status: 'Active',
    createdAt: '2026-10-02T10:00:00Z',
  },
  {
    id: 3,
    title: 'Custom Software For Modern Business',
    subtitle: 'Enterprise Agility & Scalability',
    description: 'Reliable, scalable architectures tailored to streamline your company operations.',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    buttonText: 'Get Started',
    buttonLink: '/contact',
    sequence: 1,
    status: 'Active',
    createdAt: '2026-10-03T10:00:00Z',
  },
];

const INITIAL_OUR_APPS_STORE: AdminOurAppItem[] = [
  { id: 1, name: 'Fast Hanuman Chalisa Player', slug: 'fast-hanuman-chalisa-player', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.chalisa.player', appStoreUrl: 'https://apps.apple.com/app/chalisa-audio', sequence: 0, status: 'Active', createdAt: '2026-10-10T10:00:00Z' },
  { id: 2, name: 'Whats Us', slug: 'whats-us', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.whatsus.direct', appStoreUrl: 'https://apps.apple.com/app/whatsus', sequence: 0, status: 'Active', createdAt: '2026-10-11T10:00:00Z' },
  { id: 3, name: 'Camilleri Berries', slug: 'camilleri-berries', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.camilleri.berries', appStoreUrl: 'https://apps.apple.com/app/camilleri-berries', sequence: 0, status: 'Active', createdAt: '2026-10-12T10:00:00Z' },
  { id: 4, name: 'Ambe Aarti & Stuti', slug: 'ambe-aarti-stuti', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.aarti.ambe', appStoreUrl: 'https://apps.apple.com/app/ambe-aarti', sequence: 0, status: 'Active', createdAt: '2026-10-13T10:00:00Z' },
  { id: 5, name: 'Quotes & Status App', slug: 'quotes-status-app', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.quotes.status', appStoreUrl: 'https://apps.apple.com/app/quotes-status', sequence: 0, status: 'Active', createdAt: '2026-10-14T10:00:00Z' },
  { id: 6, name: 'Fast Hanuman Chalisa Player (Lite)', slug: 'fast-hanuman-chalisa-lite', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.chalisa.lite', appStoreUrl: 'https://apps.apple.com/app/chalisa-lite', sequence: 0, status: 'Active', createdAt: '2026-10-15T10:00:00Z' },
  { id: 7, name: 'Expense Record', slug: 'expense-record', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.expense.record', appStoreUrl: 'https://apps.apple.com/app/expense-record', sequence: 0, status: 'Active', createdAt: '2026-10-16T10:00:00Z' },
  { id: 8, name: 'Status Saver', slug: 'status-saver', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.status.saver', appStoreUrl: 'https://apps.apple.com/app/status-saver', sequence: 0, status: 'Active', createdAt: '2026-10-17T10:00:00Z' },
  { id: 9, name: 'We Design', slug: 'we-design', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wedesign.portfolio', appStoreUrl: 'https://apps.apple.com/app/wedesign', sequence: 0, status: 'Active', createdAt: '2026-10-18T10:00:00Z' },
  { id: 10, name: 'Sip Calculator', slug: 'sip-calculator', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.sip.calculator', appStoreUrl: 'https://apps.apple.com/app/sip-calculator', sequence: 0, status: 'Active', createdAt: '2026-10-19T10:00:00Z' },
  { id: 11, name: 'Fun With Game', slug: 'fun-with-game', playStoreUrl: 'https://play.google.com/store/apps/details?id=com.funwith.game', appStoreUrl: 'https://apps.apple.com/app/fun-with-game', sequence: 0, status: 'Active', createdAt: '2026-10-20T10:00:00Z' },
];

const INITIAL_TESTIMONIALS_STORE: AdminTestimonialItem[] = [
  { id: 1, name: 'Jigar Shah', designation: 'Managing Director', companyName: 'Fintech Solutions Ltd', review: 'Aarnik Technology transformed our manual accounting workflows into a seamless cloud web portal. Exceptional speed and precision.', rating: 5, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', sequence: 1, status: 'Active', createdAt: '2026-10-10T10:00:00Z' },
  { id: 2, name: 'Chintal Patel', designation: 'Operations VP', companyName: 'Apex Health Systems', review: 'Their technical capability in Flutter and Next.js is world-class. Always responsive and proactive with architecture solutions.', rating: 5, avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', sequence: 2, status: 'Active', createdAt: '2026-10-11T10:00:00Z' },
  { id: 3, name: 'Bharat Prajapati', designation: 'Founder', companyName: 'LogiTech Freight Hub', review: 'High quality software engineering team. Delivered our warehouse tracking system within deadline and within budget.', rating: 5, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', sequence: 3, status: 'Active', createdAt: '2026-10-12T10:00:00Z' },
  { id: 4, name: 'Ayush Mehta', designation: 'CEO', companyName: 'OmniCommerce Global', review: 'The ERP platform designed by Aarnik Technology scaled effortlessly during our high-traffic festive season. Highly recommend their backend engineering.', rating: 5, avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80', sequence: 4, status: 'Active', createdAt: '2026-10-13T10:00:00Z' },
  { id: 5, name: 'Deep Bagadiya', designation: 'Head of Engineering', companyName: 'CloudScale Informatics', review: 'Flawless communication, clean code structure, and solid documentation. Working with Aarnik feels like an extension of our internal tech team.', rating: 5, avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80', sequence: 5, status: 'Active', createdAt: '2026-10-14T10:00:00Z' },
  { id: 6, name: 'Rohan Prajapati', designation: 'Product Lead', companyName: 'SmartRetail Mobility', review: 'From Figma designs to live Play Store & App Store deployments, Aarnik executed our mobile roadmap with impeccable attention to performance.', rating: 5, avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80', sequence: 6, status: 'Active', createdAt: '2026-10-15T10:00:00Z' },
];

const INITIAL_QR_CODES_STORE: AdminQRCodeItem[] = [];

const INITIAL_WORKSHOPS_STORE: AdminWorkshopItem[] = [
  {
    id: 1,
    name: 'Full Stack Next.js & React 19 Workshop',
    title: 'Hands-on Modern Full Stack Bootcamp',
    description: 'Deep dive into Next.js App Router, Server Components, Server Actions, and Tailwind CSS.',
    organizer: 'Aarnik Tech Labs',
    institute: 'Gujarat Technological University (GTU)',
    speaker: 'Mittu Prajapati',
    date: '15 Dec 2026',
    time: '10:00 AM - 04:00 PM',
    venue: 'Auditorium Hall, Ahmedabad',
    images: [],
    imageCount: 0,
    sequence: 0,
    status: 'Active',
    createdAt: '2026-10-15T10:00:00Z',
  },
];

const INITIAL_CLIENTS_STORE: AdminClientItem[] = [
  { id: 1, name: 'Best Voyage', imageUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://bestvoyage.com', industry: 'Tours & Travels', sequence: 1, status: 'Active', createdAt: '2026-10-10T10:00:00Z' },
  { id: 2, name: 'Saras Detergent', imageUrl: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://saras.in', industry: 'FMCG & Consumer Goods', sequence: 2, status: 'Active', createdAt: '2026-10-11T10:00:00Z' },
  { id: 3, name: 'Oshin Fresh', imageUrl: 'https://images.unsplash.com/photo-1516876437184-593fda40c7ce?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://oshinfresh.com', industry: 'Retail & Organics', sequence: 3, status: 'Active', createdAt: '2026-10-12T10:00:00Z' },
  { id: 4, name: 'Sofor', imageUrl: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://sofor.com', industry: 'Enterprise Tech', sequence: 4, status: 'Active', createdAt: '2026-10-13T10:00:00Z' },
  { id: 5, name: 'Manju Art Cake', imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://manjuartcake.com', industry: 'Hospitality & Bakery', sequence: 5, status: 'Active', createdAt: '2026-10-14T10:00:00Z' },
  { id: 6, name: 'Easy To Buy', imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://easytobuy.in', industry: 'E-Commerce', sequence: 6, status: 'Active', createdAt: '2026-10-15T10:00:00Z' },
  { id: 7, name: 'O Pizza', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://opizza.in', industry: 'Food & Beverage', sequence: 7, status: 'Active', createdAt: '2026-10-16T10:00:00Z' },
  { id: 8, name: 'Gautam Labdhi', imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://gautamlabdhi.com', industry: 'Real Estate & Infrastructure', sequence: 8, status: 'Active', createdAt: '2026-10-17T10:00:00Z' },
  { id: 9, name: 'MK Jewellers', imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://mkjewellers.in', industry: 'Luxury & Jewellery', sequence: 9, status: 'Active', createdAt: '2026-10-18T10:00:00Z' },
  { id: 10, name: 'Ahar Sabji Fal', imageUrl: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://aharsabjifal.com', industry: 'AgriTech & Fresh Supply', sequence: 10, status: 'Active', createdAt: '2026-10-19T10:00:00Z' },
  { id: 11, name: 'Future Motorsports', imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://futuremotorsports.com', industry: 'Automotive & Racing', sequence: 11, status: 'Active', createdAt: '2026-10-20T10:00:00Z' },
  { id: 12, name: 'Bliss Group', imageUrl: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://blissgroup.in', industry: 'Hospitality & Wellness', sequence: 12, status: 'Active', createdAt: '2026-10-21T10:00:00Z' },
  { id: 13, name: 'Birla', imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://birla.com', industry: 'Conglomerate & Manufacturing', sequence: 13, status: 'Active', createdAt: '2026-10-22T10:00:00Z' },
  { id: 14, name: 'Camilleri Berries', imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://camilleriberries.com.au', industry: 'Agriculture & Exports', sequence: 14, status: 'Active', createdAt: '2026-10-23T10:00:00Z' },
  { id: 15, name: 'Kheeru Shop', imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://kheerushop.com', industry: 'Food Retail & Packaged', sequence: 15, status: 'Active', createdAt: '2026-10-24T10:00:00Z' },
  { id: 16, name: 'Barvaya', imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://barvaya.com', industry: 'Textiles & Fashion', sequence: 16, status: 'Active', createdAt: '2026-10-25T10:00:00Z' },
  { id: 17, name: 'BlueH2O', imageUrl: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://blueh2o.com', industry: 'Water Solutions & Engineering', sequence: 17, status: 'Active', createdAt: '2026-10-26T10:00:00Z' },
  { id: 18, name: 'Kemchhofresh', imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://kemchhofresh.in', industry: 'Quick Commerce & Grocery', sequence: 18, status: 'Active', createdAt: '2026-10-27T10:00:00Z' },
  { id: 19, name: 'Ankur', imageUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://ankuroil.com', industry: 'Edible Oils & Commodities', sequence: 19, status: 'Active', createdAt: '2026-10-28T10:00:00Z' },
  { id: 20, name: 'Madhukar', imageUrl: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=200&q=80', websiteUrl: 'https://madhukar.in', industry: 'Financial Advisory', sequence: 20, status: 'Active', createdAt: '2026-10-29T10:00:00Z' },
];

const INITIAL_ABOUT_SECTIONS_STORE: AdminAboutSection[] = [
  {
    id: 1,
    for: 'Industry Server',
    heading: 'Architecting Modern Digital Products with Engineering Excellence',
    subtitle: 'Founded with a vision to deliver world-class digital innovation',
    companyIntroduction: 'Aarnik Technology has emerged as a trusted technology partner for startups, enterprises, and visionary brands across the globe.',
    aboutDescription: 'We combine strategic product thinking, cutting-edge software engineering, and customer-first agility to turn ambitious concepts into scalable, revenue-generating software.',
    missionHeading: 'Our Mission',
    missionDescription: 'To empower forward-looking businesses by engineering robust, scalable, and intuitive digital solutions that solve real-world problems and drive sustainable competitive advantage.',
    visionHeading: 'Our Vision',
    visionDescription: 'To be recognized globally as a benchmark of technology craftsmanship, delivering next-generation software architectures, frictionless user experiences, and measurable ROI for our partners.',
    yearsExperience: 8,
    projectsDelivered: 250,
    happyClients: 180,
    bannerImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    aboutImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    metaAuthor: 'Aarnik Technology',
    metaTitle: 'About Aarnik Technology - Leading Software Development & IT Solutions',
    metaKeywords: 'about aarnik, software company ahmedabad, IT solutions',
    metaDescription: 'Learn about Aarnik Technology, our corporate mission, vision, leadership, and track record in delivering high-performance software.',
    status: 'Active',
    updatedAt: '2026-11-25T10:00:00Z',
  },
];

const INITIAL_GLOBAL_FAQS_STORE: AdminGlobalFAQ[] = [
  { id: 1, moduleType: 'General', question: 'What is a BCA Project Internship?', answer: 'It is an industrial practical training program where final year BCA students develop live client web applications under senior tech guidance.', sequence: 0, status: 'Active', createdAt: '2026-10-01T10:00:00Z' },
  { id: 2, moduleType: 'General', question: 'What topics are covered in the NodeJS training in Ahmedabad?', answer: 'ExpressJS, NestJS, RESTful APIs, WebSockets, MongoDB, MySQL, authentication, and Docker deployment.', sequence: 0, status: 'Active', createdAt: '2026-10-02T10:00:00Z' },
  { id: 3, moduleType: 'General', question: 'Who can apply for a BCA Project Internship?', answer: 'Students currently enrolled in BCA, BSc IT, MCA, or related computer science engineering curricula.', sequence: 0, status: 'Active', createdAt: '2026-10-03T10:00:00Z' },
  { id: 4, moduleType: 'General', question: 'Is prior JavaScript knowledge required to join the NodeJS course?', answer: 'Basic programming fundamentals are helpful, but we begin with foundational JavaScript fundamentals and ES6 syntax.', sequence: 0, status: 'Active', createdAt: '2026-10-04T10:00:00Z' },
  { id: 5, moduleType: 'General', question: 'Which technologies are available for BCA project development?', answer: 'Next.js, React, Node.js, PHP/Laravel, Python/Django, Flutter, Android (Kotlin), and iOS (Swift).', sequence: 0, status: 'Active', createdAt: '2026-10-05T10:00:00Z' },
  { id: 6, moduleType: 'General', question: 'Does the NodeJS training include API development and backend projects?', answer: 'Yes, every participant builds at least 2 real-world production-grade REST and GraphQL microservices.', sequence: 0, status: 'Active', createdAt: '2026-10-06T10:00:00Z' },
  { id: 7, moduleType: 'General', question: 'What types of projects can BCA students develop?', answer: 'E-commerce platforms, ERP systems, health portals, fintech dashboards, and mobile utility applications.', sequence: 0, status: 'Active', createdAt: '2026-10-07T10:00:00Z' },
  { id: 8, moduleType: 'General', question: 'How long does it take to complete the NodeJS training program?', answer: 'Programs run typically for 3 months to 6 months including final capstone project submission.', sequence: 0, status: 'Active', createdAt: '2026-10-08T10:00:00Z' },
  { id: 9, moduleType: 'General', question: 'Can I complete my BCA final-year project at Akash Technolabs / Aarnik?', answer: 'Yes, you receive authorized industrial project certificates, source code repositories, and viva presentation coaching.', sequence: 0, status: 'Active', createdAt: '2026-10-09T10:00:00Z' },
  { id: 10, moduleType: 'General', question: 'What career opportunities are available after completing NodeJS training?', answer: 'Full Stack Developer, Backend Engineer, Node.js API Specialist, and Cloud Software Engineer.', sequence: 0, status: 'Active', createdAt: '2026-10-10T10:00:00Z' },
  { id: 11, moduleType: 'General', question: 'Which technologies are available for MCA internship programs?', answer: 'Next.js 15, Spring Boot, Microservices, Python Machine Learning, Flutter, and Cloud Native DevOps.', sequence: 0, status: 'Active', createdAt: '2026-10-11T10:00:00Z' },
  { id: 12, moduleType: 'General', question: 'What does a Graphic Designer do in your company?', answer: 'Designs user interfaces, marketing collateral, social media banners, client brand identities, and product pitch decks.', sequence: 0, status: 'Active', createdAt: '2026-10-12T10:00:00Z' },
  { id: 13, moduleType: 'General', question: 'Will I get practical project experience during the internship?', answer: 'Yes, 100% of the program is conducted on actual live client codebases with senior code reviews.', sequence: 0, status: 'Active', createdAt: '2026-10-13T10:00:00Z' },
  { id: 14, moduleType: 'General', question: 'What skills are required for this position?', answer: 'Strong logical reasoning, basic computer proficiency, eagerness to learn modern frameworks, and collaboration skills.', sequence: 0, status: 'Active', createdAt: '2026-10-14T10:00:00Z' },
  { id: 15, moduleType: 'General', question: 'Can I complete my MCA final semester internship at Akash Technolabs?', answer: 'Yes, we provide official university project guides, weekly milestone evaluations, and final completion letters.', sequence: 0, status: 'Active', createdAt: '2026-10-15T10:00:00Z' },
  { id: 16, moduleType: 'General', question: 'Is prior experience required?', answer: 'No prior experience is necessary for student internships. We train and mentor you from foundational levels.', sequence: 0, status: 'Active', createdAt: '2026-10-16T10:00:00Z' },
  { id: 17, moduleType: 'General', question: 'Who can apply for an MCA Last Semester Internship?', answer: 'All MCA and MSc IT final semester students enrolled in recognized universities.', sequence: 0, status: 'Active', createdAt: '2026-10-17T10:00:00Z' },
  { id: 18, moduleType: 'General', question: 'What is an MCA Last Semester Internship?', answer: 'A 6-month intensive industrial training immersion designed to bridge the gap between academic theory and enterprise engineering.', sequence: 0, status: 'Active', createdAt: '2026-10-18T10:00:00Z' },
];

const INITIAL_UNIVERSITIES_STORE: AdminUniversityItem[] = [
  { id: 1, name: 'GLS University', shortName: 'GLS', location: 'Ahmedabad, Gujarat', websiteUrl: 'https://glsuniversity.ac.in', sequence: 0, status: 'Active', createdAt: '2026-10-01T10:00:00Z' },
  { id: 2, name: 'Charusat University', shortName: 'CHARUSAT', location: 'Changa, Gujarat', websiteUrl: 'https://charusat.ac.in', sequence: 0, status: 'Active', createdAt: '2026-10-02T10:00:00Z' },
  { id: 3, name: 'Indus', shortName: 'INDUS', location: 'Rancharda, Ahmedabad', websiteUrl: 'https://indusuni.ac.in', sequence: 0, status: 'Active', createdAt: '2026-10-03T10:00:00Z' },
  { id: 4, name: 'PDPU', shortName: 'PDEU', location: 'Gandhinagar, Gujarat', websiteUrl: 'https://pdpu.ac.in', sequence: 0, status: 'Active', createdAt: '2026-10-04T10:00:00Z' },
  { id: 5, name: 'LJ', shortName: 'LJU', location: 'Ahmedabad, Gujarat', websiteUrl: 'https://ljku.edu.in', sequence: 0, status: 'Active', createdAt: '2026-10-05T10:00:00Z' },
  { id: 6, name: 'Parul', shortName: 'PU', location: 'Vadodara, Gujarat', websiteUrl: 'https://paruluniversity.ac.in', sequence: 0, status: 'Active', createdAt: '2026-10-06T10:00:00Z' },
  { id: 7, name: 'Silver Oak', shortName: 'SOU', location: 'Gota, Ahmedabad', websiteUrl: 'https://silveroakuni.ac.in', sequence: 0, status: 'Active', createdAt: '2026-10-07T10:00:00Z' },
  { id: 8, name: 'Marwadi University', shortName: 'MU', location: 'Rajkot, Gujarat', websiteUrl: 'https://marwadiuniversity.ac.in', sequence: 0, status: 'Active', createdAt: '2026-10-08T10:00:00Z' },
  { id: 9, name: 'Karnavati University', shortName: 'KU', location: 'Uvarsad, Gandhinagar', websiteUrl: 'https://karnavatiuniversity.edu.in', sequence: 0, status: 'Active', createdAt: '2026-10-09T10:00:00Z' },
  { id: 10, name: 'Sal Education', shortName: 'SAL', location: 'Bhadaj, Ahmedabad', websiteUrl: 'https://sal.edu.in', sequence: 0, status: 'Active', createdAt: '2026-10-10T10:00:00Z' },
];

const INITIAL_TECHNOLOGIES_STORE: AdminTechnologyItem[] = [
  { id: 1, name: 'Python', category: 'Backend & AI', logoUrl: '/images/technologies/python.svg', sequence: 1, isTop: true, status: 'Active', createdAt: '2026-10-01T10:00:00Z' },
  { id: 2, name: 'AI/ML', category: 'Artificial Intelligence', sequence: 2, isTop: true, status: 'Active', createdAt: '2026-10-02T10:00:00Z' },
  { id: 3, name: 'Data Science', category: 'Data & Analytics', sequence: 3, isTop: true, status: 'Active', createdAt: '2026-10-03T10:00:00Z' },
  { id: 4, name: 'Data Analytics', category: 'Data & Analytics', sequence: 4, isTop: true, status: 'Active', createdAt: '2026-10-04T10:00:00Z' },
  { id: 5, name: 'Full Stack', category: 'Web Development', sequence: 5, isTop: true, status: 'Active', createdAt: '2026-10-05T10:00:00Z' },
  { id: 6, name: 'Mern Stack', category: 'Web Development', sequence: 6, isTop: true, status: 'Active', createdAt: '2026-10-06T10:00:00Z' },
  { id: 7, name: 'PHP', category: 'Backend', logoUrl: '/images/technologies/php.svg', sequence: 7, isTop: true, status: 'Active', createdAt: '2026-10-07T10:00:00Z' },
  { id: 8, name: 'Laravel', category: 'Backend Framework', logoUrl: '/images/technologies/laravel.svg', sequence: 8, isTop: true, status: 'Active', createdAt: '2026-10-08T10:00:00Z' },
  { id: 9, name: 'Node JS', category: 'Backend Runtime', logoUrl: '/images/technologies/nodejs.svg', sequence: 9, isTop: true, status: 'Active', createdAt: '2026-10-09T10:00:00Z' },
  { id: 10, name: 'Express JS', category: 'Backend Framework', logoUrl: '/images/technologies/express.svg', sequence: 10, isTop: true, status: 'Active', createdAt: '2026-10-10T10:00:00Z' },
  { id: 11, name: 'React JS', category: 'Frontend', logoUrl: '/images/technologies/react.svg', sequence: 11, isTop: true, status: 'Active', createdAt: '2026-10-11T10:00:00Z' },
  { id: 12, name: 'Flutter', category: 'Mobile App', logoUrl: '/images/technologies/flutter.svg', sequence: 12, isTop: true, status: 'Active', createdAt: '2026-10-12T10:00:00Z' },
  { id: 13, name: '.Net', category: 'Backend & Enterprise', sequence: 46, isTop: false, status: 'Active', createdAt: '2026-10-13T10:00:00Z' },
  { id: 14, name: 'Android', category: 'Mobile App', sequence: 46, isTop: false, status: 'Active', createdAt: '2026-10-14T10:00:00Z' },
  { id: 15, name: 'Angular', category: 'Frontend', sequence: 46, isTop: false, status: 'Active', createdAt: '2026-10-15T10:00:00Z' },
  { id: 16, name: 'Apple', category: 'iOS Mobile', sequence: 46, isTop: false, status: 'Active', createdAt: '2026-10-16T10:00:00Z' },
  { id: 17, name: 'Final Year Project Training', category: 'Academic Training', sequence: 46, isTop: false, status: 'Active', createdAt: '2026-10-17T10:00:00Z' },
  { id: 18, name: 'Live Project Training', category: 'Industrial Training', sequence: 46, isTop: false, status: 'Active', createdAt: '2026-10-18T10:00:00Z' },
];

const INITIAL_FILE_MANAGER_FOLDERS: AdminFileManagerItem[] = [
  { id: 'f-about', name: 'about', path: '/uploads/about', type: 'folder', modifiedAt: '12 Oct, 2026' },
  { id: 'f-banner-meta', name: 'banner-meta', path: '/uploads/banner-meta', type: 'folder', modifiedAt: '21 Oct, 2026' },
  { id: 'f-blog', name: 'blog', path: '/uploads/blog', type: 'folder', modifiedAt: '22 May, 2026' },
  { id: 'f-career', name: 'career', path: '/uploads/career', type: 'folder', modifiedAt: '19 Nov, 2026' },
  { id: 'f-client', name: 'client', path: '/uploads/client', type: 'folder', modifiedAt: '10 Oct, 2026' },
  { id: 'f-college', name: 'college', path: '/uploads/college', type: 'folder', modifiedAt: '29 Apr, 2026' },
  { id: 'f-counters', name: 'counters', path: '/uploads/counters', type: 'folder', modifiedAt: '20 Sep, 2024' },
  { id: 'f-country', name: 'country', path: '/uploads/country', type: 'folder', modifiedAt: '29 Apr, 2026' },
  { id: 'f-free-quote', name: 'free-quote', path: '/uploads/free-quote', type: 'folder', modifiedAt: '19 Oct, 2026' },
  { id: 'f-gallery', name: 'gallery', path: '/uploads/gallery', type: 'folder', modifiedAt: '12 Oct, 2026' },
  { id: 'f-gallery-category', name: 'gallery-category', path: '/uploads/gallery-category', type: 'folder', modifiedAt: '25 Apr, 2026' },
  { id: 'f-hiring-position', name: 'hiring-position', path: '/uploads/hiring-position', type: 'folder', modifiedAt: '04 Aug, 2026' },
  { id: 'f-internship', name: 'internship', path: '/uploads/internship', type: 'folder', modifiedAt: '25 Nov, 2026' },
  { id: 'f-portfolio', name: 'portfolio', path: '/uploads/portfolio', type: 'folder', modifiedAt: '25 Nov, 2026' },
  { id: 'f-products', name: 'products', path: '/uploads/products', type: 'folder', modifiedAt: '25 Nov, 2026' },
  { id: 'f-services', name: 'services', path: '/uploads/services', type: 'folder', modifiedAt: '25 Nov, 2026' },
  { id: 'f-slider', name: 'slider', path: '/uploads/slider', type: 'folder', modifiedAt: '03 Oct, 2026' },
  { id: 'f-testimonial', name: 'testimonial', path: '/uploads/testimonial', type: 'folder', modifiedAt: '12 Oct, 2026' },
  { id: 'f-technology', name: 'technology', path: '/uploads/technology', type: 'folder', modifiedAt: '18 Oct, 2026' },
  { id: 'f-university', name: 'university', path: '/uploads/university', type: 'folder', modifiedAt: '10 Oct, 2026' },
  { id: 'f-workshop', name: 'workshop', path: '/uploads/workshop', type: 'folder', modifiedAt: '15 Oct, 2026' },
  { id: 'f-qr-codes', name: 'qr-codes', path: '/uploads/qr-codes', type: 'folder', modifiedAt: '25 Nov, 2026' },
];

const INITIAL_FILE_MANAGER_FILES: AdminFileManagerItem[] = [
  { id: 'file-1', name: 'aarnik-corporate-logo.png', path: '/uploads/client/aarnik-corporate-logo.png', type: 'file', mimeType: 'image/png', size: 142300, formattedSize: '139 KB', extension: 'png', url: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=400&q=80', modifiedAt: '10 Oct, 2026' },
  { id: 'file-2', name: 'hero-banner-main.jpg', path: '/uploads/slider/hero-banner-main.jpg', type: 'file', mimeType: 'image/jpeg', size: 852000, formattedSize: '832 KB', extension: 'jpg', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80', modifiedAt: '03 Oct, 2026' },
  { id: 'file-3', name: 'workplace-floor-1.jpg', path: '/uploads/gallery/workplace-floor-1.jpg', type: 'file', mimeType: 'image/jpeg', size: 620400, formattedSize: '605 KB', extension: 'jpg', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', modifiedAt: '12 Oct, 2026' },
];

const STORE_PHASE2_FILE = path.join(process.cwd(), 'data', 'phase2-store.json');

export interface GlobalPhase2Store {
  initialized: boolean;
  galleryCategories: AdminGalleryCategory[];
  galleryItems: AdminGalleryItem[];
  sliders: AdminSliderItem[];
  ourApps: AdminOurAppItem[];
  testimonials: AdminTestimonialItem[];
  qrCodes: AdminQRCodeItem[];
  workshops: AdminWorkshopItem[];
  clients: AdminClientItem[];
  aboutSections: AdminAboutSection[];
  globalFaqs: AdminGlobalFAQ[];
  universities: AdminUniversityItem[];
  technologies: AdminTechnologyItem[];
  fileManagerFolders: AdminFileManagerItem[];
  fileManagerFiles: AdminFileManagerItem[];
}

let galleryCategoriesStore: AdminGalleryCategory[] = [...INITIAL_GALLERY_CATEGORIES_STORE];
let galleryItemsStore: AdminGalleryItem[] = [...INITIAL_GALLERY_ITEMS_STORE];
let slidersStore: AdminSliderItem[] = [...INITIAL_SLIDERS_STORE];
let ourAppsStore: AdminOurAppItem[] = [...INITIAL_OUR_APPS_STORE];
let testimonialsStore: AdminTestimonialItem[] = [...INITIAL_TESTIMONIALS_STORE];
let qrCodesStore: AdminQRCodeItem[] = [...INITIAL_QR_CODES_STORE];
let workshopsStore: AdminWorkshopItem[] = [...INITIAL_WORKSHOPS_STORE];
let clientsStore: AdminClientItem[] = [...INITIAL_CLIENTS_STORE];
let aboutSectionsStore: AdminAboutSection[] = [...INITIAL_ABOUT_SECTIONS_STORE];
let globalFaqsStore: AdminGlobalFAQ[] = [...INITIAL_GLOBAL_FAQS_STORE];
let universitiesStore: AdminUniversityItem[] = [...INITIAL_UNIVERSITIES_STORE];
let technologiesStore: AdminTechnologyItem[] = [...INITIAL_TECHNOLOGIES_STORE];
let fileManagerFolders: AdminFileManagerItem[] = [...INITIAL_FILE_MANAGER_FOLDERS];
let fileManagerFiles: AdminFileManagerItem[] = [...INITIAL_FILE_MANAGER_FILES];

export function getGlobalPhase2Store(): GlobalPhase2Store {
  const g = globalThis as any;
  let fileMtime = 0;
  try {
    if (fs.existsSync(STORE_PHASE2_FILE)) {
      fileMtime = fs.statSync(STORE_PHASE2_FILE).mtimeMs;
    }
  } catch (e) {}

  if (!g.__phase2Store || (fileMtime > 0 && fileMtime > (g.__phase2StoreMtime || 0))) {
    let loaded: any = null;
    try {
      if (fs.existsSync(STORE_PHASE2_FILE)) {
        const raw = fs.readFileSync(STORE_PHASE2_FILE, 'utf-8');
        loaded = JSON.parse(raw);
        g.__phase2StoreMtime = fileMtime;
      }
    } catch (e) {
      console.warn('[Phase2Store] Could not read disk store:', e);
    }

    g.__phase2Store = {
      initialized: true,
      galleryCategories: loaded?.galleryCategories && Array.isArray(loaded.galleryCategories) ? loaded.galleryCategories : [...INITIAL_GALLERY_CATEGORIES_STORE],
      galleryItems: loaded?.galleryItems && Array.isArray(loaded.galleryItems) ? loaded.galleryItems : [...INITIAL_GALLERY_ITEMS_STORE],
      sliders: loaded?.sliders && Array.isArray(loaded.sliders) ? loaded.sliders : [...INITIAL_SLIDERS_STORE],
      ourApps: loaded?.ourApps && Array.isArray(loaded.ourApps) ? loaded.ourApps : [...INITIAL_OUR_APPS_STORE],
      testimonials: loaded?.testimonials && Array.isArray(loaded.testimonials) ? loaded.testimonials : [...INITIAL_TESTIMONIALS_STORE],
      qrCodes: loaded?.qrCodes && Array.isArray(loaded.qrCodes) ? loaded.qrCodes : [...INITIAL_QR_CODES_STORE],
      workshops: loaded?.workshops && Array.isArray(loaded.workshops) ? loaded.workshops : [...INITIAL_WORKSHOPS_STORE],
      clients: loaded?.clients && Array.isArray(loaded.clients) ? loaded.clients : [...INITIAL_CLIENTS_STORE],
      aboutSections: loaded?.aboutSections && Array.isArray(loaded.aboutSections) ? loaded.aboutSections : [...INITIAL_ABOUT_SECTIONS_STORE],
      globalFaqs: loaded?.globalFaqs && Array.isArray(loaded.globalFaqs) ? loaded.globalFaqs : [...INITIAL_GLOBAL_FAQS_STORE],
      universities: loaded?.universities && Array.isArray(loaded.universities) ? loaded.universities : [...INITIAL_UNIVERSITIES_STORE],
      technologies: loaded?.technologies && Array.isArray(loaded.technologies) ? loaded.technologies : [...INITIAL_TECHNOLOGIES_STORE],
      fileManagerFolders: loaded?.fileManagerFolders && Array.isArray(loaded.fileManagerFolders) ? loaded.fileManagerFolders : [...INITIAL_FILE_MANAGER_FOLDERS],
      fileManagerFiles: loaded?.fileManagerFiles && Array.isArray(loaded.fileManagerFiles) ? loaded.fileManagerFiles : [...INITIAL_FILE_MANAGER_FILES],
    };

    galleryCategoriesStore = g.__phase2Store.galleryCategories;
    galleryItemsStore = g.__phase2Store.galleryItems;
    slidersStore = g.__phase2Store.sliders;
    ourAppsStore = g.__phase2Store.ourApps;
    testimonialsStore = g.__phase2Store.testimonials;
    qrCodesStore = g.__phase2Store.qrCodes;
    workshopsStore = g.__phase2Store.workshops;
    clientsStore = g.__phase2Store.clients;
    aboutSectionsStore = g.__phase2Store.aboutSections;
    globalFaqsStore = g.__phase2Store.globalFaqs;
    universitiesStore = g.__phase2Store.universities;
    technologiesStore = g.__phase2Store.technologies;
    fileManagerFolders = g.__phase2Store.fileManagerFolders;
    fileManagerFiles = g.__phase2Store.fileManagerFiles;

    if (!loaded) {
      persistPhase2StoreToDisk();
    }
  }
  return g.__phase2Store;
}

export function persistPhase2StoreToDisk() {
  try {
    const g = globalThis as any;
    if (!g.__phase2Store) {
      g.__phase2Store = {
        initialized: true,
        galleryCategories: galleryCategoriesStore,
        galleryItems: galleryItemsStore,
        sliders: slidersStore,
        ourApps: ourAppsStore,
        testimonials: testimonialsStore,
        qrCodes: qrCodesStore,
        workshops: workshopsStore,
        clients: clientsStore,
        aboutSections: aboutSectionsStore,
        globalFaqs: globalFaqsStore,
        universities: universitiesStore,
        technologies: technologiesStore,
        fileManagerFolders: fileManagerFolders,
        fileManagerFiles: fileManagerFiles,
      };
    } else {
      g.__phase2Store.galleryCategories = galleryCategoriesStore;
      g.__phase2Store.galleryItems = galleryItemsStore;
      g.__phase2Store.sliders = slidersStore;
      g.__phase2Store.ourApps = ourAppsStore;
      g.__phase2Store.testimonials = testimonialsStore;
      g.__phase2Store.qrCodes = qrCodesStore;
      g.__phase2Store.workshops = workshopsStore;
      g.__phase2Store.clients = clientsStore;
      g.__phase2Store.aboutSections = aboutSectionsStore;
      g.__phase2Store.globalFaqs = globalFaqsStore;
      g.__phase2Store.universities = universitiesStore;
      g.__phase2Store.technologies = technologiesStore;
      g.__phase2Store.fileManagerFolders = fileManagerFolders;
      g.__phase2Store.fileManagerFiles = fileManagerFiles;
    }

    const dir = path.dirname(STORE_PHASE2_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_PHASE2_FILE, JSON.stringify(g.__phase2Store, null, 2), 'utf-8');
    g.__phase2StoreMtime = fs.statSync(STORE_PHASE2_FILE).mtimeMs;
  } catch (err) {
    console.error('[Phase2Store] Failed to persist phase2 store to disk:', err);
  }
}

export function ensurePhase2StoreFresh() {
  const store = getGlobalPhase2Store();
  galleryCategoriesStore = store.galleryCategories;
  galleryItemsStore = store.galleryItems;
  slidersStore = store.sliders;
  ourAppsStore = store.ourApps;
  testimonialsStore = store.testimonials;
  qrCodesStore = store.qrCodes;
  workshopsStore = store.workshops;
  clientsStore = store.clients;
  aboutSectionsStore = store.aboutSections;
  globalFaqsStore = store.globalFaqs;
  universitiesStore = store.universities;
  technologiesStore = store.technologies;
  fileManagerFolders = store.fileManagerFolders;
  fileManagerFiles = store.fileManagerFiles;
  return store;
}

// Initial hydration
try {
  getGlobalPhase2Store();
} catch (e) {}

// ==========================================
// 3. SERVICE FUNCTIONS: GALLERY CATEGORY
// ==========================================

export async function getGalleryCategoriesAdmin(): Promise<AdminGalleryCategory[]> {
  return galleryCategoriesStore.map((cat) => {
    const count = galleryItemsStore.filter((g) => g.categoryId === cat.id).length;
    return {
      ...cat,
      imageCount: count,
    };
  });
}

export async function getGalleryCategoryById(id: number): Promise<AdminGalleryCategory | null> {
  const cats = await getGalleryCategoriesAdmin();
  return cats.find((c) => c.id === id) || null;
}

export async function createGalleryCategory(data: Partial<AdminGalleryCategory>): Promise<AdminGalleryCategory> {
  const newId = galleryCategoriesStore.length > 0 ? Math.max(...galleryCategoriesStore.map((c) => c.id)) + 1 : 1;
  const name = data.name || 'New Category';
  const slug = data.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const newCat: AdminGalleryCategory = {
    id: newId,
    name,
    slug,
    description: data.description || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    imageCount: 0,
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${name} - Aarnik Gallery`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || data.description || '',
    createdAt: new Date().toISOString(),
  };

  galleryCategoriesStore.push(newCat);
  return newCat;
}

export async function updateGalleryCategory(id: number, data: Partial<AdminGalleryCategory>): Promise<AdminGalleryCategory | null> {
  const idx = galleryCategoriesStore.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const updated: AdminGalleryCategory = {
    ...galleryCategoriesStore[idx],
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : galleryCategoriesStore[idx].sequence,
    status: data.status || galleryCategoriesStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  galleryCategoriesStore[idx] = updated;
  return updated;
}

export async function deleteGalleryCategory(id: number): Promise<{ success: boolean; error?: string }> {
  const relatedImages = galleryItemsStore.filter((g) => g.categoryId === id);
  if (relatedImages.length > 0) {
    return {
      success: false,
      error: `Cannot delete gallery category "${galleryCategoriesStore.find((c) => c.id === id)?.name}" because it contains ${relatedImages.length} image(s). Please remove or reassign images first.`,
    };
  }
  galleryCategoriesStore = galleryCategoriesStore.filter((c) => c.id !== id);
  return { success: true };
}

// ==========================================
// 4. SERVICE FUNCTIONS: GALLERY MANAGEMENT
// ==========================================

export async function getGalleryItemsAdmin(): Promise<AdminGalleryItem[]> {
  return galleryItemsStore.map((item) => {
    const cat = galleryCategoriesStore.find((c) => c.id === item.categoryId);
    return {
      ...item,
      categoryName: cat?.name || item.categoryName || 'General',
    };
  });
}

export async function getGalleryItemById(id: number): Promise<AdminGalleryItem | null> {
  return galleryItemsStore.find((g) => g.id === id) || null;
}

export async function createGalleryItem(data: Partial<AdminGalleryItem>): Promise<AdminGalleryItem> {
  const newId = galleryItemsStore.length > 0 ? Math.max(...galleryItemsStore.map((g) => g.id)) + 1 : 1;
  const categoryId = Number(data.categoryId) || 1;
  const cat = galleryCategoriesStore.find((c) => c.id === categoryId);

  const newItem: AdminGalleryItem = {
    id: newId,
    categoryId,
    categoryName: cat?.name || 'Workplace',
    caption: data.caption || 'Gallery Image',
    fileUrl: data.fileUrl || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    altText: data.altText || data.caption || 'Aarnik Technology Gallery',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  galleryItemsStore.push(newItem);
  return newItem;
}

export async function updateGalleryItem(id: number, data: Partial<AdminGalleryItem>): Promise<AdminGalleryItem | null> {
  const idx = galleryItemsStore.findIndex((g) => g.id === id);
  if (idx === -1) return null;

  let categoryName = galleryItemsStore[idx].categoryName;
  if (data.categoryId) {
    const cat = galleryCategoriesStore.find((c) => c.id === Number(data.categoryId));
    if (cat) categoryName = cat.name;
  }

  const updated: AdminGalleryItem = {
    ...galleryItemsStore[idx],
    ...data,
    id,
    categoryName,
    sequence: data.sequence !== undefined ? Number(data.sequence) : galleryItemsStore[idx].sequence,
    status: data.status || galleryItemsStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  galleryItemsStore[idx] = updated;
  return updated;
}

export async function deleteGalleryItem(id: number): Promise<boolean> {
  galleryItemsStore = galleryItemsStore.filter((g) => g.id !== id);
  return true;
}

// ==========================================
// 5. SERVICE FUNCTIONS: SLIDER MANAGEMENT
// ==========================================

export async function getSlidersAdmin(): Promise<AdminSliderItem[]> {
  return [...slidersStore].sort((a, b) => b.sequence - a.sequence);
}

export const getSliderItemsAdmin = getSlidersAdmin;

export async function getSliderById(id: number): Promise<AdminSliderItem | null> {
  return slidersStore.find((s) => s.id === id) || null;
}

export async function createSlider(data: Partial<AdminSliderItem>): Promise<AdminSliderItem> {
  const newId = slidersStore.length > 0 ? Math.max(...slidersStore.map((s) => s.id)) + 1 : 1;

  const newItem: AdminSliderItem = {
    id: newId,
    title: data.title || 'New Slider Banner',
    subtitle: data.subtitle || '',
    description: data.description || '',
    imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    mobileImageUrl: data.mobileImageUrl || '',
    altText: data.altText || data.title || 'Aarnik Slider',
    buttonText: data.buttonText || 'Get Started',
    buttonLink: data.buttonLink || '/contact',
    secondaryButtonText: data.secondaryButtonText || '',
    secondaryButtonLink: data.secondaryButtonLink || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : slidersStore.length + 1,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  slidersStore.unshift(newItem);
  return newItem;
}

export async function updateSlider(id: number, data: Partial<AdminSliderItem>): Promise<AdminSliderItem | null> {
  const idx = slidersStore.findIndex((s) => s.id === id);
  if (idx === -1) return null;

  const updated: AdminSliderItem = {
    ...slidersStore[idx],
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : slidersStore[idx].sequence,
    status: data.status || slidersStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  slidersStore[idx] = updated;
  return updated;
}

export async function deleteSlider(id: number): Promise<boolean> {
  slidersStore = slidersStore.filter((s) => s.id !== id);
  return true;
}

// ==========================================
// 6. SERVICE FUNCTIONS: OUR APP MANAGEMENT
// ==========================================

export async function getOurAppsAdmin(): Promise<AdminOurAppItem[]> {
  return ourAppsStore;
}

export async function getOurAppById(id: number): Promise<AdminOurAppItem | null> {
  return ourAppsStore.find((a) => a.id === id) || null;
}

export async function createOurApp(data: Partial<AdminOurAppItem>): Promise<AdminOurAppItem> {
  const newId = ourAppsStore.length > 0 ? Math.max(...ourAppsStore.map((a) => a.id)) + 1 : 1;
  const name = data.name || 'New Mobile Application';
  const slug = data.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const newItem: AdminOurAppItem = {
    id: newId,
    name,
    slug,
    icon: data.icon || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
    shortDescription: data.shortDescription || '',
    fullDescription: data.fullDescription || '',
    category: data.category || 'Utilities',
    playStoreUrl: data.playStoreUrl || '',
    appStoreUrl: data.appStoreUrl || '',
    websiteUrl: data.websiteUrl || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  ourAppsStore.push(newItem);
  return newItem;
}

export async function updateOurApp(id: number, data: Partial<AdminOurAppItem>): Promise<AdminOurAppItem | null> {
  const idx = ourAppsStore.findIndex((a) => a.id === id);
  if (idx === -1) return null;

  const updated: AdminOurAppItem = {
    ...ourAppsStore[idx],
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : ourAppsStore[idx].sequence,
    status: data.status || ourAppsStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  ourAppsStore[idx] = updated;
  return updated;
}

export async function deleteOurApp(id: number): Promise<boolean> {
  ourAppsStore = ourAppsStore.filter((a) => a.id !== id);
  return true;
}

// ==========================================
// 7. SERVICE FUNCTIONS: ADVANCED FILE MANAGER
// ==========================================

export async function getFileManagerContent(currentPath: string = '/uploads'): Promise<{
  folders: AdminFileManagerItem[];
  files: AdminFileManagerItem[];
  breadcrumb: Array<{ name: string; path: string }>;
}> {
  const safePath = currentPath.startsWith('/uploads') ? currentPath : '/uploads';

  // Filter folders and files based on safePath
  const currentDepth = safePath.split('/').filter(Boolean).length;
  
  const folders = fileManagerFolders.filter((f) => {
    if (safePath === '/uploads') {
      return f.path.startsWith('/uploads/') && f.path.split('/').filter(Boolean).length === 2;
    }
    return f.path.startsWith(safePath + '/') && f.path.split('/').filter(Boolean).length === currentDepth + 1;
  });

  const files = fileManagerFiles.filter((f) => {
    if (safePath === '/uploads') {
      return f.path.split('/').slice(0, 2).join('/') === '/uploads' && f.path.split('/').length === 3;
    }
    const folderOfFile = f.path.substring(0, f.path.lastIndexOf('/'));
    return folderOfFile === safePath;
  });

  // Build breadcrumb
  const parts = safePath.split('/').filter(Boolean);
  const breadcrumb: Array<{ name: string; path: string }> = [{ name: 'Root', path: '/uploads' }];
  let accum = '';
  for (let i = 1; i < parts.length; i++) {
    accum += '/' + parts[i];
    breadcrumb.push({ name: parts[i], path: '/uploads' + accum });
  }

  return { folders, files, breadcrumb };
}

export async function createFileManagerFolder(name: string, parentPath: string = '/uploads'): Promise<AdminFileManagerItem> {
  const cleanName = name.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  const targetPath = `${parentPath}/${cleanName}`.replace(/\/+/g, '/');
  
  const newFolder: AdminFileManagerItem = {
    id: `f-${Date.now()}`,
    name: cleanName,
    path: targetPath,
    type: 'folder',
    modifiedAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
  };

  fileManagerFolders.push(newFolder);
  return newFolder;
}

export async function uploadFileManagerFile(fileData: {
  name: string;
  folderPath: string;
  size?: number;
  mimeType?: string;
  url?: string;
}): Promise<AdminFileManagerItem> {
  const ext = fileData.name.split('.').pop() || 'dat';
  const newFile: AdminFileManagerItem = {
    id: `file-${Date.now()}`,
    name: fileData.name,
    path: `${fileData.folderPath}/${fileData.name}`.replace(/\/+/g, '/'),
    type: 'file',
    mimeType: fileData.mimeType || 'image/jpeg',
    size: fileData.size || 250000,
    formattedSize: `${Math.round((fileData.size || 250000) / 1024)} KB`,
    extension: ext,
    url: fileData.url || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    modifiedAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
  };

  fileManagerFiles.push(newFile);
  return newFile;
}

export async function deleteFileManagerItem(id: string): Promise<{ success: boolean; error?: string }> {
  // Check if folder has active sub-items
  const folder = fileManagerFolders.find((f) => f.id === id);
  if (folder) {
    const hasFiles = fileManagerFiles.some((f) => f.path.startsWith(folder.path));
    if (hasFiles) {
      return { success: false, error: `Folder "${folder.name}" contains files. Please delete or move files first.` };
    }
    fileManagerFolders = fileManagerFolders.filter((f) => f.id !== id);
    return { success: true };
  }

  // If file
  fileManagerFiles = fileManagerFiles.filter((f) => f.id !== id);
  return { success: true };
}

// ==========================================
// 8. SERVICE FUNCTIONS: TESTIMONIALS
// ==========================================

export async function getTestimonialsAdmin(): Promise<AdminTestimonialItem[]> {
  return testimonialsStore;
}

export async function getTestimonialById(id: number): Promise<AdminTestimonialItem | null> {
  return testimonialsStore.find((t) => t.id === id) || null;
}

export async function createTestimonial(data: Partial<AdminTestimonialItem>): Promise<AdminTestimonialItem> {
  const newId = testimonialsStore.length > 0 ? Math.max(...testimonialsStore.map((t) => t.id)) + 1 : 1;

  const newItem: AdminTestimonialItem = {
    id: newId,
    name: data.name || 'Client Name',
    designation: data.designation || 'Director',
    companyName: data.companyName || 'Enterprise Partner',
    review: data.review || 'Excellent software development and technical delivery.',
    rating: data.rating !== undefined ? Number(data.rating) : 5,
    avatarUrl: data.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    companyLogoUrl: data.companyLogoUrl || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  testimonialsStore.push(newItem);
  return newItem;
}

export async function updateTestimonial(id: number, data: Partial<AdminTestimonialItem>): Promise<AdminTestimonialItem | null> {
  const idx = testimonialsStore.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  const updated: AdminTestimonialItem = {
    ...testimonialsStore[idx],
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : testimonialsStore[idx].sequence,
    status: data.status || testimonialsStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  testimonialsStore[idx] = updated;
  return updated;
}

export async function deleteTestimonial(id: number): Promise<boolean> {
  testimonialsStore = testimonialsStore.filter((t) => t.id !== id);
  return true;
}

// ==========================================
// 9. SERVICE FUNCTIONS: QR CODES
// ==========================================

export async function getQRCodesAdmin(): Promise<AdminQRCodeItem[]> {
  return qrCodesStore;
}

export async function getQRCodeById(id: number): Promise<AdminQRCodeItem | null> {
  return qrCodesStore.find((q) => q.id === id) || null;
}

export async function createQRCode(data: Partial<AdminQRCodeItem>): Promise<AdminQRCodeItem> {
  const newId = qrCodesStore.length > 0 ? Math.max(...qrCodesStore.map((q) => q.id)) + 1 : 1;

  const newItem: AdminQRCodeItem = {
    id: newId,
    name: data.name || 'New QR Code',
    type: data.type || 'url',
    content: data.content || 'https://aarniktechnology.com',
    foregroundColor: data.foregroundColor || '#000000',
    backgroundColor: data.backgroundColor || '#ffffff',
    size: data.size || 256,
    errorLevel: data.errorLevel || 'M',
    qrDataUrl: data.qrDataUrl || '',
    createdAt: new Date().toISOString(),
  };

  qrCodesStore.push(newItem);
  return newItem;
}

export async function updateQRCode(id: number, data: Partial<AdminQRCodeItem>): Promise<AdminQRCodeItem | null> {
  const idx = qrCodesStore.findIndex((q) => q.id === id);
  if (idx === -1) return null;

  const updated: AdminQRCodeItem = {
    ...qrCodesStore[idx],
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };

  qrCodesStore[idx] = updated;
  return updated;
}

export async function deleteQRCode(id: number): Promise<boolean> {
  qrCodesStore = qrCodesStore.filter((q) => q.id !== id);
  return true;
}

// ==========================================
// 10. SERVICE FUNCTIONS: WORKSHOPS
// ==========================================

export async function getWorkshopsAdmin(): Promise<AdminWorkshopItem[]> {
  return workshopsStore.map((w) => ({
    ...w,
    imageCount: w.images ? w.images.length : w.imageCount || 0,
  }));
}

export async function getWorkshopById(id: number): Promise<AdminWorkshopItem | null> {
  const w = workshopsStore.find((item) => item.id === id);
  if (!w) return null;
  return {
    ...w,
    imageCount: w.images ? w.images.length : w.imageCount || 0,
  };
}

export async function createWorkshop(data: Partial<AdminWorkshopItem>): Promise<AdminWorkshopItem> {
  const newId = workshopsStore.length > 0 ? Math.max(...workshopsStore.map((w) => w.id)) + 1 : 1;

  const newItem: AdminWorkshopItem = {
    id: newId,
    name: data.name || 'Technical Workshop',
    title: data.title || data.name || 'Workshop',
    description: data.description || '',
    organizer: data.organizer || 'Aarnik Technology',
    institute: data.institute || 'Engineering Campus',
    speaker: data.speaker || 'Lead Architect',
    date: data.date || 'TBD',
    time: data.time || '10:00 AM',
    venue: data.venue || 'Ahmedabad',
    duration: data.duration || '1 Day',
    type: data.type || 'On-Campus',
    featuredImage: data.featuredImage || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    images: data.images || [],
    imageCount: data.images ? data.images.length : 0,
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  workshopsStore.push(newItem);
  return newItem;
}

export async function updateWorkshop(id: number, data: Partial<AdminWorkshopItem>): Promise<AdminWorkshopItem | null> {
  const idx = workshopsStore.findIndex((w) => w.id === id);
  if (idx === -1) return null;

  const updated: AdminWorkshopItem = {
    ...workshopsStore[idx],
    ...data,
    id,
    imageCount: data.images ? data.images.length : workshopsStore[idx].imageCount,
    sequence: data.sequence !== undefined ? Number(data.sequence) : workshopsStore[idx].sequence,
    status: data.status || workshopsStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  workshopsStore[idx] = updated;
  return updated;
}

export async function deleteWorkshop(id: number): Promise<boolean> {
  workshopsStore = workshopsStore.filter((w) => w.id !== id);
  return true;
}

// ==========================================
// 11. SERVICE FUNCTIONS: CLIENTS
// ==========================================

export async function getClientsAdmin(): Promise<AdminClientItem[]> {
  return clientsStore;
}

export async function getClientById(id: number): Promise<AdminClientItem | null> {
  return clientsStore.find((c) => c.id === id) || null;
}

export async function createClient(data: Partial<AdminClientItem>): Promise<AdminClientItem> {
  const newId = clientsStore.length > 0 ? Math.max(...clientsStore.map((c) => c.id)) + 1 : 1;

  const newItem: AdminClientItem = {
    id: newId,
    name: data.name || 'New Client',
    imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
    websiteUrl: data.websiteUrl || '',
    description: data.description || '',
    industry: data.industry || 'Technology',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  clientsStore.push(newItem);
  return newItem;
}

export async function updateClient(id: number, data: Partial<AdminClientItem>): Promise<AdminClientItem | null> {
  const idx = clientsStore.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const updated: AdminClientItem = {
    ...clientsStore[idx],
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : clientsStore[idx].sequence,
    status: data.status || clientsStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  clientsStore[idx] = updated;
  return updated;
}

export async function deleteClient(id: number): Promise<boolean> {
  clientsStore = clientsStore.filter((c) => c.id !== id);
  return true;
}

// ==========================================
// 12. SERVICE FUNCTIONS: ABOUT PAGE
// ==========================================

export async function getAboutSectionsAdmin(): Promise<AdminAboutSection[]> {
  return aboutSectionsStore;
}

export async function getAboutSectionById(id: number): Promise<AdminAboutSection | null> {
  return aboutSectionsStore.find((a) => a.id === id) || aboutSectionsStore[0] || null;
}

export async function updateAboutSection(id: number, data: Partial<AdminAboutSection>): Promise<AdminAboutSection | null> {
  const idx = aboutSectionsStore.findIndex((a) => a.id === id);
  const targetIdx = idx !== -1 ? idx : 0;
  if (!aboutSectionsStore[targetIdx]) return null;

  const updated: AdminAboutSection = {
    ...aboutSectionsStore[targetIdx],
    ...data,
    id: aboutSectionsStore[targetIdx].id,
    status: data.status || aboutSectionsStore[targetIdx].status,
    updatedAt: new Date().toISOString(),
  };

  aboutSectionsStore[targetIdx] = updated;
  return updated;
}

// ==========================================
// 13. SERVICE FUNCTIONS: GLOBAL FAQS
// ==========================================

export async function getGlobalFAQsAdmin(filterModule: string = 'For All'): Promise<AdminGlobalFAQ[]> {
  // Sync live module FAQs from Products, Portfolio, Hiring
  const [products, portfolios, hirings] = await Promise.all([
    getProductsAdmin(),
    getPortfolioProjectsAdmin(),
    getHiringPositionsAdmin(),
  ]);

  const moduleFaqs: AdminGlobalFAQ[] = [];

  products.forEach((p) => {
    (p.faqs || []).forEach((f) => {
      moduleFaqs.push({
        id: 1000 + f.id,
        moduleType: 'Products',
        relatedRecordId: p.id,
        relatedRecordTitle: p.name,
        question: f.question,
        answer: f.answer,
        sequence: f.sequence || 0,
        status: (f.status as any) || 'Active',
        createdAt: '2026-10-15T10:00:00Z',
      });
    });
  });

  portfolios.forEach((p) => {
    (p.faqs || []).forEach((f) => {
      moduleFaqs.push({
        id: 2000 + f.id,
        moduleType: 'Portfolio',
        relatedRecordId: p.id,
        relatedRecordTitle: p.title,
        question: f.question,
        answer: f.answer,
        sequence: f.sequence || 0,
        status: (f.status as any) || 'Active',
        createdAt: '2026-10-18T10:00:00Z',
      });
    });
  });

  hirings.forEach((h) => {
    (h.faqs || []).forEach((f) => {
      moduleFaqs.push({
        id: 3000 + f.id,
        moduleType: 'Hiring Position',
        relatedRecordId: h.id,
        relatedRecordTitle: h.title,
        question: f.question,
        answer: f.answer,
        sequence: f.sequence || 0,
        status: (f.status as any) || 'Active',
        createdAt: '2026-10-20T10:00:00Z',
      });
    });
  });

  const allFaqs = [...globalFaqsStore, ...moduleFaqs];

  if (filterModule === 'For All' || !filterModule) {
    return allFaqs;
  }

  return allFaqs.filter((f) => f.moduleType.toLowerCase() === filterModule.toLowerCase());
}

export async function getGlobalFAQById(id: number): Promise<AdminGlobalFAQ | null> {
  const all = await getGlobalFAQsAdmin('For All');
  return all.find((f) => f.id === id) || null;
}

export async function createGlobalFAQ(data: Partial<AdminGlobalFAQ>): Promise<AdminGlobalFAQ> {
  const newId = globalFaqsStore.length > 0 ? Math.max(...globalFaqsStore.map((f) => f.id)) + 1 : 1;

  const newFaq: AdminGlobalFAQ = {
    id: newId,
    moduleType: data.moduleType || 'General',
    relatedRecordId: data.relatedRecordId,
    relatedRecordTitle: data.relatedRecordTitle,
    question: data.question || 'New Question',
    answer: data.answer || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  // If added to specific module, sync back
  if (data.moduleType === 'Products' && data.relatedRecordId) {
    const prod = await getProductById(data.relatedRecordId);
    if (prod) {
      const updatedFaqs = [...(prod.faqs || []), { id: newId, question: newFaq.question, answer: newFaq.answer, sequence: newFaq.sequence, status: newFaq.status }];
      await updateProduct(prod.id, { faqs: updatedFaqs });
    }
  } else if (data.moduleType === 'Portfolio' && data.relatedRecordId) {
    const port = await getPortfolioProjectById(data.relatedRecordId);
    if (port) {
      const updatedFaqs = [...(port.faqs || []), { id: newId, question: newFaq.question, answer: newFaq.answer, sequence: newFaq.sequence, status: newFaq.status }];
      await updatePortfolioProject(port.id, { faqs: updatedFaqs });
    }
  } else if (data.moduleType === 'Hiring Position' && data.relatedRecordId) {
    const pos = await getHiringPositionById(data.relatedRecordId);
    if (pos) {
      const updatedFaqs = [...(pos.faqs || []), { id: newId, question: newFaq.question, answer: newFaq.answer, sequence: newFaq.sequence, status: newFaq.status }];
      await updateHiringPosition(pos.id, { faqs: updatedFaqs });
    }
  }

  globalFaqsStore.push(newFaq);
  return newFaq;
}

export async function updateGlobalFAQ(id: number, data: Partial<AdminGlobalFAQ>): Promise<AdminGlobalFAQ | null> {
  const idx = globalFaqsStore.findIndex((f) => f.id === id);
  if (idx !== -1) {
    const updated: AdminGlobalFAQ = {
      ...globalFaqsStore[idx],
      ...data,
      id,
      sequence: data.sequence !== undefined ? Number(data.sequence) : globalFaqsStore[idx].sequence,
      status: data.status || globalFaqsStore[idx].status,
      updatedAt: new Date().toISOString(),
    };
    globalFaqsStore[idx] = updated;
    return updated;
  }

  // If it's a module FAQ (id >= 1000)
  if (id >= 1000 && id < 2000) {
    // Product FAQ
    const products = await getProductsAdmin();
    for (const p of products) {
      const fIdx = (p.faqs || []).findIndex((f) => f.id === id - 1000);
      if (fIdx !== -1) {
        const faqs = [...p.faqs];
        faqs[fIdx] = { ...faqs[fIdx], ...data, question: data.question || faqs[fIdx].question, answer: data.answer || faqs[fIdx].answer };
        await updateProduct(p.id, { faqs });
        return {
          id,
          moduleType: 'Products',
          relatedRecordId: p.id,
          relatedRecordTitle: p.name,
          question: faqs[fIdx].question,
          answer: faqs[fIdx].answer,
          sequence: faqs[fIdx].sequence || 0,
          status: (faqs[fIdx].status as 'Active' | 'Inactive') || 'Active',
          createdAt: '',
        };
      }
    }
  } else if (id >= 2000 && id < 3000) {
    // Portfolio FAQ
    const portfolios = await getPortfolioProjectsAdmin();
    for (const p of portfolios) {
      const fIdx = (p.faqs || []).findIndex((f) => f.id === id - 2000);
      if (fIdx !== -1) {
        const faqs = [...p.faqs];
        faqs[fIdx] = { ...faqs[fIdx], ...data, question: data.question || faqs[fIdx].question, answer: data.answer || faqs[fIdx].answer };
        await updatePortfolioProject(p.id, { faqs });
        return {
          id,
          moduleType: 'Portfolio',
          relatedRecordId: p.id,
          relatedRecordTitle: p.title,
          question: faqs[fIdx].question,
          answer: faqs[fIdx].answer,
          sequence: faqs[fIdx].sequence || 0,
          status: (faqs[fIdx].status as 'Active' | 'Inactive') || 'Active',
          createdAt: '',
        };
      }
    }
  } else if (id >= 3000) {
    // Hiring FAQ
    const hirings = await getHiringPositionsAdmin();
    for (const h of hirings) {
      const fIdx = (h.faqs || []).findIndex((f) => f.id === id - 3000);
      if (fIdx !== -1) {
        const faqs = [...h.faqs];
        faqs[fIdx] = { ...faqs[fIdx], ...data, question: data.question || faqs[fIdx].question, answer: data.answer || faqs[fIdx].answer };
        await updateHiringPosition(h.id, { faqs });
        return {
          id,
          moduleType: 'Hiring Position',
          relatedRecordId: h.id,
          relatedRecordTitle: h.title,
          question: faqs[fIdx].question,
          answer: faqs[fIdx].answer,
          sequence: faqs[fIdx].sequence || 0,
          status: (faqs[fIdx].status as 'Active' | 'Inactive') || 'Active',
          createdAt: '',
        };
      }
    }
  }

  return null;
}

export async function deleteGlobalFAQ(id: number): Promise<boolean> {
  const initialLen = globalFaqsStore.length;
  globalFaqsStore = globalFaqsStore.filter((f) => f.id !== id);
  if (globalFaqsStore.length !== initialLen) return true;

  if (id >= 1000 && id < 2000) {
    const products = await getProductsAdmin();
    for (const p of products) {
      const filtered = (p.faqs || []).filter((f) => f.id !== id - 1000);
      if (filtered.length !== p.faqs.length) {
        await updateProduct(p.id, { faqs: filtered });
        return true;
      }
    }
  } else if (id >= 2000 && id < 3000) {
    const portfolios = await getPortfolioProjectsAdmin();
    for (const p of portfolios) {
      const filtered = (p.faqs || []).filter((f) => f.id !== id - 2000);
      if (filtered.length !== p.faqs.length) {
        await updatePortfolioProject(p.id, { faqs: filtered });
        return true;
      }
    }
  } else if (id >= 3000) {
    const hirings = await getHiringPositionsAdmin();
    for (const h of hirings) {
      const filtered = (h.faqs || []).filter((f) => f.id !== id - 3000);
      if (filtered.length !== h.faqs.length) {
        await updateHiringPosition(h.id, { faqs: filtered });
        return true;
      }
    }
  }

  return true;
}

// ==========================================
// 14. SERVICE FUNCTIONS: UNIVERSITIES
// ==========================================

export async function getUniversitiesAdmin(): Promise<AdminUniversityItem[]> {
  return universitiesStore;
}

export async function getUniversityById(id: number): Promise<AdminUniversityItem | null> {
  return universitiesStore.find((u) => u.id === id) || null;
}

export async function createUniversity(data: Partial<AdminUniversityItem>): Promise<AdminUniversityItem> {
  const newId = universitiesStore.length > 0 ? Math.max(...universitiesStore.map((u) => u.id)) + 1 : 1;

  const newItem: AdminUniversityItem = {
    id: newId,
    name: data.name || 'New University',
    shortName: data.shortName || '',
    logoUrl: data.logoUrl || '',
    websiteUrl: data.websiteUrl || '',
    location: data.location || 'Gujarat, India',
    description: data.description || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    status: data.status || 'Active',
    createdAt: new Date().toISOString(),
  };

  universitiesStore.push(newItem);
  return newItem;
}

export async function updateUniversity(id: number, data: Partial<AdminUniversityItem>): Promise<AdminUniversityItem | null> {
  const idx = universitiesStore.findIndex((u) => u.id === id);
  if (idx === -1) return null;

  const updated: AdminUniversityItem = {
    ...universitiesStore[idx],
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : universitiesStore[idx].sequence,
    status: data.status || universitiesStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  universitiesStore[idx] = updated;
  return updated;
}

export async function deleteUniversity(id: number): Promise<boolean> {
  universitiesStore = universitiesStore.filter((u) => u.id !== id);
  return true;
}

// ==========================================
// 15. SERVICE FUNCTIONS: TECHNOLOGIES
// ==========================================

export async function getTechnologiesAdmin(): Promise<AdminTechnologyItem[]> {
  return technologiesStore;
}

export async function getTechnologyById(id: number): Promise<AdminTechnologyItem | null> {
  return technologiesStore.find((t) => t.id === id) || null;
}

export async function createTechnology(data: Partial<AdminTechnologyItem>): Promise<AdminTechnologyItem> {
  const newId = technologiesStore.length > 0 ? Math.max(...technologiesStore.map((t) => t.id)) + 1 : 1;

  const newItem: AdminTechnologyItem = {
    id: newId,
    name: data.name || 'New Technology',
    category: data.category || 'Web & Mobile',
    icon: data.icon || 'Code',
    logoUrl: data.logoUrl || '',
    description: data.description || '',
    sequence: data.sequence !== undefined ? Number(data.sequence) : 0,
    isTop: data.isTop !== undefined ? Boolean(data.isTop) : false,
    status: data.status || 'Active',
    metaAuthor: data.metaAuthor || 'Aarnik Technology',
    metaTitle: data.metaTitle || `${data.name || 'Technology'} - Aarnik Skills`,
    metaKeywords: data.metaKeywords || '',
    metaDescription: data.metaDescription || '',
    createdAt: new Date().toISOString(),
  };

  technologiesStore.push(newItem);
  return newItem;
}

export async function updateTechnology(id: number, data: Partial<AdminTechnologyItem>): Promise<AdminTechnologyItem | null> {
  const idx = technologiesStore.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  const updated: AdminTechnologyItem = {
    ...technologiesStore[idx],
    ...data,
    id,
    sequence: data.sequence !== undefined ? Number(data.sequence) : technologiesStore[idx].sequence,
    isTop: data.isTop !== undefined ? Boolean(data.isTop) : technologiesStore[idx].isTop,
    status: data.status || technologiesStore[idx].status,
    updatedAt: new Date().toISOString(),
  };

  technologiesStore[idx] = updated;
  return updated;
}

export async function deleteTechnology(id: number): Promise<boolean> {
  technologiesStore = technologiesStore.filter((t) => t.id !== id);
  return true;
}
