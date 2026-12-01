import { NextRequest, NextResponse } from 'next/server';
import { createContactEnquiry } from '@/lib/db';
import { revalidatePath } from 'next/cache';

// Rate-limiting / deduplication cache in memory
const recentInquiries = new Map<string, number>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, technology, message } = body;

    // 1. Validation
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return NextResponse.json({ error: 'Please enter your valid full name (at least 2 characters).' }, { status: 400 });
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      return NextResponse.json({ error: 'Please provide a valid contact mobile number.' }, { status: 400 });
    }

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanTech = (technology && typeof technology === 'string' ? technology.trim() : 'General Inquiry');
    const cleanMsg = (message && typeof message === 'string' ? message.trim() : `Interested in ${cleanTech} Internship Program at Aarnik Technology.`);

    // 2. Anti-spam throttle (prevent double-clicks within 30 seconds from same email)
    const throttleKey = `${cleanEmail}:${cleanTech}`;
    const now = Date.now();
    const lastSent = recentInquiries.get(throttleKey);
    if (lastSent && now - lastSent < 30000) {
      return NextResponse.json(
        { error: 'You have already submitted an inquiry for this program. Our admissions counselor will contact you shortly.' },
        { status: 429 }
      );
    }
    recentInquiries.set(throttleKey, now);

    // 3. Save into persistent contact_enquiries database & memory store
    const saved = await createContactEnquiry({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: `Internship Inquiry: ${cleanTech}`,
      message: `${cleanMsg}\n\n[Inquiry Meta: Program: ${cleanTech} | Channel: Landing Page (/internship-in-ahmedabad)]`,
    });

    // 4. Instant cache revalidation
    try {
      revalidatePath('/admin/enquiries');
      revalidatePath('/admin');
    } catch (e) {}

    return NextResponse.json(
      {
        success: true,
        message: 'Your internship inquiry has been submitted successfully! Our senior technical counselor will contact you shortly.',
        data: saved,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('[API /api/inquiries/internship] Error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your inquiry. Please call us directly.' },
      { status: 500 }
    );
  }
}
