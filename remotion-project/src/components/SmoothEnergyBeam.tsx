import React from 'react';
import { PALETTE } from './theme';

/**
 * Clean continuous luminous beam (ZERO dots, ZERO dashes, ZERO SVG filters).
 * Layered solid translucent strokes give a soft cinematic light-ray glow.
 */
export const SmoothEnergyBeam: React.FC<{
  d: string;
  progress?: number;
  color?: string;
  opacity?: number;
  coreWidth?: number;
}> = ({ d, progress = 1, color = PALETTE.celestialGold, opacity = 1, coreWidth = 3.2 }) => {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.01) return null;
  return (
    <g opacity={p * opacity}>
      <path d={d} fill="none" stroke={color} strokeWidth={coreWidth * 5.2} strokeLinecap="round" opacity={0.1} />
      <path d={d} fill="none" stroke={color} strokeWidth={coreWidth * 2.6} strokeLinecap="round" opacity={0.28} />
      <path d={d} fill="none" stroke={PALETTE.sunWhite} strokeWidth={coreWidth} strokeLinecap="round" opacity={0.9} />
    </g>
  );
};
