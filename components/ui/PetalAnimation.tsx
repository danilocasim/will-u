'use client';

import { useMemo } from 'react';

const PETAL_COUNT = 40;

interface Petal {
  id: number;
  left: string;
  duration: string;
  swayDuration: string;
  delay: string;
  opacity: number;
  size: number;
}

function generatePetals(): Petal[] {
  return Array.from({ length: PETAL_COUNT }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    duration: `${4 + Math.random() * 4}s`,
    swayDuration: `${2 + Math.random() * 3}s`,
    delay: `${Math.random() * 5}s`,
    opacity: 0.3 + Math.random() * 0.5,
    size: 6 + Math.random() * 10,
  }));
}

export default function PetalAnimation() {
  // Generate once, persist across re-renders
  const petals = useMemo(() => generatePetals(), []);

  return (
    <div
      className='pointer-events-none fixed inset-0 overflow-hidden'
      aria-hidden='true'
    >
      {petals.map((p) => (
        <div
          key={p.id}
          className='animate-petal-fall absolute rounded-full bg-pink-400'
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animationDelay: p.delay,
              '--petal-duration': p.duration,
              '--petal-sway-duration': p.swayDuration,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
