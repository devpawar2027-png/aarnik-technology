import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma, executePrismaWithRetry } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/auth';
import { getInternshipById, extractInternshipFields, updateInternshipFallback, deleteInternshipFallback, syncInternshipToStore } from '@/lib/internship-service';
import { saveBase64File } from '@/lib/file-upload';
import { validateSlug } from '@/lib/seo-slug';
import { recordSlugRedirect, isHistoricalSlugConflict } from '@/lib/slug-history';

interface RouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    const internship = await getInternshipById(numId);
    if (!internship) {
      return NextResponse.json({ error: 'Internship not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: internship });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    const body = await request.json();

    // Fetch current to preserve structured fields if doing partial update
    let current: any = null;
    if (prisma) {
      const db = prisma;
      try {
        current = await executePrismaWithRetry(() => db.internship.findUnique({ where: { id: numId } }));
      } catch (e) {}
    }
    if (!current) {
      current = await getInternshipById(numId);
    }
    if (!current) {
      return NextResponse.json({ error: 'Internship not found' }, { status: 404 });
    }
    const oldSlug = current.slug;
    const currentExtra = extractInternshipFields(current);

    // Convert any base64 files to disk files
    const [savedBanner, savedThumbnail, savedImage, savedBrochure, savedYtImage] = await Promise.all([
      body.banner !== undefined ? saveBase64File(body.banner, 'banner') : Promise.resolve(currentExtra.banner),
      body.thumbnail !== undefined ? saveBase64File(body.thumbnail, 'thumbnail') : Promise.resolve(currentExtra.thumbnail),
      body.image !== undefined ? saveBase64File(body.image, 'image') : Promise.resolve(current.image),
      body.brochure !== undefined ? saveBase64File(body.brochure, 'brochure') : Promise.resolve(currentExtra.brochure),
      body.youtubeImage !== undefined ? saveBase64File(body.youtubeImage, 'yt-thumb') : Promise.resolve(currentExtra.youtubeImage),
    ]);

    const dataToUpdate: any = {};
    if (body.title !== undefined) dataToUpdate.title = body.title;
    if (body.slug !== undefined) {
      const slugCheck = validateSlug(body.slug, 'Internship SEO URL');
      if (!slugCheck.valid) {
        return NextResponse.json({ error: slugCheck.error }, { status: 400 });
      }
      const nextSlug = slugCheck.slug;
      if (nextSlug !== oldSlug) {
        const { getAllInternshipsAdmin } = await import('@/lib/internship-service');
        const all = await getAllInternshipsAdmin();
        const conflict = all.find(
          (item) => item.slug?.toLowerCase() === nextSlug && Number(item.id) !== Number(numId)
        );
        if (conflict) {
          return NextResponse.json(
            { error: 'An internship with this SEO URL already exists.' },
            { status: 409 }
          );
        }
        if (await isHistoricalSlugConflict('internship', nextSlug, numId)) {
          return NextResponse.json(
            { error: 'This SEO URL is already reserved by another internship redirect.' },
            { status: 409 }
          );
        }
      }
      dataToUpdate.slug = nextSlug;
    }
    if (body.companyName !== undefined) dataToUpdate.companyName = body.companyName;

    const isStock = (url?: string | null) => !url || url.includes('photo-1522071820081-009f0129c71c');

    const customMedia = (!isStock(savedThumbnail) ? savedThumbnail : null) ||
      (!isStock(savedImage) ? savedImage : null) ||
      (!isStock(savedBanner) ? savedBanner : null);

    const chosenImage = (
      customMedia ||
      savedThumbnail ||
      savedImage ||
      current.image ||
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'
    ).substring(0, 500);
    dataToUpdate.image = chosenImage;

    if (body.categoryId !== undefined) dataToUpdate.categoryId = Number(body.categoryId);
    if (body.shortDescription !== undefined) dataToUpdate.shortDescription = body.shortDescription;
    if (body.duration !== undefined) dataToUpdate.duration = body.duration;
    if (body.mode !== undefined) dataToUpdate.mode = body.mode;
    if (body.location !== undefined) dataToUpdate.location = body.location;
    if (body.internshipType !== undefined) dataToUpdate.internshipType = body.internshipType;
    if (body.stipend !== undefined) dataToUpdate.stipend = body.stipend;
    if (body.availablePositions !== undefined) dataToUpdate.availablePositions = Number(body.availablePositions);
    if (body.applicationDeadline !== undefined) {
      dataToUpdate.applicationDeadline = body.applicationDeadline ? new Date(body.applicationDeadline) : null;
    }
    if (body.status !== undefined) dataToUpdate.status = body.status;
    if (body.isPublished !== undefined) dataToUpdate.isPublished = Boolean(body.isPublished);

    if (body.responsibilities !== undefined) {
      dataToUpdate.responsibilities = typeof body.responsibilities === 'string' ? body.responsibilities : JSON.stringify(body.responsibilities);
    }
    if (body.requirements !== undefined) {
      dataToUpdate.requirements = typeof body.requirements === 'string' ? body.requirements : JSON.stringify(body.requirements);
    }
    if (body.eligibility !== undefined) {
      dataToUpdate.eligibility = typeof body.eligibility === 'string' ? body.eligibility : JSON.stringify(body.eligibility);
    }
    if (body.selectionProcess !== undefined) {
      dataToUpdate.selectionProcess = typeof body.selectionProcess === 'string' ? body.selectionProcess : JSON.stringify(body.selectionProcess);
    }
    if (body.benefits !== undefined) {
      dataToUpdate.benefits = typeof body.benefits === 'string' ? body.benefits : JSON.stringify(body.benefits);
    }
    if (body.certificateDetails !== undefined) {
      dataToUpdate.certificateDetails = body.certificateDetails;
    }

    // Check if any tabbed/meta fields are being updated
    const isUpdatingExtended =
      body.overview !== undefined ||
      body.metaTitle !== undefined ||
      body.metaDescription !== undefined ||
      body.metaKeywords !== undefined ||
      body.metaAuthor !== undefined ||
      body.sequence !== undefined ||
      body.order !== undefined ||
      body.faqs !== undefined ||
      body.banner !== undefined ||
      body.thumbnail !== undefined ||
      body.brochure !== undefined ||
      body.youtubeImage !== undefined ||
      body.youtubeLink !== undefined ||
      body.section1Title !== undefined ||
      body.section1Content !== undefined ||
      body.section2Title !== undefined ||
      body.section2Content !== undefined ||
      body.section3Title !== undefined ||
      body.section3Content !== undefined;

    if (isUpdatingExtended) {
      const finalBanner = (!isStock(savedBanner) ? savedBanner : null) ||
        customMedia ||
        (!isStock(currentExtra.banner) ? currentExtra.banner : null) ||
        savedBanner ||
        currentExtra.banner ||
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80';

      const finalThumbnail = (!isStock(savedThumbnail) ? savedThumbnail : null) ||
        customMedia ||
        (!isStock(currentExtra.thumbnail) ? currentExtra.thumbnail : null) ||
        chosenImage;

      const mergedStructured = JSON.stringify({
        overview: body.overview !== undefined ? body.overview : currentExtra.overview,
        metaAuthor: body.metaAuthor !== undefined ? body.metaAuthor : (currentExtra.metaAuthor || 'Aarnik Technology'),
        metaTitle: body.metaTitle !== undefined ? body.metaTitle : currentExtra.metaTitle,
        metaDescription: body.metaDescription !== undefined ? body.metaDescription : currentExtra.metaDescription,
        metaKeywords: body.metaKeywords !== undefined ? body.metaKeywords : currentExtra.metaKeywords,
        sequence: body.sequence !== undefined ? Number(body.sequence) : (body.order !== undefined ? Number(body.order) : (currentExtra.sequence || 0)),
        faqs: body.faqs !== undefined ? body.faqs : (currentExtra.faqs || []),
        banner: finalBanner,
        thumbnail: finalThumbnail,
        brochure: savedBrochure || currentExtra.brochure,
        youtubeImage: savedYtImage || currentExtra.youtubeImage,
        youtubeLink: body.youtubeLink !== undefined ? body.youtubeLink : currentExtra.youtubeLink,
        section1Title: body.section1Title !== undefined ? body.section1Title : currentExtra.section1Title,
        section1Content: body.section1Content !== undefined ? body.section1Content : currentExtra.section1Content,
        section2Title: body.section2Title !== undefined ? body.section2Title : currentExtra.section2Title,
        section2Content: body.section2Content !== undefined ? body.section2Content : currentExtra.section2Content,
        section3Title: body.section3Title !== undefined ? body.section3Title : currentExtra.section3Title,
        section3Content: body.section3Content !== undefined ? body.section3Content : currentExtra.section3Content,
      });
      dataToUpdate.description = mergedStructured;
    } else if (body.description !== undefined) {
      dataToUpdate.description = body.description;
    }

    let updated: any = null;

    if (prisma) {
      const db = prisma;
      try {
        const existingById = await executePrismaWithRetry(() =>
          db.internship.findUnique({ where: { id: numId } })
        );
        const targetId = existingById
          ? numId
          : oldSlug
          ? (await executePrismaWithRetry(() => db.internship.findUnique({ where: { slug: oldSlug } })))?.id
          : undefined;

        if (targetId !== undefined) {
          updated = await executePrismaWithRetry(() =>
            db.internship.update({
              where: { id: targetId },
              data: dataToUpdate,
            })
          );
        }
      } catch (dbErr: any) {
        console.warn('[Internships API] Prisma update error, falling back to in-memory store:', dbErr?.message);
      }
    }

    if (!updated) {
      updated = await updateInternshipFallback(numId, dataToUpdate, oldSlug);
    } else {
      syncInternshipToStore(updated, oldSlug);
    }

    if (oldSlug && updated?.slug && oldSlug !== updated.slug) {
      await recordSlugRedirect('internship', Number(updated.id || numId), oldSlug, updated.slug);
    }

    try {
      revalidatePath('/', 'layout');
      revalidatePath('/internship');
      revalidatePath('/internship-list');
      revalidatePath('/internships');
      revalidatePath('/internship-in-ahmedabad');
      revalidatePath('/admin/internships');
      revalidatePath('/sitemap.xml');
      if (updated?.slug) {
        revalidatePath(`/internship/${updated.slug}`);
      }
      if (oldSlug && oldSlug !== updated?.slug) {
        revalidatePath(`/internship/${oldSlug}`);
      }
    } catch (e) {
      console.warn('Revalidation warning:', e);
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    let deleted = false;
    if (prisma) {
      const db = prisma;
      try {
        await executePrismaWithRetry(() =>
          db.internship.delete({
            where: { id: numId },
          })
        );
        deleted = true;
      } catch (dbErr: any) {
        console.warn('[Internships API] Prisma delete error, falling back to in-memory store:', dbErr?.message);
      }
    }

    if (deleted) {
      await deleteInternshipFallback(numId);
    } else {
      deleted = await deleteInternshipFallback(numId);
    }

    try {
      revalidatePath('/internship-list');
      revalidatePath('/internships');
      revalidatePath('/admin/internships');
    } catch (e) {
      console.warn('Revalidation warning:', e);
    }

    return NextResponse.json({ success: true, message: 'Internship deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
