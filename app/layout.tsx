import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getSiteSettings, initializeDatabaseTables, getServices } from '@/lib/db';
import {
  getProjectSettings,
  getActiveProjectScripts,
  getSocialMediaSettings,
} from '@/lib/management-service-phase3';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Aarnik Technology - Leading Software Development & IT Solutions',
  description:
    'Aarnik Technology delivers innovative web development, mobile apps, custom enterprise software, UI/UX design, and digital marketing services to empower businesses worldwide.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Initialize MySQL tables seamlessly in background
  try {
    await initializeDatabaseTables();
  } catch (err) {
    // Graceful fallback
  }

  const [dbSettings, projectSettings, scripts, socialSettings, liveServices] = await Promise.all([
    getSiteSettings().catch(() => ({}) as any),
    getProjectSettings().catch(() => ({}) as any),
    getActiveProjectScripts().catch(() => []),
    getSocialMediaSettings().catch(() => ({}) as any),
    getServices().catch(() => []),
  ]);

  // Merge settings so live changes in Admin Project Details immediately reflect in header, footer & contact
  const mergedSettings = {
    ...dbSettings,
    companyName: projectSettings.companyName || dbSettings.companyName || 'Aarnik Technology',
    primaryPhone: projectSettings.contactNumber || dbSettings.primaryPhone || '+91 95862 48516',
    otherContactNumber: projectSettings.otherContactNumber,
    whatsappNumber: projectSettings.whatsappNumber || '+91 95862 48516',
    email: projectSettings.mailId || dbSettings.email || 'info@aarniktechnology.com',
    otherMailId: projectSettings.otherMailId,
    address: projectSettings.address || dbSettings.address,
    addressLink: projectSettings.addressLink,
    addressIframe: projectSettings.addressIframe,
    logoUrl: projectSettings.headerLogo || dbSettings.logoUrl || '/images/logo.png',
    headerLogo: projectSettings.headerLogo || dbSettings.logoUrl || '/images/logo.png',
    footerLogo: projectSettings.footerLogo || projectSettings.headerLogo || dbSettings.logoUrl || '/images/logo.png',
    favicon: projectSettings.favicon || '/favicon.png',
    loader: projectSettings.loader || '/images/loader.gif',
    brochureDownload: projectSettings.brochureDownload || '/downloads/aarnik-brochure.pdf',
    openingHours: projectSettings.openingHours,
    gstNumber: projectSettings.gstNumber,
    facebookUrl: socialSettings?.facebook?.enabled ? socialSettings.facebook.url : '',
    twitterUrl: socialSettings?.twitter?.enabled ? socialSettings.twitter.url : '',
    linkedinUrl: socialSettings?.linkedin?.enabled ? socialSettings.linkedin.url : '',
    instagramUrl: socialSettings?.instagram?.enabled ? socialSettings.instagram.url : '',
    youtubeUrl: socialSettings?.youtube?.enabled ? socialSettings.youtube.url : '',
  };

  const headStartScripts = scripts.filter((s) => s.location === 'After Head Start');
  const headEndScripts = scripts.filter((s) => s.location === 'Before Head End');
  const bodyStartScripts = scripts.filter((s) => s.location === 'After Body Start');
  const bodyEndScripts = scripts.filter((s) => s.location === 'Before Body End');

  return (
    <html lang="en">
      <head>
        {/* Scripts: After Head Start */}
        {headStartScripts.map((s) => (
          <script
            key={s.id}
            id={`script-head-start-${s.id}`}
            dangerouslySetInnerHTML={{ __html: s.scriptCode.replace(/<\/?script[^>]*>/gi, '') }}
          />
        ))}

        <link rel="icon" href={projectSettings.favicon || '/favicon.png'} />

        {/* Scripts: Before Head End */}
        {headEndScripts.map((s) => (
          <script
            key={s.id}
            id={`script-head-end-${s.id}`}
            dangerouslySetInnerHTML={{ __html: s.scriptCode.replace(/<\/?script[^>]*>/gi, '') }}
          />
        ))}
      </head>
      <body className="flex min-h-screen flex-col antialiased selection:bg-[#0B3D91] selection:text-white">
        {/* Scripts: After Body Start */}
        {bodyStartScripts.map((s) => (
          <div
            key={s.id}
            id={`script-body-start-${s.id}`}
            dangerouslySetInnerHTML={{ __html: s.scriptCode }}
          />
        ))}

        <Header settings={mergedSettings} services={liveServices} />
        <main className="flex-1">{children}</main>
        <Footer settings={mergedSettings} services={liveServices} />

        {/* Scripts: Before Body End */}
        {bodyEndScripts.map((s) => (
          <div
            key={s.id}
            id={`script-body-end-${s.id}`}
            dangerouslySetInnerHTML={{ __html: s.scriptCode }}
          />
        ))}
      </body>
    </html>
  );
}
