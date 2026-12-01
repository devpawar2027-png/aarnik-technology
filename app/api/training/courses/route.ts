import { NextRequest, NextResponse } from 'next/server';
import {
  getTrainingCourses,
  createTrainingCourse,
  updateTrainingCourse,
  deleteTrainingCourse,
} from '@/lib/training-service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const search = searchParams.get('search') || undefined;
    const featured = searchParams.get('featured') === 'true';
    const trending = searchParams.get('trending') === 'true';

    const courses = await getTrainingCourses({
      category,
      search,
      featured,
      trending,
    });

    return NextResponse.json({ success: true, courses });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title || !body.slug) {
      return NextResponse.json(
        { success: false, error: 'Course title and slug are required.' },
        { status: 400 }
      );
    }
    const created = await createTrainingCourse(body);
    return NextResponse.json({ success: true, course: created });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...data } = body;
    if (!id) {
      return NextResponse.json({ success: false, error: 'Course ID is required.' }, { status: 400 });
    }
    const updated = await updateTrainingCourse(Number(id), data);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Course not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, course: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Course ID is required.' }, { status: 400 });
    }
    const deleted = await deleteTrainingCourse(Number(id));
    return NextResponse.json({ success: deleted });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

