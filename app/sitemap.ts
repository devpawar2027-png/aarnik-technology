import { MetadataRoute } from 'next';
import { getServices, getProjects, getBlogPosts, getJobOpenings, getProducts } from '@/lib/db';
import { getInternships } from '@/lib/internship-service';
import { getPublicBaseUrl } from '@/lib/seo-slug';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getPublicBaseUrl();

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/products',
    '/portfolio',
    '/technologies',
    '/internship-list',
    '/careers',
    '/blog',
    '/contact',
    '/get-a-quote',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const [services, internshipsRes, projects, blogPosts, jobOpenings, products] = await Promise.all([
    getServices().catch(() => []),
    getInternships({ limit: 1000, page: 1 }).catch(() => ({ internships: [], total: 0 })),
    getProjects().catch(() => []),
    getBlogPosts().catch(() => []),
    getJobOpenings().catch(() => []),
    getProducts().catch(() => []),
  ]);

  const seenUrls = new Set<string>(staticPages.map((p) => p.url));
  const dynamicEntries: MetadataRoute.Sitemap = [];

  const addEntry = (
    path: string,
    lastModified: Date,
    changeFrequency: 'weekly' | 'monthly',
    priority: number
  ) => {
    const url = `${baseUrl}${path}`;
    if (seenUrls.has(url)) return;
    seenUrls.add(url);
    dynamicEntries.push({ url, lastModified, changeFrequency, priority });
  };

  for (const i of internshipsRes.internships) {
    if (i.slug && i.isPublished !== false) {
      addEntry(
        `/internship/${i.slug}`,
        i.updatedAt ? new Date(i.updatedAt) : new Date(),
        'weekly',
        0.9
      );
    }
  }

  for (const s of services) {
    if (s.slug && s.isPublished) {
      addEntry(`/services/${s.slug}`, new Date(), 'monthly', 0.9);
    }
  }

  for (const p of products) {
    if (p.slug && p.isPublished !== false) {
      addEntry(`/products/${p.slug}`, new Date(), 'monthly', 0.8);
    }
  }

  for (const p of projects) {
    if (p.slug) {
      addEntry(`/portfolio/${p.slug}`, new Date(), 'monthly', 0.8);
    }
  }

  for (const b of blogPosts) {
    if (b.slug && b.isPublished !== false) {
      addEntry(
        `/blog/${b.slug}`,
        b.publishedAt ? new Date(b.publishedAt) : new Date(),
        'weekly',
        0.7
      );
    }
  }

  for (const j of jobOpenings) {
    if (j.slug && j.isActive !== false) {
      addEntry(`/careers/${j.slug}`, new Date(), 'weekly', 0.7);
    }
  }

  return [...staticPages, ...dynamicEntries];
}
