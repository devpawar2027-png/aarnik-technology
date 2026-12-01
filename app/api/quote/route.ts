import { NextResponse } from 'next/server';
import { createQuoteRequest } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      company,
      serviceRequired,
      budget,
      timeline,
      projectDetails,
    } = body;

    if (!name || !email || !phone || !serviceRequired || !projectDetails) {
      return NextResponse.json(
        { error: 'Please provide all mandatory project details.' },
        { status: 400 }
      );
    }

    const quote = await createQuoteRequest({
      name,
      email,
      phone,
      company,
      serviceRequired,
      budget,
      timeline,
      projectDetails,
    });

    return NextResponse.json(
      { success: true, message: 'Quote request submitted successfully', data: quote },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Quote API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your quote request.' },
      { status: 500 }
    );
  }
}

