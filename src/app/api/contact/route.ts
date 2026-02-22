import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, eventType, guests, message } = body;

    // Validate required fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    // In production, configure with real SMTP credentials via env vars
    // For development, log to console
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Malaram's Website" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || 'naresh@malaram.in',
        replyTo: email,
        subject: `New Enquiry from ${name} — ${eventType || 'General'}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px;">
            <h2 style="color: #1B4332;">New Event Enquiry</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; font-weight: bold; color: #1B4332;">Name</td><td style="padding: 8px;">${name}</td></tr>
              <tr style="background: #FDF8F0;"><td style="padding: 8px; font-weight: bold; color: #1B4332;">Email</td><td style="padding: 8px;">${email}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #1B4332;">Phone</td><td style="padding: 8px;">${phone}</td></tr>
              <tr style="background: #FDF8F0;"><td style="padding: 8px; font-weight: bold; color: #1B4332;">Event Type</td><td style="padding: 8px;">${eventType || 'Not specified'}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #1B4332;">Guests</td><td style="padding: 8px;">${guests || 'Not specified'}</td></tr>
              <tr style="background: #FDF8F0;"><td style="padding: 8px; font-weight: bold; color: #1B4332;">Message</td><td style="padding: 8px;">${message}</td></tr>
            </table>
          </div>
        `,
      });
    } else {
      // Development fallback — log to console
      console.log('=== New Contact Form Submission ===');
      console.log({ name, email, phone, eventType, guests, message });
      console.log('=================================');
      console.log('Note: Configure SMTP_HOST, SMTP_USER, SMTP_PASS env vars for email delivery.');
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to process your enquiry. Please try again.' },
      { status: 500 }
    );
  }
}
