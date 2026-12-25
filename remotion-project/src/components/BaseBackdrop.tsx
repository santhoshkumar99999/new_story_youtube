import React, { useMemo } from 'react';
import { mulberry32, PALETTE } from './theme';

export type BackdropVariant = 'night' | 'dawn' | 'cosmos' | 'kailasa' | 'yama' | 'shani' | 'vaitarani';

export const BaseBackdrop: React.FC<{
  frame: number;
  panX?: number;
  variant?: BackdropVariant;
  groundY?: number;
  starCount?: number;
  showGround?: boolean;
  children?: React.ReactNode;
}> = ({ frame, panX = 0, variant = 'night', groundY = 790, starCount = 24, showGround = true, children }) => {
  const skyFill =
    variant === 'dawn'
      ? 'url(#skyDawn)'
      : variant === 'cosmos'
        ? 'url(#skyCosmos)'
        : variant === 'kailasa'
          ? 'url(#skyKailasa)'
          : variant === 'yama'
            ? 'url(#skyYama)'
            : variant === 'shani'
              ? 'url(#skyShani)'
              : variant === 'vaitarani'
                ? 'url(#skyVaitarani)'
                : 'url(#skyDusk)';

  const stars = useMemo(() => {
    const rng = mulberry32(variant === 'cosmos' ? 777 : 101);
    const n = Math.min(48, starCount);
    return Array.from({ length: n }, () => ({
      x: rng() * 1920,
      y: 28 + rng() * (variant === 'cosmos' ? 920 : 420),
      r: 1.2 + rng() * (variant === 'cosmos' ? 2.6 : 1.8),
      ph: rng() * Math.PI * 2,
      col: rng() > 0.35 ? PALETTE.glowCream : '#b9d4ff',
    }));
  }, [variant, starCount]);

  const cloudDrift = (frame * 0.32) % 2400;
  const ridgeColor1 =
    variant === 'kailasa'
      ? '#263959'
      : variant === 'yama'
        ? '#2e1215'
        : variant === 'shani'
          ? '#101830'
          : variant === 'vaitarani'
            ? '#241826'
            : '#1b2131';
  const ridgeColor2 =
    variant === 'kailasa'
      ? '#1a2740'
      : variant === 'yama'
        ? '#1f0d10'
        : variant === 'shani'
          ? '#0b1124'
          : variant === 'vaitarani'
            ? '#19101c'
            : '#241c1d';

  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={skyFill} />
      {variant !== 'dawn' &&
        stars.map((s, i) => (
          <circle
            key={i}
            cx={((s.x + panX * 0.08) % 1920 + 1920) % 1920}
            cy={s.y}
            r={s.r}
            fill={s.col}
            opacity={0.32 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.06 + s.ph))}
          />
        ))}

      {/* Drifting flat-vector clouds */}
      {variant !== 'cosmos' && (
        <g transform={`translate(${-cloudDrift * 0.16 + panX * 0.1}, 0)`} opacity={0.14}>
          <path d="M 100 260 Q 200 205 310 242 Q 405 198 515 260 Z" fill={PALETTE.celestialGold} />
          <path d="M 960 200 Q 1080 142 1210 190 Q 1320 155 1430 200 Z" fill={PALETTE.celestialGold} />
          <path d="M 1640 280 Q 1780 218 1930 266 Q 2050 226 2160 280 Z" fill={PALETTE.warmAmber} />
        </g>
      )}

      {/* Distant parallax ridge layer */}
      {showGround && (
        <>
          <g transform={`translate(${panX * 0.18}, 0)`}>
            {variant === 'kailasa' ? (
              <path
                d={`M -200 ${groundY + 25} L 180 340 L 420 560 L 760 240 L 1060 510 L 1360 290 L 1690 520 L 2100 320 L 2300 ${groundY + 25} Z`}
                fill="url(#snowRidge)"
                opacity={0.55}
              />
            ) : (
              <path
                d={`M -200 ${groundY + 25} Q 160 465 480 625 Q 820 400 1160 605 Q 1480 430 1820 590 Q 2040 495 2260 ${groundY + 25} L 2260 1080 L -200 1080 Z`}
                fill={ridgeColor1}
              />
            )}
          </g>
          <g transform={`translate(${panX * 0.35}, 0)`}>
            <path
              d={`M -240 ${groundY + 85} Q 80 580 390 695 Q 740 520 1120 710 Q 1500 530 1880 680 Q 2120 610 2360 ${groundY + 85} L 2360 1080 L -240 1080 Z`}
              fill={ridgeColor2}
            />
          </g>

          {/* Ground plane */}
          <rect x={0} y={groundY} width={1920} height={1080 - groundY} fill={variant === 'kailasa' ? '#1c283d' : PALETTE.darkEarth} />
          <rect
            x={0}
            y={groundY}
            width={1920}
            height={3}
            fill={variant === 'shani' ? '#7ca8ff' : PALETTE.celestialGold}
            opacity={0.28}
          />
        </>
      )}
      {children}
    </g>
  );
};
