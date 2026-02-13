'use client';

import { useState, useCallback } from 'react';

export type PhaseState =
  | 'landing'
  | 'scramble'
  | 'reveal'
  | 'response'
  | 'celebration';

const PHASE_ORDER: readonly PhaseState[] = [
  'landing',
  'scramble',
  'reveal',
  'response',
  'celebration',
];

/**
 * Phase state machine hook.
 *
 * Enforces strictly sequential transitions:
 *   landing → scramble → reveal → response → celebration
 *
 * No backward navigation is allowed.
 */
export function usePhase(initial: PhaseState = 'landing') {
  const [phase, setPhase] = useState<PhaseState>(initial);

  const goToNextPhase = useCallback(() => {
    setPhase((current) => {
      const idx = PHASE_ORDER.indexOf(current);
      if (idx < 0 || idx >= PHASE_ORDER.length - 1) return current;
      return PHASE_ORDER[idx + 1];
    });
  }, []);

  return { phase, goToNextPhase } as const;
}
