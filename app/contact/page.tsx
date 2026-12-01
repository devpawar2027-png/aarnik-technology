import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, Navigation, ExternalLink } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';
import { getSiteSettings } from '@/lib/db';
import { getProjectSettings } from '@/lib/management-service-phase3';

export const metadata = {
  title: 'Contact Us - Aarnik Technology | Software Development Company Ahmedabad',
  description:
    'Get in touch with Aarnik Technology. Visit our headquarters in Navrangpura Ahmedabad, call +91 95862 48516, or submit an enquiry.',
};

export default async function ContactPage() {
  const [dbSettings, projectSettings] = await Promise.all([
    getSiteSettings().catch(() => ({}) as any),
    getProjectSettings().catch(() => ({}) as any),
  ]);

  const settings = {
    ...dbSettings,
    companyName: projectSettings.companyName || dbSettings.companyName || 'Aarnik Technology',
    primaryPhone: projectSettings.contactNumber || dbSettings.primaryPhone || '+91 95862 48516',
    otherContactNumber: projectSettings.otherContactNumber,
    email: projectSettings.mailId || dbSettings.email || 'info@aarniktechnology.com',
    otherMailId: projectSettings.otherMailId,
    address: projectSettings.address || dbSettings.address || '202, Aarya Arcade, Mithakhali Six Rd, Navrangpura, Ahmedabad, Gujarat 380009',
    addressLink: projectSettings.addressLink || 'https://maps.app.goo.gl/HAwYTRtE8PxNrx7',
    addressIframe: projectSettings.addressIframe,
    openingHours: projectSettings.openingHours || 'Monday To Saturday: 10:30 AM To 07:00 PM',
  };

  // Safe extraction of Google Maps embed URL for controlled iframe rendering
  let embedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.7596704452135!2d72.5651523150217!3d23.0325048259048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f67c2957b1%3A0x6b7473a2167d6439!2sAarya%20Arcade!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin';

  if (settings.addressIframe) {
    const srcMatch = settings.addressIframe.match(/src=["'](https:\/\/(?:www\.)?(?:google\.com\/maps|maps\.google\.com)[^"']+)["']/i);
    if (srcMatch && srcMatch[1]) {
      embedUrl = srcMatch[1];
    } else if (settings.addressIframe.startsWith('https://www.google.com/maps') || settings.addressIframe.startsWith('https://maps.google.com')) {
      embedUrl = settings.addressIframe;
    }
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span>Direct Line of Communication</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Connect With Our <span className="text-[#0B3D91]">Engineering Team</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Have a project scope, technical question, or partnership inquiry? Reach out to us today.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Direct Contacts */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">
                  Headquarters & Information
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  We are here to assist your next digital leap.
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Our engineering team operates from Navrangpura, Ahmedabad. We serve forward-thinking enterprises and startups globally.
                </p>
              </div>

              {/* Cards */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0B3D91] flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-sm">Office Location</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {settings.address}
                    </p>
                    {settings.addressLink && (
                      <a
                        href={settings.addressLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:underline mt-2"
                      >
                        <Navigation className="w-3.5 h-3.5 mr-1 text-[#EF4444]" />
                        <span>Get Directions</span>
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="w-12 h-12 rounded-xl bg-red-100 text-[#EF4444] flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Phone Assistance</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Direct:{' '}
                      <a
                        href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`}
                        className="font-semibold text-slate-900 hover:text-[#0B3D91]"
                      >
                        {settings.primaryPhone}
                      </a>
                    </p>
                    {settings.otherContactNumber && (
                      <p className="text-xs text-slate-600 mt-0.5">
                        Secondary: <span className="font-semibold text-slate-900">{settings.otherContactNumber}</span>
                      </p>
                    )}
                    <p className="text-xs text-slate-500 mt-1 flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      <span dangerouslySetInnerHTML={{ __html: settings.openingHours }} />
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Email Inquiries</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      <a href={`mailto:${settings.email}`} className="font-semibold text-slate-900 hover:text-[#0B3D91]">{settings.email}</a>
                    </p>
                    {settings.otherMailId && (
                      <p className="text-xs text-slate-500 mt-0.5">Careers / HR: {settings.otherMailId}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Verified Commitment */}
              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 flex items-start space-x-3 text-xs text-[#0B3D91]">
                <ShieldCheck className="w-5 h-5 shrink-0 text-[#0B3D91]" />
                <div>
                  <span className="font-bold">Strict NDA & Privacy Guaranteed:</span> All project discussions and technical briefs are covered by mutual non-disclosure protection.
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl">
                <div className="mb-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">
                    Online Inquiry
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 mt-1">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Fill in your project requirements below. We typically respond within 2-4 business hours.
                  </p>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>

          {/* Interactive Google Maps Location Section */}
          <div className="mt-16 pt-8 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 gap-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Headquarters Location Map</h3>
                <p className="text-xs text-slate-500">{settings.address}</p>
              </div>
              {settings.addressLink && (
                <a
                  href={settings.addressLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              )}
            </div>
            <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100">
              <iframe
                src={embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${settings.companyName} Headquarters Map`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

