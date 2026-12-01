import { NextResponse } from 'next/server';
import { getInternships, getInternshipCategories } from '@/lib/internship-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.max(1, parseInt(searchParams.get('limit') || '12', 10) || 12);

    const search = searchParams.get('search') || undefined;
    const category = searchParams.get('category') || undefined;
    const duration = searchParams.get('duration') || undefined;
    const mode = searchParams.get('mode') || undefined;
    const location = searchParams.get('location') || undefined;
    const type = searchParams.get('type') || undefined;

    const { internships, total } = await getInternships({
      page,
      limit,
      search: search && search !== 'all' ? search : undefined,
      category: category && category !== 'all' ? category : undefined,
      duration: duration && duration !== 'all' ? duration : undefined,
      mode: mode && mode !== 'all' ? mode : undefined,
      location: location && location !== 'all' ? location : undefined,
      type: type && type !== 'all' ? type : undefined,
    });

    const totalPages = Math.ceil(total / limit) || 1;

    return NextResponse.json({
      success: true,
      data: internships,
      pagination: {
        currentPage: page,
        pageSize: limit,
        totalRecords: total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error: any) {
    console.error('API /api/internships error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch internships',
      },
      { status: 500 }
    );
  }
}

