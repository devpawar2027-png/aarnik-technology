import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { buildPublicUrl } from '@/lib/seo-slug';
import { resolveSlugRedirect } from '@/lib/slug-history';
import {
  ExternalLink,
  Calendar,
  Layers,
  ArrowRight,
  ShieldCheck,
  Building,
  Sparkles
} from 'lucide-react';
import { getProjectBySlug, getProjects } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found - Aarnik Technology' };
  }

  return {
    title: `${project.title} - Aarnik Technology Portfolio`,
    description: project.shortDescription,
    alternates: {
      canonical: buildPublicUrl(`/portfolio/${project.slug}`),
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    const targetSlug = await resolveSlugRedirect('portfolio', slug);
    if (targetSlug) {
      const targetProject = await getProjectBySlug(targetSlug);
      if (targetProject) {
        permanentRedirect(`/portfolio/${targetProject.slug}`);
      }
    }
    notFound();
  }

  const allProjects = await getProjects();
  const otherProjects = allProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              href="/portfolio"
              className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] mb-4"
            >
              &larr; Back to Portfolio
            </Link>
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ml-3">
              <span>{project.category.name}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              {project.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Image & Description */}
            <div className="lg:col-span-8 space-y-10">
              <div className="relative h-80 sm:h-[460px] w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Case Study Details */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  Project Challenge & Architectural Implementation
                </h2>
                <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">
                  {project.fullDescription}
                </p>
              </div>

              {/* Technologies Breakdown */}
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                  <Layers className="w-5 h-5 text-[#0B3D91] mr-2" />
                  Technologies & Frameworks Utilized
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[#0B3D91] text-xs font-semibold shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Meta Column */}
            <div className="lg:col-span-4 space-y-8">
              {/* Project Metadata Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                  Project Specifications
                </h3>

                {project.clientName && (
                  <div>
                    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                      Client
                    </div>
                    <div className="text-sm font-bold text-slate-800 mt-1 flex items-center">
                      <Building className="w-4 h-4 text-[#EF4444] mr-1.5 shrink-0" />
                      {project.clientName}
                    </div>
                  </div>
                )}

                <div>
                  <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                    Category
                  </div>
                  <div className="text-sm font-bold text-slate-800 mt-1">
                    {project.category.name}
                  </div>
                </div>

                {project.duration && (
                  <div>
                    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                      Duration
                    </div>
                    <div className="text-sm font-bold text-slate-800 mt-1 flex items-center">
                      <Calendar className="w-4 h-4 text-[#0B3D91] mr-1.5 shrink-0" />
                      {project.duration}
                    </div>
                  </div>
                )}

                {project.liveUrl && (
                  <div className="pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center px-4 py-3 bg-[#EF4444] hover:bg-[#DC2626] text-white text-sm font-bold rounded-xl shadow-sm transition-all"
                    >
                      <span>Visit Live Website / App</span>
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </div>
                )}
              </div>

              {/* Consultation Card */}
              <div className="bg-gradient-to-br from-[#0B3D91] to-[#082965] rounded-2xl p-6 text-white space-y-4 shadow-lg">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-300" />
                </div>
                <h4 className="text-lg font-bold">Want Similar Results?</h4>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Discuss your business requirements with our solution engineers and receive an actionable architecture plan.
                </p>
                <Link
                  href="/get-a-quote"
                  className="block w-full py-2.5 text-center bg-white hover:bg-slate-100 text-[#0B3D91] font-bold text-xs rounded-xl transition-colors"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>

          {/* More Projects Section */}
          {otherProjects.length > 0 && (
            <div className="mt-20 pt-12 border-t border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">
                More Case Studies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/portfolio/${p.slug}`}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col sm:flex-row"
                  >
                    <div className="relative h-48 sm:h-auto sm:w-48 bg-slate-100 shrink-0">
                      <Image
                        src={p.thumbnail}
                        alt={p.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-semibold text-[#EF4444]">
                          {p.category.name}
                        </span>
                        <h4 className="text-base font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mt-1">
                          {p.title}
                        </h4>
                      </div>
                      <div className="mt-4 flex items-center text-xs font-bold text-[#0B3D91]">
                        <span>View Project</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                      </div>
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

