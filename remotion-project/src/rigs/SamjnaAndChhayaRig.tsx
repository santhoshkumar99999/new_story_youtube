import React from 'react';
import { PALETTE } from '../components/theme';

/**
 * Identical regal silhouettes distinguished strictly by lighting:
 *  - Samjna: luminous warm ivory-gold
 *  - Chhaya: dusky slate-violet shadow with translucent dark-indigo aura
 */
export const SamjnaAndChhayaRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  variant: 'samjna' | 'chhaya';
  facing?: 1 | -1;
  eyesClosed?: boolean;
  frozen?: boolean;
}> = ({ x, y, scale = 1, frame, variant, facing = 1, eyesClosed = false, frozen = false }) => {
  const isSamjna = variant === 'samjna';
  const t = frozen ? 0 : frame;
  const breath = Math.sin(t * 0.055 + (isSamjna ? 0 : 1.5)) * 3;
  const sway = Math.sin(t * 0.04) * 4;

  const skinFill = isSamjna ? 'url(#samjnaBodyGrad)' : 'url(#chhayaBodyGrad)';
  const sareeMain = isSamjna ? '#b8822e' : '#322b52';
  const sareeAccent = isSamjna ? PALETTE.glowCream : '#766ca6';
  const rimStroke = isSamjna ? PALETTE.glowCream : PALETTE.chhayaRim;
  const hairFill = isSamjna ? '#2b1d14' : '#141122';
  const haloUrl = isSamjna ? 'url(#haloGold)' : 'url(#haloChhaya)';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`} opacity={isSamjna ? 1 : 0.94}>
      {/* Aura halo */}
      <ellipse cx={0} cy={-40} rx={155} ry={215} fill={haloUrl} opacity={isSamjna ? 0.72 : 0.68} />

      <g transform={`translate(0, ${breath})`}>
        {/* Flowing veil/pallu behind */}
        <path
          d={`M -26 -140 C -82 -70, -102 30, ${-78 + sway} 150 L -22 142 C -34 60, -24 -40, 0 -100 Z`}
          fill={sareeMain}
          opacity={isSamjna ? 0.75 : 0.68}
        />

        {/* Saree skirt silhouette */}
        <path d="M -34 -22 L -66 155 L 66 155 L 34 -22 Z" fill={sareeMain} />
        <path d="M -34 -22 L -66 155 L 66 155 L 34 -22 Z" fill="none" stroke={rimStroke} strokeWidth={1.8} opacity={0.48} />
        {/* Pleat highlights */}
        <path d="M -12 -18 L -22 152 L 2 152 L 6 -18 Z" fill={sareeAccent} opacity={isSamjna ? 0.36 : 0.24} />
        <rect x={-64} y={136} width={128} height={14} rx={3} fill={sareeAccent} opacity={isSamjna ? 0.78 : 0.42} />

        {/* Torso / blouse */}
        <path d="M -36 -108 L 36 -108 L 28 -18 L -28 -18 Z" fill={skinFill} />
        <path d="M -36 -106 L 34 -22 L -20 -18 L -38 -88 Z" fill={sareeMain} opacity={0.92} />
        <path d="M -36 -106 L 34 -22" stroke={sareeAccent} strokeWidth={4} opacity={0.75} />

        {/* Graceful arms */}
        <path d="M -34 -100 L -56 -38 L -28 -12" fill="none" stroke={skinFill} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 34 -100 L 52 -42 L 24 -16" fill="none" stroke={skinFill} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />

        {/* Flowing dark hair behind neck & shoulders */}
        <path d="M -34 -160 C -44 -124, -38 -88, -22 -78 L 22 -78 C 38 -88, 44 -124, 34 -160 C 28 -192, -28 -192, -34 -160 Z" fill={hairFill} />

        {/* Neck & sculpted face */}
        <rect x={-12} y={-126} width={24} height={24} rx={8} fill={skinFill} />
        <path d="M -26 -156 C -26 -182, 26 -182, 26 -156 C 26 -128, 13 -114, 0 -113 C -13 -114, -26 -128, -26 -156 Z" fill={skinFill} />
        <path d="M -24 -156 C -24 -180, 24 -180, 24 -156 C 24 -130, 12 -116, 0 -115" fill="none" stroke={rimStroke} strokeWidth={1.6} opacity={0.55} />

        {/* Hair crown bun & delicate jewelled tiara */}
        <circle cx={-10} cy={-186} r={14} fill={hairFill} />
        <path d="M -26 -160 C -22 -180, 0 -184, 0 -174 C 0 -184, 22 -180, 26 -160 L 22 -172 Q 0 -192 -22 -172 Z" fill={hairFill} />
        <path d="M -25 -170 Q 0 -194 25 -170 L 21 -178 Q 0 -200 -21 -178 Z" fill={sareeAccent} opacity={isSamjna ? 0.92 : 0.72} />
        <circle cx={-28} cy={-144} r={5.5} fill={sareeAccent} />
        <circle cx={28} cy={-144} r={5.5} fill={sareeAccent} />

        {/* Eyes & gentle brow */}
        {eyesClosed ? (
          <>
            <path d="M -16 -156 Q -9 -160 -3 -156" fill="none" stroke={hairFill} strokeWidth={2} strokeLinecap="round" />
            <path d="M 3 -156 Q 9 -160 16 -156" fill="none" stroke={hairFill} strokeWidth={2} strokeLinecap="round" />
            <path d="M -15 -149 Q -9 -143 -3 -149" fill="none" stroke={hairFill} strokeWidth={2.4} strokeLinecap="round" />
            <path d="M 3 -149 Q 9 -143 15 -149" fill="none" stroke={hairFill} strokeWidth={2.4} strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M -16 -158 Q -9 -162 -3 -158" fill="none" stroke={hairFill} strokeWidth={2} strokeLinecap="round" />
            <path d="M 3 -158 Q 9 -162 16 -158" fill="none" stroke={hairFill} strokeWidth={2} strokeLinecap="round" />
            <ellipse cx={-9.5} cy={-151} rx={3.8} ry={2.4} fill={hairFill} />
            <ellipse cx={9.5} cy={-151} rx={3.8} ry={2.4} fill={hairFill} />
            <circle cx={-8.5} cy={-152} r={1.1} fill={rimStroke} />
            <circle cx={10.5} cy={-152} r={1.1} fill={rimStroke} />
          </>
        )}
        <path d="M 0 -148 L -2 -138 L 2 -137" fill="none" stroke={isSamjna ? '#9e7744' : '#25203b'} strokeWidth={1.4} strokeLinecap="round" />
        <path d="M -6 -128 Q 0 -124 6 -128" fill="none" stroke={isSamjna ? '#8c342b' : '#221c36'} strokeWidth={1.8} strokeLinecap="round" />

        {/* Bindi */}
        <circle cx={0} cy={-166} r={3.6} fill={isSamjna ? '#c7432a' : '#a8a0d6'} />
        {/* Necklace */}
        <path d="M -18 -108 Q 0 -90 18 -108" fill="none" stroke={sareeAccent} strokeWidth={3.5} opacity={0.85} />
      </g>
    </g>
  );
};

/** Luminous mare silhouette for Samjna departing to perform penance. */
export const MareSilhouette: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const gallop = Math.sin(frame * 0.34) * 18;
  const bob = Math.abs(Math.cos(frame * 0.34)) * -8;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale})`}>
      <ellipse cx={0} cy={-20} rx={120} ry={70} fill="url(#haloGold)" opacity={0.42} />
      {/* Body */}
      <path d="M -68 -18 C -40 -42, 32 -42, 62 -16 L 78 -62 C 88 -82, 108 -86, 120 -68 L 104 -54 L 84 -10 C 78 16, 48 26, 18 22 L -46 20 C -66 16, -74 0, -68 -18 Z" fill="url(#samjnaBodyGrad)" />
      {/* Mane & tail */}
      <path d="M -68 -14 Q -108 -8 -122 30 Q -96 18 -64 6 Z" fill={PALETTE.glowCream} opacity={0.78} />
      <path d="M 78 -62 Q 62 -46 58 -24" fill="none" stroke={PALETTE.glowCream} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      {/* Legs */}
      <line x1={-46} y1={18} x2={-62 - gallop} y2={78} stroke="url(#samjnaBodyGrad)" strokeWidth={11} strokeLinecap="round" />
      <line x1={-28} y1={20} x2={-18 + gallop} y2={80} stroke={PALETTE.samjnaShade} strokeWidth={10} strokeLinecap="round" />
      <line x1={38} y1={18} x2={58 + gallop} y2={76} stroke="url(#samjnaBodyGrad)" strokeWidth={11} strokeLinecap="round" />
      <line x1={52} y1={16} x2={34 - gallop} y2={78} stroke={PALETTE.samjnaShade} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};
