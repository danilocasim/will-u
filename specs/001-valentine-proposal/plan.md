# Implementation Plan: Valentine's Day Proposal Experience

**Branch**: `001-valentine-proposal` | **Date**: 2026-02-13 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-valentine-proposal/spec.md`

## Summary

An interactive, mobile-first Valentine's Day proposal web experience built with Next.js 15 (App Router) and Tailwind CSS 4. The single-page experience flows through five sequential phases: Landing (emotional text) → Scramble (word game) → Reveal (VALENTINE animation) → Response (YES/No) → Celebration (petals + email trigger). A Next.js API route sends the acceptance email server-side via Resend. Background music plays throughout with volume dynamics at key moments. Deployed to Vercel.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+ (runtime for API route)
**Primary Dependencies**: Next.js 15 (App Router), Tailwind CSS 4, Resend (email), Framer Motion (animations)
**Storage**: localStorage (client-side acceptance deduplication only — no database)
**Testing**: Playwright (E2E across phases), Vitest (unit for game logic)
**Target Platform**: Mobile web (iOS Safari, Android Chrome) — minimum 320px width
**Project Type**: web (Next.js single-page app with API route)
**Performance Goals**: 60fps animations, <3s initial load on 4G, <1s music start after first tap
**Constraints**: Royalty-free music <2MB, no user authentication, single pre-configured recipient
**Scale/Scope**: 1 page, 1 recipient, 1 email — micro-scale personal project

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

No constitution file exists (`/.specify/memory/constitution.md` not found). No architectural gates to evaluate. Gate passes by default — proceed to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/001-valentine-proposal/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── api.yaml         # POST /api/accept endpoint
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
app/
├── page.tsx                   # Main single-page experience (all 5 phases)
├── layout.tsx                 # Root layout: metadata, fonts, Tailwind
├── globals.css                # Tailwind directives + custom animations
└── api/
    └── accept/
        └── route.ts           # POST /api/accept — sends email via Resend

components/
├── phases/
│   ├── Landing.tsx            # Emotional text sequence + Start button
│   ├── Scramble.tsx           # Letter grid, word detection, timer
│   ├── Reveal.tsx             # VALENTINE animation + full reveal
│   ├── Response.tsx           # YES/No buttons + slide interaction
│   └── Celebration.tsx        # Petals animation + sequential text
├── ui/
│   ├── LetterTile.tsx         # Individual letter in the grid
│   ├── PhraseBar.tsx          # "WILL YOU BE MY ___" display
│   ├── PetalAnimation.tsx     # Falling petals canvas/CSS
│   └── MuteToggle.tsx         # Mute/unmute icon button
└── AudioController.tsx        # Music playback, swell, shift, mute

lib/
├── config.ts                  # EmailJS-free: Resend key, recipient, date details
├── game-logic.ts              # Word detection, letter grid generation, impossibility logic
├── email.ts                   # Server-side email send + .ics generation
└── use-phase.ts               # React hook: phase state machine

public/
└── music/
    └── background.mp3         # Royalty-free cute instrumental (<2MB)

tests/
├── e2e/
│   └── proposal-flow.spec.ts  # Playwright: full flow landing→celebration
└── unit/
    ├── game-logic.test.ts     # Word detection, grid, impossibility
    └── email.test.ts          # Email payload generation
```

**Structure Decision**: Next.js App Router with `app/` directory for routing, `components/` for React components organized by phase, `lib/` for shared logic, `public/` for static assets. Single API route at `/api/accept` for server-side email. No separate backend project needed.

## Complexity Tracking

No constitution violations to track. This is a minimal single-page application with one API route — well within simplicity bounds for any reasonable constitution.
