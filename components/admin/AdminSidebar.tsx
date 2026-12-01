'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  Gauge,
  Info,
  Wrench,
  Handshake,
  Globe,
  Briefcase,
  Rss,
  Users,
  Image as ImageIcon,
  Sliders,
  Smartphone,
  FolderUp,
  MessageSquareQuote,
  QrCode,
  ListChecks,
  Building2,
  FileText,
  Settings,
  User,
  MapPin,
  ChevronDown,
  ChevronRight,
  Circle,
  Search,
  ExternalLink,
  X
} from 'lucide-react';
import AdminLogoutButton from './AdminLogoutButton';

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

interface MenuItem {
  label: string;
  href?: string;
  icon?: React.ElementType;
  children?: { label: string; href: string }[];
}

interface MenuGroup {
  groupTitle?: string;
  items: MenuItem[];
}

const MENU_DATA: MenuGroup[] = [
  {
    items: [
      {
        label: 'Dashboard',
        href: '/admin',
        icon: Gauge,
      },
      {
        label: 'Inquiry',
        icon: Info,
        children: [
          { label: 'Inquiry', href: '/admin/enquiries' },
          { label: 'Internship Inquiry', href: '/admin/enquiries?type=internship' },
          { label: 'Service Inquiry', href: '/admin/enquiries?type=service' },
          { label: 'Free Quote Inquiry', href: '/admin/enquiries?type=quote' },
        ],
      },
      {
        label: 'Services',
        icon: Wrench,
        children: [
          { label: 'Category', href: '/admin/service-categories' },
          { label: 'Services', href: '/admin/services' },
        ],
      },
      {
        label: 'Internship',
        icon: Handshake,
        children: [
          { label: 'Category', href: '/admin/internship-categories' },
          { label: 'Internship', href: '/admin/internships' },
          { label: 'Landing Page', href: '/admin/internships/landing-page' },
        ],
      },
      {
        label: 'Products',
        href: '/admin/products',
        icon: Globe,
      },
      {
        label: 'Portfolio',
        icon: Briefcase,
        children: [
          { label: 'Category', href: '/admin/portfolio-categories' },
          { label: 'Portfolio', href: '/admin/portfolio' },
        ],
      },
      {
        label: 'Blog',
        icon: Rss,
        children: [
          { label: 'Category', href: '/admin/blog-categories' },
          { label: 'Blog', href: '/admin/blog' },
        ],
      },
      {
        label: 'Hiring',
        icon: Users,
        children: [
          { label: 'Position', href: '/admin/hiring/positions' },
          { label: 'View Application', href: '/admin/hiring/applications' },
        ],
      },
      {
        label: 'Gallery',
        icon: ImageIcon,
        children: [
          { label: 'Category', href: '/admin/gallery-categories' },
          { label: 'Gallery', href: '/admin/gallery' },
        ],
      },
      {
        label: 'Slider',
        href: '/admin/slider',
        icon: Sliders,
      },
      {
        label: 'Our App',
        href: '/admin/our-apps',
        icon: Smartphone,
      },
      {
        label: 'Uploads Directory',
        href: '/admin/upload-directory',
        icon: FolderUp,
      },
      {
        label: 'Testimonial',
        href: '/admin/testimonials',
        icon: MessageSquareQuote,
      },
      {
        label: 'QR Codes',
        href: '/admin/qr-code',
        icon: QrCode,
      },
      {
        label: 'Workshop',
        href: '/admin/workshops',
        icon: ListChecks,
      },
      {
        label: 'Client',
        href: '/admin/clients',
        icon: Building2,
      },
      {
        label: 'Pages',
        icon: FileText,
        children: [
          { label: 'About', href: '/admin/pages/about' },
          { label: 'CEO', href: '/admin/pages/ceo' },
          { label: 'Infrastructure', href: '/admin/pages/infrastructure' },
          { label: 'Engagement Model', href: '/admin/pages/engagement-model' },
          { label: 'Team', href: '/admin/pages/team' },
          { label: "FAQ's", href: '/admin/pages/faqs' },
          { label: 'University', href: '/admin/pages/university' },
          { label: 'Technology', href: '/admin/pages/technology' },
        ],
      },
      {
        label: 'Setting',
        icon: Settings,
        children: [
          { label: 'Project', href: '/admin/settings/project' },
          { label: 'Social Media', href: '/admin/settings/social-media' },
          { label: 'Counter', href: '/admin/settings/counter' },
          { label: 'Receive Mail', href: '/admin/settings/receive-mail' },
          { label: 'Meta & Banner', href: '/admin/settings/meta-banner' },
          { label: 'Project Scripts', href: '/admin/settings/project-scripts' },
          { label: 'SMTP Setting', href: '/admin/settings/smtp' },
          { label: 'Theme Color', href: '/admin/settings/theme-color' },
          { label: 'Database', href: '/admin/settings/database' },
          { label: 'Cronjobs', href: '/admin/settings/cronjobs' },
        ],
      },
    ],
  },
  {
    groupTitle: 'Role',
    items: [
      {
        label: 'Users',
        icon: User,
        children: [
          { label: 'User Type', href: '/admin/users/types' },
          { label: 'User', href: '/admin/users' },
          { label: 'Pages', href: '/admin/users/pages' },
        ],
      },
      {
        label: 'Location',
        icon: MapPin,
        children: [
          { label: 'Country', href: '/admin/locations/country' },
          { label: 'State', href: '/admin/locations/state' },
          { label: 'City', href: '/admin/locations/city' },
        ],
      },
    ],
  },
];

