import React, { useMemo } from 'react';
import { interpolate } from 'remotion';
import { BrassLamp } from './BrassLamp';
import { DustParticles } from './DustParticles';
import { FONT_INDIC, PALETTE } from './theme';

export interface ScrollEntry {
  heading: string;
  body: string;
  tilt?: number;
}

export const PalmLeafScrollScene: React.FC<{
  frame: number;
  items: ScrollEntry[];
  title?: string;
  fontFamily?: string;
}> = ({ frame, items, title, fontFamily = FONT_INDIC }) => {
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

      {title && (
        <g>
          <text x={760} y={120} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={fontFamily} fontSize={44} fontWeight={700}>
            {title}
          </text>
          <line x1={480} y1={144} x2={1040} y2={144} stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.55} />
        </g>
      )}

      {/* Single flickering diya on the right */}
      <BrassLamp x={1560} y={760} scale={1.95} frame={frame} glowRadius={200} />

      {/* Up to 3 floating parchment / palm-leaf scrolls */}
      {items.slice(0, 3).map((item, i) => {
        const delay = i * 14;
        const enter = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const floatY = Math.sin(frame * 0.055 + i * 1.4) * 8;
        const slideX = (1 - enter) * -85;
        const baseStartY = items.length === 1 ? 510 : items.length === 2 ? 395 : 290;
        const stepY = items.length === 2 ? 245 : 210;
        const y = baseStartY + i * stepY;
        const tilt = item.tilt ?? (i % 2 === 0 ? -1.4 : 1.3);
        return (
          <g key={i} transform={`translate(${760 + slideX}, ${y + floatY}) rotate(${tilt})`} opacity={enter}>
            <rect x={-520} y={-82} width={1040} height={164} rx={14} fill={PALETTE.celestialGold} opacity={0.14} />
            <rect x={-530} y={-82} width={22} height={164} rx={11} fill="#6d4323" />
            <rect x={508} y={-82} width={22} height={164} rx={11} fill="#6d4323" />
            <rect x={-510} y={-74} width={1020} height={148} rx={10} fill="url(#palmLeafGrad)" />
            <line x1={-400} y1={-74} x2={-400} y2={74} stroke="#9a7242" strokeWidth={2.5} opacity={0.5} />
            <line x1={400} y1={-74} x2={400} y2={74} stroke="#9a7242" strokeWidth={2.5} opacity={0.5} />
            <circle cx={-400} cy={0} r={8} fill="#3a2315" />
            <circle cx={400} cy={0} r={8} fill="#3a2315" />
            <text x={0} y={-10} textAnchor="middle" fill="#3d2410" fontFamily={fontFamily} fontSize={38} fontWeight={700}>
              {item.heading}
            </text>
            <text x={0} y={38} textAnchor="middle" fill="#5d3818" fontFamily={fontFamily} fontSize={25} fontWeight={600}>
              {item.body}
            </text>
          </g>
        );
      })}

      <DustParticles frame={frame} count={20} seed={91} opacity={0.58} />
    </g>
  );
};
