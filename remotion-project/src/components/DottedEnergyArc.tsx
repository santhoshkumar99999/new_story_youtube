import React from 'react';
import { PALETTE } from './theme';

export const DottedEnergyArc: React.FC<{
  d: string;
  frame: number;
  progress?: number;
  color?: string;
  dotCount?: number;
}> = ({ d, frame, progress = 1, color = PALETTE.celestialGold, dotCount = 22 }) => {
  const dashOffset = -(frame * 4.2);
  const gap = Math.max(14, Math.round(360 / dotCount));
  return (
    <g opacity={Math.min(1, progress * 1.4)}>
      <path d={d} fill="none" stroke={color} strokeWidth={20} strokeLinecap="round" strokeDasharray={`2 ${gap}`} strokeDashoffset={dashOffset} opacity={0.14} />
      <path d={d} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeDasharray={`2 ${gap}`} strokeDashoffset={dashOffset} opacity={0.36} />
      <path d={d} fill="none" stroke={PALETTE.sunWhite} strokeWidth={4.6} strokeLinecap="round" strokeDasharray={`2 ${gap}`} strokeDashoffset={dashOffset} opacity={0.96} />
      <path d={d} fill="none" stroke={color} strokeWidth={1.6} strokeDasharray="4 11" opacity={0.48} />
    </g>
  );
};
