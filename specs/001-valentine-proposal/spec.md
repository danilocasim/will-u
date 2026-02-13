# Feature Specification: Valentine's Day Proposal Experience

**Feature Branch**: `001-valentine-proposal`
**Created**: 2026-02-13
**Status**: Draft
**Input**: User description: "Interactive Valentine's Day proposal web experience with word scrambler game, emotional reveal animation, yes/no interaction, and acceptance email trigger"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Emotional Landing & Word Scramble Game (Priority: P1)

The recipient opens a link and sees a dark, intimate screen with softly fading text lines that set an emotional tone: "Some words are easy to say." then "Some words are harder." then (after a tap) "I've been trying to find the right words..." then "Can you help me?" She taps to continue through each line, then taps a **[ Start ]** button to enter a word scramble game. A grid of letters is presented. She can find and select the words **WILL**, **YOU**, **BE**, **MY** — each locking into place at the top of the screen as a partial phrase: **WILL YOU BE MY \_\_\_**. The remaining letters contain the letters for VALENTINE, but they are intentionally impossible to arrange correctly. After 30 seconds of gameplay, a subtle hint appears on screen: "Some words don't need solving..." to gently guide her forward. After 60 seconds (or if she taps "I Give Up"), the letters smoothly animate themselves into the word **VALENTINE**, fully revealing: **WILL YOU BE MY VALENTINE?**

**Why this priority**: This is the core experience - without the landing and word game, there is no proposal. It delivers the emotional hook and the central interactive moment.

**Independent Test**: Can be fully tested by opening the link, reading through the landing sequence, playing the scramble to find WILL/YOU/BE/MY, observing the hint at 30 seconds, and watching the VALENTINE reveal animation.

**Acceptance Scenarios**:

1. **Given** the recipient opens the link, **When** the page loads, **Then** the dark background appears and "Some words are easy to say." fades in
2. **Given** a text line is displayed, **When** the recipient taps to continue, **Then** the next text line fades in ("Some words are harder." then "I've been trying to find the right words..." then "Can you help me?")
3. **Given** the final text "Can you help me?" is shown, **When** the text settles, **Then** a [ Start ] button appears
4. **Given** the recipient taps Start, **When** the game screen loads, **Then** a grid of letters is displayed
5. **Given** the recipient is on the scramble screen, **When** she finds and selects the letters for WILL, **Then** the word locks into place at the top
6. **Given** the recipient finds YOU, BE, and MY, **When** selected, **Then** each word locks into its correct position
7. **Given** all four words found, **When** she attempts to arrange remaining letters into VALENTINE, **Then** it is impossible
8. **Given** 30 seconds have elapsed during gameplay, **When** the hint timer triggers, **Then** "Some words don't need solving..." appears subtly on screen
9. **Given** 60 seconds elapsed or I Give Up tapped, **When** triggered, **Then** letters smoothly animate to form VALENTINE
10. **Given** VALENTINE animated into place, **When** animation completes, **Then** full-screen reveal of WILL YOU BE MY VALENTINE?

---

### User Story 2 - Yes / No Interaction (Priority: P1)

After the full reveal of "WILL YOU BE MY VALENTINE?", the recipient sees two buttons: **[ YES ❤️ ]** and **[ No ]**. If she taps No, the button gently slides away and the text "I'll keep asking." appears softly — keeping the tone playful, not aggressive. If she taps **YES ❤️**, the experience transitions to the post-acceptance screen.

**Why this priority**: This is the decisive interaction - the moment where the recipient responds.

**Independent Test**: Can be tested by reaching the reveal screen and tapping each button option.

**Acceptance Scenarios**:

1. **Given** the full reveal is displayed, **When** the screen settles, **Then** two buttons appear: "YES ❤️" and "No"
2. **Given** both buttons visible, **When** the recipient taps "No", **Then** the No button gently slides away and the text "I'll keep asking." appears softly
3. **Given** the No button has slid away, **When** the recipient looks at screen, **Then** the YES ❤️ button remains available and the tone is not aggressive
4. **Given** both buttons visible, **When** the recipient taps "YES ❤️", **Then** the screen transitions to the post-acceptance celebration

---

### User Story 3 - Post-Acceptance Celebration & Email Trigger (Priority: P1)

After tapping YES ❤️, the screen transitions to a celebration: animated petals falling across the screen, with text fading in sequentially — "Thank you for choosing me." then "Now let me choose you." then "Check your email ❤️". At the same time, an email is automatically sent to the recipient with subject "You Said Yes ❤️" containing a heartfelt message from Danilo with date details (location, time, dress code: "Something that makes you feel beautiful") and optionally an .ics calendar attachment.

