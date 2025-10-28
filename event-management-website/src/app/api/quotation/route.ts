import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { name, email, phone, eventType, eventDate, guestCount } = body;

    if (!name || !email || !phone || !eventType || !eventDate || !guestCount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification to admin
    // 3. Send confirmation email to user
    // 4. Integrate with CRM

    // For now, we'll just log and return success
    console.log('New quotation request:', body);

    // Simulate sending email (replace with actual email service)
    // await sendEmail({
    //   to: email,
    //   subject: 'We received your quotation request!',
    //   body: `Hi ${name}, we'll send your quote within 20 minutes...`
    // });

    return NextResponse.json(
      {
        success: true,
        message: 'Quotation request received. We\'ll contact you within 20 minutes!',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing quotation:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}