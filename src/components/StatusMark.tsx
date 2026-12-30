import type {ReactNode} from 'react';
import type {Level} from '../data/status';

// Filled circle, ring with a dot, dashed ring: readable without colour, and none of them looks half done.
export default function StatusMark({level}: {level: Level}): ReactNode {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" style={{color: level === 'not' ? 'var(--muted)' : 'var(--ifm-color-primary)', flex: 'none'}}>
      <circle cx="8" cy="8" r="6.5" fill={level === 'game' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={level === 'not' ? 1.5 : 2} strokeDasharray={level === 'not' ? '2.6 2.5' : undefined} />
      {level === 'fake' && <circle cx="8" cy="8" r="2.8" fill="currentColor" />}
    </svg>
  );
}
