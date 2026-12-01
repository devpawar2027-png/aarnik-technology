import { MetadataRoute } from 'next';
import { servicesInitial, projectsInitial, blogPostsInitial, jobOpeningsInitial, internshipsInitial } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.aarniktechnology.com';

  const staticPages = [
    '',
    '/about',
    '/services',
    '/portfolio',
    '/technologies',
    '/internship-list',
    '/careers',
    '/blog',
    '/contact',
    '/get-a-quote',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const internshipPages = internshipsInitial.map((i) => ({
    url: `${baseUrl}/internship/${i.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const servicePages = servicesInitial.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const projectPages = projectsInitial.map((p) => ({
    url: `${baseUrl}/portfolio/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const blogPages = blogPostsInitial.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(b.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const careerPages = jobOpeningsInitial.map((j) => ({
    url: `${baseUrl}/careers/${j.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...internshipPages, ...servicePages, ...projectPages, ...blogPages, ...careerPages];
}

