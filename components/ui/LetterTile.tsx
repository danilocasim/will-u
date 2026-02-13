'use client';

import { motion } from 'motion/react';
import type { LetterTile as LetterTileType } from '@/lib/game-logic';

interface LetterTileProps {
  tile: LetterTileType;
  onTap?: () => void;
  /** Size in pixels (width & height). Default 44 (minimum touch target). */
  size?: number;
}

const STATUS_STYLES: Record<LetterTileType['status'], string> = {
  available:
    'bg-white/10 text-white border-white/20 hover:bg-white/20 active:bg-pink-500/25 active:border-pink-400/40 cursor-pointer',
  selected:
    'bg-pink-500/30 text-white border-pink-400/60 ring-2 ring-pink-400/50 shadow-[0_0_10px_rgba(236,72,153,0.25)] cursor-pointer',
  locked: 'bg-white/20 text-white border-white/30 cursor-default',
  valentine: 'bg-pink-500/40 text-white border-pink-400/60 cursor-default',
};

export default function LetterTile({
  tile,
  onTap,
  size = 44,
}: LetterTileProps) {
  const isInteractive =
    tile.status === 'available' || tile.status === 'selected';

  return (
    <motion.div
      layout
      onClick={isInteractive ? onTap : undefined}
      style={{ width: size, height: size, borderRadius: 8 }}
      className={`
        inline-flex items-center justify-center border text-base font-semibold
        select-none transition-colors
        ${STATUS_STYLES[tile.status]}
      `}
      initial={false}
      exit={{ scale: 0, opacity: 0 }}
      whileTap={isInteractive ? { scale: 0.88 } : undefined}
      whileHover={isInteractive ? { scale: 1.05 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      {tile.letter}
    </motion.div>
  );
}
