import { NextResponse } from 'next/server';
import { createJobApplication } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      jobId,
      jobTitle,
      applicantName,
      email,
      phone,
      experience,
      resumeUrl,
      coverLetter,
    } = body;

    if (!applicantName || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required to submit an application.' },
        { status: 400 }
      );
    }

    const application = await createJobApplication({
      jobId: Number(jobId) || 1,
      jobTitle: jobTitle || 'General Application',
      applicantName,
      email,
      phone,
      experience: experience || '2 - 3 Years',
      resumeUrl,
      coverLetter,
    });

    return NextResponse.json(
      { success: true, message: 'Application submitted successfully', data: application },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Job Application API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your application.' },
      { status: 500 }
    );
  }
}

