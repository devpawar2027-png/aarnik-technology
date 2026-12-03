import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { prisma, executePrismaWithRetry } from '@/lib/prisma';
import { getAllInternshipsAdmin, getInternshipCategoriesAdmin, createInternshipFallback, syncInternshipToStore } from '@/lib/internship-service';
import { verifyAdminSession } from '@/lib/auth';
import { saveBase64File } from '@/lib/file-upload';
import { validateSlug } from '@/lib/seo-slug';
import { isHistoricalSlugConflict } from '@/lib/slug-history';

export async function GET() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const internships = await getAllInternshipsAdmin();
    return NextResponse.json({ success: true, data: internships });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();

    const {
      title,
      slug,
      companyName,
      companyLogo,
      image,
      categoryId,
      shortDescription,
      description,
      responsibilities,
      requirements,
      eligibility,
      duration,
      mode,
      location,
      internshipType,
      stipend,
      availablePositions,
      applicationDeadline,
      selectionProcess,
      benefits,
      certificateDetails,
      status,
      isPublished,
      // Meta & Media Fields from AkashSir reference
      metaTitle,
      metaDescription,
      metaKeywords,
      banner,
      thumbnail,
      brochure,
      youtubeImage,
      youtubeLink,
      overview,
      section1Title,
      section1Content,
      section2Title,
      section2Content,
      section3Title,
      section3Content,
    } = body;

    const finalShortDescription = shortDescription || body.sortDetail || `${title} program at Aarnik Technology.`;
    let finalCategoryId = Number(categoryId) || 1;
    try {
      const allCats = await getInternshipCategoriesAdmin();
      if (allCats && allCats.length > 0 && !allCats.some((c: any) => c.id === finalCategoryId)) {
        finalCategoryId = allCats[0].id;
      }
    } catch (e) { }

    if (!title || !slug) {
      return NextResponse.json(
        { error: 'Name and SEO URL are required.' },
        { status: 400 }
      );
    }

    const slugCheck = validateSlug(slug, 'Internship SEO URL');
    if (!slugCheck.valid) {
      return NextResponse.json({ error: slugCheck.error }, { status: 400 });
    }
    const cleanSlug = slugCheck.slug;

    const existingAll = await getAllInternshipsAdmin();
    if (existingAll.some((i) => i.slug?.toLowerCase() === cleanSlug)) {
      return NextResponse.json(
        { error: 'An internship with this SEO URL already exists.' },
        { status: 409 }
      );
    }

    if (await isHistoricalSlugConflict('internship', cleanSlug)) {
      return NextResponse.json(
        { error: 'This SEO URL is already reserved by an existing internship redirect.' },
        { status: 409 }
      );
    }

    // Convert any base64 uploaded files into small static file URLs on disk
    // This prevents sending huge packets to MySQL and prevents "Server has closed the connection"
    const [savedBanner, savedThumbnail, savedImage, savedBrochure, savedYtImage] = await Promise.all([
      saveBase64File(banner, 'banner'),
      saveBase64File(thumbnail, 'thumbnail'),
      saveBase64File(image, 'image'),
      saveBase64File(brochure, 'brochure'),
      saveBase64File(youtubeImage, 'yt-thumb'),
    ]);

    const isStock = (url?: string | null) => !url || url.includes('photo-1522071820081-009f0129c71c');

    const customMedia = (!isStock(savedThumbnail) ? savedThumbnail : null) ||
      (!isStock(savedImage) ? savedImage : null) ||
      (!isStock(savedBanner) ? savedBanner : null);

    const chosenImage = (
      customMedia ||
      savedThumbnail ||
      savedImage ||
      savedBanner ||
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'
    ).substring(0, 500); // Strict enforcement for MySQL VARCHAR(500) limit

    const finalBanner = (!isStock(savedBanner) ? savedBanner : null) || customMedia || savedBanner || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80';
    const finalThumbnail = (!isStock(savedThumbnail) ? savedThumbnail : null) || customMedia || savedThumbnail || finalBanner;

    // Package extended tabbed sections & meta details into structured description
    const structuredDescription = JSON.stringify({
      overview: overview || description || finalShortDescription,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || finalShortDescription,
      metaKeywords: metaKeywords || '',
      banner: finalBanner,
      thumbnail: finalThumbnail,
      brochure: savedBrochure || '',
      youtubeImage: savedYtImage || '',
      youtubeLink: youtubeLink || '',
      section1Title: section1Title || 'Includes',
      section1Content: section1Content || '',
      section2Title: section2Title || 'Prerequisites',
      section2Content: section2Content || '',
      section3Title: section3Title || 'Offers (Sidebar)',
      section3Content: section3Content || '',
    });

    const finalSlug = cleanSlug;

    let created: any = null;

    if (prisma) {
      const db = prisma;
      try {
        created = await executePrismaWithRetry(() =>
          db.internship.create({
            data: {
              title,
              slug: finalSlug,
              companyName: companyName || 'Aarnik Technology',
              companyLogo: (companyLogo || '/images/logo.png').substring(0, 500),
              image: chosenImage,
              categoryId: finalCategoryId,
              shortDescription: finalShortDescription,
              description: structuredDescription,
              responsibilities: typeof responsibilities === 'string' ? responsibilities : JSON.stringify(responsibilities || []),
              requirements: typeof requirements === 'string' ? requirements : JSON.stringify(requirements || []),
              eligibility: typeof eligibility === 'string' ? eligibility : JSON.stringify(eligibility || []),
              duration: duration || '3 Months',
              mode: mode || 'Hybrid',
              location: location || 'Ahmedabad, Gujarat',
              internshipType: internshipType || 'Paid',
              stipend: stipend || 'Performance-based Stipend',
              availablePositions: Number(availablePositions) || 5,
              applicationDeadline: applicationDeadline ? new Date(applicationDeadline) : null,
              selectionProcess: typeof selectionProcess === 'string' ? selectionProcess : JSON.stringify(selectionProcess || []),
              benefits: typeof benefits === 'string' ? benefits : JSON.stringify(benefits || []),
              certificateDetails: certificateDetails || 'Official Verified Internship Experience Certificate by Aarnik Technology.',
              status: status || 'Active',
              isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
            },
          })
        );
      } catch (dbErr: any) {
        console.warn('[Internships API] Prisma create error (e.g. 1040 / connection limit), falling back to in-memory store:', dbErr?.message);
      }
    }

    if (!created) {
      created = await createInternshipFallback({
        title,
        slug: finalSlug,
        companyName: companyName || 'Aarnik Technology',
        companyLogo: (companyLogo || '/images/logo.png').substring(0, 500),
        image: chosenImage,
        categoryId: finalCategoryId,
        shortDescription: finalShortDescription,
        description: structuredDescription,
        responsibilities,
        requirements,
        eligibility,
        duration: duration || '3 Months',
        mode: mode || 'Hybrid',
        location: location || 'Ahmedabad, Gujarat',
        internshipType: internshipType || 'Paid',
        stipend: stipend || 'Performance-based Stipend',
        availablePositions: Number(availablePositions) || 5,
        applicationDeadline,
        selectionProcess,
        benefits,
        certificateDetails: certificateDetails || 'Official Verified Internship Experience Certificate by Aarnik Technology.',
        status: status || 'Active',
        isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
      });
    } else {
      syncInternshipToStore(created);
    }

    try {
      revalidatePath('/', 'layout');
      revalidatePath('/internship');
      revalidatePath('/internship-list');
      revalidatePath('/internships');
      revalidatePath('/internship-in-ahmedabad');
      revalidatePath('/admin/internships');
      revalidatePath('/sitemap.xml');
      if (created?.slug) {
        revalidatePath(`/internship/${created.slug}`);
      }
    } catch (e) {
      console.warn('Revalidation warning:', e);
    }

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    console.error('Create Internship error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
