import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, User, ArrowLeft, Share2, Sparkles, ArrowRight } from 'lucide-react';
import { getBlogPostBySlug, getBlogPosts } from '@/lib/db';
import { buildPublicUrl } from '@/lib/seo-slug';
import { resolveSlugRedirect } from '@/lib/slug-history';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface BlogPostDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostDetailPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post || !post.isPublished) {
    return { title: 'Post Not Found - Aarnik Technology Blog' };
  }

  return {
    title: `${post.title} - Aarnik Technology Blog`,
    description: post.excerpt,
    alternates: {
      canonical: buildPublicUrl(`/blog/${post.slug}`),
    },
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostDetailPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    const targetSlug = await resolveSlugRedirect('blog', slug);
    if (targetSlug) {
      const targetPost = await getBlogPostBySlug(targetSlug);
      if (targetPost && targetPost.isPublished) {
        permanentRedirect(`/blog/${targetPost.slug}`);
      }
    }
    notFound();
  }

  if (!post.isPublished) {
    notFound();
  }

  const allPosts = await getBlogPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="bg-white">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-14 lg:py-20 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to All Articles
          </Link>

          <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ml-3">
            <span>{post.category.name}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-slate-600 pt-4 border-t border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0B3D91] flex items-center justify-center font-bold">
                {post.authorName.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-slate-900">{post.authorName}</div>
                <div className="text-xs text-slate-500">{post.authorRole}</div>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs text-slate-500">
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1 text-[#0B3D91]" />
                {post.publishedAt}
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1 text-slate-400" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Blog Post Body */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Image */}
          <div className="relative h-80 sm:h-[460px] w-full rounded-3xl overflow-hidden shadow-xl mb-12 border border-slate-200">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Markdown / Content Body */}
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-6 text-base sm:text-lg">
            {post.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('# ')) {
                return (
                  <h1 key={index} className="text-3xl font-bold text-slate-900 mt-8 mb-4">
                    {paragraph.replace('# ', '')}
                  </h1>
                );
              }
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-bold text-[#0B3D91] mt-8 mb-3">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-xl font-bold text-slate-800 mt-6 mb-2">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('- ')) {
                const items = paragraph.split('\n- ');
                return (
                  <ul key={index} className="list-disc pl-6 space-y-2 text-slate-700">
                    {items.map((item, i) => (
                      <li key={i}>{item.replace(/^- /, '')}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Social Share & Author Card */}
          <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <Share2 className="w-4 h-4 text-[#EF4444]" />
              <span className="font-semibold">Share this engineering article</span>
            </div>
            <div className="flex space-x-2">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0B3D91] hover:text-white text-xs font-semibold text-slate-700 transition-colors"
              >
                Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://aarniktechnology.com/blog/' + post.slug)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0B3D91] hover:text-white text-xs font-semibold text-slate-700 transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 pt-12 border-t border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">
                Recommended Articles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:shadow-lg transition-all group block"
                  >
                    <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider">
                      {rel.category.name}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mt-2">
                      {rel.title}
                    </h4>
                    <div className="mt-4 flex items-center text-xs font-bold text-[#0B3D91]">
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}