**Why this priority**: This is the payoff - it turns the digital moment into a real-world plan.

**Independent Test**: Can be tested by completing the YES flow and verifying celebration screen and email receipt.

**Acceptance Scenarios**:

1. **Given** the recipient taps "YES ❤️", **When** transition begins, **Then** animated petals start falling across the screen
2. **Given** petal animation playing, **When** text fades in, **Then** it appears sequentially: "Thank you for choosing me." then "Now let me choose you." then "Check your email ❤️"
3. **Given** acceptance recorded, **When** triggered, **Then** email is sent to the recipient's pre-configured address
4. **Given** email sent, **When** opened, **Then** subject reads "You Said Yes ❤️"
5. **Given** email sent, **When** body read, **Then** it contains a personal message from Danilo with date location, time, and dress code ("Something that makes you feel beautiful")
6. **Given** email sent, **When** viewed, **Then** it optionally includes an .ics calendar file attachment with date details

---

### User Story 4 - Background Music (Priority: P2)

A cute, soft instrumental track (piano, ukulele, or music-box style) plays throughout the experience to enhance the emotional atmosphere. The music begins on the recipient's first tap during the landing sequence (unlocking browser audio with the user gesture). It plays continuously, subtly swelling at the VALENTINE reveal moment, and shifting to a warmer/celebratory tone when the post-acceptance celebration screen appears. A small, unobtrusive mute/unmute toggle icon is visible in the corner at all times so the recipient can silence the music if she prefers.

**Why this priority**: Adds significant emotional depth but the core experience is fully functional without it.

**Independent Test**: Can be tested by opening the link, tapping to advance, and verifying music starts playing. Toggle mute on/off. Verify the music swells at the reveal and shifts tone at the celebration.

**Acceptance Scenarios**:

1. **Given** the recipient is on the landing screen, **When** she taps to advance the first text line, **Then** soft background music begins playing
2. **Given** music is playing, **When** the experience progresses through scramble and reveal, **Then** the music plays continuously without interruption
3. **Given** the VALENTINE reveal animation triggers, **When** the letters animate into place, **Then** the music subtly swells/intensifies to match the dramatic moment
4. **Given** the recipient taps "YES ❤️", **When** the celebration screen appears, **Then** the music shifts to a warmer, more celebratory tone
5. **Given** music is playing at any point, **When** the recipient taps the mute toggle icon, **Then** the music stops immediately
6. **Given** music is muted, **When** the recipient taps the mute toggle again, **Then** the music resumes from the current position
7. **Given** the recipient has not yet tapped anything on the landing screen, **When** the page first loads, **Then** no music plays (respecting browser autoplay policies)

---

### Edge Cases

