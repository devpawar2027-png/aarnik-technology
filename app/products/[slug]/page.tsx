import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { buildPublicUrl } from '@/lib/seo-slug';
import { resolveSlugRedirect } from '@/lib/slug-history';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Server,
  Database,
  Lock,
} from 'lucide-react';
import { getProductBySlug, getProducts } from '@/lib/db';
import QuoteForm from '@/components/forms/QuoteForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || !product.isPublished) {
    return { title: 'Product Not Found - Aarnik Technology' };
  }

  return {
    title: `${product.name} - ${product.tagline} | Aarnik Technology`,
    description: product.shortDescription,
    alternates: {
      canonical: buildPublicUrl(`/products/${product.slug}`),
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    const targetSlug = await resolveSlugRedirect('product', slug);
    if (targetSlug) {
      const targetProduct = await getProductBySlug(targetSlug);
      if (targetProduct && targetProduct.isPublished) {
        permanentRedirect(`/products/${targetProduct.slug}`);
      }
    }
    notFound();
  }

  if (!product.isPublished) {
    notFound();
  }

  const allProducts = await getProducts();
  const otherProducts = allProducts.filter((p) => p.slug !== product.slug);

  return (
    <div className="bg-white">
      {/* Top Breadcrumb & Hero */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-14 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Products Catalog
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Header Left Text */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>{product.category}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                {product.name}
              </h1>
              <p className="text-lg font-semibold text-[#0B3D91]">
                {product.tagline}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {product.shortDescription}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href="#demo-form"
                  className="bg-[#0B3D91] hover:bg-[#082b68] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Schedule Interactive Demo
                </a>
                {product.demoUrl && (
                  <a
                    href={product.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl border border-slate-300 transition-colors"
                  >
                    <span>Launch Sandbox Demo</span>
                    <ExternalLink className="w-4 h-4 text-slate-600" />
                  </a>
                )}
              </div>
            </div>

            {/* Product Image Preview */}
            <div className="lg:col-span-5 relative h-[340px] sm:h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Platform Status</span>
                  <span className="text-xs font-bold text-emerald-600 flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Production Stable &amp; Live</span>
                  </span>
                </div>
                <span className="text-xs font-bold text-[#0B3D91] bg-blue-50 px-2.5 py-1 rounded-md">
                  V2.4 Architecture
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details & Architecture Matrix */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Comprehensive Capabilities */}
            <div className="lg:col-span-7 space-y-12">
              {/* Product Deep Dive */}
              <div>
                <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider">
                  Deep Architectural Overview
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-4">
                  Engineered for High Throughput and Compliance
                </h2>
                <div className="prose prose-slate max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-4">
                  <p>{product.fullDescription}</p>
                </div>
              </div>

              {/* Comprehensive Features List */}
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0B3D91] flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Core Functional Modules
                    </h3>
                    <p className="text-xs text-slate-500">
                      Enterprise capabilities tested across high-concurrency workloads
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.features.map((feature, i) => (
                    <div
                      key={i}
                      className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-start space-x-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-slate-800">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack Grid */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Cpu className="w-5 h-5 text-[#0B3D91]" />
                  <span>Engineered With Battle-Tested Technologies</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Built using contemporary web frameworks, asynchronous message queues, and high-performance databases.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {product.technologies.map((tech) => (
                    <div
                      key={tech}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-center font-bold text-xs text-slate-800 hover:border-blue-300 transition-colors"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Demo Request Form */}
            <div className="lg:col-span-5" id="demo-form">
              <div className="sticky top-28 bg-white rounded-3xl p-8 border border-slate-200 shadow-2xl space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-1.5 bg-red-50 text-[#EF4444] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3 h-3" />
                    <span>Free Evaluation</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Request a Personalized Demo
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    See {product.name} in action with our senior solutions engineers.
                  </p>
                </div>

                <QuoteForm initialService={`Product Demo: ${product.name}`} />

                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Zero commitment, 100% confidential NDA</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span>Turnaround within 24 business hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Products Section */}
      {otherProducts.length > 0 && (
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Explore Other Enterprise Platforms
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pre-built systems engineered to accelerate your time to market
                </p>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] inline-flex items-center"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherProducts.slice(0, 3).map((prod) => (
                <Link
                  key={prod.slug}
                  href={`/products/${prod.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all p-5 space-y-3"
                >
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-100">
                    <Image
                      src={prod.image}
                      alt={prod.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#EF4444]">
                      {prod.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#0B3D91] transition-colors">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {prod.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

