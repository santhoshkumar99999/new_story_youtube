import React, { useMemo } from 'react';
import { interpolate } from 'remotion';
import { DustParticles } from './DustParticles';
import { FONT_INDIC, PALETTE } from './theme';

export interface ScrollEntry {
  heading: string;
  body: string;
  tilt?: number;
}

/** Reusable dark wooden library-shelf cutaway with a flickering oil lamp & floating parchment scrolls. */
export const PalmLeafScrollScene: React.FC<{
  frame: number;
  items: ScrollEntry[];
  fontFamily?: string;
}> = ({ frame, items, fontFamily = FONT_INDIC }) => {
  const flicker = 0.92 + 0.08 * Math.sin(frame * 0.42) + 0.05 * Math.sin(frame * 0.85);
  const tiltFlame = Math.sin(frame * 0.25) * 3.5;

  const shelves = useMemo(
    () =>
      [210, 420, 630, 840].map((sy, rIdx) => ({
        sy,
        bundles: Array.from({ length: 12 }, (_, k) => ({
          x: 50 + k * 142 + (rIdx % 2) * 38,
          w: 72 + ((k * 17 + rIdx * 11) % 34),
          h: 38 + ((k * 13 + rIdx * 7) % 52),
          fill: k % 3 === 0 ? '#2a1b13' : k % 3 === 1 ? '#362116' : '#1e1410',
        })),
      })),
    []
  );

  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#140d09" />
      <circle cx={1520} cy={620} r={880} fill="url(#lampGlow)" opacity={0.34} />

      {shelves.map((row, rIdx) => (
        <g key={rIdx}>
          <rect x={0} y={row.sy} width={1920} height={22} fill={PALETTE.woodTrim} />
          <rect x={0} y={row.sy} width={1920} height={3} fill={PALETTE.celestialGold} opacity={0.14} />
          {row.bundles.map((b, k) => (
            <rect key={k} x={b.x} y={row.sy - b.h} width={b.w} height={b.h} rx={4} fill={b.fill} />
          ))}
        </g>
      ))}

      <rect x={0} y={845} width={1920} height={235} fill={PALETTE.woodShelf} />
      <rect x={0} y={845} width={1920} height={4} fill={PALETTE.celestialGold} opacity={0.28} />

      {/* Flickering brass oil lamp (zero SVG blur filters) */}
      <g transform="translate(1560, 760) scale(1.95)">
        <circle cx={0} cy={-36} r={195 * flicker} fill="url(#lampGlow)" />
        <path d="M -28 24 L 28 24 L 18 12 L -18 12 Z" fill={PALETTE.goldDeep} />
        <rect x={-5} y={-8} width={10} height={22} rx={3} fill={PALETTE.celestialGold} />
        <path d="M -38 -12 C -32 10, 32 10, 38 -12 L 26 -14 C 12 -4, -12 -4, -26 -14 Z" fill="url(#goldMetal)" />
        <ellipse cx={0} cy={-13} rx={30} ry={5} fill="#4d2b12" />
        <g transform={`translate(0, -14) rotate(${tiltFlame}) scale(1, ${flicker})`}>
          <path d="M 0 -54 C 20 -30, 18 -6, 0 2 C -18 -6, -20 -30, 0 -54 Z" fill="#f59e2d" opacity={0.28} />
          <path d="M 0 -46 C 14 -26, 13 -6, 0 0 C -13 -6, -14 -26, 0 -46 Z" fill="#f59e2d" />
          <path d="M 0 -33 C 8 -18, 7 -5, 0 0 C -7 -5, -8 -18, 0 -33 Z" fill="#fff0b3" />
        </g>
      </g>

      {/* Up to 3 floating parchment / palm-leaf scrolls */}
      {items.slice(0, 3).map((item, i) => {
        const delay = i * 18;
        const enter = interpolate(frame, [delay, delay + 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const floatY = Math.sin(frame * 0.055 + i * 1.4) * 9;
        const slideX = (1 - enter) * -90;
        const y = 250 + i * 205;
        const tilt = item.tilt ?? (i % 2 === 0 ? -1.8 : 1.5);
        return (
          <g key={i} transform={`translate(${760 + slideX}, ${y + floatY}) rotate(${tilt})`} opacity={enter}>
            <rect x={-516} y={-76} width={1032} height={152} rx={14} fill={PALETTE.celestialGold} opacity={0.14} />
            <rect x={-525} y={-76} width={22} height={152} rx={11} fill="#6d4323" />
            <rect x={503} y={-76} width={22} height={152} rx={11} fill="#6d4323" />
            <rect x={-506} y={-68} width={1012} height={136} rx={10} fill="url(#palmLeafGrad)" />
            <line x1={-390} y1={-68} x2={-390} y2={68} stroke="#9a7242" strokeWidth={2.5} opacity={0.5} />
            <line x1={390} y1={-68} x2={390} y2={68} stroke="#9a7242" strokeWidth={2.5} opacity={0.5} />
            <circle cx={-390} cy={0} r={8} fill="#3a2315" />
            <circle cx={390} cy={0} r={8} fill="#3a2315" />
            <text x={0} y={-12} textAnchor="middle" fill="#3d2410" fontFamily={fontFamily} fontSize={36} fontWeight={700}>
              {item.heading}
            </text>
            <text x={0} y={34} textAnchor="middle" fill="#5d3818" fontFamily={fontFamily} fontSize={24} fontWeight={600}>
              {item.body}
            </text>
          </g>
        );
      })}

      <DustParticles frame={frame} count={20} seed={91} opacity={0.58} />
    </g>
  );
};
