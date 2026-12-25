import React from 'react';
import { PALETTE } from '../components/theme';

/**
 * Shani Dev — upgraded flat-vector geometric silhouette (zero black outlines,
 * sculpted shoulders, flowing silk pleats, royal crown, glowing eyes, gentle limping walk).
 */
export const ShaniDevRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  facing?: 1 | -1;
  glanceUp?: number;
  limpWalk?: boolean;
  meditating?: boolean;
  showCrow?: boolean;
  frozen?: boolean;
  bustOnly?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  frame,
  facing = 1,
  glanceUp = 0,
  limpWalk = false,
  meditating = false,
  showCrow = false,
  frozen = false,
  bustOnly = false,
}) => {
  const t = frozen ? 0 : frame;
  const breath = Math.sin(t * 0.05) * 3;
  const limpBob = limpWalk ? Math.abs(Math.sin(t * 0.14)) * 10 : 0;
  const limpTilt = limpWalk ? Math.sin(t * 0.14) * 5.2 : 0;
  const headPitch = -10 + glanceUp * 16;
  const eyeShiftY = 2.5 - glanceUp * 4.5;
  const glowEyeOp = 0.35 + glanceUp * 0.65;
  const capeSway = Math.sin(t * 0.06) * 8;

  return (
    <g transform={`translate(${x}, ${y + limpBob}) scale(${scale * facing}, ${scale}) rotate(${limpTilt})`}>
      {/* Soft deep cobalt-indigo aura */}
      <ellipse cx={0} cy={-65} rx={210} ry={280} fill="url(#haloShani)" opacity={0.86} />
      {/* Subtle geometric shadow mandala ring behind crown */}
      <circle cx={0} cy={-168} r={86} fill="none" stroke="#6f9bf5" strokeWidth={1.3} strokeDasharray="6 10" opacity={0.32} />

      <g transform={`translate(0, ${breath})`}>
        {/* Flowing dark-indigo royal cape / silk drape behind */}
        <path
          d={`M -52 -104 C -106 -52, ${-124 + capeSway} 42, ${-88 + capeSway} 138 Q -38 158 0 132 Q 38 158 ${88 + capeSway * 0.6} 132 C ${118 + capeSway * 0.6} 34, 102 -50, 52 -104 Z`}
          fill="#101833"
          opacity={0.88}
        />

        {!bustOnly && !meditating && (
          <>
            {/* Sculpted flowing silk dhoti with tapered waist & pleats */}
            <path d="M -42 6 C -52 54, -76 112, -62 152 L -14 156 L -4 88 L 4 88 L 14 156 L 62 152 C 76 112, 52 54, 42 6 Z" fill="url(#shaniRobeGrad)" />
            {/* Internal fold highlights */}
            <path d="M -28 12 L -46 146 L -22 148 L -12 18 Z" fill="#2c4480" opacity={0.42} />
            <path d="M 28 12 L 46 146 L 22 148 L 12 18 Z" fill="#080c18" opacity={0.48} />
            {/* Center golden-edged patka drape */}
            <path d="M -11 10 L -18 118 L 0 136 L 18 118 L 11 10 Z" fill="#1e2d59" />
            <path d="M -11 10 L -18 118 L 0 136 L 18 118 L 11 10 Z" fill="none" stroke={PALETTE.celestialGold} strokeWidth={1.6} opacity={0.55} />
            {/* Layered royal waist belt */}
            <path d="M -46 2 Q 0 14 46 2 L 44 18 Q 0 28 -44 18 Z" fill="#3a5ca6" />
            <rect x={-16} y={3} width={32} height={18} rx={4} fill="url(#goldMetal)" opacity={0.92} />
            {/* Bare feet */}
            <ellipse cx={-34} cy={159} rx={22} ry={8.5} fill={PALETTE.shaniSkinMid} />
            <ellipse cx={34} cy={limpWalk ? 153 : 159} rx={22} ry={8.5} fill={PALETTE.shaniSkinMid} />
          </>
        )}

        {meditating && (
          <g>
            <ellipse cx={0} cy={52} rx={92} ry={30} fill="url(#shaniRobeGrad)" />
            <ellipse cx={-50} cy={46} rx={38} ry={18} fill={PALETTE.shaniSkinMid} />
            <ellipse cx={50} cy={46} rx={38} ry={18} fill={PALETTE.shaniSkinMid} />
            <path d="M -68 50 Q 0 78 68 50" fill="none" stroke={PALETTE.celestialGold} strokeWidth={2.5} opacity={0.55} />
          </g>
        )}

        {/* Sculpted muscular torso (V-taper, curved shoulders) */}
        <path d="M -66 -92 C -68 -108, -44 -116, -22 -114 L 22 -114 C 44 -116, 68 -108, 66 -92 L 42 8 L -42 8 Z" fill="url(#shaniSkinGrad)" />
        {/* Soft rim highlights along lit shoulders */}
        <path d="M -64 -92 C -64 -106, -42 -114, -22 -112" fill="none" stroke="#8fb6ff" strokeWidth={2.4} strokeLinecap="round" opacity={0.62} />
        <path d="M 64 -92 C 64 -106, 42 -114, 22 -112" fill="none" stroke="#8fb6ff" strokeWidth={2.4} strokeLinecap="round" opacity={0.62} />
        {/* Subtle chest planes & sash */}
        <path d="M -42 -74 Q -20 -62 -2 -74" fill="none" stroke="#0c1222" strokeWidth={2.2} opacity={0.5} />
        <path d="M 42 -74 Q 20 -62 2 -74" fill="none" stroke="#0c1222" strokeWidth={2.2} opacity={0.5} />
        <path d="M -46 -108 L 38 2" stroke="#2c4480" strokeWidth={12} strokeLinecap="round" opacity={0.72} />
        <path d="M -46 -108 L 38 2" stroke="#8db4ff" strokeWidth={2} strokeLinecap="round" opacity={0.55} />
        {/* Ornate golden necklaces */}
        <path d="M -28 -110 Q 0 -76 28 -110" fill="none" stroke={PALETTE.celestialGold} strokeWidth={4.5} opacity={0.86} />
        <path d="M -38 -108 Q 0 -46 38 -108" fill="none" stroke={PALETTE.celestialGold} strokeWidth={3} strokeDasharray="5 5" opacity={0.75} />

        {/* Arms with golden armlets (keyuras) */}
        {meditating ? (
          <>
            <path d="M -62 -92 C -82 -44, -76 -4, -44 26" fill="none" stroke="url(#shaniSkinGrad)" strokeWidth={18} strokeLinecap="round" />
            <path d="M 62 -92 C 82 -44, 76 -4, 44 26" fill="none" stroke="url(#shaniSkinGrad)" strokeWidth={18} strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* Left arm holding royal iron staff */}
            <path d="M -60 -94 C -84 -58, -86 -28, -72 -6" fill="none" stroke="url(#shaniSkinGrad)" strokeWidth={19} strokeLinecap="round" />
            <rect x={-79} y={-58} width={18} height={7} rx={3} fill={PALETTE.celestialGold} opacity={0.85} transform="rotate(-12 -70 -55)" />
            {/* Right arm */}
            <path d="M 60 -94 C 84 -58, 86 -28, 72 -6" fill="none" stroke="url(#shaniSkinGrad)" strokeWidth={19} strokeLinecap="round" />
            <rect x={61} y={-58} width={18} height={7} rx={3} fill={PALETTE.celestialGold} opacity={0.85} transform="rotate(12 70 -55)" />
            {/* Iron Staff (Danda) with golden rings & sapphire orb */}
            <rect x={-78} y={-118} width={9} height={272} rx={4} fill="#364a78" />
            <rect x={-80} y={-118} width={13} height={8} rx={3} fill={PALETTE.celestialGold} />
            <circle cx={-73.5} cy={-130} r={14} fill="#608ae0" />
            <circle cx={-73.5} cy={-130} r={24} fill="url(#haloShani)" opacity={0.7} />
          </>
        )}

        {/* Flowing scarf draping over both forearms */}
        <path d="M -66 -92 C -102 -50, -108 16, -78 72" fill="none" stroke="#365196" strokeWidth={12} strokeLinecap="round" opacity={0.68} />
        <path d="M 66 -92 C 102 -50, 108 16, 78 72" fill="none" stroke="#365196" strokeWidth={12} strokeLinecap="round" opacity={0.68} />

        {/* Head with sculpted jawline, ears, hair & crown */}
        <g transform={`translate(0, -126) rotate(${-headPitch * 0.2})`}>
          <rect x={-14} y={-8} width={28} height={26} rx={9} fill={PALETTE.shaniSkinMid} />
          {/* Flowing dark hair behind neck */}
          <path d="M -32 -40 C -40 -10, -34 12, -22 14 L 22 14 C 34 12, 40 -10, 32 -40 Z" fill="#090d1a" />
          {/* Ears & golden kundala earrings */}
          <ellipse cx={-33} cy={-34} rx={6} ry={10} fill={PALETTE.shaniSkinMid} />
          <ellipse cx={33} cy={-34} rx={6} ry={10} fill={PALETTE.shaniSkinMid} />
          <circle cx={-34} cy={-18} r={6} fill={PALETTE.celestialGold} />
          <circle cx={34} cy={-18} r={6} fill={PALETTE.celestialGold} />

          {/* Sculpted face */}
          <path d="M -31 -46 C -31 -74, 31 -74, 31 -46 C 31 -14, 16 2, 0 4 C -16 2, -31 -14, -31 -46 Z" fill="url(#shaniSkinGrad)" />
          <path d="M -29 -44 C -29 -70, 29 -70, 29 -44 C 29 -16, 15 0, 0 2 C -15 0, -29 -16, -29 -44 Z" fill="none" stroke="#8cb3ff" strokeWidth={1.6} opacity={0.5} />

          {/* Subtle glowing halo when glancing UP */}
          {glanceUp > 0.1 && (
            <ellipse cx={0} cy={-34 + eyeShiftY} rx={32} ry={14} fill="url(#haloShani)" opacity={glanceUp * 0.92} />
          )}

          {/* Sharp brows, intense eyes, nose & calm grave mouth */}
          <path d="M -22 -45 L -6 -40" stroke="#080c18" strokeWidth={3.2} strokeLinecap="round" />
          <path d="M 22 -45 L 6 -40" stroke="#080c18" strokeWidth={3.2} strokeLinecap="round" />
          <ellipse cx={-12} cy={-34 + eyeShiftY} rx={5.2} ry={glanceUp > 0.35 ? 3.8 : 2.3} fill="#bcd6ff" opacity={0.55 + glowEyeOp * 0.45} />
          <ellipse cx={12} cy={-34 + eyeShiftY} rx={5.2} ry={glanceUp > 0.35 ? 3.8 : 2.3} fill="#bcd6ff" opacity={0.55 + glowEyeOp * 0.45} />
          {glanceUp > 0.35 && (
            <>
              <circle cx={-12} cy={-34 + eyeShiftY} r={2.2} fill="#ffffff" />
              <circle cx={12} cy={-34 + eyeShiftY} r={2.2} fill="#ffffff" />
            </>
          )}
          <path d="M 0 -34 L -3 -20 L 2 -18" fill="none" stroke="#6f9bf5" strokeWidth={1.5} strokeLinecap="round" opacity={0.55} />
          <path d="M -9 -9 Q 0 -13 9 -9" fill="none" stroke="#0a1020" strokeWidth={2.5} strokeLinecap="round" />

          {/* Tripundra */}
          <line x1={-10} y1={-56} x2={10} y2={-56} stroke="#b9d4ff" strokeWidth={2.2} strokeLinecap="round" opacity={0.85} />
          <line x1={-7} y1={-50} x2={7} y2={-50} stroke="#b9d4ff" strokeWidth={1.7} strokeLinecap="round" opacity={0.7} />

          {/* Tall ornate sapphire & gold crown */}
          <g transform="translate(0, -68)">
            <path d="M -38 4 L -30 -34 L -16 -20 L -8 -66 L 0 -84 L 8 -66 L 16 -20 L 30 -34 L 38 4 Z" fill="#18254d" />
            <path d="M -38 4 L -30 -34 L -16 -20 L -8 -66 L 0 -84 L 8 -66 L 16 -20 L 30 -34 L 38 4 Z" fill="none" stroke={PALETTE.celestialGold} strokeWidth={1.8} opacity={0.82} />
            <rect x={-40} y={-2} width={80} height={13} rx={4} fill="url(#goldMetal)" />
            <circle cx={0} cy={-36} r={7} fill="#7ca8ff" />
            <circle cx={0} cy={-36} r={3} fill="#ffffff" opacity={0.8} />
          </g>
        </g>
      </g>

      {showCrow && <CrowRig x={122} y={-44} scale={0.92} frame={t} flying={false} />}
    </g>
  );
};

