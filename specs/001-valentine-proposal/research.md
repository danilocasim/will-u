# Research: Valentine's Day Proposal Experience

**Date**: 2026-02-13 | **Branch**: `001-valentine-proposal`

## Email Sending (Resend + Next.js API Route)

**Decision**: Use Resend SDK via Next.js App Router API route (`app/api/accept/route.ts`)
**Rationale**: Resend provides a simple Node SDK (`npm install resend`), free tier allows 100 emails/day (3,000/month), and natively supports an `Idempotency-Key` header for deduplication. Server-side sending keeps the API key unexposed.
**Alternatives considered**:

- EmailJS (client-side): simpler setup but exposes API key in browser; rejected for security
- Nodemailer + SMTP: more setup, no built-in idempotency; rejected for complexity

**Key details**:

- `resend.emails.send()` accepts `html`, `attachments`, custom headers
- Idempotency keys expire after 24 hours, max 256 chars — use a client-generated UUID stored in localStorage
- Free tier requires a verified custom domain for production (can use `onboarding@resend.dev` for testing)
- Attachments: pass `content` as Base64-encoded string with `contentType: 'text/calendar'`

## Calendar Attachment (.ics)

**Decision**: Hand-roll the VCALENDAR string (20 lines of text)
**Rationale**: The .ics format is simple for a single event. Avoids adding the `ics` npm package for a trivial template. The format is well-documented (RFC 5545).
**Alternatives considered**:

- `ics` npm package: correct UID generation and escaping, but overkill for one static event

## Animation Library

**Decision**: Use `motion` package (v12.x, formerly Framer Motion) for interactive animations + pure CSS `@keyframes` for petals
**Rationale**: Motion provides `layoutId` for FLIP-style letter tile animations (grid → "VALENTINE"), `AnimatePresence` for the No button exit, variant orchestration for text sequences, and gesture support (`onTap`). Pure CSS is more performant for 30-50 continuously looping petal elements.
**Alternatives considered**:

- GSAP: powerful but fights React's declarative model; rejected
- react-spring: lacks layout/FLIP animation support; rejected
- Pure CSS only: cannot handle FLIP layout animations for letter tiles; rejected for tiles, used for petals

**Key details**:

- Import as `import { motion, AnimatePresence } from "motion/react"`
- All animated components must be in `"use client"` files (not RSC)
- `layoutId` on letter tiles enables automatic FLIP animation when tiles move from grid to phrase bar
- `borderRadius` must be in `style={}` prop (not CSS class) for layout animation scale correction
- `stagger()` function for sequential text reveals
- `onAnimationComplete` callbacks for coordinating music timing

## Audio Playback

**Decision**: HTML5 `<audio>` element with JavaScript volume control
**Rationale**: Simplest approach for continuous background music with volume swell/shift. No need for Web Audio API complexity for basic playback + volume changes.
**Alternatives considered**:

- Web Audio API (`AudioContext`): more control over real-time audio processing, but overkill for volume ramp + playback rate adjustment
- Howler.js: good abstraction but unnecessary dependency for single-track playback

**Key details**:

- Use `audio.play()` triggered on first user tap (respects autoplay policies)
- Volume swell: smooth `audio.volume` transition via `requestAnimationFrame` or `setInterval`
- Celebratory tone shift: slight `audio.playbackRate` bump (1.0 → 1.03) for warmth perception
- Graceful degradation: wrap `play()` in try/catch; if blocked, experience continues silently
- Mute toggle: simple `audio.muted` property toggle

## Styling

**Decision**: Tailwind CSS 4 with custom CSS for animation keyframes
**Rationale**: Tailwind provides utility-first responsive design out of the box. Custom CSS only needed for `@keyframes` (petal fall/sway) and letter tile layout animation helpers. Tailwind's `animate-*` utilities handle simple fades and transforms.
**Alternatives considered**:

- CSS Modules: more isolation but slower to write for a single-page app; rejected
- styled-components: runtime CSS-in-JS adds overhead and complexity; rejected

## Deduplication Strategy

**Decision**: Client-side localStorage flag + server-side Resend idempotency key
**Rationale**: Double layer prevents duplicate emails. Client generates a UUID on first acceptance, stores in localStorage, sends as `idempotencyKey` to the API route. Server passes it as Resend's `Idempotency-Key` header. Even if localStorage is cleared, Resend deduplicates within 24 hours.
**Alternatives considered**:

- Database (e.g., Vercel KV): adds infrastructure for a single boolean flag; rejected for over-engineering
- Server-only rate limiting: doesn't prevent same-client resends without persistence

## Deployment

**Decision**: Vercel (auto-deployment from GitHub)
**Rationale**: Native Next.js support, automatic SSL, edge network, free tier sufficient for personal project. Zero configuration needed — Vercel auto-detects Next.js.
**Alternatives considered**:

- Netlify: good but Next.js support is a plugin; Vercel is the native platform
- Self-hosted: unnecessary complexity for a one-use personal project
