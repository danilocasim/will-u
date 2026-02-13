import { Resend } from 'resend';
import { type DateConfig, getDateConfig } from './config';

// Lazy init — avoids build-time crash when RESEND_API_KEY is not set
let _resend: Resend | null = null;
function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

// ── .ics calendar attachment ────────────────────────────
export function buildIcsAttachment(config: DateConfig): string {
  // Parse the human-readable time into a rough ISO date for the .ics
  // Falls back to a placeholder if parsing fails
  const now = new Date();
  const eventDate = config.time || now.toISOString();

  // Simple VCALENDAR — most calendar apps accept this format
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WillU//Valentine//EN',
    'BEGIN:VEVENT',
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

/** Convert a date string to ICS format (YYYYMMDDTHHMMSSZ). */
function toIcsDate(dateStr: string, addHours = 0): string {
  try {
    const d = new Date(dateStr);
    if (addHours) d.setHours(d.getHours() + addHours);
    return d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '');
  } catch {
    // Fallback: return as-is without formatting
    return dateStr.replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }
}

// ── Email sender ────────────────────────────────────────
export async function sendAcceptanceEmail(
  idempotencyKey: string,
): Promise<{ success: boolean; emailId: string | null }> {
  const config = getDateConfig();

  const icsContent = buildIcsAttachment(config);
  const icsBase64 = Buffer.from(icsContent).toString('base64');

  const htmlBody = `
    <div style="font-family: Georgia, serif; max-width: 520px; margin: 0 auto; padding: 32px 16px; color: #1a1a1a;">
      <h1 style="text-align: center; font-size: 28px; margin-bottom: 24px;">You Said Yes ❤️</h1>
      
      <p style="font-size: 16px; line-height: 1.8;">
        Dear ${config.recipientName},
      </p>
      
      <p style="font-size: 16px; line-height: 1.8;">
        I can't stop smiling. You said yes, and now I get to plan 
        the most special evening for us.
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
        Not that I'd let you. 😊
      </p>
      
      <p style="font-size: 16px; line-height: 1.8; margin-top: 24px;">
        With love,<br/>
        ${config.senderName}
      </p>
    </div>
  `;

  try {
    const { data, error } = await getResend().emails.send(
      {
        from: `${config.senderName} <${config.senderEmail}>`,
        to: [config.recipientEmail],
        subject: 'You Said Yes ❤️',
        html: htmlBody,
        attachments: [
          {
            filename: 'valentines-date.ics',
            content: icsBase64,
            contentType: 'text/calendar',
          },
        ],
      },
      {
        headers: {
          'Idempotency-Key': idempotencyKey,
        },
      },
    );

    if (error) {
      console.error('Resend error:', error);
      return { success: false, emailId: null };
    }

    return { success: true, emailId: data?.id ?? null };
  } catch (err) {
    console.error('Email send failed:', err);
    return { success: false, emailId: null };
  }
}
