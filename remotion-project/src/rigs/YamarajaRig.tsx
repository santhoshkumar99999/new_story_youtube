import React from 'react';
import { PALETTE } from '../components/theme';

/**
 * Yamaraja — dark-emerald/obsidian complexion, tall ornate golden crown,
 * dharma-danda (mace) & glowing golden pasha (noose).
 * Includes Child Yama state with raisable foot angle for Chapter 3 freeze beat!
 */
export const YamarajaRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  facing?: 1 | -1;
  child?: boolean;
  raisedFootDeg?: number;
  showWeapons?: boolean;
  showCrown?: boolean;
  frozen?: boolean;
  bustOnly?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  frame,
  facing = 1,
  child = false,
  raisedFootDeg = 0,
  showWeapons = true,
  showCrown = true,
  frozen = false,
  bustOnly = false,
}) => {
  const t = frozen ? 0 : frame;
  const breath = Math.sin(t * 0.055) * 3.5;
  const s = child ? scale * 0.72 : scale;

  return (
    <g transform={`translate(${x}, ${y}) scale(${s * facing}, ${s})`}>
      {/* Warm crimson-gold Yama aura */}
      <ellipse cx={0} cy={-70} rx={190} ry={255} fill="url(#haloYama)" opacity={0.78} />

      <g transform={`translate(0, ${breath})`}>
        {!bustOnly && (
          <>
            {/* Flowing crimson-gold dhoti */}
            <path d={raisedFootDeg > 2 ? 'M -50 6 L -68 148 L -8 154 L 6 88 L 42 56 L 46 6 Z' : 'M -50 6 L -68 148 L -6 154 L 0 92 L 6 154 L 68 148 L 50 6 Z'} fill="url(#yamaRobeGrad)" />
            <path d={raisedFootDeg > 2 ? 'M -50 6 L -68 148 L -8 154 L 6 88 L 42 56 L 46 6 Z' : 'M -50 6 L -68 148 L -6 154 L 0 92 L 6 154 L 68 148 L 50 6 Z'} fill="none" stroke={PALETTE.celestialGold} strokeWidth={1.6} opacity={0.42} />
            <rect x={-48} y={2} width={96} height={18} rx={5} fill="url(#goldMetal)" />

            {/* Standing left leg */}
            <ellipse cx={-28} cy={160} rx={22} ry={9} fill={PALETTE.yamaSkinDark} />

            {/* Right leg bent cleanly upward for Child Yama freeze beat */}
            {raisedFootDeg > 2 ? (
              <g transform={`translate(22, 18) rotate(${-raisedFootDeg * 0.72})`}>
                <path d="M -14 0 L 18 0 L 22 68 L 44 106 L 16 116 L -8 72 Z" fill="url(#yamaSkinGrad)" />
                <path d="M -12 4 L 22 4 L 24 44 L -10 44 Z" fill="url(#yamaRobeGrad)" />
                <rect x={12} y={96} width={28} height={7} rx={3} fill={PALETTE.celestialGold} opacity={0.9} />
                <ellipse cx={36} cy={118} rx={24} ry={10} transform="rotate(24 36 118)" fill={PALETTE.yamaSkinLit} />
                <ellipse cx={36} cy={118} rx={38} ry={20} fill="url(#haloYama)" opacity={0.68} />
              </g>
            ) : (
              <ellipse cx={28} cy={160} rx={22} ry={9} fill={PALETTE.yamaSkinDark} />
            )}
          </>
        )}

        {/* Flowing royal uttariya */}
        <path d="M -62 -98 C -106 -44, -118 32, -82 94 C -68 68, -74 14, -46 -40 Z" fill="#a83223" opacity={0.82} />
        <path d="M 62 -98 C 102 -46, 112 28, 82 88 C 68 66, 72 14, 46 -40 Z" fill="#a83223" opacity={0.78} />

        {/* Broad muscular torso (dark emerald/obsidian) */}
        <path d={child ? 'M -46 -98 L 46 -98 L 38 14 L -38 14 Z' : 'M -62 -112 L 62 -112 L 46 14 L -46 14 Z'} fill="url(#yamaSkinGrad)" />
        <path
          d={child ? 'M -46 -98 L 46 -98 L 38 14 L -38 14 Z' : 'M -62 -112 L 62 -112 L 46 14 L -46 14 Z'}
          fill="none"
          stroke={PALETTE.glowCream}
          strokeWidth={1.8}
          opacity={0.44}
        />
        {/* Golden garland / sacred chest ornaments */}
        <path d="M -38 -108 Q 0 -30 38 -108" fill="none" stroke={PALETTE.celestialGold} strokeWidth={5} opacity={0.85} />
        <path d="M -52 -106 L 38 -4" stroke="#d95b38" strokeWidth={8} strokeLinecap="round" opacity={0.62} />

        {/* Left arm holding Dharma-Danda (golden mace) */}
        <path d="M -58 -104 L -94 -52 L -84 -10" fill="none" stroke="url(#yamaSkinGrad)" strokeWidth={child ? 16 : 22} strokeLinecap="round" strokeLinejoin="round" />
        {/* Right arm holding golden Pasha (noose) */}
        <path d="M 58 -104 L 98 -56 L 86 -14" fill="none" stroke="url(#yamaSkinGrad)" strokeWidth={child ? 16 : 22} strokeLinecap="round" strokeLinejoin="round" />

        {showWeapons && !child && (
          <>
            {/* Dharma-Danda (ornate golden mace) */}
            <g transform="translate(-88, -12)">
              <rect x={-6} y={-120} width={12} height={240} rx={4} fill="url(#goldMetal)" />
              <circle cx={0} cy={-130} r={26} fill="url(#goldMetal)" />
              <circle cx={0} cy={-130} r={42} fill="url(#haloGold)" opacity={0.55} />
              <circle cx={0} cy={-130} r={10} fill="#a63426" />
              <rect x={-16} y={-96} width={32} height={8} rx={3} fill={PALETTE.glowCream} />
            </g>
            {/* Glowing Golden Pasha (noose loop) */}
            <g transform="translate(106, -42)">
              <ellipse cx={16} cy={-10} rx={38} ry={46} fill="url(#haloGold)" opacity={0.45} />
              <ellipse cx={16} cy={-10} rx={24} ry={34} fill="none" stroke={PALETTE.glowCream} strokeWidth={5} opacity={0.92} />
              <ellipse cx={16} cy={-10} rx={28} ry={38} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2} strokeDasharray="6 6" />
              <path d="M -20 26 Q -4 14 2 -10" fill="none" stroke={PALETTE.celestialGold} strokeWidth={5} strokeLinecap="round" />
            </g>
          </>
        )}

        {/* Neck & head */}
        <rect x={-16} y={-132} width={32} height={26} rx={10} fill={PALETTE.yamaSkinMid} />
        <ellipse cx={0} cy={-164} rx={child ? 34 : 36} ry={child ? 40 : 44} fill="url(#yamaSkinGrad)" />
        <ellipse cx={0} cy={-164} rx={child ? 34 : 36} ry={44} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.8} opacity={0.48} />

        {/* Calm authoritative eyes & brow */}
        <path d="M -20 -170 L -6 -166" stroke="#0c1716" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M 20 -170 L 6 -166" stroke="#0c1716" strokeWidth={3.2} strokeLinecap="round" />
        <ellipse cx={-12} cy={-160} rx={4.6} ry={2.8} fill="#f7f3e8" />
        <ellipse cx={12} cy={-160} rx={4.6} ry={2.8} fill="#f7f3e8" />
        <circle cx={-11} cy={-160} r={2} fill="#180d0b" />
        <circle cx={13} cy={-160} r={2} fill="#180d0b" />
        {/* Tilak */}
        <rect x={-3} y={-186} width={6} height={15} rx={3} fill={PALETTE.crimsonGlow} />
        <circle cx={0} cy={-172} r={2.5} fill={PALETTE.glowCream} />

        {/* Mustache for adult Yama */}
        {!child && (
          <path d="M -22 -140 Q -10 -148 0 -142 Q 10 -148 22 -140" fill="none" stroke="#0c1614" strokeWidth={4} strokeLinecap="round" />
        )}

        {/* Tall ornate golden crown */}
        {showCrown && (
          <g transform="translate(0, -198)">
            <path d="M -40 4 L -34 -36 L -20 -26 L -12 -74 L 0 -92 L 12 -74 L 20 -26 L 34 -36 L 40 4 Z" fill="url(#goldMetal)" />
            <path d="M -40 4 L -34 -36 L -20 -26 L -12 -74 L 0 -92 L 12 -74 L 20 -26 L 34 -36 L 40 4 Z" fill="none" stroke={PALETTE.glowCream} strokeWidth={1.4} opacity={0.65} />
            <rect x={-42} y={-2} width={84} height={14} rx={5} fill={PALETTE.glowCream} opacity={0.86} />
            <circle cx={0} cy={-44} r={7.5} fill={PALETTE.crimsonWarm} />
          </g>
        )}

        {/* Gold earrings */}
        <circle cx={-38} cy={-150} r={6.5} fill={PALETTE.celestialGold} />
        <circle cx={38} cy={-150} r={6.5} fill={PALETTE.celestialGold} />
      </g>
    </g>
  );
};
