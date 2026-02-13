// ── Game Constants ───────────────────────────────────────
export const TARGET_WORDS = ['WILL', 'YOU', 'BE', 'MY'] as const;
export const REVEAL_WORD = 'VALENTINE';
export const FULL_PHRASE = `${TARGET_WORDS.join(' ')} ${REVEAL_WORD}?`;

// Timing (seconds)
export const HINT_DELAY_S = 30;
export const REVEAL_DELAY_S = 60;

// ── DateConfig (server-side, from env vars) ─────────────
export interface DateConfig {
  recipientEmail: string;
  recipientName: string;
  senderEmail: string;
  senderName: string;
  location: string;
  time: string;
  dressCode: string;
}

export function getDateConfig(): DateConfig {
  return {
    recipientEmail: process.env.RECIPIENT_EMAIL ?? '',
    recipientName: process.env.RECIPIENT_NAME ?? '',
    senderEmail: process.env.SENDER_EMAIL ?? '',
    senderName: process.env.SENDER_NAME ?? '',
    location: process.env.DATE_LOCATION ?? '',
    time: process.env.DATE_TIME ?? '',
    dressCode:
      process.env.DRESS_CODE ?? 'Something that makes you feel beautiful',
  };
}
