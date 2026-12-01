import fs from 'fs';
import path from 'path';

/**
 * Saves a base64 Data URL to public/uploads/[subfolder]/
 * Returns the public web path, e.g. "/uploads/services/service-1730700000.jpg"
 * If it's already a URL or relative path (e.g. starts with http or /), returns as-is.
 */
export async function saveBase64File(
  dataUrl?: string | null,
  prefix = 'file',
  subfolder = 'internships'
): Promise<string> {
  if (!dataUrl || typeof dataUrl !== 'string') return '';

  const trimmed = dataUrl.trim();

  // If already a URL or relative path, return as is
  if (!trimmed.startsWith('data:')) {
    // If it's too long to be a normal URL (e.g. malformed base64 without prefix), return empty
    if (trimmed.length > 500 && !trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      return '';
    }
    return trimmed;
  }

  try {
    const matches = trimmed.match(/^data:([A-Za-z0-9\-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return '';
    }

    const mimeType = matches[1].toLowerCase();
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');

    // Determine safe file extension
    let ext = 'bin';
    if (mimeType.includes('jpeg') || mimeType.includes('jpg')) ext = 'jpg';
    else if (mimeType.includes('png')) ext = 'png';
    else if (mimeType.includes('webp')) ext = 'webp';
    else if (mimeType.includes('gif')) ext = 'gif';
    else if (mimeType.includes('svg')) ext = 'svg';
    else if (mimeType.includes('pdf')) ext = 'pdf';
    else if (mimeType.includes('msword') || mimeType.includes('doc')) ext = 'doc';
    else if (mimeType.includes('wordprocessingml') || mimeType.includes('docx')) ext = 'docx';

    const cleanFolder = subfolder.replace(/[^a-zA-Z0-9_\-]/g, '') || 'uploads';
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads', cleanFolder);
    await fs.promises.mkdir(uploadsDir, { recursive: true });

    const filename = `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
    const filePath = path.join(uploadsDir, filename);

    await fs.promises.writeFile(filePath, buffer);

    return `/uploads/${cleanFolder}/${filename}`;
  } catch (err) {
    console.error('Error saving base64 file to disk:', err);
    return '';
  }
}