/** Flat-vector black crow silhouette with solid expressive wings & beak. */
export const CrowRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  flying?: boolean;
  facing?: 1 | -1;
}> = ({ x, y, scale = 1, frame, flying = false, facing = 1 }) => {
  const wing = Math.sin(frame * 0.42) * 26;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`}>
      {flying ? (
        <>
          <path d={`M -2 0 Q -28 ${-42 + wing} -68 ${-18 + wing * 1.1} L -42 2 Q -22 8 -2 6 Z`} fill="#070a14" />
          <path d={`M 2 0 Q 28 ${-42 - wing} 68 ${-18 - wing * 1.1} L 42 2 Q 22 8 2 6 Z`} fill="#0e1526" />
          <path d={`M -2 0 Q -28 ${-42 + wing} -68 ${-18 + wing * 1.1}`} fill="none" stroke="#6f9bf5" strokeWidth={1.4} opacity={0.55} />
          <path d={`M 2 0 Q 28 ${-42 - wing} 68 ${-18 - wing * 1.1}`} fill="none" stroke="#6f9bf5" strokeWidth={1.4} opacity={0.55} />
          <polygon points="-24,6 -52,18 -46,24 -18,12" fill="#070a14" />
        </>
      ) : (
        <polygon points="-22,6 -54,24 -42,32 -12,14" fill="#080c16" />
      )}
      <ellipse cx={0} cy={2} rx={26} ry={13.5} transform="rotate(-10)" fill="#0a0e1b" />
      <circle cx={20} cy={-12} r={11.5} fill="#0a0e1b" />
      <path d="M 10 -20 Q 22 -26 30 -16" fill="none" stroke="#7ca8ff" strokeWidth={1.2} opacity={0.55} />
      <polygon points="29,-14 48,-8 29,-5" fill="#3a4563" />
      <circle cx={24} cy={-13} r={2.3} fill={PALETTE.glowCream} opacity={0.92} />
    </g>
  );
};
