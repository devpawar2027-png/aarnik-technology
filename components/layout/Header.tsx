'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  ArrowRight,
  Globe,
  Smartphone,
  TrendingUp,
} from 'lucide-react';

export default function Header({ settings }: { settings?: any } = {}) {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({
    company: false,
    services: false,
    career: false,
  });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Isolate Admin panel - do not render public Header on /admin routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const toggleMobileGroup = (group: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-xs transition-all duration-200">
      {/* 1. Top Contact & Information Bar */}
      <div className="bg-[#0B1528] text-slate-300 text-xs py-1.5 border-b border-slate-800/80 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a
              href={`tel:${settings?.primaryPhone || '+919586248516'}`}
              className="flex items-center space-x-2 text-slate-300 hover:text-[#EF4444] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#EF4444]" />
              <span className="font-semibold">{settings?.primaryPhone || '+91 95862 48516'}</span>
            </a>
            <a
              href={`mailto:${settings?.email || 'info@aarniktechnology.com'}`}
              className="flex items-center space-x-2 text-slate-300 hover:text-[#EF4444] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>{settings?.email || 'info@aarniktechnology.com'}</span>
            </a>
            <div className="flex items-center space-x-2 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
              <span className="truncate max-w-xs">{settings?.address || 'Navrangpura, Ahmedabad, Gujarat 380009'}</span>
            </div>
          </div>

          <div className="flex items-center space-x-5">
            <div className="flex items-center space-x-3 text-slate-400">
              {settings?.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              )}
              {settings?.twitterUrl && (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              )}
              {settings?.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
              )}
              {settings?.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <Link
              href="/get-a-quote"
              className="text-[11px] font-bold text-[#EF4444] hover:text-white transition-colors pl-3 border-l border-slate-700"
            >
              Get Free Quote &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-200 ${isScrolled ? 'py-2' : 'py-2.5 sm:py-3'}`}>
        <div className="flex items-center justify-between">
          {/* Logo on the Left */}
          <Link href="/" className="flex items-center space-x-2 shrink-0 group">
            <div className="relative h-10 w-40 sm:h-11 sm:w-44 transition-transform group-hover:scale-[1.01]">
              <Image
                src={settings?.logoUrl || settings?.headerLogo || "/images/logo.png"}
                alt={settings?.companyName || "Aarnik Technology"}
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links Aligned Horizontally in the Center (Exact Match to Screenshot) */}
          <nav className="hidden lg:flex items-center space-x-3 xl:space-x-5 text-xs lg:text-[12.5px] xl:text-[13.5px] font-bold uppercase tracking-wider text-slate-800">
            {/* HOME */}
            <Link
              href="/"
              className={`px-1.5 py-1 transition-colors ${
                pathname === '/' ? 'text-[#0B3D91]' : 'hover:text-[#0B3D91]'
              }`}
            >
              HOME
            </Link>

            {/* COMPANY ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('company')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className={`inline-flex items-center px-1.5 py-1 transition-colors cursor-pointer uppercase font-bold tracking-wider ${
                  pathname.startsWith('/about') || pathname.startsWith('/company') || pathname.startsWith('/ceo') || pathname.startsWith('/clients') || pathname.startsWith('/our-clients') || pathname.startsWith('/testimonials') || pathname.startsWith('/technologies') || pathname.startsWith('/tool-technologies') || pathname.startsWith('/infrastructure') || pathname.startsWith('/engagement-model') || pathname.startsWith('/team') || pathname.startsWith('/life-at-aarnik-technology') || pathname.startsWith('/our-apps')
                    ? 'text-[#0B3D91]'
                    : 'hover:text-[#0B3D91]'
                }`}
              >
                <span>COMPANY</span>
                <ChevronDown className="ml-1 w-3.5 h-3.5 text-slate-600 stroke-[2.5]" />
              </button>

              {activeDropdown === 'company' && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-md shadow-xl border border-slate-200/90 py-1 overflow-hidden normal-case tracking-normal">
                    <Link
                      href="/about"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      About Us
                    </Link>
                    <Link
                      href="/ceo"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      CEO
                    </Link>
                    <Link
                      href="/infrastructure"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Infrastructure
                    </Link>
                    <Link
                      href="/engagement-model"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Engagement Model
                    </Link>
                    <Link
                      href="/our-clients"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Our Clients
                    </Link>
                    <Link
                      href="/tool-technologies"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Tools &amp; Technology
                    </Link>
                    <Link
                      href="/testimonials"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Testimonials
                    </Link>
                    <Link
                      href="/team"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Team
                    </Link>
                    <Link
                      href="/life-at-aarnik-technology"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Life at Company
                    </Link>
                    <Link
                      href="/our-apps"
                      className="block px-4 py-2 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Our Apps
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* SERVICES ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/services"
                className={`inline-flex items-center px-1.5 py-1 transition-colors uppercase font-bold tracking-wider ${
                  pathname.startsWith('/services') ? 'text-[#0B3D91]' : 'hover:text-[#0B3D91]'
                }`}
              >
                <span>SERVICES</span>
                <ChevronDown className="ml-1 w-3.5 h-3.5 text-slate-600 stroke-[2.5]" />
              </Link>

              {activeDropdown === 'services' && (
                <div className="absolute -left-20 top-full pt-2 w-[720px] z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-md shadow-2xl border border-slate-200/90 p-5 overflow-hidden normal-case tracking-normal">
                    <div className="grid grid-cols-3 gap-6">
                      {/* WEB Column */}
                      <div className="space-y-2.5">
                        <div className="flex items-center space-x-1.5 text-xs font-bold text-[#0B3D91] uppercase tracking-wider pb-1 border-b border-blue-100">
                          <Globe className="w-3.5 h-3.5 text-[#0B3D91]" />
                          <span>Web Development</span>
                        </div>
                        <ul className="space-y-1 text-xs">
                          <li>
                            <Link href="/services/nodejs-development" className="block py-1 px-1.5 rounded hover:bg-blue-50 hover:text-[#0B3D91] font-medium text-slate-700">
                              Node.js Development
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/angular-development" className="block py-1 px-1.5 rounded hover:bg-blue-50 hover:text-[#0B3D91] font-medium text-slate-700">
                              Angular Development
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/reactjs-development" className="block py-1 px-1.5 rounded hover:bg-blue-50 hover:text-[#0B3D91] font-medium text-slate-700">
                              React.js Development
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/laravel-development" className="block py-1 px-1.5 rounded hover:bg-blue-50 hover:text-[#0B3D91] font-medium text-slate-700">
                              Laravel Development
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/python-development" className="block py-1 px-1.5 rounded hover:bg-blue-50 hover:text-[#0B3D91] font-medium text-slate-700">
                              Python Development
                            </Link>
                          </li>
                        </ul>
                      </div>

                      {/* MOBILE Column */}
                      <div className="space-y-2.5">
                        <div className="flex items-center space-x-1.5 text-xs font-bold text-[#EF4444] uppercase tracking-wider pb-1 border-b border-red-100">
                          <Smartphone className="w-3.5 h-3.5 text-[#EF4444]" />
                          <span>Mobile Apps</span>
                        </div>
                        <ul className="space-y-1 text-xs">
                          <li>
                            <Link href="/services/flutter-app-development" className="block py-1 px-1.5 rounded hover:bg-red-50 hover:text-[#EF4444] font-medium text-slate-700">
                              Flutter App Development
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/android-app-development" className="block py-1 px-1.5 rounded hover:bg-red-50 hover:text-[#EF4444] font-medium text-slate-700">
                              Android App Development
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/ios-app-development" className="block py-1 px-1.5 rounded hover:bg-red-50 hover:text-[#EF4444] font-medium text-slate-700">
                              iOS App Development
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/mobile-app-development" className="block py-1 px-1.5 rounded hover:bg-red-50 hover:text-[#EF4444] font-medium text-slate-700">
                              Cross-Platform Mobile
                            </Link>
                          </li>
                        </ul>
                      </div>

                      {/* MARKETING & SOFTWARE Column */}
                      <div className="space-y-2.5">
                        <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider pb-1 border-b border-emerald-100">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Marketing &amp; Cloud</span>
                        </div>
                        <ul className="space-y-1 text-xs">
                          <li>
                            <Link href="/services/seo-services" className="block py-1 px-1.5 rounded hover:bg-emerald-50 hover:text-emerald-700 font-medium text-slate-700">
                              SEO Services
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/social-media-marketing" className="block py-1 px-1.5 rounded hover:bg-emerald-50 hover:text-emerald-700 font-medium text-slate-700">
                              Social Media Marketing
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/custom-software-development" className="block py-1 px-1.5 rounded hover:bg-emerald-50 hover:text-emerald-700 font-medium text-slate-700">
                              Custom ERP / CRM Systems
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/website-maintenance" className="block py-1 px-1.5 rounded hover:bg-emerald-50 hover:text-emerald-700 font-medium text-slate-700">
                              Website Maintenance &amp; SLA
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* Bottom Strip */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">Need a tailored software solution?</span>
                      <Link
                        href="/services"
                        className="font-bold text-[#0B3D91] hover:text-[#EF4444] inline-flex items-center"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* PRODUCTS */}
            <Link
              href="/products"
              className={`px-1.5 py-1 transition-colors uppercase font-bold tracking-wider ${
                pathname.startsWith('/products') ? 'text-[#0B3D91]' : 'hover:text-[#0B3D91]'
              }`}
            >
              PRODUCTS
            </Link>

            {/* PORTFOLIO */}
            <Link
              href="/portfolio"
              className={`px-1.5 py-1 transition-colors uppercase font-bold tracking-wider ${
                pathname.startsWith('/portfolio') ? 'text-[#0B3D91]' : 'hover:text-[#0B3D91]'
              }`}
            >
              PORTFOLIO
            </Link>

            {/* CAREER ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('career')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className={`inline-flex items-center px-1.5 py-1 transition-colors cursor-pointer uppercase font-bold tracking-wider ${
                  pathname.startsWith('/careers') || pathname.startsWith('/internship')
                    ? 'text-[#0B3D91]'
                    : 'hover:text-[#0B3D91]'
                }`}
              >
                <span>CAREER</span>
                <ChevronDown className="ml-1 w-3.5 h-3.5 text-slate-600 stroke-[2.5]" />
              </button>

              {activeDropdown === 'career' && (
                <div className="absolute left-0 top-full pt-2 w-52 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-md shadow-xl border border-slate-200/90 py-1 overflow-hidden normal-case tracking-normal">
                    <Link
                      href="/careers"
                      className="block px-4 py-2.5 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Hiring
                    </Link>
                    <Link
                      href="/careers#apply"
                      className="block px-4 py-2.5 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Apply For Job
                    </Link>
                    <Link
                      href="/internship-list"
                      className="block px-4 py-2.5 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Internship
                    </Link>
                    <Link
                      href="/internship-list"
                      className="block px-4 py-2.5 text-xs sm:text-[13px] font-medium text-slate-700 hover:text-[#0B3D91] hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 transition-colors text-left"
                    >
                      Apply For Internship
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* BLOGS */}
            <Link
              href="/blog"
              className={`px-1.5 py-1 transition-colors uppercase font-bold tracking-wider ${
                pathname.startsWith('/blog') ? 'text-[#0B3D91]' : 'hover:text-[#0B3D91]'
              }`}
            >
              BLOGS
            </Link>

            {/* CONTACT */}
            <Link
              href="/contact"
              className={`px-1.5 py-1 transition-colors uppercase font-bold tracking-wider ${
                pathname === '/contact' ? 'text-[#0B3D91]' : 'hover:text-[#0B3D91]'
              }`}
            >
              CONTACT
            </Link>
          </nav>

          {/* Right-Aligned Buttons (Exact Match to Screenshot: Red Internship & Navy Training) */}
          <div className="hidden lg:flex items-center space-x-2">
            {/* Internship Button (Red with Dark Border) */}
            <Link
              href="/internship-in-ahmedabad"
              className="inline-flex items-center justify-center px-4 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-[13.5px] font-bold text-white bg-[#E31C25] hover:bg-[#c9141c] rounded-[2px] border border-black shadow-xs transition-colors cursor-pointer"
            >
              <span>Internship</span>
            </Link>

            {/* Training Button (Dark Navy with Dark Border) */}
            <Link
              href="/training"
              className="inline-flex items-center justify-center px-4 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-[13.5px] font-bold text-white bg-[#1E3A8A] hover:bg-[#152a65] rounded-[2px] border border-black shadow-xs transition-colors cursor-pointer"
            >
              <span>Training</span>
            </Link>
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-[#0B3D91] hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] sm:top-[68px] bottom-0 bg-black/50 z-40">
          <div className="bg-white w-full max-h-full overflow-y-auto p-5 space-y-3 shadow-2xl border-t border-slate-100">
            {/* Mobile Action Buttons at Top of Drawer */}
            <div className="grid grid-cols-2 gap-2.5 pb-3 border-b border-slate-100">
              <Link
                href="/internship-in-ahmedabad"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 rounded-[2px] bg-[#E31C25] text-white text-center text-xs font-bold shadow-xs border border-black block"
              >
                Internship
              </Link>
              <Link
                href="/training"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 rounded-[2px] bg-[#1E3A8A] text-white text-center text-xs font-bold shadow-xs border border-black block"
              >
                Training
              </Link>
            </div>

            {/* HOME */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
            >
              HOME
            </Link>

            {/* COMPANY Mobile Accordion */}
            <div className="border-b border-slate-100 pb-2">
              <button
                type="button"
                onClick={() => toggleMobileGroup('company')}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-[#0B3D91]"
              >
                <span>COMPANY</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.company ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpanded.company && (
                <div className="pl-5 pr-2 py-1 space-y-1 text-xs text-slate-600 normal-case tracking-normal">
                  <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">About Us</Link>
                  <Link href="/ceo" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">CEO</Link>
                  <Link href="/infrastructure" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Infrastructure</Link>
                  <Link href="/engagement-model" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Engagement Model</Link>
                  <Link href="/our-clients" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Our Clients</Link>
                  <Link href="/tool-technologies" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Tools &amp; Technology</Link>
                  <Link href="/testimonials" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Testimonials</Link>
                  <Link href="/team" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Team</Link>
                  <Link href="/life-at-aarnik-technology" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Life at Company</Link>
                  <Link href="/our-apps" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Our Apps</Link>
                </div>
              )}
            </div>

            {/* SERVICES Mobile Accordion */}
            <div className="border-b border-slate-100 pb-2">
              <button
                type="button"
                onClick={() => toggleMobileGroup('services')}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-[#0B3D91]"
              >
                <span>SERVICES</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.services ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpanded.services && (
                <div className="pl-5 pr-2 py-1 space-y-1 text-xs text-slate-600 normal-case tracking-normal">
                  <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-bold text-[#0B3D91]">All Services</Link>
                  <Link href="/services/nodejs-development" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Node.js Development</Link>
                  <Link href="/services/reactjs-development" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">React.js Development</Link>
                  <Link href="/services/laravel-development" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Laravel Development</Link>
                  <Link href="/services/python-development" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Python Development</Link>
                  <Link href="/services/flutter-app-development" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Flutter App Development</Link>
                  <Link href="/services/seo-services" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">SEO Services</Link>
                </div>
              )}
            </div>

            {/* PRODUCTS */}
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
            >
              PRODUCTS
            </Link>

            {/* PORTFOLIO */}
            <Link
              href="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
            >
              PORTFOLIO
            </Link>

            {/* CAREER Mobile Accordion */}
            <div className="border-b border-slate-100 pb-2">
              <button
                type="button"
                onClick={() => toggleMobileGroup('career')}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-[#0B3D91]"
              >
                <span>CAREER</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.career ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpanded.career && (
                <div className="pl-5 pr-2 py-1 space-y-1 text-xs text-slate-600 normal-case tracking-normal">
                  <Link href="/careers" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Hiring</Link>
                  <Link href="/careers#apply" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Apply For Job</Link>
                  <Link href="/internship-list" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Internship</Link>
                  <Link href="/internship-list" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#0B3D91]">Apply For Internship</Link>
                </div>
              )}
            </div>

            {/* BLOGS */}
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
            >
              BLOGS
            </Link>

            {/* CONTACT */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
            >
              CONTACT
            </Link>

            {/* Additional Contact Pill */}
            <div className="pt-2">
              <Link
                href="/get-a-quote"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-lg border border-[#0B3D91] text-[#0B3D91] text-center text-xs font-bold block"
              >
                Get Free Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
