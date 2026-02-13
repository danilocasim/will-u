'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  generateLetterGrid,
  checkWordMatch,
  triggerFullReveal,
  GRID_COLS,
  type LetterTile as LetterTileType,
} from '@/lib/game-logic';
import { TARGET_WORDS, HINT_DELAY_S, REVEAL_DELAY_S } from '@/lib/config';
import LetterTile from '@/components/ui/LetterTile';
import PhraseBar from '@/components/ui/PhraseBar';

/** Extract found words directly from a grid snapshot. */
function getFoundWords(grid: LetterTileType[]): string[] {
  const words = new Set<string>();
  for (const tile of grid) {
    if (tile.status === 'locked' && tile.wordBelongsTo) {
      words.add(tile.wordBelongsTo);
    }
  }
  return [...words];
}

interface ScrambleProps {
  onComplete: () => void;
}

export default function Scramble({ onComplete }: ScrambleProps) {
  const [grid, setGrid] = useState<LetterTileType[]>(() =>
    generateLetterGrid(),
  );
  const [elapsed, setElapsed] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const [revealTriggered, setRevealTriggered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const revealTriggeredRef = useRef(false);

  // ── Derive foundWords from the grid ───────────────────
  const foundWords = useMemo(() => getFoundWords(grid), [grid]);
  const allWordsFound = foundWords.length === TARGET_WORDS.length;

  // ── Timer ─────────────────────────────────────────────
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setElapsed((s) => s + 1);
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // ── Hint at 30s ───────────────────────────────────────
  useEffect(() => {
    if (elapsed >= HINT_DELAY_S && !hintVisible) {
      setHintVisible(true);
    }
  }, [elapsed, hintVisible]);

  // ── Helper: fire reveal + schedule transition ─────────
  const fireReveal = useCallback(() => {
    if (revealTriggeredRef.current) return;
    revealTriggeredRef.current = true;
    setRevealTriggered(true);
    if (intervalRef.current) clearInterval(intervalRef.current);

    setGrid((prev) => triggerFullReveal(prev));

    setTimeout(() => onComplete(), 2000);
  }, [onComplete]);

  // ── Auto-reveal at 60s ────────────────────────────────
  useEffect(() => {
    if (elapsed >= REVEAL_DELAY_S) {
      fireReveal();
    }
  }, [elapsed, fireReveal]);

  // ── Tap a tile ────────────────────────────────────────
  const handleTileTap = useCallback(
    (idx: number) => {
      if (revealTriggeredRef.current) return;

      setGrid((prev) => {
        const tile = prev[idx];
        if (tile.status === 'locked' || tile.status === 'valentine')
          return prev;

        const newGrid = [...prev];

        if (tile.status === 'selected') {
          newGrid[idx] = { ...tile, status: 'available' };
          return newGrid;
        }

        // Select
        newGrid[idx] = { ...tile, status: 'selected' };

        // Gather selected indices
        const selectedIndices = newGrid
          .map((t, i) => (t.status === 'selected' ? i : -1))
          .filter((i) => i !== -1);

        // Derive already-found words from the grid itself (always fresh)
        const alreadyFound = getFoundWords(newGrid);

        // Check for word match
        const match = checkWordMatch(newGrid, selectedIndices, alreadyFound);
        if (match) {
          for (const i of selectedIndices) {
            newGrid[i] = {
              ...newGrid[i],
              status: 'locked',
              wordBelongsTo: match,
            };
          }

          // Check if all words are now found
          if (alreadyFound.length + 1 === TARGET_WORDS.length) {
            // Trigger reveal on next tick (outside updater)
            setTimeout(() => fireReveal(), 0);
          }
        }

        return newGrid;
      });
    },
    [fireReveal],
  );

  // ── Locked tiles for phrase bar ───────────────────────
  const lockedTiles = grid.filter((t) => t.status === 'locked');

  // Valentine tiles: read directly by status, sorted in VALENTINE letter order
  const rawValentine = grid.filter((t) => t.status === 'valentine');
  const valentineTiles: LetterTileType[] = [];
  if (rawValentine.length > 0) {
    const remaining = [...rawValentine];
    for (const ch of 'VALENTINE') {
      const idx = remaining.findIndex((t) => t.letter === ch);
      if (idx !== -1) {
        valentineTiles.push(remaining[idx]);
        remaining.splice(idx, 1);
      }
    }
  }

  // ── Available tiles (not locked / not valentine) ──────
  const gridTiles = grid.filter(
    (t) => t.status !== 'locked' && t.status !== 'valentine',
  );

  return (
      <div className='flex min-h-dvh w-full flex-col items-center justify-between gap-6 px-4 py-8'>
        {/* Phrase bar (top) */}
        <div className='w-full max-w-sm pt-2'>
          <PhraseBar
            foundWords={foundWords}
            lockedTiles={lockedTiles}
            revealTiles={valentineTiles}
          />
        </div>

        {/* Letter grid (center) */}
        <motion.div
          layout
          className='grid gap-2'
          style={{
            gridTemplateColumns: `repeat(${GRID_COLS}, 44px)`,
          }}
        >
          <AnimatePresence>
            {gridTiles.map((tile) => {
              const idx = grid.indexOf(tile);
              return (
                <LetterTile
                  key={tile.id}
                  tile={tile}
                  onTap={() => handleTileTap(idx)}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom area: hint + controls */}
        <div className='flex w-full max-w-sm flex-col items-center gap-4 pb-4'>
          {/* Hint text at 30s */}
          <AnimatePresence>
            {hintVisible && !revealTriggered && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className='text-center text-sm italic text-white/50'
              >
                Some words don&apos;t need solving...
              </motion.p>
            )}
          </AnimatePresence>

          {/* Timer + I Give Up */}
          {!revealTriggered && (
            <div className='flex items-center gap-4'>
              <span className='text-xs tabular-nums text-white/30'>
                {Math.max(0, REVEAL_DELAY_S - elapsed)}s
              </span>
              <button
                onClick={fireReveal}
                className='rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs text-white/40 transition-colors hover:bg-white/10 hover:text-white/60'
              >
                I Give Up
              </button>
            </div>
          )}

          {/* All words found message */}
          <AnimatePresence>
            {allWordsFound && !revealTriggered && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                className='text-center text-xs text-white/40'
              >
                Almost there...
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
  );
}
