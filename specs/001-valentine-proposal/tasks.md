# Tasks: Valentine's Day Proposal Experience

**Input**: Design documents from `/specs/001-valentine-proposal/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.yaml, quickstart.md

**Tests**: Not explicitly requested — test tasks omitted. Add test phases per user story if TDD is desired.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **App Router**: `app/` at repository root (pages, layout, API routes)
- **Components**: `components/phases/` (phase screens), `components/ui/` (reusable UI)
- **Shared logic**: `lib/` (hooks, utilities, config)
- **Static assets**: `public/` (music)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Next.js 15 project with TypeScript and Tailwind CSS 4, install all dependencies, establish directory structure from plan.md

- [x] T001 Initialize Next.js 15 project with TypeScript and Tailwind CSS 4 and create directory structure per plan.md (app/, components/phases/, components/ui/, lib/, public/music/)
- [x] T002 Install additional dependencies: motion (v12.x), resend, uuid; dev dependencies: @types/uuid

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented — phase state machine, shared config, global styles, root layout, and page orchestrator

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 [P] Implement global styles in app/globals.css with Tailwind CSS 4 directives, dark theme base (bg-black, text-white), @keyframes for petal-fall and petal-sway animations, fade-in utility classes
- [x] T004 [P] Create shared config module in lib/config.ts exporting DateConfig type and reading from environment variables (RECIPIENT_EMAIL, RECIPIENT_NAME, SENDER_EMAIL, SENDER_NAME, DATE_LOCATION, DATE_TIME, DRESS_CODE) plus game word constants (TARGET_WORDS, REVEAL_WORD)
- [x] T005 [P] Create phase state machine hook in lib/use-phase.ts with PhaseState type ('landing' | 'scramble' | 'reveal' | 'response' | 'celebration'), strictly sequential transitions, and goToNextPhase() function
- [x] T006 [P] Configure root layout in app/layout.tsx with metadata (title: "Will You?", viewport for mobile), font loading, dark background, and Tailwind CSS integration
- [x] T007 Create main page orchestrator in app/page.tsx as "use client" component using usePhase hook with switch/case rendering for each phase (placeholder divs initially, replaced as phase components are built)

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — Emotional Landing & Word Scramble Game (Priority: P1) 🎯 MVP

**Goal**: Recipient opens link, reads emotional landing text with tap-to-continue, enters word scramble game, finds WILL/YOU/BE/MY locking into phrase bar, then after 60s or "I Give Up" the remaining letters animate into VALENTINE revealing the full phrase

**Independent Test**: Open the app URL, tap through landing text, play the scramble game to find all four words, wait for or trigger the VALENTINE auto-reveal, confirm full phrase "WILL YOU BE MY VALENTINE?" displays

### Implementation for User Story 1

- [x] T008 [P] [US1] Create Landing phase component in components/phases/Landing.tsx with sequentially fading text lines ("Some words are easy to say." → "Some words are harder." → "I've been trying to find the right words..." → "Can you help me?"), tap-to-continue progression, and [ Start ] button using motion for fade animations
- [x] T009 [P] [US1] Implement game logic module in lib/game-logic.ts with functions: generateLetterGrid() creating LetterTile[] for WILL+YOU+BE+MY+VALENTINE letters, checkWordMatch() detecting valid word selections, isValentineImpossible() ensuring VALENTINE cannot be manually solved, and triggerReveal() returning target positions for VALENTINE animation
- [x] T010 [P] [US1] Create LetterTile component in components/ui/LetterTile.tsx as motion.div with layoutId for FLIP animations, tap handler, visual states (available/selected/locked/valentine) styled with Tailwind, borderRadius in style prop for layout animation correction
- [x] T011 [P] [US1] Create PhraseBar component in components/ui/PhraseBar.tsx displaying "WILL YOU BE MY \_\_\_" with slots that fill as words are found, using motion layout animations to receive locked tiles
- [x] T012 [US1] Create Scramble phase component in components/phases/Scramble.tsx integrating LetterTile grid, PhraseBar, word selection logic from game-logic.ts, 60-second countdown timer with hint text "Some words don't need solving..." fading in at 30 seconds via motion animate, "I Give Up" button, and auto-reveal trigger at 60 seconds that transitions to Reveal phase
- [x] T013 [US1] Create Reveal phase component in components/phases/Reveal.tsx with VALENTINE letter tiles animating into final position via motion layoutId FLIP, full-screen "WILL YOU BE MY VALENTINE?" display with dramatic entrance animation, then auto-transition to Response phase

**Checkpoint**: User Story 1 fully functional — landing through reveal testable independently

---

## Phase 4: User Story 2 — Yes / No Interaction (Priority: P1)

**Goal**: After the full reveal, recipient sees YES ❤️ and No buttons. No slides away with "I'll keep asking." text. YES ❤️ transitions to celebration.

**Independent Test**: Reach the reveal screen, tap No (verify slide-away + "I'll keep asking." text + YES remains), then tap YES (verify transition to celebration phase)

### Implementation for User Story 2

- [x] T014 [US2] Create Response phase component in components/phases/Response.tsx with "YES ❤️" and "No" buttons using motion AnimatePresence: No button slides away on tap with "I'll keep asking." fade-in text, YES ❤️ remains available, YES tap calls goToNextPhase() to transition to celebration

**Checkpoint**: User Stories 1 AND 2 functional — full flow from landing to response interaction

---

## Phase 5: User Story 3 — Post-Acceptance Celebration & Email Trigger (Priority: P1)

**Goal**: After YES ❤️, animated petals fall, sequential text fades in ("Thank you for choosing me." → "Now let me choose you." → "Check your email ❤️"), and acceptance email with .ics attachment is sent via Resend

**Independent Test**: Complete the YES flow, verify petal animation plays, text appears sequentially, email arrives with subject "You Said Yes ❤️" containing date details and .ics calendar attachment, refresh page and verify email is NOT sent again

### Implementation for User Story 3

- [x] T015 [P] [US3] Implement email sender with .ics calendar generation in lib/email.ts: buildIcsAttachment() creating VCALENDAR string from DateConfig, sendAcceptanceEmail() composing HTML email body with personal message from SENDER_NAME, date location, time, dress code, and Base64-encoded .ics attachment
- [x] T016 [P] [US3] Create PetalAnimation component in components/ui/PetalAnimation.tsx rendering 30-50 petal div elements with randomized CSS animation-duration (4-8s), animation-delay (0-5s), horizontal position, and opacity using the @keyframes petal-fall/petal-sway from globals.css
- [x] T017 [US3] Create acceptance API route in app/api/accept/route.ts: validate AcceptanceRequest body (accepted, timestamp, idempotencyKey per contracts/api.yaml), call sendAcceptanceEmail() from lib/email.ts, pass idempotencyKey as Resend Idempotency-Key header, return AcceptanceResponse with success and emailId
- [x] T018 [US3] Create Celebration phase component in components/phases/Celebration.tsx rendering PetalAnimation background, sequential text fade-in ("Thank you for choosing me." → "Now let me choose you." → "Check your email ❤️") using motion stagger(), and firing POST /api/accept on mount
- [x] T019 [US3] Implement localStorage deduplication in components/phases/Celebration.tsx: on first YES, generate UUID v4 idempotencyKey, store AcceptanceRecord in localStorage under key 'valentine-accepted', check localStorage before calling API, skip API call if record exists, show celebration screen regardless

**Checkpoint**: All P1 stories complete — full experience from landing through email delivery

---

## Phase 6: User Story 4 — Background Music (Priority: P2)

**Goal**: Cute instrumental music plays from first tap, continues across all phases, swells at reveal, shifts warmer at celebration, with mute toggle always visible

**Independent Test**: Open the app, tap to advance landing text (verify music starts within 1s), play through all phases (verify continuous playback), observe swell at reveal and tone shift at celebration, toggle mute on/off at various points

### Implementation for User Story 4

- [ ] T021 [P] [US4] Create AudioController component in components/AudioController.tsx managing HTML5 audio element: startPlayback() triggered on first user tap, volume swell via requestAnimationFrame for reveal moment, playbackRate shift (1.0 → 1.03) for celebration warmth, try/catch graceful degradation if browser blocks audio, expose ref for parent control
- [ ] T022 [P] [US4] Create MuteToggle component in components/ui/MuteToggle.tsx as a small unobtrusive icon button (speaker/muted icon) fixed in corner, toggling audio.muted property, styled with Tailwind (low opacity, subtle hover)
- [ ] T023 [US4] Integrate audio playback across phases in app/page.tsx: render AudioController and MuteToggle, trigger startPlayback() on first Landing tap via callback, trigger volume swell on phase transition to 'reveal', trigger playbackRate shift on transition to 'celebration', pass muted state between MuteToggle and AudioController

**Checkpoint**: Full experience now has emotional music layer enhancing every phase

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements affecting multiple user stories

- [ ] T024 [P] Create .env.example at project root with all required environment variables (RESEND_API_KEY, RECIPIENT_EMAIL, RECIPIENT_NAME, SENDER_EMAIL, SENDER_NAME, DATE_LOCATION, DATE_TIME, DRESS_CODE) and inline comments
- [ ] T025 [P] Add mobile-first responsive refinements across all phase components: verify touch targets ≥44px, font scaling for 320px–428px viewports, safe area insets for notched devices, prevent zoom on input focus
- [ ] T026 Run quickstart.md end-to-end validation: npm run dev starts without errors, all phases render and transition correctly, email sends successfully with .ics attachment, music plays and mute works, experience is smooth on mobile viewport

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — **BLOCKS all user stories**
- **User Stories (Phases 3–6)**: All depend on Foundational phase completion
  - P1 stories (US1 → US2 → US3) should be completed in order (sequential phase flow)
  - P2 story (US4) can start after Foundational (independent component files)
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational — no dependencies on other stories
- **US2 (P1)**: Can start after Foundational — no code dependency on US1, but testing requires US1's flow to reach Response phase
- **US3 (P1)**: Can start after Foundational — component files are independent, but testing requires US1+US2 flow to reach Celebration phase
- **US4 (P2)**: Can start after Foundational — independent component files, integration task modifies page.tsx

### Within Each User Story

- Models/logic modules before components that consume them
- UI primitives (LetterTile, PhraseBar) before composite components (Scramble)
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

Within Phase 2 (Foundational):

- T003, T004, T005, T006 — all [P], different files, no cross-dependencies

Within Phase 3 (US1):

- T008, T009, T010, T011 — all [P], different files
- T012 depends on T009 + T010 + T011 (uses game logic + UI components)
- T013 depends on T010 (uses LetterTile for animation)

Within Phase 5 (US3):

- T015, T016 — both [P], different files
- T017 depends on T015 (imports email module)
- T018 depends on T016 (renders PetalAnimation)
- T019 depends on T017 + T018 (adds dedup to Celebration + API call)

Within Phase 6 (US4):

- T021, T022 — both [P], different files
- T023 depends on T021 + T022 (wires them together)

Within Phase 7 (Polish):

- T024, T025 — both [P], different files

---

## Parallel Example: User Story 1

```text
# Step 1 — Launch all independent tasks together:
T008: Landing.tsx          (no deps within US1)
T009: game-logic.ts        (no deps within US1)
T010: LetterTile.tsx        (no deps within US1)
T011: PhraseBar.tsx         (no deps within US1)