export default function AdminSidebar({ mobileOpen = false, onMobileClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Search filter query
  const [searchQuery, setSearchQuery] = useState('');

  // Track expanded state for menu groups
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Inquiry: true,
    Services: true,
    Internship: true,
  });

  // Automatically expand group containing active route
  useEffect(() => {
    MENU_DATA.forEach((group) => {
      group.items.forEach((item) => {
        if (item.children) {
          const hasActive = item.children.some((c) => {
            const [baseHref, queryString] = c.href.split('?');
            const pathMatches = pathname === baseHref || (baseHref !== '/admin' && pathname.startsWith(`${baseHref}/`));
            if (!pathMatches) return false;
            if (queryString) {
              const urlParams = new URLSearchParams(queryString);
              let matches = true;
              urlParams.forEach((val, key) => {
                if (searchParams.get(key) !== val) matches = false;
              });
              return matches;
            }
            return true;
          });
          if (hasActive) {
            setOpenGroups((prev) => ({ ...prev, [item.label]: true }));
          }
        }
      });
    });
  }, [pathname, searchParams]);

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isChildActive = (href: string) => {
    const [baseHref, queryString] = href.split('?');
    if (baseHref === '/admin') {
      return pathname === '/admin';
    }

    // Match exact base path or sub-routes
    const pathMatches =
      pathname === baseHref ||
      pathname.startsWith(`${baseHref}/`) ||
      // Also match aliases like /admin/company-info for /admin/pages/about
      (baseHref === '/admin/pages/about' && pathname === '/admin/company-info') ||
      (baseHref === '/admin/pages/faqs' && pathname === '/admin/faqs') ||
      (baseHref === '/admin/pages/university' && pathname === '/admin/university') ||
      (baseHref === '/admin/pages/technology' && pathname === '/admin/technologies') ||
      (baseHref === '/admin/settings/project' && pathname === '/admin/settings') ||
      (baseHref === '/admin/users/types' && pathname === '/admin/user-types');

    if (!pathMatches) return false;

    // Check specific query params (e.g. ?type=service)
    if (queryString) {
      const urlParams = new URLSearchParams(queryString);
      let matches = true;
      urlParams.forEach((val, key) => {
        if (searchParams.get(key) !== val) {
          matches = false;
        }
      });
      return matches;
    }

    // For base inquiry list without query string
    if (baseHref === '/admin/enquiries') {
      const currentType = searchParams.get('type');
      return !currentType || currentType === 'all';
    }

    return true;
  };

  const isItemActive = (href?: string) => {
    if (!href) return false;
    if (href === '/admin') {
      return pathname === '/admin';
    }
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      (href === '/admin/qr-code' && pathname.startsWith('/admin/qr-codes')) ||
      (href === '/admin/workshops' && pathname.startsWith('/admin/workshop'))
    );
  };

  // Filter menu items by search query
  const filteredMenuData = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return MENU_DATA;

    return MENU_DATA.map((group) => {
      const filteredItems = group.items
        .map((item) => {
          const parentMatches = item.label.toLowerCase().includes(query);

          if (item.children) {
            const matchingChildren = item.children.filter((c) =>
              c.label.toLowerCase().includes(query)
            );

            if (parentMatches) {
              return item; // Keep all children if parent matches
            }

            if (matchingChildren.length > 0) {
              return {
                ...item,
                children: matchingChildren,
              };
            }
            return null;
          }

          return parentMatches ? item : null;
        })
        .filter(Boolean) as MenuItem[];

      return {
        ...group,
        items: filteredItems,
      };
    }).filter((g) => g.items.length > 0);
  }, [searchQuery]);

  const content = (
    <aside className="w-60 bg-[#212529] text-[#c2c7d0] flex flex-col h-full shrink-0 border-r border-[#2d3238] select-none font-sans text-[13px]">
      {/* Brand Header */}
      <div className="px-4 py-3 border-b border-[#2d3238] flex items-center justify-between bg-[#1f2327]">
        <Link
          href="/admin"
          className="flex items-center space-x-2.5 hover:opacity-95 transition-opacity"
        >
          <img
            src="/images/logo.png"
            alt="Aarnik Technology"
            className="h-6 w-auto object-contain bg-white px-2 py-0.5 rounded shadow-sm"
          />
          <span className="font-bold text-white tracking-wide text-sm hidden sm:inline">
            Aarnik Tech
          </span>
        </Link>
        <span className="text-[9px] font-black tracking-widest uppercase bg-[#EF4444] text-white px-1.5 py-0.5 rounded shadow-xs">
          ADMIN
        </span>
        {mobileOpen && (
          <button
            type="button"
            onClick={onMobileClose}
            className="md:hidden text-slate-400 hover:text-white p-1 ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Search Input matching reference screenshot */}
      <div className="p-3 border-b border-[#2d3238]">
        <div className="relative flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            className="w-full bg-[#343a40] text-slate-100 placeholder-slate-400 text-xs px-3 py-2 pr-9 rounded-md border border-[#495057] focus:outline-none focus:border-[#007bff] focus:ring-1 focus:ring-[#007bff]"
          />
          <button
            type="button"
            className="absolute right-1 px-2 py-1 text-slate-400 hover:text-white transition-colors"
            title="Search Menu"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="p-2 space-y-1 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700">
        {filteredMenuData.map((group, gIdx) => (
          <div key={gIdx} className="space-y-0.5">
            {/* Section Title (e.g. "Role") */}
            {group.groupTitle && (
              <div className="px-3 pt-3 pb-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                {group.groupTitle}
              </div>
            )}

            {group.items.map((item) => {
              const Icon = item.icon || Gauge;
              const hasChildren = item.children && item.children.length > 0;
              // If searching, automatically expand matching groups
              const isOpen = searchQuery ? true : (openGroups[item.label] ?? false);

              if (hasChildren) {
                const groupActive = item.children!.some((c) => isChildActive(c.href));

                return (
                  <div key={item.label} className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.label)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors cursor-pointer text-left ${
                        groupActive
                          ? 'bg-[#007bff] text-white font-semibold shadow-xs'
                          : 'text-[#c2c7d0] hover:bg-[#2b3035] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            groupActive ? 'text-white' : 'text-slate-300'
                          }`}
                        />
                        <span className="tracking-wide text-xs">{item.label}</span>
                      </div>
                      {isOpen ? (
                        <ChevronDown className={`w-3.5 h-3.5 ${groupActive ? 'text-white' : 'text-slate-400'}`} />
                      ) : (
                        <ChevronRight className={`w-3.5 h-3.5 ${groupActive ? 'text-white' : 'text-slate-400'}`} />
                      )}
                    </button>

                    {/* Children Submenu */}
                    {isOpen && (
                      <div className="pl-3 py-0.5 space-y-0.5">
                        {item.children!.map((child) => {
                          const active = isChildActive(child.href);
                          return (
                            <Link
                              key={child.label + child.href}
                              href={child.href}
                              onClick={onMobileClose}
                              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer group ${
                                active
                                  ? 'bg-[#007bff] text-white font-bold shadow-xs'
                                  : 'text-[#a4adb8] hover:bg-[#2b3035] hover:text-white'
                              }`}
                            >
                              <Circle
                                className={`w-3 h-3 shrink-0 stroke-[1.8] ${
                                  active
                                    ? 'text-white fill-white'
                                    : 'text-slate-400 group-hover:text-white'
                                }`}
                              />
                              <span className="truncate">{child.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              // Standalone Link (e.g. Dashboard, Products, Slider, Our App, etc.)
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href || '#'}
                  onClick={onMobileClose}
                  className={`flex items-center space-x-2.5 px-3 py-2 rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#007bff] text-white font-semibold shadow-xs'
                      : 'text-[#c2c7d0] hover:bg-[#2b3035] hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-white' : 'text-slate-300'
                    }`}
                  />
                  <span className="tracking-wide text-xs">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer Area with Public Site and Logout */}
      <div className="p-3 border-t border-[#2d3238] space-y-1.5 bg-[#1a1e22]">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-md text-xs text-slate-300 hover:text-white hover:bg-[#2b3035] transition-colors cursor-pointer"
        >
          <div className="flex items-center space-x-2">
            <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
            <span>View Public Site</span>
          </div>
          <span className="text-[10px] bg-[#343a40] text-emerald-400 px-1.5 py-0.5 rounded font-mono">Live</span>
        </Link>

        <div>
          <AdminLogoutButton />
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block h-screen sticky top-0 shrink-0 z-30">
        {content}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <div className="relative flex-1 max-w-xs w-full h-full z-10">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
