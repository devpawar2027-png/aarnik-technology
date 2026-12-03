import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { buildPublicUrl } from '@/lib/seo-slug';
import { resolveSlugRedirect } from '@/lib/slug-history';
import {
  Globe,
  Smartphone,
  Layers,
  Palette,
  ShoppingCart,
  TrendingUp,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Sparkles,
  Code,
  Cloud,
  Database,
  Cpu,
  Server,
  Lock,
  Workflow,
  HelpCircle,
} from 'lucide-react';
import { getServiceBySlug, getServices } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Layers,
  Palette,
  ShoppingCart,
  TrendingUp,
  Monitor,
  ShieldCheck,
  Code,
  Cloud,
  Database,
  Cpu,
  Server,
  Lock,
  Workflow,
  Sparkles,
};

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service || !service.isPublished) {
    return { title: 'Service Not Found - Aarnik Technology' };
  }

  const title = service.metaTitle || `${service.title} - Aarnik Technology`;
  const description = service.metaDescription || service.shortDescription;
  const canonicalUrl = buildPublicUrl(`/services/${service.slug}`);
  const ogImage = service.banner || service.feature || service.featuredImage;

  return {
    title,
    description,
    keywords: service.metaKeywords ? service.metaKeywords.split(',').map((k) => k.trim()) : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      ...(ogImage ? { images: [{ url: ogImage, alt: service.title }] } : {}),
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    const targetSlug = await resolveSlugRedirect('service', slug);
    if (targetSlug) {
      const targetService = await getServiceBySlug(targetSlug);
      if (targetService && targetService.isPublished) {
        permanentRedirect(`/services/${targetService.slug}`);
      }
    }
    notFound();
  }

  if (!service.isPublished) {
    notFound();
  }

  const allServices = await getServices();
  const IconComponent = iconMap[service.icon] || Code;

  const renderHtmlOrText = (content?: string | null) => {
    if (!content || !content.trim()) return null;
    const isHtml = /<[a-z][\s\S]*>/i.test(content);
    if (isHtml) {
      return (
        <div
          className="prose prose-slate max-w-none text-slate-600 text-base leading-relaxed space-y-3"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      );
    }
    return (
      <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">
        {content}
      </p>
    );
  };

  const heroImage = service.feature || service.featuredImage;

  return (
    <div className="bg-white">
      {/* Banner image if configured */}
      {service.banner && (
        <div className="w-full bg-slate-900 overflow-hidden relative max-h-[320px] flex items-center justify-center">
          <img
            src={service.banner}
            alt={`${service.title} Banner`}
            className="w-full h-auto max-h-[320px] object-cover"
          />
        </div>
      )}

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-14 lg:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              href="/services"
              className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] mb-4"
            >
              &larr; Back to All Services
            </Link>
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ml-3">
              <span>{service.category || service.subtitle || 'Enterprise Service Offering'}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              {service.title}
            </h1>
            {service.subtitle && (
              <p className="mt-3 text-lg font-semibold text-[#EF4444]">
                {service.subtitle}
              </p>
            )}
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              {service.shortDescription}
            </p>
            {service.slug === 'internship-live-project-training' && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/internship-list"
                  className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-sm shadow-sm transition-colors"
                >
                  <span>View Available Internships</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link
                  href="/get-a-quote?service=Internship%20%26%20Live%20Project%20Training"
                  className="inline-flex items-center px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0B3D91] border border-slate-200 font-bold text-sm shadow-sm transition-colors"
                >
                  <span>Internship Inquiry</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Main Article */}
            <div className="lg:col-span-8 space-y-10">
              {/* Featured Image */}
              {heroImage && (
                <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                  <img
                    src={heroImage}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Section 1 / Full Description */}
              {(service.section1 || service.fullDescriptionText || service.fullDescription) && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Comprehensive Overview & Engineering Approach
                  </h2>
                  {renderHtmlOrText(service.section1 || service.fullDescriptionText || service.fullDescription)}
                </div>
              )}

              {/* Image 1 if available */}
              {service.image1 && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                  <img
                    src={service.image1}
                    alt={`${service.title} - Image 1`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              {/* Section 2 */}
              {service.section2 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl font-bold text-slate-900">Capabilities & Methodology</h3>
                  {renderHtmlOrText(service.section2)}
                </div>
              )}

              {/* Section 3 */}
              {service.section3 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl font-bold text-slate-900">Process & Execution</h3>
                  {renderHtmlOrText(service.section3)}
                </div>
              )}

              {/* Image 2 if available */}
              {service.image2 && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                  <img
                    src={service.image2}
                    alt={`${service.title} - Image 2`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              {/* Section 4 */}
              {service.section4 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl font-bold text-slate-900">Technical Standards & Quality</h3>
                  {renderHtmlOrText(service.section4)}
                </div>
              )}

              {/* Section 5 */}
              {service.section5 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl font-bold text-slate-900">Ongoing Maintenance & Support</h3>
                  {renderHtmlOrText(service.section5)}
                </div>
              )}

              {/* Key Features */}
              {(() => {
                const feats = Array.isArray(service.features)
                  ? service.features
                  : typeof service.features === 'string'
                  ? (() => {
                      try {
                        return JSON.parse(service.features);
                      } catch {
                        return service.features.split('\n').filter(Boolean);
                      }
                    })()
                  : [];
                if (!feats || feats.length === 0) return null;
                return (
                  <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                      <Sparkles className="w-5 h-5 text-[#EF4444] mr-2" />
                      Key Capabilities & Core Deliverables
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {feats.map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-start space-x-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                          <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-slate-800">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Business Benefits */}
              {(() => {
                const bens = Array.isArray(service.benefits)
                  ? service.benefits
                  : typeof service.benefits === 'string'
                  ? (() => {
                      try {
                        return JSON.parse(service.benefits);
                      } catch {
                        return service.benefits.split('\n').filter(Boolean);
                      }
                    })()
                  : [];
                if (!bens || bens.length === 0) return null;
                return (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">
                      Why Partner With Aarnik for {service.title}?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {bens.map((benefit: string, idx: number) => (
                        <div key={idx} className="flex items-start space-x-3 p-4 rounded-xl bg-blue-50/60 border border-blue-100">
                          <CheckCircle2 className="w-5 h-5 text-[#0B3D91] shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700 font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Service FAQs */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center">
                    <HelpCircle className="w-5 h-5 text-[#0B3D91] mr-2" />
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-3">
                    {service.faqs.map((faq, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                        <h4 className="text-sm font-bold text-slate-900">{faq.question}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct Quote CTA Card */}
              <div className="bg-gradient-to-r from-[#0B3D91] to-[#082965] rounded-2xl p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-xl font-bold">
                    {service.slug === 'internship-live-project-training'
                      ? 'Ready to join our Internship & Live Project Training?'
                      : `Have a project requiring ${service.title}?`}
                  </h4>
                  <p className="text-blue-100 text-sm mt-1">
                    {service.slug === 'internship-live-project-training'
                      ? 'Browse open internship tracks or submit an inquiry to connect with our training mentors.'
                      : 'Receive a comprehensive proposal, tech stack breakdown, and estimate in 24 hours.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {service.slug === 'internship-live-project-training' && (
                    <Link
                      href="/internship-list"
                      className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 font-bold text-sm text-[#0B3D91] shrink-0 transition-all shadow-md inline-flex items-center"
                    >
                      <span>View Available Internships</span>
                      <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Link>
                  )}
                  <Link
                    href={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                    className="px-6 py-3 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] font-bold text-sm text-white shrink-0 transition-all shadow-md inline-flex items-center"
                  >
                    <span>{service.slug === 'internship-live-project-training' ? 'Internship Inquiry' : 'Request Quote'}</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              {/* Other Services Menu */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
                  All Specialized Services
                </h3>
                <div className="space-y-1.5">
                  {allServices.map((item) => {
                    const isCurrent = item.slug === service.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isCurrent
                            ? 'bg-[#0B3D91] text-white shadow-sm'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B3D91]'
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 ml-2" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Quick Contact Card */}
              <div className="bg-[#0F172A] rounded-2xl p-6 text-white shadow-md space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#EF4444] flex items-center justify-center">
                  <PhoneCall className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold">Need Immediate Advice?</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Connect with our technology consulting team in Ahmedabad for immediate architectural review.
                </p>
                <div className="pt-2">
                  <a
                    href="tel:+919586248516"
                    className="block w-full py-3 text-center bg-white hover:bg-slate-100 text-[#0F172A] rounded-xl font-bold text-sm transition-colors"
                  >
                    +91 95862 48516
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

