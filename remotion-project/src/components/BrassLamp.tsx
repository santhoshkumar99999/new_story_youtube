import React from 'react';
import { PALETTE } from './theme';

export const BrassLamp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  phase?: number;
  glowColor?: string;
  glowRadius?: number;
  standing?: boolean;
}> = ({ x, y, scale = 1, frame, phase = 0, glowColor = 'url(#lampGlow)', glowRadius = 155, standing = false }) => {
  const flick = 0.91 + 0.09 * Math.sin(frame * 0.42 + phase) + 0.04 * Math.sin(frame * 0.87 + phase * 1.7);
  const tilt = Math.sin(frame * 0.24 + phase) * 3.5;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={-38} r={glowRadius * flick} fill={glowColor} opacity={0.85} />
      {standing ? (
        <>
          <path d="M -34 72 L 34 72 L 22 56 L -22 56 Z" fill="url(#brassMetal)" />
          <rect x={-6} y={-2} width={12} height={60} rx={3} fill="url(#brassMetal)" />
          <ellipse cx={0} cy={22} rx={14} ry={5} fill={PALETTE.celestialGold} opacity={0.7} />
        </>
      ) : (
        <>
          <path d="M -28 24 L 28 24 L 18 12 L -18 12 Z" fill={PALETTE.goldDeep} />
          <rect x={-5} y={-8} width={10} height={22} rx={3} fill={PALETTE.celestialGold} />
        </>
      )}
      <path d="M -40 -12 C -32 10, 32 10, 40 -12 L 26 -14 C 12 -4, -12 -4, -26 -14 Z" fill="url(#goldMetal)" />
      <ellipse cx={0} cy={-13} rx={30} ry={5} fill="#4d2b12" />
      <line x1={-38} y1={-12} x2={38} y2={-12} stroke={PALETTE.glowCream} strokeWidth={1.5} opacity={0.5} />
      <g transform={`translate(0, -14) rotate(${tilt}) scale(1, ${flick})`}>
        <path d="M 0 -62 C 22 -34, 20 -6, 0 2 C -20 -6, -22 -34, 0 -62 Z" fill="#f59e2d" opacity={0.26} />
        <path d="M 0 -50 C 15 -28, 14 -6, 0 0 C -14 -6, -15 -28, 0 -50 Z" fill="#f59e2d" />
        <path d="M 0 -35 C 9 -19, 8 -5, 0 0 C -8 -5, -9 -19, 0 -35 Z" fill="#fff2b8" />
      </g>
    </g>
  );
};
