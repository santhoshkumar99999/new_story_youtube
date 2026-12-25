import React, { useMemo } from 'react';
import { PALETTE } from '../components/theme';

/** Blazing golden celestial Surya Dev with geometric solar crown & concentric radial rays. */
export const SuryaDevRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  intensity?: number;
  frozen?: boolean;
  bustOnly?: boolean;
}> = ({ x, y, scale = 1, frame, intensity = 1, frozen = false, bustOnly = false }) => {
  const t = frozen ? 0 : frame;
  const breath = Math.sin(t * 0.06) * 4;
  const rotSlow = t * 0.25;
  const rotRev = -t * 0.18;

  const rays = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const inner = 112;
        const outer = i % 2 === 0 ? 270 : 210;
        return {
          x1: Math.cos(a) * inner,
          y1: Math.sin(a) * inner,
          x2: Math.cos(a) * outer,
          y2: Math.sin(a) * outer,
          w: i % 2 === 0 ? 4 : 2,
          op: i % 2 === 0 ? 0.65 : 0.35,
        };
      }),
    []
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Massive radial halo */}
      <circle cx={0} cy={-165} r={340 * intensity} fill="url(#haloSurya)" opacity={0.92} />

      {/* Concentric thin sacred-geometry solar rings */}
      <g transform={`translate(0, -165) rotate(${rotSlow})`} opacity={0.78}>
        <circle cx={0} cy={0} r={148} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.6} strokeDasharray="10 10" />
        {rays.map((r, i) => (
          <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke={PALETTE.celestialGold} strokeWidth={r.w} strokeLinecap="round" opacity={r.op} />
        ))}
      </g>
      <g transform={`translate(0, -165) rotate(${rotRev})`} opacity={0.58}>
        <circle cx={0} cy={0} r={195} fill="none" stroke={PALETTE.celestialGold} strokeWidth={1.4} strokeDasharray="3 12" />
        <polygon points="0,-168 145,84 -145,84" fill="none" stroke={PALETTE.glowCream} strokeWidth={1.2} opacity={0.35} />
        <polygon points="0,168 145,-84 -145,-84" fill="none" stroke={PALETTE.glowCream} strokeWidth={1.2} opacity={0.35} />
      </g>

      {/* Body */}
      <g transform={`translate(0, ${breath})`}>
        {!bustOnly && (
          <>
            {/* Flowing golden dhoti */}
            <path d="M -52 10 L -64 135 L -8 142 L 0 85 L 8 142 L 64 135 L 52 10 Z" fill="url(#goldMetal)" />
            <path d="M -38 14 L -48 130 L -18 132 L -12 20 Z" fill="#c96f16" opacity={0.45} />
            <path d="M 38 14 L 48 130 L 18 132 L 12 20 Z" fill="#fff3bf" opacity={0.28} />
            {/* Feet with subtle solar glow */}
            <ellipse cx={-28} cy={146} rx={22} ry={9} fill={PALETTE.suryaGoldDark} />
            <ellipse cx={28} cy={146} rx={22} ry={9} fill={PALETTE.suryaGoldDark} />
          </>
        )}

        {/* Flowing scarf (uttariya) */}
        <path d="M -68 -90 C -112 -40, -125 32, -88 92 C -74 70, -78 12, -52 -42 Z" fill="#fff0b3" opacity={0.62} />
        <path d="M 68 -90 C 112 -40, 125 32, 88 92 C 74 70, 78 12, 52 -42 Z" fill="#fff0b3" opacity={0.62} />

        {/* Torso */}
        <path d="M -58 -108 L 58 -108 L 46 18 L -46 18 Z" fill="url(#suryaBodyGrad)" />
        <path d="M -58 -108 L 58 -108 L 46 18 L -46 18 Z" fill="none" stroke={PALETTE.sunWhite} strokeWidth={2} opacity={0.48} />
        {/* Chest sash & waistband */}
        <path d="M -52 -102 L 42 -6" stroke={PALETTE.sunWhite} strokeWidth={7} strokeLinecap="round" opacity={0.55} />
        <rect x={-48} y={4} width={96} height={18} rx={6} fill="#fff3bf" opacity={0.82} />

        {/* Raised majestic arms holding twin solar lotuses */}
        <path d="M -56 -102 L -94 -52 L -116 -96" fill="none" stroke="url(#suryaBodyGrad)" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 56 -102 L 94 -52 L 116 -96" fill="none" stroke="url(#suryaBodyGrad)" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
        {/* Left lotus */}
        <g transform="translate(-116, -112)">
          <circle cx={0} cy={0} r={28} fill="url(#haloGold)" />
          <path d="M 0 -22 C 12 -6, 12 10, 0 18 C -12 10, -12 -6, 0 -22 Z" fill={PALETTE.sunWhite} />
          <path d="M -20 4 C -8 -10, 0 -2, 0 14 C -10 14, -18 10, -20 4 Z" fill={PALETTE.celestialGold} />
          <path d="M 20 4 C 8 -10, 0 -2, 0 14 C 10 14, 18 10, 20 4 Z" fill={PALETTE.celestialGold} />
        </g>
        {/* Right lotus */}
        <g transform="translate(116, -112)">
          <circle cx={0} cy={0} r={28} fill="url(#haloGold)" />
          <path d="M 0 -22 C 12 -6, 12 10, 0 18 C -12 10, -12 -6, 0 -22 Z" fill={PALETTE.sunWhite} />
          <path d="M -20 4 C -8 -10, 0 -2, 0 14 C -10 14, -18 10, -20 4 Z" fill={PALETTE.celestialGold} />
          <path d="M 20 4 C 8 -10, 0 -2, 0 14 C 10 14, 18 10, 20 4 Z" fill={PALETTE.celestialGold} />
        </g>

        {/* Neck & luminous head */}
        <rect x={-16} y={-130} width={32} height={28} rx={10} fill={PALETTE.suryaGoldMid} />
        <ellipse cx={0} cy={-162} rx={36} ry={43} fill="url(#suryaBodyGrad)" />
        <ellipse cx={0} cy={-162} rx={36} ry={43} fill="none" stroke={PALETTE.sunWhite} strokeWidth={2} opacity={0.58} />

        {/* Radiant eyebrows & serene fierce eyes */}
        <path d="M -20 -168 L -7 -164" stroke="#7c3e08" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M 20 -168 L 7 -164" stroke="#7c3e08" strokeWidth={2.8} strokeLinecap="round" />
        <ellipse cx={-13} cy={-158} rx={4.5} ry={2.8} fill="#fffef5" />
        <ellipse cx={13} cy={-158} rx={4.5} ry={2.8} fill="#fffef5" />
        {/* Solar tilak */}
        <circle cx={0} cy={-176} r={5} fill="#c43b1d" />
        <circle cx={0} cy={-176} r={2} fill={PALETTE.sunWhite} />

        {/* Geometric Solar Crown */}
        <g transform="translate(0, -196)">
          <polygon points="-42,6 -28,-38 -14,-10 0,-68 14,-10 28,-38 42,6" fill="url(#goldMetal)" />
          <polygon points="-42,6 -28,-38 -14,-10 0,-68 14,-10 28,-38 42,6" fill="none" stroke={PALETTE.sunWhite} strokeWidth={1.6} opacity={0.75} />
          <rect x={-44} y={0} width={88} height={14} rx={5} fill={PALETTE.sunWhite} opacity={0.85} />
          <circle cx={0} cy={-28} r={7} fill="#d94e1f" />
        </g>

        {/* Earrings */}
        <circle cx={-38} cy={-148} r={7} fill={PALETTE.sunWhite} />
        <circle cx={38} cy={-148} r={7} fill={PALETTE.sunWhite} />
      </g>
    </g>
  );
};
