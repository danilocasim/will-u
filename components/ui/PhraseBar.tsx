'use client';

import { motion } from 'motion/react';
import { TARGET_WORDS } from '@/lib/config';
import type { LetterTile as LetterTileType } from '@/lib/game-logic';

/** Sort tiles so their letters match the word's letter order. */
function sortTilesAsWord(
  tiles: LetterTileType[],
  word: string,
): LetterTileType[] {
  const remaining = [...tiles];
  const sorted: LetterTileType[] = [];
  for (const ch of word) {
    const idx = remaining.findIndex((t) => t.letter === ch);
    if (idx !== -1) {
      sorted.push(remaining[idx]);
      remaining.splice(idx, 1);
    }
  }
  return sorted;
}

interface PhraseBarProps {
  foundWords: string[];
  lockedTiles: LetterTileType[];
  /** The reveal word tiles (shown after reveal trigger). */
  revealTiles?: LetterTileType[];
}

export default function PhraseBar({
  foundWords,
  lockedTiles,
  revealTiles,
}: PhraseBarProps) {
  return (
    <div className='flex flex-col items-center gap-2'>
      {/* Row 1: WILL YOU BE MY */}
      <div className='flex items-center justify-center gap-x-2'>
        {TARGET_WORDS.map((word) => {
          const isFound = foundWords.includes(word);
          const wordTiles = isFound
            ? sortTilesAsWord(
                lockedTiles.filter((t) => t.wordBelongsTo === word),
                word,
              )
            : [];

          return (
            <div key={word} className='flex gap-0.5'>
              {isFound
                ? wordTiles.map((tile, i) => (
                    <motion.span
                      key={tile.id}
                      initial={{ y: 30, opacity: 0, scale: 0.6 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      style={{ borderRadius: 6, width: 32, height: 32 }}
                      className='inline-flex items-center justify-center rounded-md bg-white/20 text-xs font-bold text-white'
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 22,
                        delay: i * 0.05,
                      }}
                    >
                      {tile.letter}
                    </motion.span>
                  ))
                : [...word].map((_, i) => (
                    <span
                      key={`${word}-placeholder-${i}`}
                      className='inline-flex items-center justify-center rounded-md border border-dashed border-white/15 text-xs text-white/15'
                      style={{ width: 32, height: 32 }}
                    >
                      _
                    </span>
                  ))}
            </div>
          );
        })}
      </div>

      {/* Row 2: VALENTINE slot */}
      <div className='flex items-center justify-center gap-0.5'>
        {revealTiles && revealTiles.length > 0
          ? revealTiles.map((tile, i) => (
              <motion.span
                key={tile.id}
                initial={{ y: 30, opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                style={{ borderRadius: 6, width: 32, height: 32 }}
                className='inline-flex items-center justify-center rounded-md bg-pink-500/40 text-xs font-bold text-white'
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 22,
                  delay: i * 0.06,
                }}
              >
                {tile.letter}
              </motion.span>
            ))
          : [...'VALENTINE'].map((_, i) => (
              <span
                key={`reveal-placeholder-${i}`}
                className='inline-flex items-center justify-center rounded-md border border-dashed border-white/10 text-xs text-white/10'
                style={{ width: 32, height: 32 }}
              >
                _
              </span>
            ))}
        <span className='ml-1 text-lg font-bold text-white/50'>?</span>
      </div>
    </div>
  );
}
