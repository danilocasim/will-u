'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const ANSWER_LETTERS = ['Y', 'E', 'S', 'N', 'O'];
const SLOT_COUNT = 3; // YES = 3 letters
const CORRECT_ANSWER = 'YES';

interface AnswerPuzzleProps {
  onComplete: () => void;
}

export default function AnswerPuzzle({ onComplete }: AnswerPuzzleProps) {
  // Slots: array of letter strings or null (empty)
  const [slots, setSlots] = useState<(string | null)[]>(
    Array(SLOT_COUNT).fill(null),
  );
  // Track which grid indices are selected → which slot they occupy
  const [selectedMap, setSelectedMap] = useState<Map<number, number>>(
    new Map(),
  );
  const [shaking, setShaking] = useState(false);
  const [wrongAnswer, setWrongAnswer] = useState<string | null>(null);

  const handleLetterTap = useCallback(
    (letterIdx: number) => {
      if (selectedMap.has(letterIdx)) {
        // Already selected → deselect: remove from slot
        const slotIdx = selectedMap.get(letterIdx)!;
        setSlots((prev) => {
          const next = [...prev];
          next[slotIdx] = null;
          return next;
        });
        setSelectedMap((prev) => {
          const next = new Map(prev);
          next.delete(letterIdx);
          return next;
        });
        setWrongAnswer(null);
        return;
      }

      // Find first empty slot
      const emptySlot = slots.findIndex((s) => s === null);
      if (emptySlot === -1) return; // All slots full

      const letter = ANSWER_LETTERS[letterIdx];

      const newSlots = [...slots];
      newSlots[emptySlot] = letter;
      setSlots(newSlots);
      setSelectedMap((prev) => {
        const next = new Map(prev);
        next.set(letterIdx, emptySlot);
        return next;
      });

      // Check if all slots filled
      const filledCount = newSlots.filter((s) => s !== null).length;
      if (filledCount === SLOT_COUNT) {
        const answer = newSlots.join('');
        if (answer === CORRECT_ANSWER) {
          // Correct! → proceed to celebration after a beat
          setTimeout(() => onComplete(), 600);
        } else {
          // Wrong answer → shake and show message
          setWrongAnswer(answer);
          setShaking(true);
          setTimeout(() => {
            setShaking(false);
          }, 500);
        }
      }
    },
    [slots, selectedMap, onComplete],
  );

  return (
    <div className='flex min-h-dvh w-full flex-col items-center justify-center gap-12 px-6'>
      {/* Prompt */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{ duration: 0.8 }}
        className='text-center text-base text-white/50'
      >
        What do you say?
      </motion.p>

      {/* Placeholder slots */}
      <motion.div
        animate={shaking ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : {}}
        transition={{ duration: 0.4 }}
        className='flex gap-2 sm:gap-3'
      >
        {slots.map((letter, i) => (
          <div
            key={i}
            className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 text-xl font-bold transition-colors sm:h-16 sm:w-16 sm:text-2xl ${
              letter
                ? 'border-pink-400/60 bg-pink-500/20 text-white'
                : 'border-white/15 bg-white/5 text-white/10'
            }`}
          >
            <AnimatePresence mode='wait'>
              {letter ? (
                <motion.span
                  key={`filled-${i}-${letter}`}
                  initial={{ y: 15, opacity: 0, scale: 0.7 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -10, opacity: 0, scale: 0.7 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                >
                  {letter}
                </motion.span>
              ) : (
                <motion.span
                  key={`empty-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  _
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </motion.div>

      {/* Letter tiles — they stay visible, just highlighted when selected */}
      <div className='flex gap-3 sm:gap-4'>
        {ANSWER_LETTERS.map((letter, idx) => {
          const isSelected = selectedMap.has(idx);
          return (
            <motion.button
              key={idx}
              onClick={() => handleLetterTap(idx)}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border text-lg font-semibold transition-all sm:h-14 sm:w-14 sm:text-xl ${
                isSelected
                  ? 'border-pink-400/60 bg-pink-500/30 text-white/40 ring-2 ring-pink-400/40'
                  : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {letter}
            </motion.button>
          );
        })}
      </div>

      {/* Wrong answer feedback */}
      <AnimatePresence>
        {wrongAnswer && wrongAnswer !== CORRECT_ANSWER && (
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 0.6, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className='text-center text-sm italic text-white/40'
          >
            {wrongAnswer === 'NOY' ||
            wrongAnswer === 'NOE' ||
            wrongAnswer === 'NOS' ||
            wrongAnswer === 'ENO' ||
            wrongAnswer === 'ONE'
              ? "That's not a valid answer... try again 😉"
              : 'Hmm, try again...'}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
