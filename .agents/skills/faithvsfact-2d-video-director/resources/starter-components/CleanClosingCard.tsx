import React from 'react';
import { interpolate } from 'remotion';
import { DustParticles } from './DustParticles';
import { FONT_INDIC, PALETTE } from './theme';

const LampGlyph: React.FC<{ x: number; y: number; frame: number; phase: number }> = ({ x, y, frame, phase }) => {
  const flick = 0.92 + 0.08 * Math.sin(frame * 0.42 + phase);
  const tilt = Math.sin(frame * 0.25 + phase) * 3;
  return (
    <g transform={`translate(${x}, ${y}) scale(1.5)`}>
      <circle cx={0} cy={-36} r={148 * flick} fill="url(#lampGlow)" />
      <path d="M -28 24 L 28 24 L 18 12 L -18 12 Z" fill={PALETTE.goldDeep} />
      <rect x={-5} y={-8} width={10} height={22} rx={3} fill={PALETTE.celestialGold} />
      <path d="M -38 -12 C -32 10, 32 10, 38 -12 L 26 -14 C 12 -4, -12 -4, -26 -14 Z" fill="url(#goldMetal)" />
      <g transform={`translate(0, -14) rotate(${tilt}) scale(1, ${flick})`}>
        <path d="M 0 -54 C 20 -30, 18 -6, 0 2 C -18 -6, -20 -30, 0 -54 Z" fill="#f59e2d" opacity={0.28} />
        <path d="M 0 -46 C 14 -26, 13 -6, 0 0 C -13 -6, -14 -26, 0 -46 Z" fill="#f59e2d" />
        <path d="M 0 -33 C 8 -18, 7 -5, 0 0 C -7 -5, -8 -18, 0 -33 Z" fill="#fff0b3" />
      </g>
    </g>
  );
};

/** Story-agnostic clean closing screen with ornate frame, flickering lamps & optional Subscribe/bell. */
export const CleanClosingCard: React.FC<{
  frame: number;
  dur: number;
  title: string;
  subtitle?: string;
  showSubscribeButton?: boolean;
  fontFamily?: string;
}> = ({ frame, dur, title, subtitle = '', showSubscribeButton = true, fontFamily = FONT_INDIC }) => {
  const fadeIn = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [dur - 22, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pulse = 1 + 0.045 * Math.sin(frame * 0.18);
  const bellSway = Math.sin(frame * 0.3) * 14 * Math.exp(-0.02 * (frame % 58));

  return (
    <g opacity={fadeIn * fadeOut}>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#skyDusk)" />
      <circle cx={960} cy={460} r={620} fill="url(#haloGold)" opacity={0.34} />
      <rect x={44} y={44} width={1832} height={992} rx={24} fill="none" stroke={PALETTE.celestialGold} strokeWidth={3} opacity={0.62} />
      <rect x={60} y={60} width={1800} height={960} rx={18} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.2} opacity={0.32} />

      <LampGlyph x={240} y={840} frame={frame} phase={0.3} />
      <LampGlyph x={1680} y={840} frame={frame} phase={1.8} />

      <ellipse cx={960} cy={210} rx={580} ry={66} fill="url(#haloGold)" opacity={0.34} />
      <text x={960} y={230} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={fontFamily} fontSize={62} fontWeight={800}>
        {title}
      </text>
      <line x1={680} y1={276} x2={1240} y2={276} stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.65} />

      {subtitle && (
        <text x={960} y={336} textAnchor="middle" fill={PALETTE.whiteSoft} opacity={0.82} fontFamily={fontFamily} fontSize={30}>
          {subtitle}
        </text>
      )}

      {/* Open center space reserved for YouTube end-screen cards */}
      {showSubscribeButton && (
        <>
          <g transform={`translate(885, 835) scale(${pulse})`}>
            <rect x={-177} y={-56} width={354} height={112} rx={56} fill={PALETTE.celestialGold} opacity={0.22} />
            <rect x={-165} y={-44} width={330} height={88} rx={44} fill="url(#goldMetal)" />
            <text x={0} y={13} textAnchor="middle" fill="#1b1106" fontFamily="sans-serif" fontSize={32} fontWeight={800} letterSpacing={1.5}>
              ▶  SUBSCRIBE
            </text>
          </g>
          <g transform={`translate(1135, 835) rotate(${bellSway})`}>
            <circle cx={0} cy={0} r={44} fill="rgba(243,201,105,0.22)" stroke={PALETTE.celestialGold} strokeWidth={2.5} />
            <path d="M 0 -22 C -12 -22, -18 -12, -18 2 L -22 14 L 22 14 L 18 2 C 18 -12, 12 -22, 0 -22 Z" fill={PALETTE.glowCream} />
            <circle cx={0} cy={19} r={5} fill={PALETTE.celestialGold} />
          </g>
        </>
      )}

      <DustParticles frame={frame} count={20} seed={107} />
    </g>
  );
};
