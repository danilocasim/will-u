'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const LINES = [
  'Some words are easy to say.',
  'Some words are harder.',
  "I've been trying to find the right words...",
  'Can you help me baby?',
] as const;

interface LandingProps {
  onComplete: () => void;
  /** Optional callback fired on the very first tap (used to unlock audio). */
  onFirstTap?: () => void;
}

export default function Landing({ onComplete, onFirstTap }: LandingProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [tapped, setTapped] = useState(false);

  const handleTap = useCallback(() => {
    if (!tapped) {
      setTapped(true);
      onFirstTap?.();
    }

    if (showButton) return;

    if (lineIndex < LINES.length - 1) {
      setLineIndex((i) => i + 1);
    } else {
      setShowButton(true);
    }
  }, [lineIndex, showButton, tapped, onFirstTap]);

  return (
    <div
      className='flex min-h-dvh w-full flex-col items-center justify-center px-6'
      onClick={handleTap}
      role='button'
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleTap();
      }}
    >
      <AnimatePresence mode='wait'>
        <motion.p
          key={lineIndex}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className='max-w-sm text-center text-xl leading-relaxed text-white/90 sm:text-2xl'
        >
          {LINES[lineIndex]}
        </motion.p>
      </AnimatePresence>

      <AnimatePresence>
        {showButton && (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            onClick={(e) => {
              e.stopPropagation();
              onComplete();
            }}
            className='mt-12 rounded-full border border-white/20 bg-white/5 px-10 py-4 text-base tracking-widest text-white/80 uppercase backdrop-blur-sm transition-colors hover:bg-white/10 active:bg-white/15 min-h-[48px]'
          >
            Start
          </motion.button>
        )}
      </AnimatePresence>

      {!showButton && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1.5, duration: 1 }}
          className='mt-16 text-xs text-white/30'
        >
          tap to continue
        </motion.p>
      )}
    </div>
  );
}
