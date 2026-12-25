import React, { useMemo } from 'react';
import { mulberry32, PALETTE } from './theme';

/** Story-agnostic FaithvsFact parallax dusk/dawn sky, stars, drifting clouds & rolling hills. */
export const BaseBackdrop: React.FC<{
  frame: number;
  panX?: number;
  variant?: 'dawn' | 'night';
  groundY?: number;
  children?: React.ReactNode;
}> = ({ frame, panX = 0, variant = 'night', groundY = 755, children }) => {
  const stars = useMemo(() => {
    const rng = mulberry32(101);
    return Array.from({ length: 18 }, () => ({
      x: rng() * 1920,
      y: 40 + rng() * 320,
      r: 1.4 + rng() * 1.8,
      ph: rng() * Math.PI * 2,
    }));
  }, []);
  const cloudDrift = (frame * 0.3) % 2400;

  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={variant === 'dawn' ? 'url(#skyDawn)' : 'url(#skyDusk)'} />
      {variant === 'night' &&
        stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={PALETTE.glowCream}
            opacity={0.35 + 0.45 * Math.sin(frame * 0.06 + s.ph)}
          />
        ))}

      {/* Drifting flat-vector clouds */}
      <g transform={`translate(${-cloudDrift * 0.2 + panX * 0.1}, 0)`} opacity={0.18}>
        <path d="M 120 260 Q 210 210 310 245 Q 400 205 500 260 Z" fill={PALETTE.celestialGold} />
        <path d="M 980 210 Q 1080 155 1200 198 Q 1300 165 1390 210 Z" fill={PALETTE.celestialGold} />
        <path d="M 1620 290 Q 1740 230 1890 278 Q 1990 238 2090 290 Z" fill={PALETTE.warmAmber} />
      </g>

      {/* Two parallax ridge layers */}
      <g transform={`translate(${panX * 0.18}, 0)`}>
        <path
          d={`M -200 ${groundY + 25} Q 160 440 480 610 Q 820 380 1160 590 Q 1480 410 1820 570 Q 2040 480 2260 ${groundY + 25} L 2260 1080 L -200 1080 Z`}
          fill="#1b2131"
        />
      </g>
      <g transform={`translate(${panX * 0.35}, 0)`}>
        <path
          d={`M -240 ${groundY + 85} Q 80 560 390 670 Q 740 490 1120 690 Q 1500 500 1880 660 Q 2120 590 2360 ${groundY + 85} L 2360 1080 L -240 1080 Z`}
          fill="#241c1d"
        />
      </g>

      {/* Ground horizon plane */}
      <rect x={0} y={groundY} width={1920} height={1080 - groundY} fill={PALETTE.darkEarth} />
      <rect x={0} y={groundY} width={1920} height={4} fill={PALETTE.celestialGold} opacity={0.28} />
      {children}
    </g>
  );
};
