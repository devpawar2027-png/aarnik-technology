import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPublicUrl, getPublicBaseUrl } from '@/lib/seo-slug';
import { resolveSlugRedirect } from '@/lib/slug-history';
import {
  Briefcase,
  MapPin,
  Clock,
  Calendar,
  Users,
  Award,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Home,
  ShieldCheck,
  Building,
  GraduationCap,
  Sparkles,
  ExternalLink,
  Share2,
  FileText,
  Youtube,
  BookOpen,
  Code2,
  Check,
  HelpCircle
} from 'lucide-react';
import { getInternshipBySlug, getRelatedInternships } from '@/lib/internship-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface InternshipDetailPageProps {
  params: Promise<{ slug: string }>;
}

function getYoutubeEmbedUrl(url?: string | null) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  return null;
}

function formatRichContent(content?: string | null) {
  if (!content) return '';
  if (/<[a-z][\s\S]*>/i.test(content)) {
    return content;
  }
  return content
    .replace(/^### (.*$)/gim, '<h4 class="text-base font-bold text-slate-900 mt-4 mb-2">$1</h4>')
    .replace(/^## (.*$)/gim, '<h3 class="text-lg font-bold text-slate-900 mt-5 mb-2">$1</h3>')
    .replace(/^• (.*$)/gim, '<div class="flex items-start space-x-2 my-1.5"><span class="w-1.5 h-1.5 rounded-full bg-[#0B3D91] mt-1.5 shrink-0"></span><span>$1</span></div>')
    .replace(/\n\n/g, '<div class="h-3"></div>')
    .replace(/\n/g, '<br/>');
}

export async function generateMetadata({ params }: InternshipDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const internship = await getInternshipBySlug(slug);

  if (!internship || !internship.isPublished) {
    return {
      title: 'Internship Not Found - Aarnik Technology',
    };
  }

  const title = internship.metaTitle || `${internship.title} - Aarnik Technology Internship`;
  const description = internship.metaDescription || internship.shortDescription;
  const canonicalUrl = buildPublicUrl(`/internship/${internship.slug}`);

  return {
    title,
    description,
    keywords: internship.metaKeywords ? internship.metaKeywords.split(',').map((k) => k.trim()) : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: internship.banner || internship.thumbnail || internship.image || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
          width: 1200,
          height: 630,
          alt: internship.title,
        },
      ],
    },
  };
}

