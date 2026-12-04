import { uploadBufferFile } from './uploads-service';

const SUBFOLDER_MAP: Record<string, string> = {
  internships: '/uploads/internship',
  internship: '/uploads/internship',
  services: '/uploads/services',
  service: '/uploads/services',
  blog: '/uploads/blog',
  portfolio: '/uploads/portfolio',
  products: '/uploads/products',
  slider: '/uploads/slider',
  gallery: '/uploads/gallery',
  about: '/uploads/about',
  client: '/uploads/client',
  testimonial: '/uploads/testimonial',
  workshop: '/uploads/workshop',
  technology: '/uploads/technology',
};

/**
 * Saves a base64 Data URL into persistent storage (Railway Volume / S3 / dedicated storage)
 * and registers its metadata in the Uploads Directory database catalog.
 * If the input is already a URL or relative path, returns as-is.
 */
export async function saveBase64File(
  dataUrl?: string | null,
  prefix = 'file',
  subfolder = 'internships'
): Promise<string> {
  if (!dataUrl || typeof dataUrl !== 'string') return '';

  const trimmed = dataUrl.trim();

  if (!trimmed.startsWith('data:')) {
    if (trimmed.length > 500 && !trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      return '';
    }
    return trimmed;
  }

  try {
    const matches = trimmed.match(/^data:([A-Za-z0-9\-+\/.]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return '';
    }

    const mimeType = matches[1].toLowerCase();
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');

    let ext = 'bin';
    if (mimeType.includes('jpeg') || mimeType.includes('jpg')) ext = 'jpg';
    else if (mimeType.includes('png')) ext = 'png';
    else if (mimeType.includes('webp')) ext = 'webp';
    else if (mimeType.includes('gif')) ext = 'gif';
    else if (mimeType.includes('svg')) ext = 'svg';
    else if (mimeType.includes('pdf')) ext = 'pdf';
    else if (mimeType.includes('msword') || mimeType.includes('doc')) ext = 'doc';
    else if (mimeType.includes('wordprocessingml') || mimeType.includes('docx')) ext = 'docx';

    const cleanFolder = subfolder.replace(/[^a-zA-Z0-9_\-]/g, '').toLowerCase() || 'internship';
    const folderPath = SUBFOLDER_MAP[cleanFolder] || `/uploads/${cleanFolder}`;
    const filename = `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;

    const isBrochure = cleanFolder === 'brochure' || prefix.toLowerCase().includes('brochure');
    if (!isBrochure && buffer.length > 5 * 1024 * 1024) {
      throw new Error('Image size must be 5 MB or less.');
    }

    const uploaded = await uploadBufferFile({
      buffer,
      originalFilename: filename,
      mimeType,
      folderPath,
      visibility: 'public',
      uploadedBy: 'admin-form',
      autoRenameDuplicate: true,
      imageOnly: !isBrochure,
    });

    return uploaded.publicUrl;
  } catch (err) {
    console.error('Error saving base64 file to persistent storage:', err);
    return '';
  }
}
