'use client';

import { useState, useCallback } from 'react';
import { motion } from 'motion/react';

interface MuteToggleProps {
  /** Called when the user taps the button. Should call audioRef.toggleMute(). */
  onToggle: () => boolean;
}

/**
 * Small unobtrusive mute/unmute icon button, fixed in the top-right corner.
 * Uses inline SVG speaker icons — no external deps.
 */
export default function MuteToggle({ onToggle }: MuteToggleProps) {
  const [muted, setMuted] = useState(false);

  const handleClick = useCallback(() => {
    const newMuted = onToggle();
    setMuted(newMuted);
  }, [onToggle]);

  return (
    <motion.button
      type='button'
      aria-label={muted ? 'Unmute music' : 'Mute music'}
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.5 }}
      whileHover={{ opacity: 0.9, scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className='fixed right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/5 backdrop-blur-sm'
      style={{ top: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
    >
      {muted ? (
        /* Speaker muted icon */
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='18'
          height='18'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='text-white/80'
        >
          <path d='M11 5L6 9H2v6h4l5 4V5z' />
          <line x1='23' y1='9' x2='17' y2='15' />
          <line x1='17' y1='9' x2='23' y2='15' />
        </svg>
      ) : (
        /* Speaker active icon */
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='18'
          height='18'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='text-white/80'
        >
          <path d='M11 5L6 9H2v6h4l5 4V5z' />
          <path d='M15.54 8.46a5 5 0 0 1 0 7.07' />
          <path d='M19.07 4.93a10 10 0 0 1 0 14.14' />
        </svg>
      )}
    </motion.button>
  );
}