# Step 2 — After T009 + T010 + T011 complete:
T012: Scramble.tsx          (imports game-logic, LetterTile, PhraseBar)

# Step 3 — After T010 complete:
T013: Reveal.tsx            (imports LetterTile for FLIP animation)
```

## Parallel Example: User Story 3

```text
# Step 1 — Launch independent tasks:
T015: lib/email.ts          (no deps within US3)
T016: PetalAnimation.tsx    (no deps within US3)

# Step 2 — After T015 complete:
T017: API route              (imports email module)

# Step 3 — After T016 + T017 complete:
T018: Celebration.tsx        (imports PetalAnimation, calls API)

# Step 4 — After T018 complete:
T019: localStorage dedup     (modifies Celebration.tsx)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001–T002)
2. Complete Phase 2: Foundational (T003–T007) — **CRITICAL, blocks all stories**
3. Complete Phase 3: User Story 1 (T008–T013)
4. **STOP and VALIDATE**: Open app, tap through landing, play scramble, observe hint at 30s, watch VALENTINE reveal
5. Deploy to Vercel for early preview if desired

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 (Landing + Scramble + Reveal) → Deploy/Demo (**MVP!**)
3. Add US2 (Yes/No buttons) → Full interactive flow
4. Add US3 (Celebration + Email) → Complete P1 experience with real email
5. Add US4 (Background music) → Full emotional atmosphere
6. Polish → Production-ready

### Suggested MVP Scope

**Just User Story 1** (Phases 1–3, tasks T001–T013) delivers the core emotional moment: landing text → scramble game → hint at 30s → VALENTINE reveal. This is testable, demoable, and deployable in isolation. The remaining stories layer on response interaction, email, and music incrementally.
