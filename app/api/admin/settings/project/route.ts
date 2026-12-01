import { NextRequest, NextResponse } from 'next/server';
import { getProjectSettings, updateProjectSettings, ProjectSettingsData } from '@/lib/management-service-phase3';
import { saveBase64File } from '@/lib/file-upload';
import fs from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';

// Helper: Sanitize and validate Google Maps embed iframe
function sanitizeGoogleMapsEmbed(input?: string): string {
  if (!input || typeof input !== 'string') return '';
  const trimmed = input.trim();
  if (!trimmed) return '';

  // Reject malicious script tags
  if (/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi.test(trimmed)) {
    throw new Error('Unsafe script detected in Address iFrame. Only Google Maps embeds are permitted.');
  }

  // If already an iframe tag, extract src or ensure it originates from Google Maps
  const srcMatch = trimmed.match(/src=["'](https:\/\/(?:www\.)?(?:google\.com\/maps|maps\.google\.com)[^"']+)["']/i);
  if (srcMatch && srcMatch[1]) {
    const safeUrl = srcMatch[1].replace(/[<>"']/g, '');
    return `<iframe src="${safeUrl}" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy"></iframe>`;
  }

  // If plain URL was provided
  if (trimmed.startsWith('https://www.google.com/maps/embed') || trimmed.startsWith('https://maps.google.com/maps')) {
    const safeUrl = trimmed.replace(/[<>"']/g, '');
    return `<iframe src="${safeUrl}" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy"></iframe>`;
  }

  // If it's a standard iframe with another safe Google URL
  if (trimmed.startsWith('<iframe') && trimmed.includes('google.com/maps')) {
    return trimmed.replace(/<script[^>]*>.*?<\/script>/gi, '');
  }

  // If general embed provided without harmful tags
  return trimmed;
}

// Helper: Save uploaded multipart File to disk
async function saveUploadedFile(file: File, prefix: string, allowedExtensions: string[], maxSizeBytes: number): Promise<string> {
  if (!file || file.size === 0) return '';

  if (file.size > maxSizeBytes) {
    const maxMb = Math.round(maxSizeBytes / (1024 * 1024));
    throw new Error(`File "${file.name}" exceeds the maximum allowed size of ${maxMb}MB.`);
  }

  const origName = file.name || '';
  const ext = (path.extname(origName).toLowerCase().replace('.', '') || '').trim();
  const mimeType = (file.type || '').toLowerCase();

  // Validate extension
  const isAllowedExt = allowedExtensions.includes(ext);
  const isAllowedMime =
    (ext === 'ico' && (mimeType.includes('icon') || mimeType.includes('vnd.microsoft.icon') || mimeType.includes('x-icon'))) ||
    (ext === 'pdf' && (mimeType.includes('pdf') || mimeType === 'application/octet-stream')) ||
    (ext === 'png' && mimeType.includes('png')) ||
    (ext === 'jpg' && (mimeType.includes('jpeg') || mimeType.includes('jpg'))) ||
    (ext === 'jpeg' && (mimeType.includes('jpeg') || mimeType.includes('jpg'))) ||
    (ext === 'webp' && mimeType.includes('webp')) ||
    (ext === 'gif' && mimeType.includes('gif')) ||
    (ext === 'svg' && (mimeType.includes('svg') || mimeType.includes('xml')));

  if (!isAllowedExt && !isAllowedMime) {
    throw new Error(`Invalid file type for "${file.name}". Allowed types: ${allowedExtensions.join(', ')}.`);
  }

  const safeExt = allowedExtensions.includes(ext) ? ext : allowedExtensions[0];
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'settings');
  await fs.promises.mkdir(uploadsDir, { recursive: true });

  const randomStr = Math.random().toString(36).substring(2, 8);
  const filename = `${prefix}-${Date.now()}-${randomStr}.${safeExt}`;
  const filePath = path.join(uploadsDir, filename);

  const arrayBuffer = await file.arrayBuffer();
  await fs.promises.writeFile(filePath, Buffer.from(arrayBuffer));

  return `/uploads/settings/${filename}`;
}

export async function GET() {
  try {
    const data = await getProjectSettings();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    const currentSettings = await getProjectSettings();

    let updatePayload: Partial<ProjectSettingsData> = {};

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();

      // Extract text fields
      const companyName = (formData.get('companyName') as string) || '';
      const openingHours = (formData.get('openingHours') as string) || '';
      const contactNumber = (formData.get('contactNumber') as string) || '';
      const otherContactNumber = (formData.get('otherContactNumber') as string) || '';
      const whatsappNumber = (formData.get('whatsappNumber') as string) || '';
      const mailId = (formData.get('mailId') as string) || '';
      const otherMailId = (formData.get('otherMailId') as string) || '';
      const addressLink = (formData.get('addressLink') as string) || '';
      const gstNumber = (formData.get('gstNumber') as string) || '';
      const address = (formData.get('address') as string) || '';
      const rawAddressIframe = (formData.get('addressIframe') as string) || '';

      // Validate required fields
      if (!companyName.trim()) throw new Error('Company Name is required.');
      if (!contactNumber.trim()) throw new Error('Contact Number is required.');
      if (!mailId.trim()) throw new Error('Mail Id is required.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailId.trim())) {
        throw new Error('Please enter a valid Mail Id.');
      }
      if (!address.trim()) throw new Error('Address is required.');

      // Sanitize address iframe
      const addressIframe = sanitizeGoogleMapsEmbed(rawAddressIframe);

      // Process uploaded files or retain existing
      let favicon = currentSettings.favicon;
      const faviconFile = formData.get('favicon');
      if (faviconFile && typeof faviconFile === 'object' && 'size' in faviconFile && (faviconFile as File).size > 0) {
        favicon = await saveUploadedFile(faviconFile as File, 'favicon', ['ico', 'png', 'svg'], 5 * 1024 * 1024);
      }

      let headerLogo = currentSettings.headerLogo;
      const headerLogoFile = formData.get('headerLogo');
      if (headerLogoFile && typeof headerLogoFile === 'object' && 'size' in headerLogoFile && (headerLogoFile as File).size > 0) {
        headerLogo = await saveUploadedFile(headerLogoFile as File, 'header-logo', ['png', 'jpg', 'jpeg', 'webp', 'svg'], 5 * 1024 * 1024);
      }

      let footerLogo = currentSettings.footerLogo;
      const footerLogoFile = formData.get('footerLogo');
      if (footerLogoFile && typeof footerLogoFile === 'object' && 'size' in footerLogoFile && (footerLogoFile as File).size > 0) {
        footerLogo = await saveUploadedFile(footerLogoFile as File, 'footer-logo', ['png', 'jpg', 'jpeg', 'webp', 'svg'], 5 * 1024 * 1024);
      }

      let loader = currentSettings.loader;
      const loaderFile = formData.get('loader');
      if (loaderFile && typeof loaderFile === 'object' && 'size' in loaderFile && (loaderFile as File).size > 0) {
        loader = await saveUploadedFile(loaderFile as File, 'loader', ['gif', 'png', 'webp', 'svg'], 5 * 1024 * 1024);
      }

      let brochureDownload = currentSettings.brochureDownload;
      const brochureFile = formData.get('brochureDownload');
      if (brochureFile && typeof brochureFile === 'object' && 'size' in brochureFile && (brochureFile as File).size > 0) {
        brochureDownload = await saveUploadedFile(brochureFile as File, 'brochure', ['pdf'], 15 * 1024 * 1024);
      }

      updatePayload = {
        companyName: companyName.trim(),
        favicon,
        headerLogo,
        footerLogo,
        loader,
        openingHours: openingHours.trim(),
        contactNumber: contactNumber.trim(),
        otherContactNumber: otherContactNumber.trim(),
        whatsappNumber: whatsappNumber.trim(),
        mailId: mailId.trim(),
        otherMailId: otherMailId.trim(),
        addressLink: addressLink.trim(),
        gstNumber: gstNumber.trim(),
        brochureDownload,
        address: address.trim(),
        addressIframe,
      };
    } else {
      // JSON submission (handles Data URLs or direct field values)
      const body = await req.json();

      if (!body.companyName?.trim()) throw new Error('Company Name is required.');
      if (!body.contactNumber?.trim()) throw new Error('Contact Number is required.');
      if (!body.mailId?.trim()) throw new Error('Mail Id is required.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.mailId.trim())) {
        throw new Error('Please enter a valid Mail Id.');
      }
      if (!body.address?.trim()) throw new Error('Address is required.');

      // Process base64 file payloads if passed
      let favicon = currentSettings.favicon;
      if (body.favicon && typeof body.favicon === 'string') {
        if (body.favicon.startsWith('data:')) {
          favicon = await saveBase64File(body.favicon, 'favicon', 'settings');
        } else if (body.favicon.trim() !== '') {
          favicon = body.favicon.trim();
        }
      }

      let headerLogo = currentSettings.headerLogo;
      if (body.headerLogo && typeof body.headerLogo === 'string') {
        if (body.headerLogo.startsWith('data:')) {
          headerLogo = await saveBase64File(body.headerLogo, 'header-logo', 'settings');
        } else if (body.headerLogo.trim() !== '') {
          headerLogo = body.headerLogo.trim();
        }
      }

      let footerLogo = currentSettings.footerLogo;
      if (body.footerLogo && typeof body.footerLogo === 'string') {
        if (body.footerLogo.startsWith('data:')) {
          footerLogo = await saveBase64File(body.footerLogo, 'footer-logo', 'settings');
        } else if (body.footerLogo.trim() !== '') {
          footerLogo = body.footerLogo.trim();
        }
      }

      let loader = currentSettings.loader;
      if (body.loader && typeof body.loader === 'string') {
        if (body.loader.startsWith('data:')) {
          loader = await saveBase64File(body.loader, 'loader', 'settings');
        } else if (body.loader.trim() !== '') {
          loader = body.loader.trim();
        }
      }

      let brochureDownload = currentSettings.brochureDownload;
      if (body.brochureDownload && typeof body.brochureDownload === 'string') {
        if (body.brochureDownload.startsWith('data:')) {
          brochureDownload = await saveBase64File(body.brochureDownload, 'brochure', 'settings');
        } else if (body.brochureDownload.trim() !== '') {
          brochureDownload = body.brochureDownload.trim();
        }
      }

      const addressIframe = sanitizeGoogleMapsEmbed(body.addressIframe);

      updatePayload = {
        companyName: body.companyName.trim(),
        favicon,
        headerLogo,
        footerLogo,
        loader,
        openingHours: (body.openingHours || '').trim(),
        contactNumber: body.contactNumber.trim(),
        otherContactNumber: (body.otherContactNumber || '').trim(),
        whatsappNumber: (body.whatsappNumber || '').trim(),
        mailId: body.mailId.trim(),
        otherMailId: (body.otherMailId || '').trim(),
        addressLink: (body.addressLink || '').trim(),
        gstNumber: (body.gstNumber || '').trim(),
        brochureDownload,
        address: body.address.trim(),
        addressIframe,
      };
    }

    const updated = await updateProjectSettings(updatePayload);

    // Invalidate Next.js cache so live website updates immediately without rebuild
    try {
      revalidatePath('/', 'layout');
      revalidatePath('/contact');
      revalidatePath('/about');
      revalidatePath('/services');
      revalidatePath('/internship-list');
      revalidatePath('/admin/settings/project');
    } catch (revalErr) {
      // Non-fatal if revalidation context is unavailable
    }

    return NextResponse.json({
      success: true,
      data: updated,
      message: 'Project details updated successfully.',
    });
  } catch (error: any) {
    console.error('Error updating project details:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update project details' },
      { status: 400 }
    );
  }
}

export async function POST(req: NextRequest) {
  return PUT(req);
}
