'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock
} from 'lucide-react';
import type { SiteSettingsData, ServiceData } from '@/lib/types';

interface FooterProps {
  settings?: SiteSettingsData;
  services?: ServiceData[];
}

export default function Footer({ settings, services: propServices }: FooterProps) {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Do not render public footer on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const services =
    propServices !== undefined
      ? propServices.slice(0, 8).map((s) => ({ title: s.title, href: `/services/${s.slug}` }))
      : [
          { title: "Node JS Development", href: "/services/node-js-development" },
          { title: "React JS Development", href: "/services/react-js-development" },
          { title: "Laravel Development", href: "/services/laravel-development" },
          { title: "Flutter App Development", href: "/services/flutter-app-development" },
          { title: "Android App Development", href: "/services/android-app-development" },
          { title: "Custom Development", href: "/services/custom-development" },
          { title: "SEO Services", href: "/services/seo-services" },
          { title: "Website Maintenance Development", href: "/services/website-maintenance-development" },
        ];

  const quickLinks = [
    { title: "About Our Company", href: "/about" },
    { title: "CEO & Leadership", href: "/company/ceo" },
    { title: "Our Products & Solutions", href: "/products" },
    { title: "Delivered Portfolio Projects", href: "/portfolio" },
    { title: "Career & Open Positions", href: "/careers" },
    { title: "Internship Programs", href: "/internship-list" },
    { title: "IT Training in Ahmedabad", href: "/training" },
    { title: "Professional Courses", href: "/training/courses" },
    { title: "Client Testimonials", href: "/testimonials" },
    { title: "Thought Leadership & Blogs", href: "/blog" },
    { title: "Contact Headquarters", href: "/contact" },
    { title: "Get a Free Project Quote", href: "/get-a-quote" },
  ];

  const hireRoles = [
    { title: "Hire PHP / Laravel Developer", href: "/hire/php-laravel-developer" },
    { title: "Hire Graphic Designer", href: "/hire/graphic-designer" },
    { title: "Hire Content Writer", href: "/hire/content-writer" },
    { title: "Hire Social Media Manager", href: "/hire/social-media-manager" },
    { title: "Hire Business Development", href: "/hire/business-development-executive" },
  ];

  return (
    <footer className="bg-[#0B1528] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Column 1: Company Profile (Span 4) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white inline-block p-2 rounded-xl shadow-xs">
              <div className="relative h-10 w-44">
                <Image
                  src={(settings as any)?.footerLogo || settings?.logoUrl || "/images/logo.png"}
                  alt={(settings as any)?.companyName || "Aarnik Technology"}
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {settings?.footerText ||
                "Aarnik Technology is a premier IT consulting and software engineering firm based in Ahmedabad, Gujarat. We architect resilient web, mobile, custom software, and digital marketing systems that empower business growth."}
            </p>

            {/* Direct Contact Pills */}
            <div className="space-y-2.5 pt-2 text-xs">
              <a
                href={`tel:${settings?.primaryPhone?.replace(/\s+/g, '') || '+919586248516'}`}
                className="flex items-center space-x-2.5 text-slate-300 hover:text-[#EF4444] transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-[#EF4444] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>{settings?.primaryPhone || "+91 95862 48516"}</span>
              </a>

              <a
                href={`mailto:${settings?.email || 'info@aarniktechnology.com'}`}
                className="flex items-center space-x-2.5 text-slate-300 hover:text-[#EF4444] transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-[#EF4444] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>{settings?.email || "info@aarniktechnology.com"}</span>
              </a>

              <div className="flex items-start space-x-2.5 text-slate-400">
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="leading-relaxed">
                  {settings?.address || "K8 Shree Krishna Center, Navrangpura, Ahmedabad, Gujarat 380009"}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Enterprise Services (Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#0B3D91] pl-2.5">
              Services
            </h3>
            <ul className="space-y-2 text-xs">
              {services.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors inline-flex items-center group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-[#EF4444] mr-1.5 transition-transform group-hover:translate-x-0.5" />
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation (Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#EF4444] pl-2.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors inline-flex items-center group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-[#0B3D91] mr-1.5 transition-transform group-hover:translate-x-0.5" />
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Dedicated Hiring & Social Connect (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-emerald-500 pl-2.5">
              Hire Resources
            </h3>
            <ul className="space-y-2 text-xs">
              {hireRoles.map((role) => (
                <li key={role.title}>
                  <Link
                    href={role.href}
                    className="text-slate-400 hover:text-white transition-colors inline-flex items-center group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-emerald-400 mr-1.5 transition-transform group-hover:translate-x-0.5" />
                    <span className="truncate">{role.title.replace('Hire ', '')}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-slate-800">
              <span className="text-xs font-bold text-white block mb-2">Connect With Us</span>
              <div className="flex items-center space-x-2 text-slate-400">
                <a
                  href={settings?.linkedinUrl || "https://linkedin.com/company/aarnik-technology"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={settings?.twitterUrl || "https://twitter.com/aarniktech"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={settings?.facebookUrl || "https://facebook.com/aarniktechnology"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={settings?.instagramUrl || "https://instagram.com/aarniktechnology"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <div>
            Copyright &copy; {currentYear}{' '}
            <span className="text-slate-300 font-semibold">{(settings as any)?.companyName || 'Aarnik Technology'}</span>. All Rights Reserved.
          </div>

          <div className="flex items-center space-x-4 text-slate-400">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>&bull;</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
