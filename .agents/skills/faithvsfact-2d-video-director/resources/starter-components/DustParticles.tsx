import React, { useMemo } from 'react';
import { mulberry32, PALETTE } from './theme';

/** Deterministic floating golden dust specks strictly capped at <= 25 per scene. */
export const DustParticles: React.FC<{
  frame: number;
  count?: number;
  seed?: number;
  opacity?: number;
  frozen?: boolean;
}> = ({ frame, count = 20, seed = 7, opacity = 0.7, frozen = false }) => {
  const safeCount = Math.min(25, Math.max(1, count));
  const dots = useMemo(() => {
    const rng = mulberry32(seed);
    return Array.from({ length: safeCount }, () => ({
      x: rng() * 1920,
      y: rng() * 1080,
      r: 1.8 + rng() * 3.8,
      speedY: 0.35 + rng() * 0.9,
      swayAmp: 6 + rng() * 18,
      phase: rng() * Math.PI * 2,
      bright: 0.4 + rng() * 0.6,
    }));
  }, [safeCount, seed]);

  const t = frozen ? 0 : frame;
  return (
    <g opacity={opacity}>
      {dots.map((d, i) => {
        const y = (((d.y - t * d.speedY) % 1120) + 1120) % 1120 - 20;
        const x = d.x + Math.sin(t * 0.04 + d.phase) * d.swayAmp;
        const twinkle = frozen ? d.bright : d.bright * (0.65 + 0.35 * Math.sin(t * 0.11 + d.phase));
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={d.r}
            fill={i % 3 === 0 ? PALETTE.glowCream : PALETTE.celestialGold}
            opacity={twinkle}
          />
        );
      })}
    </g>
  );
};
