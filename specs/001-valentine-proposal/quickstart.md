# Quickstart: Valentine's Day Proposal Experience

## Prerequisites

- Node.js 20+
- npm 10+
- A Resend account (free tier: [resend.com](https://resend.com))
- A verified domain on Resend (or use `onboarding@resend.dev` for testing)

## Setup

```bash
# Clone and enter the project
git clone <repo-url> will-u
cd will-u

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
```

## Environment Variables

Edit `.env.local` with your values:

```env
# Resend (email provider)
RESEND_API_KEY=re_xxxxxxxxxxxx

# Recipient details
RECIPIENT_EMAIL=her@email.com
RECIPIENT_NAME=My Love

# Sender (the "from" address - must be verified domain on Resend)
SENDER_EMAIL=valentine@yourdomain.com
SENDER_NAME=Danilo

# Date details (shown in the email)
DATE_LOCATION=Restaurant Name, City
DATE_TIME=February 14, 2026 at 7:00 PM
DRESS_CODE=Something that makes you feel beautiful
```

## Music Asset

Place a royalty-free MP3 file at:

```
public/music/background.mp3
```

Recommended: soft piano, ukulele, or music-box instrumental. Keep under 2MB for fast mobile loading. Good sources:

- [Pixabay Music](https://pixabay.com/music/) (free, no attribution)
- Search for "cute piano" or "romantic music box"

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on your phone (or use Chrome DevTools mobile emulator).

## Testing

```bash
# Unit tests (game logic, email payload)
npm test

# E2E tests (full flow)
npm run test:e2e
```

## Deployment (Vercel)

```bash
# Option 1: Vercel CLI
npx vercel

# Option 2: Connect GitHub repo on vercel.com
# Push to main → auto-deploys
```

Set environment variables in the Vercel dashboard (Settings → Environment Variables) with the same keys from `.env.local`.

## Testing the Email

1. Set `RECIPIENT_EMAIL` to your own test email
2. Run the experience locally
3. Go through all phases and tap YES
4. Check your inbox for "You Said Yes ❤️"
5. When confirmed working, update `RECIPIENT_EMAIL` to the actual recipient

## Sharing the Link

Send the Vercel deployment URL to the recipient. The experience works best on mobile — send it via text message for the most natural moment.
