'use client';

import { useEffect } from 'react';
import { motion } from 'motion/react';
import { FULL_PHRASE } from '@/lib/config';

interface RevealProps {
  onComplete: () => void;
}

export default function Reveal({ onComplete }: RevealProps) {
  // Auto-transition to Response phase after the dramatic pause
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className='flex min-h-dvh w-full flex-col items-center justify-center px-6'>
      {/* Full phrase — dramatic entrance */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className='text-center text-4xl font-bold tracking-wide text-white sm:text-5xl md:text-6xl'
      >
        {FULL_PHRASE.split('').map((ch, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3 + i * 0.04,
              duration: 0.5,
              ease: 'easeOut',
            }}
            className={ch === '?' ? 'text-pink-400' : ''}
          >
            {ch}
          </motion.span>
        ))}
      </motion.h1>

      {/* Subtle glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 1.5, duration: 2 }}
        className='pointer-events-none absolute inset-0 bg-gradient-radial from-pink-500/20 to-transparent'
        style={{
          background:
            'radial-gradient(circle at center, rgba(236,72,153,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Tap to continue hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 3, duration: 1 }}
        className='mt-16 text-xs text-white/30'
      >
        tap to continue
      </motion.p>
    </div>
  );
}
