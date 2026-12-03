import React from 'react';
import HeroSlider from '@/components/homepage/HeroSlider';
import AboutSection from '@/components/homepage/AboutSection';
import ServicesSection from '@/components/homepage/ServicesSection';
import StatsSection from '@/components/homepage/StatsSection';
import ExpertiseSection from '@/components/homepage/ExpertiseSection';
import IndustriesSection from '@/components/homepage/IndustriesSection';
import PortfolioSection from '@/components/homepage/PortfolioSection';
import WhyChooseUsSection from '@/components/homepage/WhyChooseUsSection';
import TestimonialSection from '@/components/homepage/TestimonialSection';
import BlogPreviewSection from '@/components/homepage/BlogPreviewSection';
import ContactInquirySection from '@/components/homepage/ContactInquirySection';
import CtaSection from '@/components/homepage/CtaSection';
import {
  getHomepageContent,
  getCompanyInformation,
  getServices,
  getTechnologies,
  getProjects,
  getTestimonials,
  getBlogPosts,
  getSiteSettings
} from '@/lib/db';
import { getCountersSettings } from '@/lib/management-service-phase3';
import { getSliderItemsAdmin } from '@/lib/management-service-phase2';

export const revalidate = 60; // Revalidate dynamic data every 60 seconds

export default async function HomePage() {
  const [
    homepageContent,
    companyInfo,
    services,
    technologies,
    projects,
    testimonials,
    blogPosts,
    siteSettings,
    counters,
    sliderItems,
  ] = await Promise.all([
    getHomepageContent(),
    getCompanyInformation(),
    getServices(),
    getTechnologies(),
    getProjects(),
    getTestimonials(),
    getBlogPosts(),
    getSiteSettings(),
    getCountersSettings().catch(() => []),
    getSliderItemsAdmin().catch(() => []),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Slider (Part 3) */}
      <HeroSlider content={homepageContent} companyInfo={companyInfo} customSlides={sliderItems} />

      {/* 2. Company Statistics Bar (Part 6) */}
      <StatsSection companyInfo={companyInfo} customCounters={counters} />

      {/* 3. About Us Section (Part 4) */}
      <AboutSection companyInfo={companyInfo} />

      {/* 4. Services Section (Part 5) */}
      <ServicesSection services={services} />

      {/* 5. Our Core Expertise (Part 7) */}
      <ExpertiseSection services={services} />

      {/* 6. Industries We Serve (Part 8) */}
      <IndustriesSection />

      {/* 7. Client Portfolio Section (Part 9) */}
      <PortfolioSection projects={projects} />

      {/* 8. Why Choose Us Interactive Tabs (Part 10) */}
      <WhyChooseUsSection />

      {/* 9. Client Testimonials (Part 11) */}
      <TestimonialSection testimonials={testimonials} />

      {/* 10. Latest Blogs & Tech Insights (Part 12) */}
      <BlogPreviewSection posts={blogPosts} />

      {/* 11. Contact & Working Project Inquiry Form (Part 13) */}
      <ContactInquirySection settings={siteSettings} />

      {/* 12. Final Enterprise CTA Banner */}
      <CtaSection />
    </div>
  );
}
