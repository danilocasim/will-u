'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { v4 as uuidv4 } from 'uuid';
import PetalAnimation from '@/components/ui/PetalAnimation';
import TulipAnimation from '@/components/ui/TulipAnimation';

const STORAGE_KEY = 'valentine-accepted';

interface AcceptanceRecord {
  accepted: boolean;
  timestamp: string;
  idempotencyKey: string;
}

const CELEBRATION_LINES = [
  'Thank you for choosing me baby.',
  'I love you so much.',
  'Please check your email baby ❤️',
] as const;

export default function Celebration() {
  const hasFired = useRef(false);

  useEffect(() => {
    if (hasFired.current) return;
    hasFired.current = true;

    // ── localStorage dedup (T019) ─────────────────────────
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) {
      // Already sent — skip API call, just show celebration
      return;
    }

    // First time: generate idempotency key, persist, and fire
    const record: AcceptanceRecord = {
      accepted: true,
      timestamp: new Date().toISOString(),
      idempotencyKey: uuidv4(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));

    // Fire-and-forget — celebration shows optimistically
    fetch('/api/accept', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    }).catch((err) => {
      console.error('Accept API call failed:', err);
    });
  }, []);

  return (
    <div className='relative flex min-h-dvh w-full flex-col items-center justify-center px-6'>
      {/* Petals background */}
      <PetalAnimation />

      {/* Sequential text + bouquet */}
      <div className='relative z-10 flex flex-col items-center gap-6'>
        {/* First line */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, ease: 'easeOut' }}
          className='text-center text-xl leading-relaxed text-white/90 sm:text-2xl'
        >
          {CELEBRATION_LINES[0]}
        </motion.p>

        {/* Bouquet in the centre */}
        <TulipAnimation />

        {/* Remaining lines */}
        {CELEBRATION_LINES.slice(1).map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 2.8 + i * 1.8,
              duration: 1,
              ease: 'easeOut',
            }}
            className={`text-center text-xl leading-relaxed sm:text-2xl ${
              i === CELEBRATION_LINES.length - 2
                ? 'font-semibold text-pink-300'
                : 'text-white/90'
            }`}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
