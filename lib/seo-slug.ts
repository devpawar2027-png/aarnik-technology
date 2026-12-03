/**
 * Reusable SEO slug normalization, validation, and canonical URL helpers.
 */

const RESERVED_SLUGS = new Set([
  'admin',
  'api',
  'new',
  'create',
  'edit',
  'delete',
  'category',
  'categories',
  'search',
  'sitemap',
  'robots',
  'login',
  'logout',
]);

export function normalizeSlug(input: string): string {
  return (input || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function validateSlug(rawSlug: string, label = 'SEO URL'): {
  valid: boolean;
  slug: string;
  error?: string;
} {
  const slug = normalizeSlug(rawSlug);

  if (!slug) {
    return {
      valid: false,
      slug: '',
      error: `${label} cannot be empty. Use lowercase letters, numbers, and hyphens.`,
    };
  }

  if (slug.length > 180) {
    return {
      valid: false,
      slug,
      error: `${label} must be 180 characters or fewer.`,
    };
  }

  if (RESERVED_SLUGS.has(slug)) {
    return {
      valid: false,
      slug,
      error: `"${slug}" is a reserved route name and cannot be used as an ${label}.`,
    };
  }

  return { valid: true, slug };
}

export function getPublicBaseUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    'https://arniktechnology.netlify.app';

  const trimmed = envUrl.trim().replace(/\/+$/, '');
  if (process.env.NODE_ENV === 'production' && trimmed.includes('localhost')) {
    return 'https://arniktechnology.netlify.app';
  }
  return trimmed;
}

export function buildPublicUrl(path: string): string {
  const base = getPublicBaseUrl();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
