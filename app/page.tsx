'use client';

import { useRef, useEffect, useCallback } from 'react';
import { usePhase } from '@/lib/use-phase';
import type { AudioControllerHandle } from '@/components/AudioController';
import AudioController from '@/components/AudioController';
import MuteToggle from '@/components/ui/MuteToggle';
import Landing from '@/components/phases/Landing';
import Scramble from '@/components/phases/Scramble';
import Reveal from '@/components/phases/Reveal';
import AnswerPuzzle from '@/components/phases/AnswerPuzzle';
import Celebration from '@/components/phases/Celebration';

export default function Home() {
  const { phase, goToNextPhase } = usePhase();
  const audioRef = useRef<AudioControllerHandle>(null);
  const prevPhaseRef = useRef(phase);

  /* ── react to phase changes for audio effects ── */
  useEffect(() => {
    if (phase === prevPhaseRef.current) return;
    prevPhaseRef.current = phase;

    if (phase === 'reveal') {
      audioRef.current?.swell();
    } else if (phase === 'celebration') {
      audioRef.current?.warm();
    }
  }, [phase]);

  /* ── first-tap handler passed to Landing ── */
  const handleFirstTap = useCallback(() => {
    audioRef.current?.start();
  }, []);

  /* ── mute toggle handler ── */
  const handleToggleMute = useCallback(() => {
    return audioRef.current?.toggleMute() ?? false;
  }, []);

  const renderPhase = () => {
    switch (phase) {
      case 'landing':
        return (
          <Landing onComplete={goToNextPhase} onFirstTap={handleFirstTap} />
        );
      case 'scramble':
        return <Scramble onComplete={goToNextPhase} />;
      case 'reveal':
        return <Reveal onComplete={goToNextPhase} />;
      case 'response':
        return <AnswerPuzzle onComplete={goToNextPhase} />;
      case 'celebration':
        return <Celebration />;
    }
  };

  return (
    <main className='flex min-h-dvh items-center justify-center overflow-hidden'>
      <AudioController ref={audioRef} />
      <MuteToggle onToggle={handleToggleMute} />
      {renderPhase()}
    </main>
  );
}
