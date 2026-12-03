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
