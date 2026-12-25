import React from 'react';
import { PALETTE } from './theme';

/** Signature curved dotted golden particle stream (layered strokes — ZERO SVG filters). */
export const DottedEnergyArc: React.FC<{
  d: string;
  frame: number;
  progress?: number;
  color?: string;
  dotCount?: number;
}> = ({ d, frame, progress = 1, color = PALETTE.celestialGold, dotCount = 20 }) => {
  const dashOffset = -(frame * 3.8);
  const gap = Math.max(14, Math.round(320 / dotCount));
  return (
    <g opacity={Math.min(1, progress * 1.4)}>
      <path d={d} fill="none" stroke={color} strokeWidth={18} strokeLinecap="round" strokeDasharray={`2 ${gap}`} strokeDashoffset={dashOffset} opacity={0.14} />
      <path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={`2 ${gap}`} strokeDashoffset={dashOffset} opacity={0.34} />
      <path d={d} fill="none" stroke={PALETTE.glowCream} strokeWidth={4.2} strokeLinecap="round" strokeDasharray={`2 ${gap}`} strokeDashoffset={dashOffset} opacity={0.96} />
      <path d={d} fill="none" stroke={color} strokeWidth={1.4} strokeDasharray="4 10" opacity={0.45} />
    </g>
  );
};
