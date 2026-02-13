# Data Model: Valentine's Day Proposal Experience

**Date**: 2026-02-13 | **Branch**: `001-valentine-proposal`

## Entities

### PhaseState (client-side, React state)

Tracks the current phase of the single-page experience. Managed as React state via a custom hook (`usePhase`).

| Field          | Type                                                                 | Description                    |
| -------------- | -------------------------------------------------------------------- | ------------------------------ |
| `currentPhase` | `'landing' \| 'scramble' \| 'reveal' \| 'response' \| 'celebration'` | Active phase of the experience |

**Transitions**: `landing` → `scramble` → `reveal` → `response` → `celebration` (strictly sequential, no back-navigation)

---

### GameState (client-side, React state)

Tracks the word scramble game progress within the Scramble phase.

| Field             | Type           | Description                                                  |
| ----------------- | -------------- | ------------------------------------------------------------ |
| `foundWords`      | `string[]`     | Words found so far (subset of `['WILL', 'YOU', 'BE', 'MY']`) |
| `selectedLetters` | `number[]`     | Indices of currently selected letter tiles                   |
| `grid`            | `LetterTile[]` | The full letter grid with positions                          |
| `elapsedSeconds`  | `number`       | Time since scramble phase started                            |
| `hintVisible`     | `boolean`      | Whether the 60-second hint is showing                        |
| `revealTriggered` | `boolean`      | Whether VALENTINE auto-reveal has begun                      |

---

### LetterTile (client-side, component data)

Represents a single letter tile in the scramble grid.

| Field           | Type                                                   | Description                                                             |
| --------------- | ------------------------------------------------------ | ----------------------------------------------------------------------- |
| `id`            | `string`                                               | Unique identifier (e.g., `'tile-V-0'`) — also used as Motion `layoutId` |
| `letter`        | `string`                                               | Single uppercase letter                                                 |
| `gridPosition`  | `{ row: number, col: number }`                         | Position in the grid                                                    |
| `status`        | `'available' \| 'selected' \| 'locked' \| 'valentine'` | Tile state                                                              |
| `wordBelongsTo` | `string \| null`                                       | Which target word this tile belongs to (null if VALENTINE letter)       |

**Status transitions**:

- `available` → `selected` (tapped by user)
- `selected` → `available` (deselected)
- `selected` → `locked` (word completed, tile moves to phrase bar)
- `available` → `valentine` (auto-reveal triggered, tile animates to VALENTINE position)

---

### AcceptanceRecord (client-side, localStorage)

Persisted in `localStorage` to prevent duplicate email sends.

| Field            | Type      | Description                          |
| ---------------- | --------- | ------------------------------------ |
| `accepted`       | `boolean` | Whether YES was tapped               |
| `timestamp`      | `string`  | ISO 8601 timestamp of acceptance     |
| `idempotencyKey` | `string`  | UUID sent to server for Resend dedup |

**Storage key**: `'valentine-accepted'`
**Serialization**: JSON string

---

### AcceptanceRequest (API payload)

POST body sent from client to `/api/accept`.

| Field            | Type      | Description                      |
| ---------------- | --------- | -------------------------------- |
| `accepted`       | `boolean` | Always `true` (only sent on YES) |
| `timestamp`      | `string`  | ISO 8601 timestamp               |
| `idempotencyKey` | `string`  | Client-generated UUID for dedup  |

---

### DateConfig (server-side, environment/config)

Pre-configured Valentine's date details used in the email body. Set before deployment.

| Field            | Type     | Description                                                          |
| ---------------- | -------- | -------------------------------------------------------------------- |
| `location`       | `string` | Venue name/address                                                   |
| `time`           | `string` | Date and time (human-readable)                                       |
| `dressCode`      | `string` | Dress code hint (default: "Something that makes you feel beautiful") |
| `recipientEmail` | `string` | Recipient's email address                                            |
| `recipientName`  | `string` | Recipient's name for email greeting                                  |
| `senderName`     | `string` | Sender's name (Danilo)                                               |

**Source**: Environment variables (`RECIPIENT_EMAIL`, `RECIPIENT_NAME`, `DATE_LOCATION`, `DATE_TIME`, `DRESS_CODE`, `SENDER_NAME`)

---

## Relationships

```
PhaseState ──controls──> which phase component renders
GameState  ──owned by──> Scramble phase
LetterTile ──many:1────> GameState.grid
AcceptanceRecord ──persisted in──> localStorage
AcceptanceRequest ──sent to──> POST /api/accept
DateConfig ──read by──> API route (email generation)
```

## Validation Rules

- `AcceptanceRequest.idempotencyKey` must be a valid UUID v4 string
- `AcceptanceRequest.timestamp` must be a valid ISO 8601 string
- `foundWords` can only contain values from `['WILL', 'YOU', 'BE', 'MY']`
- `LetterTile.status` transitions are one-directional (cannot go from `locked` back to `available`)
- Grid must contain exactly the letters needed for WILL + YOU + BE + MY + VALENTINE (with shared letters counted once)
