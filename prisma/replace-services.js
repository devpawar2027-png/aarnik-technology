/**
 * Idempotent replacement script for Aarnik Technology services.
 * Replaces existing services with the exact 17 reference services inside a Prisma transaction,
 * removing non-reference and duplicate service records without touching unrelated tables.
 */
const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const referenceServices = require('../lib/reference-services.json');

const prisma = new PrismaClient();

async function main() {
  const referenceSlugs = referenceServices.map((s) => s.slug);

  const existingRows = await prisma.service.findMany({ orderBy: { id: 'asc' } });
  const beforeCount = existingRows.length;
  console.log(`Existing services before replacement: ${beforeCount}`);

  const backupDir = path.join(__dirname, 'backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFile = path.join(backupDir, `services-backup-${stamp}.json`);
  fs.writeFileSync(backupFile, JSON.stringify(existingRows, null, 2), 'utf8');
  console.log(`Database services backup saved to: ${backupFile}`);

  const result = await prisma.$transaction(async (tx) => {
    const deleted = await tx.service.deleteMany({
      where: {
        slug: {
          notIn: referenceSlugs,
        },
      },
    });

    for (const s of referenceServices) {
      await tx.service.upsert({
        where: { slug: s.slug },
        update: {
          title: s.title,
          subtitle: s.subtitle,
          shortDescription: s.shortDescription,
          fullDescription: s.fullDescription,
          icon: s.icon,
          featuredImage: s.featuredImage,
          benefits: JSON.stringify(s.benefits || []),
          features: JSON.stringify(s.features || []),
          order: s.order,
          isPublished: s.isPublished !== false,
        },
        create: {
          slug: s.slug,
          title: s.title,
          subtitle: s.subtitle,
          shortDescription: s.shortDescription,
          fullDescription: s.fullDescription,
          icon: s.icon,
          featuredImage: s.featuredImage,
          benefits: JSON.stringify(s.benefits || []),
          features: JSON.stringify(s.features || []),
          order: s.order,
          isPublished: s.isPublished !== false,
        },
      });
    }

    const afterCount = await tx.service.count();
    return { deletedCount: deleted.count, afterCount };
  });

  // Clean up any stale service redirects if slug_redirects table exists
  try {
    await prisma.$executeRawUnsafe(
      `DELETE FROM slug_redirects WHERE entityType = 'service' AND newSlug NOT IN (${referenceSlugs
        .map(() => '?')
        .join(',')})`,
      ...referenceSlugs
    );
  } catch {
    // slug_redirects table may not exist yet
  }

  // Refresh persistent last-known-good snapshot from database
  const latestDbRows = await prisma.service.findMany({
    orderBy: [{ order: 'asc' }, { id: 'asc' }],
  });
  const snapshotDir = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(snapshotDir)) {
    fs.mkdirSync(snapshotDir, { recursive: true });
  }
  const snapshotPath = path.join(snapshotDir, 'services-snapshot.json');
  const snapshotPayload = {
    version: 1,
    source: 'database',
    updatedAt: new Date().toISOString(),
    services: latestDbRows.map((row) => {
      let parsed = {};
      try {
        parsed = JSON.parse(row.fullDescription || '{}');
      } catch {}
      return {
        ...row,
        name: parsed.name || row.title,
        category: parsed.category || row.subtitle || 'Web',
        banner: parsed.banner || row.featuredImage || '',
        feature: parsed.feature || row.featuredImage || '',
        image1: parsed.image1 || '',
        image2: parsed.image2 || '',
        metaTitle: parsed.metaTitle || row.title,
        metaDescription: parsed.metaDescription || row.shortDescription,
        metaKeywords: parsed.metaKeywords || '',
        section1: parsed.section1 || '',
        section2: parsed.section2 || '',
        section3: parsed.section3 || '',
        section4: parsed.section4 || '',
        section5: parsed.section5 || '',
        faqs: Array.isArray(parsed.faqs) ? parsed.faqs : [],
        sequence: row.order,
      };
    }),
    redirects: [],
  };
  fs.writeFileSync(snapshotPath, JSON.stringify(snapshotPayload, null, 2), 'utf8');
  console.log(`Persistent snapshot refreshed: ${snapshotPath}`);

  console.log(`Removed non-reference services: ${result.deletedCount}`);
  console.log(`Total services after replacement: ${result.afterCount}`);
}

main()
  .catch((err) => {
    console.error('Failed to replace services:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
