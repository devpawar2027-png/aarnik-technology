'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  Bell,
  ChevronDown,
  Globe,
  Settings,
  User,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Clock
} from 'lucide-react';
import AdminLogoutButton from './AdminLogoutButton';

interface AdminTopNavProps {
  onMobileMenuToggle: () => void;
}

export default function AdminTopNav({ onMobileMenuToggle }: AdminTopNavProps) {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Live formatted date
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const datePart = now.toLocaleDateString('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        weekday: 'short',
      });
      const timePart = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setTimeStr(`${datePart} • ${timePart}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Title and breadcrumb generator
  const getPageMeta = () => {
    if (pathname === '/admin') {
      return { title: 'Executive Overview & Dashboard', section: 'Dashboard' };
    }
    if (pathname.startsWith('/admin/services/new') || pathname.startsWith('/admin/services/create')) {
      return { title: 'Add New Service', section: 'Services' };
    }
    if (pathname.includes('/edit') && pathname.includes('services')) {
      return { title: 'Edit Enterprise Service', section: 'Services' };
    }
    if (pathname.startsWith('/admin/services')) {
      return { title: 'Services Management', section: 'Services' };
    }
    if (pathname.startsWith('/admin/service-categories')) {
      return { title: 'Service Categories', section: 'Services' };
    }
    if (pathname.startsWith('/admin/internships/new') || pathname.startsWith('/admin/internships/create')) {
      return { title: 'Add New Internship', section: 'Internship' };
    }
    if (pathname.includes('/edit') && pathname.includes('internships')) {
      return { title: 'Edit Internship Offering', section: 'Internship' };
    }
    if (pathname.startsWith('/admin/internships')) {
      return { title: 'Internship Management', section: 'Internship' };
    }
    if (pathname.startsWith('/admin/internship-categories')) {
      return { title: 'Internship Categories', section: 'Internship' };
    }
    if (pathname.startsWith('/admin/enquiries')) {
      return { title: 'Inquiry Management System', section: 'Inquiry' };
    }
    if (pathname.startsWith('/admin/products')) {
      return { title: 'Products & Platforms', section: 'Products' };
    }
    if (pathname.startsWith('/admin/portfolio')) {
      return { title: 'Portfolio & Case Studies', section: 'Portfolio' };
    }
    if (pathname.startsWith('/admin/blog')) {
      return { title: 'Blog & Articles', section: 'Blog' };
    }
    if (pathname.startsWith('/admin/hiring/positions')) {
      return { title: 'Position Management', section: 'Hiring' };
    }
    if (pathname.startsWith('/admin/hiring/applications')) {
      return { title: 'Candidate Applications', section: 'Hiring' };
    }
    if (pathname.startsWith('/admin/hiring') || pathname.startsWith('/admin/careers')) {
      return { title: 'Hiring Management', section: 'Hiring' };
    }
    if (pathname.startsWith('/admin/gallery')) {
      return { title: 'Gallery Media', section: 'Gallery' };
    }
    if (pathname.startsWith('/admin/slider')) {
      return { title: 'Banner Sliders', section: 'Slider' };
    }
    if (pathname.startsWith('/admin/our-apps')) {
      return { title: 'Published Apps', section: 'Our App' };
    }
    if (pathname.startsWith('/admin/upload-directory')) {
      return { title: 'Uploads Directory', section: 'Storage' };
    }
    if (pathname.startsWith('/admin/testimonials')) {
      return { title: 'Client Testimonials', section: 'Testimonial' };
    }
    if (pathname.startsWith('/admin/qr-code') || pathname.startsWith('/admin/qr-codes')) {
      return { title: 'QR Code Generator', section: 'QR Codes' };
    }
    if (pathname.startsWith('/admin/workshops') || pathname.startsWith('/admin/workshop')) {
      return { title: 'Technical Workshops', section: 'Workshop' };
    }
    if (pathname.startsWith('/admin/clients')) {
      return { title: 'Client Partnerships', section: 'Client' };
    }
    if (pathname.startsWith('/admin/pages') || pathname.startsWith('/admin/company-info') || pathname.startsWith('/admin/faqs') || pathname.startsWith('/admin/university') || pathname.startsWith('/admin/technologies')) {
      return { title: 'Pages Management', section: 'Pages' };
    }
    if (pathname.startsWith('/admin/settings')) {
      return { title: 'System Settings', section: 'Setting' };
    }
    if (pathname.startsWith('/admin/users') || pathname.startsWith('/admin/user-types')) {
      return { title: 'User Management', section: 'Role > Users' };
    }
    if (pathname.startsWith('/admin/locations')) {
      return { title: 'Geographic Locations', section: 'Role > Location' };
    }

    // Default formatting
    const segments = pathname.split('/').filter(Boolean);
    const lastSeg = segments[segments.length - 1] || 'Dashboard';
    const formatted = lastSeg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return { title: formatted, section: 'Admin' };
  };

  const meta = getPageMeta();

  return (
    <header className="bg-white border-b border-slate-200/90 h-16 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-20 shadow-xs">
      {/* Left: Mobile hamburger & breadcrumbs */}
      <div className="flex items-center space-x-3">
        <button
          type="button"
          onClick={onMobileMenuToggle}
          className="p-1.5 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          aria-label="Toggle mobile menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <span className="font-bold text-slate-800 text-sm tracking-tight hidden sm:inline-block">
          Aarnik Technology
        </span>
      </div>

      {/* Right: Live time, Login details, Quick View Site, Profile dropdown matching reference */}
      <div className="flex items-center space-x-3 sm:space-x-4 text-xs">
        {/* Live Date / Time & Login telemetry matching Screenshot 1 */}
        <div className="hidden xl:flex items-center space-x-3 text-slate-700 font-medium">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-semibold text-slate-800">{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} ({new Date().toLocaleDateString('en-GB', { weekday: 'short' })})</span>
          </div>

          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-mono text-slate-800">{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}</span>
          </div>

          <div className="text-slate-600">
            <span className="font-bold text-slate-800">Last Login :</span> Mittu Prajapati
          </div>

          <div className="text-slate-600">
            <span className="font-bold text-slate-800">Date & Time :</span> 27 Nov, 26 & 11:45 AM
          </div>

          <div className="text-slate-600 font-mono">
            <span className="font-bold text-slate-800">IP :</span> 49.36.119.254
          </div>
        </div>

        {/* View Public Live Site */}
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-xs transition-colors"
          title="Visit Public Website"
        >
          <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
          <span className="tracking-wide">LIVE</span>
        </Link>

        {/* Notifications */}
        <Link
          href="/admin/enquiries"
          className="p-1.5 text-slate-500 hover:text-slate-800 rounded hover:bg-slate-100 transition-colors relative"
          title="Inquiries & Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
        </Link>

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-1.5 p-1 rounded hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold text-xs">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="hidden sm:inline-block font-semibold text-xs text-slate-800">Mittu Prajapati</span>
            <ChevronDown className="w-3 h-3 text-slate-400 hidden sm:block" />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-3 border-b border-slate-100">
                <div className="text-xs font-bold text-slate-900">Mittu Prajapati</div>
                <div className="text-[11px] text-slate-500 truncate">admin@aarniktechnology.com</div>
                <div className="mt-1.5 inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-[#0B3D91]">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Full Administrative Access</span>
                </div>
              </div>

              <div className="p-1 space-y-0.5 text-xs text-slate-700">
                <Link
                  href="/admin/settings"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center space-x-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  <span>Website & Brand Settings</span>
                </Link>

                <Link
                  href="/admin/homepage"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center space-x-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <Globe className="w-4 h-4 text-slate-400" />
                  <span>Homepage CMS Editor</span>
                </Link>

                <Link
                  href="/admin/enquiries"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center space-x-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <Bell className="w-4 h-4 text-slate-400" />
                  <span>Inquiries & Quotes</span>
                </Link>

                <Link
                  href="/"
                  target="_blank"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center space-x-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                  <span>View Public Website</span>
                </Link>
              </div>

              <div className="p-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await fetch('/api/admin/logout', { method: 'POST' });
                      window.location.href = '/admin/login';
                    } catch (e) {
                      console.error(e);
                    }
                  }}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-red-500" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
