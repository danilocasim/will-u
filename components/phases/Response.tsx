'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ResponseProps {
  onComplete: () => void;
}

export default function Response({ onComplete }: ResponseProps) {
  const [noDismissed, setNoDismissed] = useState(false);

  return (
    <div className='flex min-h-dvh w-full flex-col items-center justify-center gap-8 px-6'>
      {/* Buttons */}
      <div className='flex flex-col items-center gap-5'>
        {/* YES button — always visible */}
        <motion.button
          layout
          onClick={onComplete}
          whileTap={{ scale: 0.95 }}
          className='rounded-full bg-pink-500/80 px-10 py-4 text-lg font-semibold tracking-wide text-white shadow-lg shadow-pink-500/20 transition-colors hover:bg-pink-500 active:bg-pink-600'
        >
          YES ❤️
        </motion.button>

        {/* No button — slides away on tap */}
        <AnimatePresence>
          {!noDismissed && (
            <motion.button
              layout
              onClick={() => setNoDismissed(true)}
              initial={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 120 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className='rounded-full border border-white/15 bg-white/5 px-8 py-3 text-sm text-white/50 transition-colors hover:bg-white/10'
            >
              No
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* "I'll keep asking." text after No is dismissed */}
      <AnimatePresence>
        {noDismissed && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className='text-center text-sm italic text-white/50'
          >
            I&apos;ll keep asking.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
