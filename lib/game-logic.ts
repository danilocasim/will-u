import { TARGET_WORDS, REVEAL_WORD } from './config';

// ── Types ───────────────────────────────────────────────
export interface LetterTile {
  id: string;
  letter: string;
  gridPosition: { row: number; col: number };
  status: 'available' | 'selected' | 'locked' | 'valentine';
  wordBelongsTo: string | null;
}

// ── Letter pool ─────────────────────────────────────────
// WILL + YOU + BE + MY = W, I, L, L, Y, O, U, B, E, M, Y  (11 letters)
// VALENTINE            = V, A, L, E, N, T, I, N, E         (9 letters — but L, E, I overlap with target words)
// We need dedicated VALENTINE letters that are NOT shared,
// plus the target-word letters.  Shared letters (I, L, E)
// are assigned to their target word; VALENTINE gets its own
// copies so the grid is solvable for the target words while
// still containing all letters needed for the reveal.

function buildLetterPool(): { letter: string; wordBelongsTo: string | null }[] {
  const pool: { letter: string; wordBelongsTo: string | null }[] = [];

  // Target-word letters — each letter is tagged with its word
  for (const word of TARGET_WORDS) {
    for (const ch of word) {
      pool.push({ letter: ch, wordBelongsTo: word });
    }
  }

  // VALENTINE letters — full separate set (tagged null → will become 'valentine')
  for (const ch of REVEAL_WORD) {
    pool.push({ letter: ch, wordBelongsTo: null });
  }

  return pool;
}

// ── Deterministic shuffle (Fisher-Yates) ────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Grid generation ─────────────────────────────────────
const COLS = 5;

export function generateLetterGrid(): LetterTile[] {
  const pool = shuffle(buildLetterPool());
  return pool.map((item, idx) => ({
    id: `tile-${item.letter}-${idx}`,
    letter: item.letter,
    gridPosition: { row: Math.floor(idx / COLS), col: idx % COLS },
    status: 'available' as const,
    wordBelongsTo: item.wordBelongsTo,
  }));
}

export const GRID_COLS = COLS;

// ── Word matching ───────────────────────────────────────
/**
 * Given the current grid and an array of selected tile indices,
 * check whether the selected letters form one of the remaining
 * target words.
 *
 * Returns the matched word or null.
 */
export function checkWordMatch(
  grid: LetterTile[],
  selectedIndices: number[],
  foundWords: string[],
): string | null {
  if (selectedIndices.length === 0) return null;

  const selectedLetters = selectedIndices.map((i) => grid[i].letter).join('');

  for (const word of TARGET_WORDS) {
    if (foundWords.includes(word)) continue;
    if (selectedLetters.length !== word.length) continue;

    // Check if sorted letters match (allows any order)
    const sortedSelected = [...selectedLetters].sort().join('');
    const sortedWord = [...word].sort().join('');
    if (sortedSelected === sortedWord) {
      return word;
    }
  }

  return null;
}

// ── Impossibility guard ─────────────────────────────────
/**
 * VALENTINE is impossible to solve manually because the valentine
 * tiles (wordBelongsTo === null) are the only available tiles after
 * all target words are found. The user cannot select them as a
 * "word" since VALENTINE is not in TARGET_WORDS. This is enforced
 * by checkWordMatch only checking TARGET_WORDS.
 */
export function isValentineImpossible(): boolean {
  // By design: VALENTINE is never in TARGET_WORDS, so it can't be matched.
  return true;
}

// ── Reveal positions ────────────────────────────────────
/**
 * Returns the grid indices of tiles that spell VALENTINE,
 * picked from ALL remaining available tiles (since any tile
 * can be used for target words now, the original wordBelongsTo
 * tag is unreliable after locking).
 */
export function getValentineTileIndices(grid: LetterTile[]): number[] {
  const availableTiles = grid
    .map((tile, idx) => ({ tile, idx }))
    .filter(({ tile }) => tile.status === 'available');

  // Pick tiles to spell VALENTINE in order
  const remaining = [...availableTiles];
  const ordered: number[] = [];

  for (const ch of REVEAL_WORD) {
    const match = remaining.findIndex(({ tile }) => tile.letter === ch);
    if (match !== -1) {
      ordered.push(remaining[match].idx);
      remaining.splice(match, 1);
    }
  }

  return ordered;
}

/**
 * Marks the valentine tiles in order and returns the updated grid.
 */
export function triggerReveal(grid: LetterTile[]): LetterTile[] {
  const indices = getValentineTileIndices(grid);
  const newGrid = [...grid];

  for (const idx of indices) {
    newGrid[idx] = { ...newGrid[idx], status: 'valentine' };
  }

  return newGrid;
}

/**
 * Full reveal: lock all unfound target-word tiles, then mark valentine tiles.
 * Used when the user gives up before finding all words.
 */
export function triggerFullReveal(grid: LetterTile[]): LetterTile[] {
  const newGrid = [...grid];

  // Deselect any selected tiles
  for (let i = 0; i < newGrid.length; i++) {
    if (newGrid[i].status === 'selected') {
      newGrid[i] = { ...newGrid[i], status: 'available' };
    }
  }

  // Find which target words haven't been found yet
  const foundWords = new Set<string>();
  for (const tile of newGrid) {
    if (tile.status === 'locked' && tile.wordBelongsTo) {
      foundWords.add(tile.wordBelongsTo);
    }
  }

  // Lock tiles for each unfound target word
  for (const word of TARGET_WORDS) {
    if (foundWords.has(word)) continue;
    // Find available tiles that spell this word
    const remaining = [...word];
    for (let i = 0; i < newGrid.length; i++) {
      if (newGrid[i].status !== 'available') continue;
      const letterIdx = remaining.indexOf(newGrid[i].letter);
      if (letterIdx !== -1) {
        newGrid[i] = { ...newGrid[i], status: 'locked', wordBelongsTo: word };
        remaining.splice(letterIdx, 1);
      }
      if (remaining.length === 0) break;
    }
  }

  // Now mark valentine tiles from remaining available
  return triggerReveal(newGrid);
}
