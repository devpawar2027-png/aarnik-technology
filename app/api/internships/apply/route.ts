import { NextResponse } from 'next/server';
import { createInternshipApplication, checkDuplicateApplication } from '@/lib/internship-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      internshipId,
      fullName,
      email,
      phone,
      college,
      qualification,
      course,
      graduationYear,
      skills,
      resume,
      portfolioUrl,
      linkedInUrl,
      message,
    } = body;

    // 1. Mandatory Fields Validation
    if (!internshipId || !fullName || !email || !phone || !college || !resume) {
      return NextResponse.json(
        { error: 'Please provide all mandatory fields: Full Name, Email, Phone, College, and Resume.' },
        { status: 400 }
      );
    }

    // 2. Email Format Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // 3. Mobile Number Validation
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    // 4. Duplicate Application Prevention (Same email for same internship)
    const isDuplicate = await checkDuplicateApplication(Number(internshipId), email);
    if (isDuplicate) {
      return NextResponse.json(
        {
          error:
            'You have already submitted an application for this specific internship using this email address. Our team is currently reviewing your submission.',
        },
        { status: 409 }
      );
    }

    // 5. Save to MySQL via Service Layer
    const sanitizedSkills = Array.isArray(skills)
      ? skills.join(', ')
      : typeof skills === 'string'
      ? skills
      : '';

    const application = await createInternshipApplication({
      internshipId: Number(internshipId),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      college: college.trim(),
      qualification: String(qualification || 'B.Tech / B.E.'),
      course: String(course || 'Computer Engineering'),
      graduationYear: String(graduationYear || '2026'),
      skills: sanitizedSkills,
      resume,
      portfolioUrl: portfolioUrl || null,
      linkedInUrl: linkedInUrl || null,
      message: message || null,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Your internship application has been submitted and registered successfully.',
        data: application,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Internship Application API Error:', error);
    return NextResponse.json(
      { error: error.message || 'An unexpected server error occurred while processing your application.' },
      { status: 500 }
    );
  }
}