- **Page refresh mid-scramble**: Experience restarts from landing screen.
- **Small screen / mobile**: Layout adapts to mobile (minimum 320px width).
- **Email send failure**: Celebration screen still displays; silent retry mechanism.
- **Multiple YES taps / refresh**: Email sent only once; subsequent visits show celebration without re-triggering.
- **Link shared with others**: Available to anyone with link; email always sent to pre-configured address.
- **Slow network**: Animations function client-side; only email requires network call.
- **Browser blocks audio**: Music does not play until first user tap gesture; if browser still blocks, experience continues silently without error.
- **Music file fails to load**: Experience continues fully without music; no error shown to recipient.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST display a landing screen with a dark background and sequentially fading text lines ("Some words are easy to say." / "Some words are harder." / "I've been trying to find the right words..." / "Can you help me?") with tap-to-continue progression
- **FR-002**: System MUST display a [ Start ] button after the final landing text, which transitions to the word scramble game
- **FR-003**: System MUST present a letter grid containing all letters for WILL, YOU, BE, MY, and VALENTINE
- **FR-004**: System MUST allow finding and selecting WILL, YOU, BE, MY from the grid
- **FR-005**: System MUST lock each found word into its correct position in the phrase
- **FR-006**: System MUST make it impossible to manually arrange remaining letters into VALENTINE
- **FR-007**: System MUST display the hint "Some words don't need solving..." after 30 seconds of gameplay
- **FR-008**: System MUST provide an "I Give Up" button that triggers the auto-reveal of VALENTINE at any point during gameplay
- **FR-009**: System MUST smoothly animate remaining letters into VALENTINE when triggered
- **FR-010**: System MUST transition to full-screen WILL YOU BE MY VALENTINE? reveal
- **FR-011**: System MUST display "YES ❤️" and "No" buttons after the full reveal
- **FR-012**: System MUST gently slide the "No" button away when tapped and display the text "I'll keep asking."
- **FR-013**: System MUST keep the "YES ❤️" button available after the "No" button is dismissed
- **FR-014**: System MUST transition to the post-acceptance celebration screen when "YES ❤️" is tapped
- **FR-015**: System MUST display a petal-falling animation on the celebration screen
- **FR-016**: System MUST fade in text sequentially on the celebration screen: "Thank you for choosing me." then "Now let me choose you." then "Check your email ❤️"
- **FR-017**: System MUST send an email upon acceptance with subject "You Said Yes ❤️" and a personal message containing date location, time, and dress code
- **FR-018**: System MUST ensure email sent only once even on refresh/revisit
- **FR-019**: System SHOULD include .ics calendar attachment in email
- **FR-020**: System MUST be fully functional on mobile devices
- **FR-021**: System MUST play a cute, soft instrumental background music track (piano, ukulele, or music-box style) starting on the recipient's first tap during the landing sequence
- **FR-022**: System MUST play the music continuously across all phases (landing, scramble, reveal, response, celebration) without interruption
- **FR-023**: System MUST subtly swell/intensify the music at the VALENTINE reveal moment and shift to a warmer celebratory tone for the post-acceptance screen
- **FR-024**: System MUST display an unobtrusive mute/unmute toggle icon in the corner at all times while music is available
- **FR-025**: System MUST NOT attempt to autoplay music before the first user interaction (respecting browser autoplay policies)
- **FR-026**: System MUST use a royalty-free music track bundled as a static asset

### Key Entities

- **Proposal Session**: Tracks current phase and whether acceptance has been recorded
- **Acceptance Record**: Captures YES tap with status and timestamp for deduplication
- **Date Details**: Location, time, dress code configured before deployment

## Constraints

- **Technology**: Next.js with Tailwind CSS for polished, responsive design
- **Email**: Next.js API route handles email sending server-side (no API keys exposed to client)
- **Deployment**: Vercel (natural fit for Next.js)

## Assumptions

- Recipient accesses on mobile via shared link.
- Email recipient address pre-configured by Danilo before deployment.
- Date details configured ahead of time and not dynamic.
- Designed for single recipient with no authentication.
- Word scramble intentionally prevents solving VALENTINE for dramatic effect.
- No button interaction is lighthearted and non-pressuring.
- Standard web animation performance is acceptable.
- Email body content pre-written and configured before deployment.
- Background music track is royalty-free and bundled as a static asset (no external streaming service dependency).
- Music file is small enough for fast mobile loading (target under 2MB).
- Next.js API routes provide a lightweight backend for email sending — no separate backend server needed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Recipient can progress from link open to full reveal in under 3 minutes
- **SC-002**: All four findable words lock into place correctly on first interaction
- **SC-003**: VALENTINE animation completes smoothly on standard mobile devices
- **SC-004**: Acceptance email delivered within 2 minutes of tapping YES
- **SC-005**: Entire experience loads and runs without errors on recipient device
- **SC-006**: Celebration screen displays correctly with natural emotional narrative
- **SC-007**: Fully usable on mobile screens (minimum 320px width) with reliable touch
- **SC-008**: Background music begins playing within 1 second of the recipient's first tap and plays without gaps or skips throughout the experience

## Clarifications

### Session 2026-02-13

- Q: When should background music start playing? → A: On the recipient's first tap during the landing text (browser autoplay unlock via user gesture)
- Q: Should the music change at key moments? → A: Yes — subtly swells at the VALENTINE reveal, shifts to warmer/celebratory tone at post-acceptance
- Q: Should there be a mute control? → A: Yes — small unobtrusive mute/unmute toggle icon in the corner at all times
- Q: What style/source for the music? → A: Royalty-free cute instrumental (soft piano, ukulele, or music-box style) bundled as a static asset
- Q: What technology stack to use? → A: Next.js + Tailwind CSS for polished design; Next.js API routes for server-side email (no separate backend needed)
- Q: What happens at 30s vs 60s during the scramble? → A: Hint "Some words don't need solving..." fades in at 30s. Auto-reveal of VALENTINE triggers at 60s (or on "I Give Up"). Hint is now part of US1 (P1); former US4 removed. (Resolves analysis findings F1, F2, A1)
