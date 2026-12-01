import { NextRequest, NextResponse } from 'next/server';
import { submitTrainingInquiry, getTrainingInquiries, updateTrainingInquiryStatus } from '@/lib/training-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { fullName, phone, email, city, course, preferredMode, message } = body;

    // Strict Validations
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 8) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid mobile / contact number.' },
        { status: 400 }
      );
    }

    if (!city || typeof city !== 'string' || city.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your city / location.' },
        { status: 400 }
      );
    }

    if (!course || typeof course !== 'string' || course.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please select a course or technology.' },
        { status: 400 }
      );
    }

    if (email && typeof email === 'string' && email.trim().length > 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return NextResponse.json(
          { success: false, error: 'Please enter a valid email address.' },
          { status: 400 }
        );
      }
    }

    const result = await submitTrainingInquiry({
      fullName,
      phone,
      email: email || 'not-provided@aarnik.com',
      city,
      course,
      preferredMode: preferredMode || 'Classroom',
      message: message || '',
    });

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to submit inquiry.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your training inquiry has been successfully received. A training advisor will contact you shortly.',
      id: result.id,
    });
  } catch (err: any) {
    console.error('Training inquiry API error:', err);
    return NextResponse.json(
      { success: false, error: 'An unexpected server error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') || undefined;
    const inquiries = await getTrainingInquiries(status);
    return NextResponse.json({ success: true, inquiries });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing ID or status' }, { status: 400 });
    }
    await updateTrainingInquiryStatus(Number(id), String(status));
    return NextResponse.json({ success: true, message: 'Status updated' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

