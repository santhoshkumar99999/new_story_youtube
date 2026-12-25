import React from 'react';
import { interpolate } from 'remotion';
import { BrassLamp } from './BrassLamp';
import { DustParticles } from './DustParticles';
import { FONT_INDIC, PALETTE } from './theme';

export const CleanClosingCard: React.FC<{
  frame: number;
  dur: number;
  title: string;
  question: string;
  subtitle?: string;
  fontFamily?: string;
}> = ({ frame, dur, title, question, subtitle = '', fontFamily = FONT_INDIC }) => {
  const fadeIn = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [Math.max(20, dur - 24), dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <g opacity={fadeIn * fadeOut}>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#skyDusk)" />

      {/* Split-screen subtle aura echoing Yama (left) and Shani (right) */}
      <circle cx={420} cy={620} r={540} fill="url(#haloYama)" opacity={0.42} />
      <circle cx={1500} cy={620} r={540} fill="url(#haloShani)" opacity={0.46} />
      <circle cx={960} cy={420} r={560} fill="url(#haloGold)" opacity={0.24} />

      {/* Ornate minimal frame */}
      <rect x={48} y={48} width={1824} height={984} rx={24} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2.8} opacity={0.55} />
      <rect x={64} y={64} width={1792} height={952} rx={18} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.1} opacity={0.28} />

      {/* Two flickering brass oil lamps framing the closing prompt */}
      <BrassLamp x={270} y={840} scale={1.75} frame={frame} phase={0.3} standing glowColor="url(#haloYama)" glowRadius={180} />
      <BrassLamp x={1650} y={840} scale={1.75} frame={frame} phase={1.9} standing glowColor="url(#lampGlow)" glowRadius={180} />

      {/* Subtle crow silhouette perched right */}
      <g transform="translate(1520, 770) scale(0.85)" opacity={0.85}>
        <ellipse cx={0} cy={0} rx={28} ry={16} transform="rotate(-12)" fill="#0a0c14" />
        <circle cx={20} cy={-14} r={11} fill="#0a0c14" />
        <polygon points="29,-16 44,-11 29,-8" fill="#0a0c14" />
        <polygon points="-24,6 -48,18 -40,26 -16,12" fill="#0a0c14" />
        <circle cx={24} cy={-15} r={2} fill={PALETTE.glowCream} opacity={0.8} />
      </g>

      <text x={960} y={295} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={fontFamily} fontSize={62} fontWeight={800}>
        {title}
      </text>
      <line x1={620} y1={336} x2={1300} y2={336} stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.62} />

      <text x={960} y={475} textAnchor="middle" fill={PALETTE.whiteSoft} fontFamily={fontFamily} fontSize={40} fontWeight={600}>
        {question}
      </text>

      {subtitle && (
        <text x={960} y={555} textAnchor="middle" fill={PALETTE.celestialGold} opacity={0.86} fontFamily={fontFamily} fontSize={28}>
          {subtitle}
        </text>
      )}

      {/* Subtle lotus divider */}
      <g transform="translate(960, 680)" opacity={0.78}>
        <path d="M 0 -24 C 14 -10, 14 10, 0 24 C -14 10, -14 -10, 0 -24 Z" fill={PALETTE.celestialGold} />
        <path d="M -26 4 C -14 -8, -4 0, -2 18 C -16 18, -26 12, -26 4 Z" fill={PALETTE.glowCream} opacity={0.75} />
        <path d="M 26 4 C 14 -8, 4 0, 2 18 C 16 18, 26 12, 26 4 Z" fill={PALETTE.glowCream} opacity={0.75} />
      </g>

      <DustParticles frame={frame} count={22} seed={107} opacity={0.65} />
    </g>
  );
};
