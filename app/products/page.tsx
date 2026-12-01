import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  ExternalLink,
} from 'lucide-react';
import { getProducts } from '@/lib/db';

export const metadata = {
  title: 'Enterprise Software Products & SaaS Platforms - Aarnik Technology',
  description:
    'Explore ready-to-deploy, battle-tested software products developed by Aarnik Technology: ERP suites, CRM automation, IoT fleet telematics, and LMS portals.',
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>Proprietary Enterprise Software Suites</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Scalable Digital <span className="text-[#0B3D91]">Products & Platforms</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Engineered with high concurrency, strict security protocols, and modular APIs.
            Ready for white-labeling, custom enterprise integrations, or SaaS deployment.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center space-x-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Modular Architecture</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 text-[#0B3D91]" />
              <span>Enterprise Grade Security</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Multi-Tenant Ready</span>
            </span>
          </div>
        </div>
      </section>

      {/* Product Grid Showcase */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {products.map((product, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={product.slug}
                  id={product.slug}
                  className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden hover:border-blue-200 transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
                    {/* Visual Media Column */}
                    <div
                      className={`lg:col-span-6 relative h-[320px] sm:h-[400px] lg:h-full min-h-[380px] bg-slate-100 overflow-hidden ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                        <span className="bg-[#0B3D91]/90 backdrop-blur-xs text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-blue-400/30">
                          {product.category}
                        </span>
                        {product.demoUrl && (
                          <span className="text-xs bg-black/50 backdrop-blur-xs px-3 py-1 rounded-full text-slate-200 flex items-center space-x-1">
                            <span>Live Demo Ready</span>
                            <ExternalLink className="w-3 h-3 text-emerald-400" />
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content Details Column */}
                    <div
                      className={`lg:col-span-6 p-8 sm:p-12 space-y-6 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider">
                          {product.category}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                          {product.name}
                        </h2>
                        <p className="text-sm font-semibold text-[#0B3D91] mt-1">
                          {product.tagline}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {product.shortDescription}
                      </p>

                      {/* Feature Highlights */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                          Key Capabilities:
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                          {product.features.slice(0, 4).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start space-x-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies Stack */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Built With:
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {product.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action CTAs */}
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center space-x-2 bg-[#0B3D91] hover:bg-[#082b68] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md transition-all group"
                        >
                          <span>Explore Product Details</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <Link
                          href={`/get-a-quote?service=${encodeURIComponent(product.name)}`}
                          className="inline-flex items-center space-x-1.5 bg-red-50 hover:bg-red-100 text-[#EF4444] text-xs font-bold px-4 py-2.5 rounded-xl border border-red-200 transition-colors"
                        >
                          <span>Request Enterprise Demo</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-[#0B1528] via-[#0B3D91] to-[#0B1528] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Need a Tailored Custom SaaS Solution?
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Our engineering teams specialize in architecting ground-up web platforms, mobile ecosystems, and high-frequency backend APIs built to scale.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/get-a-quote"
              className="bg-[#EF4444] hover:bg-red-600 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Consult Our Software Architects
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors"
            >
              Contact Sales Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

