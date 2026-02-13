'use client';

import { usePhase } from '@/lib/use-phase';
import Landing from '@/components/phases/Landing';
import Scramble from '@/components/phases/Scramble';
import Reveal from '@/components/phases/Reveal';
import AnswerPuzzle from '@/components/phases/AnswerPuzzle';
import Celebration from '@/components/phases/Celebration';

export default function Home() {
  const { phase, goToNextPhase } = usePhase();

  const renderPhase = () => {
    switch (phase) {
      case 'landing':
        return <Landing onComplete={goToNextPhase} />;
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
      {renderPhase()}
    </main>
  );
}
