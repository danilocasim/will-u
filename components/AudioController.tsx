'use client';

import {
  useRef,
  useCallback,
  useImperativeHandle,
  forwardRef,
  useEffect,
} from 'react';

/* ── Public handle exposed to parent via ref ───────────── */
export interface AudioControllerHandle {
  /** Start playback (must be called from a user-gesture handler). */
  start: () => void;
  /** Smoothly swell volume to peak and back (for reveal moment). */
  swell: () => void;
  /** Shift playback rate warmer (for celebration). */
  warm: () => void;
  /** Toggle muted state; returns new isMuted value. */
  toggleMute: () => boolean;
  /** Current muted state. */
  isMuted: () => boolean;
}

const MUSIC_SRC = '/music/background.mp3?v=2';

/**
 * Manages an HTML5 <audio> element for background music.
 *
 * - `start()` — unlocks audio on first user tap (Safari requirement).
 * - `swell()` — ramps volume 0.35 → 0.8 → 0.35 over ~2 s (reveal).
 * - `warm()`  — nudges playbackRate from 1.0 → 1.03 (celebration).
 * - `toggleMute()` — toggles muted.
 *
 * Gracefully degrades if the browser blocks autoplay.
 */
const AudioController = forwardRef<AudioControllerHandle>(
  function AudioController(_props, ref) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const startedRef = useRef(false);
    const swellRaf = useRef<number>(0);

    /* ── lazy-create the Audio element (avoids SSR issues) ── */
    const getAudio = useCallback(() => {
      if (!audioRef.current && typeof window !== 'undefined') {
        const a = new Audio(MUSIC_SRC);
        a.loop = true;
        a.volume = 0.35;
        a.preload = 'auto';
        audioRef.current = a;
      }
      return audioRef.current;
    }, []);

    /* ── start (user-gesture required) ── */
    const start = useCallback(() => {
      if (startedRef.current) return;
      const a = getAudio();
      if (!a) return;
      startedRef.current = true;
      a.play().catch((err) => {
        console.warn('Audio playback blocked:', err);
        startedRef.current = false;
      });
    }, [getAudio]);

    /* ── volume swell for reveal moment ── */
    const swell = useCallback(() => {
      const a = getAudio();
      if (!a) return;

      // Cancel any running swell
      if (swellRaf.current) cancelAnimationFrame(swellRaf.current);

      const BASE = 0.35;
      const PEAK = 0.8;
      const DURATION_UP = 800; // ms
      const DURATION_DOWN = 1200; // ms
      const t0 = performance.now();

      const tick = (now: number) => {
        const elapsed = now - t0;

        if (elapsed < DURATION_UP) {
          // ramp up
          const p = elapsed / DURATION_UP;
          a.volume = BASE + (PEAK - BASE) * p;
          swellRaf.current = requestAnimationFrame(tick);
        } else if (elapsed < DURATION_UP + DURATION_DOWN) {
          // ramp down
          const p = (elapsed - DURATION_UP) / DURATION_DOWN;
          a.volume = PEAK - (PEAK - BASE) * p;
          swellRaf.current = requestAnimationFrame(tick);
        } else {
          a.volume = BASE;
          swellRaf.current = 0;
        }
      };

      swellRaf.current = requestAnimationFrame(tick);
    }, [getAudio]);

    /* ── playback-rate warmth shift ── */
    const warm = useCallback(() => {
      const a = getAudio();
      if (!a) return;
      // Gentle ramp over 500ms
      const FROM = a.playbackRate;
      const TO = 1.03;
      const DURATION = 500;
      const t0 = performance.now();

      const tick = (now: number) => {
        const p = Math.min((now - t0) / DURATION, 1);
        a.playbackRate = FROM + (TO - FROM) * p;
        if (p < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    }, [getAudio]);

    /* ── mute toggle ── */
    const toggleMute = useCallback(() => {
      const a = getAudio();
      if (!a) return true;
      a.muted = !a.muted;
      return a.muted;
    }, [getAudio]);

    const isMuted = useCallback(() => {
      return getAudio()?.muted ?? false;
    }, [getAudio]);

    /* ── expose handle ── */
    useImperativeHandle(
      ref,
      () => ({ start, swell, warm, toggleMute, isMuted }),
      [start, swell, warm, toggleMute, isMuted],
    );

    /* ── clean up on unmount ── */
    useEffect(() => {
      return () => {
        if (swellRaf.current) cancelAnimationFrame(swellRaf.current);
        const a = audioRef.current;
        if (a) {
          a.pause();
          a.src = '';
        }
      };
    }, []);

    // No DOM output — audio is managed imperatively
    return null;
  },
);

export default AudioController;