export default async function InternshipDetailPage({ params }: InternshipDetailPageProps) {
  const { slug } = await params;
  const internship = await getInternshipBySlug(slug);

  if (!internship) {
    const targetSlug = await resolveSlugRedirect('internship', slug);
    if (targetSlug) {
      const targetInternship = await getInternshipBySlug(targetSlug);
      if (targetInternship && targetInternship.isPublished) {
        permanentRedirect(`/internship/${targetInternship.slug}`);
      }
    }
    notFound();
  }

  if (!internship.isPublished) {
    notFound();
  }

  const relatedInternships = await getRelatedInternships(internship.categoryId, internship.slug, 3);

  // Structured Data (JobPosting / Educational Program)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: internship.title,
    description: internship.shortDescription,
    datePosted: internship.createdAt,
    validThrough: internship.applicationDeadline || '2026-12-31',
    employmentType: 'INTERN',
    hiringOrganization: {
      '@type': 'Organization',
      name: 'Aarnik Technology',
      sameAs: getPublicBaseUrl(),
      logo: 'https://www.aarniktechnology.com/images/logo.png',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '380009',
        addressCountry: 'IN',
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        value: 10000,
        unitText: 'MONTH',
      },
    },
  };

  return (
    <div className="bg-slate-50/50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header Banner & Breadcrumbs */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-slate-50/50 py-10 lg:py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/internship-list" className="hover:text-[#0B3D91] transition-colors">
              Internship Opportunities
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0B3D91] font-bold truncate max-w-xs">{internship.title}</span>
          </nav>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#0B3D91] text-white">
                {internship.category?.name || "Internship"}
              </span>
              <span className="flex items-center text-xs text-slate-500 font-medium ml-2">
                <Building className="w-4 h-4 mr-1 text-[#0B3D91]" />
                {internship.companyName}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {internship.title}
            </h1>

            {internship.shortDescription && (
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                {internship.shortDescription}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content Area */}
            <div className="lg:col-span-8 space-y-10">
              {/* Featured Banner / Image */}
              <div className="relative h-72 sm:h-96 md:h-[420px] w-full rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                {(() => {
                  const isStock = (url?: string | null) => !url || url.includes('photo-1522071820081-009f0129c71c');
                  const heroImg =
                    (!isStock(internship.banner) ? internship.banner : null) ||
                    (!isStock(internship.thumbnail) ? internship.thumbnail : null) ||
                    (!isStock(internship.image) ? internship.image : null) ||
                    internship.banner ||
                    internship.thumbnail ||
                    internship.image ||
                    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80';
                  return (
                    <Image
                      src={heroImg}
                      alt={internship.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  );
                })()}
              </div>

              {/* YouTube Video Player Embed (if provided in admin) */}
              {(() => {
                const embedUrl = getYoutubeEmbedUrl(internship.youtubeLink);
                if (!embedUrl) return null;
                return (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center">
                      <Youtube className="w-6 h-6 text-[#EF4444] mr-2.5" />
                      Program Introduction & Demo Session
                    </h3>
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-inner bg-black">
                      <iframe
                        src={embedUrl}
                        title={`${internship.title} Demo`}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                );
              })()}

              {/* TAB 1: Overview */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-2xl font-extrabold text-slate-900 flex items-center">
                  <BookOpen className="w-6 h-6 text-[#0B3D91] mr-2.5" />
                  Overview
                </h2>
                <div
                  className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4 text-sm sm:text-base"
                  dangerouslySetInnerHTML={{ __html: formatRichContent(internship.overview || internship.description) }}
                />
              </div>

              {/* TAB 2: Section 1 (Includes) */}
              {internship.section1Content && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center">
                    <Code2 className="w-6 h-6 text-[#0B3D91] mr-2.5" />
                    Includes
                  </h3>
                  <div
                    className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base bg-slate-50/50 p-6 rounded-2xl border border-slate-100"
                    dangerouslySetInnerHTML={{ __html: formatRichContent(internship.section1Content) }}
                  />
                </div>
              )}

              {/* TAB 3: Section 2 (Prerequisites) */}
              {internship.section2Content && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center">
                    <Sparkles className="w-6 h-6 text-[#EF4444] mr-2.5" />
                    Prerequisites
                  </h3>
                  <div
                    className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base bg-blue-50/30 p-6 rounded-2xl border border-blue-100"
                    dangerouslySetInnerHTML={{ __html: formatRichContent(internship.section2Content) }}
                  />
                </div>
              )}

              {/* TAB 4: Section 3 (Offers & Benefits) */}
              {internship.section3Content && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center">
                    <Award className="w-6 h-6 text-[#0B3D91] mr-2.5" />
                    Offers & Benefits
                  </h3>
                  <div
                    className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base bg-amber-50/40 p-6 rounded-2xl border border-amber-100"
                    dangerouslySetInnerHTML={{ __html: formatRichContent(internship.section3Content) }}
                  />
                </div>
              )}

              {/* Responsibilities */}
              {Array.isArray(internship.responsibilities) && internship.responsibilities.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center">
                    <CheckCircle2 className="w-5 h-5 text-[#0B3D91] mr-2" />
                    Key Roles & Learning Responsibilities
                  </h3>
                  <div className="space-y-3">
                    {internship.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start space-x-3 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Required Skills & Qualifications */}
              {Array.isArray(internship.requirements) && internship.requirements.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center">
                    <Sparkles className="w-5 h-5 text-[#EF4444] mr-2" />
                    Required Skills & Technical Prerequisites
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {internship.requirements.map((req, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-2.5 text-xs sm:text-sm text-slate-800 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0B3D91] mt-2 shrink-0" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Eligibility Criteria */}
              {Array.isArray(internship.eligibility) && internship.eligibility.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center">
                    <GraduationCap className="w-5 h-5 text-purple-600 mr-2" />
                    Eligibility Criteria
                  </h3>
                  <div className="space-y-2.5">
                    {internship.eligibility.map((item, i) => (
                      <div key={i} className="flex items-center space-x-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Selection Process */}
              {Array.isArray(internship.selectionProcess) && internship.selectionProcess.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                  <h3 className="text-xl font-bold text-slate-900">
                    Selection & Onboarding Workflow
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {internship.selectionProcess.map((step, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
                        <div className="w-7 h-7 rounded-full bg-[#0B3D91] text-white flex items-center justify-center text-xs font-black">
                          {idx + 1}
                        </div>
                        <h4 className="text-xs font-bold text-slate-900">{step}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits & Certificate */}
              <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-3xl p-8 border border-blue-100 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                    <Award className="w-5 h-5 text-[#0B3D91] mr-2" />
                    Internship Benefits & Perks
                  </h3>
                  {Array.isArray(internship.benefits) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {internship.benefits.map((b, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {internship.certificateDetails && (
                  <div className="p-4 rounded-2xl bg-white border border-blue-200 flex items-start space-x-3 text-xs text-slate-700">
                    <ShieldCheck className="w-5 h-5 text-[#0B3D91] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900">Certification Guarantee: </span>
                      {internship.certificateDetails}
                    </div>
                  </div>
                )}
              </div>

              {/* FAQs Section */}
              {Array.isArray(internship.faqs) && internship.faqs.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center">
                    <HelpCircle className="w-5 h-5 text-[#0B3D91] mr-2" />
                    Frequently Asked Questions
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {internship.faqs.map((faq, i) => (
                      <div key={faq.id || i} className="py-4 space-y-1.5">
                        <h4 className="text-sm font-bold text-slate-900 flex items-start space-x-2">
                          <span className="text-[#0B3D91] font-bold">Q{i + 1}:</span>
                          <span>{faq.question}</span>
                        </h4>
                        <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Meta & Direct Apply Card */}
            <div className="lg:col-span-4 space-y-8">
              {/* Meta Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 sticky top-28">
                <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
                  <div className="relative h-9 w-32">
                    <Image
                      src={internship.companyLogo || "/images/logo.png"}
                      alt={internship.companyName}
                      fill
                      className="object-contain object-left"
                    />
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-50 text-[#0B3D91]">
                    {internship.category?.name || "Internship"}
                  </span>
                </div>

                {internship.shortDescription && (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {internship.shortDescription}
                  </p>
                )}

                {/* Section 3: Offers (Sidebar) */}
                {internship.section3Content && (
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-2">
                    <span className="text-xs font-bold text-amber-900 uppercase tracking-wider block">
                      Offers & Benefits
                    </span>
                    <div
                      className="prose prose-sm prose-amber max-w-none text-slate-700 leading-relaxed text-xs space-y-1.5"
                      dangerouslySetInnerHTML={{ __html: formatRichContent(internship.section3Content) }}
                    />
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <Link
                    href={`/internship/${internship.slug}/apply`}
                    className="w-full inline-flex items-center justify-center px-4 py-3.5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all group"
                  >
                    <span>Proceed to Application</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {internship.brochure && (
                    <a
                      href={internship.brochure}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow transition-all space-x-2"
                    >
                      <FileText className="w-4 h-4 text-red-400" />
                      <span>Download Syllabus Brochure (PDF)</span>
                    </a>
                  )}

                  <Link
                    href="/internship-list"
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                  >
                    &larr; View Other Internships
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Internships Section */}
          {relatedInternships.length > 0 && (
            <div className="mt-20 pt-12 border-t border-slate-200">
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">
                  More In This Domain
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Related Internship Opportunities
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedInternships.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/internship/${rel.slug}`}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#0B3D91]">
                        {rel.duration} &bull; {rel.mode}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors line-clamp-2">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2">
                        {rel.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0B3D91]">
                      <span>View Program Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

