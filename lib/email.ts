import nodemailer from 'nodemailer';
import { type DateConfig, getDateConfig } from './config';

// Lazy init — avoids build-time crash when env vars are not set
let _transporter: nodemailer.Transporter | null = null;
function getTransporter(): nodemailer.Transporter {
  if (!_transporter) {
    _transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }
  return _transporter;
}

// ── .ics calendar attachment ────────────────────────────
export function buildIcsAttachment(config: DateConfig): string {
  // Strip common filler words ("at") so JS Date can parse the env var string
  const sanitised = (config.time || '').replace(/\bat\b/gi, '').trim();
  const parsed = new Date(sanitised);
  const eventDate = isNaN(parsed.getTime()) ? new Date() : parsed;
  const uid = `willu-${eventDate.getTime()}@valentine`;

  // Simple VCALENDAR — most calendar apps accept this format
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WillU//Valentine//EN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(eventDate)}`,
    `DTEND:${toIcsDate(eventDate, 2)}`,
    `SUMMARY:Valentine's Date with ${config.senderName}`,
    `LOCATION:${config.location}`,
    `DESCRIPTION:Dress code: ${config.dressCode}`,
    'STATUS:CONFIRMED',
    `ORGANIZER;CN=${config.senderName}:mailto:${config.senderEmail}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

/** Convert a Date to ICS format (YYYYMMDDTHHMMSSZ). */
function toIcsDate(date: Date, addHours = 0): string {
  const d = new Date(date.getTime());
  if (addHours) d.setHours(d.getHours() + addHours);
  return d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
}

// ── Email sender ────────────────────────────────────────
export async function sendAcceptanceEmail(
  idempotencyKey: string,
): Promise<{ success: boolean; emailId: string | null; errorDetail?: string }> {
  const config = getDateConfig();

  const icsContent = buildIcsAttachment(config);

  const htmlBody = `
    <div style="font-family: Georgia, serif; max-width: 520px; margin: 0 auto; padding: 32px 16px; color: #1a1a1a;">
      <h1 style="text-align: center; font-size: 28px; margin-bottom: 24px;">You Said Yes!</h1>
      
      <p style="font-size: 16px; line-height: 1.8;">
        Dear ${config.recipientName},
      </p>
      
      <p style="font-size: 16px; line-height: 1.8;">
        Baby i know i fell short these past few weeks, but i want you to know that i am committed to making it up to you. As we planned, we will go skating for the first time. i'm looking forward for it! i love you always and forever.
      </p>
      
      <div style="background: #fdf2f8; border-radius: 12px; padding: 20px; margin: 24px 0;">
        <p style="margin: 0 0 8px; font-weight: bold;">📍 Where</p>
        <p style="margin: 0 0 16px;">${config.location}</p>
        
        <p style="margin: 0 0 8px; font-weight: bold;">🕖 When</p>
        <p style="margin: 0 0 16px;">${config.time}</p>
        
        <p style="margin: 0 0 8px; font-weight: bold;">👗 Dress Code</p>
        <p style="margin: 0;">${config.dressCode}</p>
      </div>
      
      <p style="font-size: 16px; line-height: 1.8;">
        I've attached a calendar invite so you won't forget. 
        Don't you dare forget, or i'll have to come and get you myself 😘
      </p>
      
      <p style="font-size: 16px; line-height: 1.8; margin-top: 24px;">
        With love,<br/>
        ${config.senderName}
      </p>
    </div>
  `;

  try {
    const info = await getTransporter().sendMail({
      from: `${config.senderName} <${process.env.GMAIL_USER}>`,
      to: config.recipientEmail,
      subject: 'You Said Yes! 💝',
      html: htmlBody,
      attachments: [
        {
          filename: 'valentines-date.ics',
          content: icsContent,
          contentType: 'text/calendar; method=PUBLISH',
        },
      ],
      headers: {
        'X-Idempotency-Key': idempotencyKey,
      },
    });

    return { success: true, emailId: info.messageId ?? null };
  } catch (err) {
    console.error('Email send failed:', err);
    return { success: false, emailId: null, errorDetail: String(err) };
  }
}
