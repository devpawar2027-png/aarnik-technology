export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const MAX_IMAGE_SIZE_MB = 5;

export const ALLOWED_IMAGE_EXTENSIONS = [
  'png',
  'jpg',
  'jpeg',
  'webp',
  'gif',
  'svg',
  'ico',
  'avif',
] as const;

export const ALLOWED_IMAGE_EXTENSION_SET = new Set<string>(ALLOWED_IMAGE_EXTENSIONS);

export const ALLOWED_IMAGE_ACCEPT =
  'image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/x-icon,image/vnd.microsoft.icon,image/avif,.png,.jpg,.jpeg,.webp,.gif,.svg,.ico,.avif';

export interface ClientImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateClientImageFile(
  file: File | null | undefined,
  maxBytes: number = MAX_IMAGE_SIZE_BYTES,
): ClientImageValidationResult {
  if (!file) {
    return { valid: false, error: 'Please select an image file.' };
  }

  const ext = (file.name.split('.').pop() || '').toLowerCase().trim();
  if (!ext || !ALLOWED_IMAGE_EXTENSION_SET.has(ext)) {
    return {
      valid: false,
      error: `Only image files (${ALLOWED_IMAGE_EXTENSIONS.join(', ')}) are allowed.`,
    };
  }

  if (file.type && !file.type.toLowerCase().startsWith('image/') && ext !== 'ico') {
    return {
      valid: false,
      error: 'Selected file is not a valid image.',
    };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'Image file cannot be empty.' };
  }

  if (file.size > maxBytes) {
    const mb = (maxBytes / (1024 * 1024)).toFixed(0);
    return {
      valid: false,
      error: `Image size must be ${mb} MB or less.`,
    };
  }

  return { valid: true };
}

/**
 * Normalizes and resolves local/remote image URLs so legacy relative paths,
 * backslashes, or malformed upload links render reliably across admin & public pages.
 */
export function resolveImageUrl(
  input: string | null | undefined,
  fallback: string = '',
): string {
  const raw = String(input || '').trim();
  if (!raw) return fallback;

  if (
    raw.startsWith('data:image/') ||
    raw.startsWith('blob:') ||
    raw.startsWith('http://') ||
    raw.startsWith('https://')
  ) {
    return raw;
  }

  // Reject non-image data URIs
  if (raw.startsWith('data:')) {
    return fallback;
  }

  let normalized = raw.replace(/\\/g, '/');

  // Strip accidental "public/" prefix
  if (normalized.startsWith('/public/')) {
    normalized = normalized.slice('/public'.length);
  } else if (normalized.startsWith('public/')) {
    normalized = '/' + normalized.slice('public/'.length);
  }

  // Normalize storage/uploads/... to /uploads/...
  if (normalized.startsWith('/storage/uploads/')) {
    normalized = normalized.slice('/storage'.length);
  } else if (normalized.startsWith('storage/uploads/')) {
    normalized = '/' + normalized.slice('storage/'.length);
  }

  if (!normalized.startsWith('/')) {
    normalized = '/' + normalized;
  }

  return normalized;
}
