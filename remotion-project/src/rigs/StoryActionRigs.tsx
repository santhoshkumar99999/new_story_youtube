import React from 'react';
import { PALETTE } from '../components/theme';

/** Devotee silhouette placing/lighting a brass lamp outside the doorway or under the Peepal tree. */
export const DevoteeRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  facing?: 1 | -1;
  kneeling?: boolean;
  reaching?: number; // 0..1 reach hand forward toward lamp
}> = ({ x, y, scale = 1, frame, facing = 1, kneeling = false, reaching = 0.6 }) => {
  const bob = Math.sin(frame * 0.06) * 2.5;
  const reachX = 34 + reaching * 28;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale * facing}, ${scale})`}>
      <ellipse cx={0} cy={-30} rx={78} ry={118} fill="url(#haloGold)" opacity={0.24} />
      {kneeling ? (
        <>
          <path d="M -28 24 L 18 24 L 28 72 L -36 72 Z" fill="#8f3b26" />
          <path d="M -24 -42 L 22 -42 L 18 26 L -22 26 Z" fill="#d49b66" />
          <path d={`M 14 -32 L ${reachX} -6`} fill="none" stroke="#d49b66" strokeWidth={11} strokeLinecap="round" />
          <ellipse cx={4} cy={-70} rx={19} ry={23} fill="#d49b66" />
          <path d="M -14 -76 Q 2 -98 20 -76 L 14 -86 Q 0 -104 -14 -86 Z" fill="#1a1212" />
          <circle cx={-12} cy={-82} r={9} fill="#1a1212" />
        </>
      ) : (
        <>
          <path d="M -24 2 L -38 112 L 38 112 L 24 2 Z" fill="#7a3222" />
          <path d="M -22 -64 L 22 -64 L 18 4 L -18 4 Z" fill="#d49b66" />
          <path d={`M 12 -52 L ${reachX} -22`} fill="none" stroke="#d49b66" strokeWidth={11} strokeLinecap="round" />
          <ellipse cx={2} cy={-90} rx={19} ry={23} fill="#d49b66" />
          <path d="M -14 -98 Q 2 -118 20 -98 Z" fill="#1a1212" />
        </>
      )}
    </g>
  );
};

/** Grieving Lord Shiva holding Sati silhouette under falling tear rain. */
export const ShivaSatiRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const sway = Math.sin(frame * 0.04) * 3;
  return (
    <g transform={`translate(${x}, ${y + sway}) scale(${scale})`}>
      <ellipse cx={0} cy={-55} rx={190} ry={215} fill="url(#haloShani)" opacity={0.55} />
      {/* Seated Shiva (ash-blue skin) */}
      <ellipse cx={-16} cy={90} rx={92} ry={34} fill="#2d3b4e" />
      <path d="M -52 -42 L 22 -42 L 34 92 L -64 92 Z" fill="#4f6d8f" />
      {/* Trident (Trishula) behind shoulder */}
      <g transform="translate(-88, -95)">
        <rect x={-4} y={-85} width={8} height={240} rx={3} fill="#b8cbe0" />
        <path d="M -28 -95 Q -28 -55 0 -55 Q 28 -55 28 -95" fill="none" stroke="#d6e7fa" strokeWidth={6} strokeLinecap="round" />
        <line x1={0} y1={-122} x2={0} y2={-55} stroke="#d6e7fa" strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* Head, matted jata & crescent moon */}
      <ellipse cx={-18} cy={-78} rx={27} ry={33} fill="#6c8fb5" />
      <ellipse cx={-18} cy={-114} rx={22} ry={17} fill="#182230" />
      <path d="M -2 -118 A 14 14 0 1 1 8 -102 A 10 10 0 1 0 -2 -118 Z" fill={PALETTE.sunWhite} />
      {/* Sati resting peacefully in Shiva's arms */}
      <path d="M -18 14 C 12 -8, 62 0, 88 26 L 62 66 L -22 58 Z" fill="#8f2c2c" opacity={0.92} />
      <ellipse cx={68} cy={14} rx={20} ry={22} fill="#d8b08a" />
      <path d="M -38 -18 Q 22 48 64 26" fill="none" stroke="#6c8fb5" strokeWidth={16} strokeLinecap="round" />
    </g>
  );
};

/** Shani's wife (Dhamini) standing beside meditating Shani casting the curse. */
export const ShaniWifeRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  angry?: number; // 0 = pleading/calling, 1 = pointing hand casting curse
}> = ({ x, y, scale = 1, frame, angry = 0 }) => {
  const sway = Math.sin(frame * 0.06) * 3;
  const armEndX = 56 + angry * 48;
  const armEndY = -44 - angry * 26;
  return (
    <g transform={`translate(${x}, ${y + sway}) scale(${scale})`}>
      <ellipse cx={0} cy={-45} rx={135} ry={190} fill={angry > 0.4 ? 'url(#haloYama)' : 'url(#haloGold)'} opacity={0.55} />
      <path d="M -32 -18 L -64 146 L 64 146 L 32 -18 Z" fill="#7c2838" />
      <rect x={-62} y={128} width={124} height={14} rx={3} fill="url(#goldMetal)" opacity={0.85} />
      <path d="M -30 -96 L 30 -96 L 24 -16 L -24 -16 Z" fill="#d9a679" />
      <path d="M -30 -94 L 26 -18 L -20 -16 Z" fill="#7c2838" />
      <path d={`M 22 -86 L ${armEndX} ${armEndY}`} fill="none" stroke="#d9a679" strokeWidth={13} strokeLinecap="round" />
      <path d="M -26 -160 C -36 -128, -30 -94, -18 -84 L 18 -84 C 30 -94, 36 -128, 26 -160 Z" fill="#181014" />
      <ellipse cx={0} cy={-136} rx={24} ry={30} fill="#d9a679" />
      <path d="M -22 -144 Q 0 -166 22 -144 L 18 -154 Q 0 -174 -18 -154 Z" fill="#181014" />
      <circle cx={0} cy={-152} r={3.5} fill="#c43b1d" />
      <path d={`M -14 ${angry > 0.4 ? -144 : -140} L -4 -140`} stroke="#1a1212" strokeWidth={2.4} strokeLinecap="round" />
      <path d={`M 14 ${angry > 0.4 ? -144 : -140} L 4 -140`} stroke="#1a1212" strokeWidth={2.4} strokeLinecap="round" />
      <ellipse cx={-8} cy={-135} rx={3.5} ry={2.2} fill="#1a1212" />
      <ellipse cx={8} cy={-135} rx={3.5} ry={2.2} fill="#1a1212" />
      {angry > 0.4 && <circle cx={armEndX} cy={armEndY} r={18 + Math.sin(frame * 0.4) * 5} fill="url(#haloYama)" opacity={0.85} />}
    </g>
  );
};

/** Chitragupta seated at a wooden desk writing karma records with a golden stylus. */
export const ChitraguptaRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const write = Math.sin(frame * 0.25) * 9;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={-30} rx={155} ry={170} fill="url(#haloGold)" opacity={0.42} />
      <path d="M -38 -62 L 38 -62 L 32 42 L -32 42 Z" fill="#c79563" />
      <path d="M -36 -58 L 28 32" stroke="#f7f3e8" strokeWidth={6} opacity={0.75} />
      <ellipse cx={0} cy={-96} rx={26} ry={32} fill="#c79563" />
      <path d="M -24 -112 L 0 -138 L 24 -112 Z" fill="url(#goldMetal)" />
      {/* Writing arm moving left-right over glowing ledger */}
      <path d={`M 26 -42 L ${68 + write} 12`} fill="none" stroke="#c79563" strokeWidth={14} strokeLinecap="round" />
      <line x1={68 + write} y1={-10} x2={68 + write} y2={24} stroke={PALETTE.glowCream} strokeWidth={4} strokeLinecap="round" />
      {/* Desk & glowing open palm-leaf ledger */}
      <rect x={-95} y={24} width={225} height={18} rx={4} fill="#4f2f19" />
      <rect x={-80} y={42} width={195} height={95} fill="#2b190f" />
      <rect x={-30} y={8} width={135} height={22} rx={4} fill="url(#palmLeafGrad)" />
      <rect x={-26} y={12} width={127} height={14} rx={2} fill={PALETTE.glowCream} opacity={0.35} />
    </g>
  );
};

/** Towering dark ten-headed Ravana shadow silhouette. */
export const RavanaShadowRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const loom = Math.sin(frame * 0.06) * 6;
  return (
    <g transform={`translate(${x}, ${y + loom}) scale(${scale})`}>
      <ellipse cx={0} cy={-120} rx={240} ry={290} fill="url(#haloYama)" opacity={0.5} />
      <path d="M -78 -10 L -116 210 L 116 210 L 78 -10 Z" fill="#170b10" />
      <path d="M -112 -150 L 112 -150 L 82 -6 L -82 -6 Z" fill="#1d0e14" />
      {/* Multiple menacing heads flanking central crown */}
      {[-120, -88, -56, -28, 0, 28, 56, 88, 120].map((hx, i) => (
        <g key={i} transform={`translate(${hx}, ${-182 + Math.abs(hx) * 0.14})`}>
          <ellipse cx={0} cy={0} rx={i === 4 ? 22 : 13} ry={i === 4 ? 28 : 17} fill="#14090d" />
          <polygon points={i === 4 ? '-20,-22 0,-66 20,-22' : '-10,-14 0,-36 10,-14'} fill="#591c1c" />
          <circle cx={-5} cy={-2} r={i === 4 ? 3 : 1.8} fill="#ff6b4a" opacity={0.85} />
          <circle cx={5} cy={-2} r={i === 4 ? 3 : 1.8} fill="#ff6b4a" opacity={0.85} />
        </g>
      ))}
    </g>
  );
};

/** Kurukshetra silhouette: glowing blue Krishna guiding Arjuna in golden chariot (Bhagavad Gita echo). */
export const KrishnaArjunaRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const bob = Math.sin(frame * 0.08) * 4;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale})`}>
      <ellipse cx={0} cy={-60} rx={220} ry={170} fill="url(#haloVishnu)" opacity={0.45} />
      <path d="M -135 -8 L 125 -8 L 145 64 L -115 64 Z" fill="url(#goldMetal)" opacity={0.9} />
      <circle cx={-45} cy={72} r={44} fill="none" stroke="url(#goldMetal)" strokeWidth={8} />
      <circle cx={45} cy={72} r={44} fill="none" stroke="url(#goldMetal)" strokeWidth={8} />
      {/* Krishna (cerulean blue) gesturing toward the right */}
      <g transform="translate(26, -68)">
        <circle cx={0} cy={-44} r={58} fill="url(#haloVishnu)" opacity={0.65} />
        <path d="M -22 -14 L 22 -14 L 18 62 L -18 62 Z" fill="url(#vishnuSkinGrad)" />
        <ellipse cx={0} cy={-42} rx={18} ry={22} fill="url(#vishnuSkinGrad)" />
        <ellipse cx={8} cy={-68} rx={7} ry={14} transform="rotate(24 8 -68)" fill="#2a8c8f" />
        <path d="M -18 -2 L -46 -26" fill="none" stroke="url(#vishnuSkinGrad)" strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* Arjuna (warm bronze) seated with hands folded in awe */}
      <g transform="translate(-52, -52)">
        <path d="M -20 -8 L 20 -8 L 16 46 L -16 46 Z" fill="#c78b56" />
        <ellipse cx={0} cy={-32} rx={17} ry={21} fill="#c78b56" />
        <path d="M 10 -2 L 32 -14" fill="none" stroke="#c78b56" strokeWidth={9} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Satyavan silhouette transitioning between resting and standing alive. */
export const SatyavanRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  revived: number; // 0 = lying down, 1 = standing alive
}> = ({ x, y, scale = 1, frame, revived }) => {
  const rot = (1 - revived) * 82;
  const oy = (1 - revived) * 85;
  return (
    <g transform={`translate(${x}, ${y + oy}) rotate(${rot}) scale(${scale})`}>
      <ellipse cx={0} cy={-40} rx={95} ry={145} fill="url(#haloGold)" opacity={0.22 + revived * 0.55} />
      <path d="M -26 -18 L -42 135 L 42 135 L 26 -18 Z" fill="#b87638" />
      <path d="M -24 -90 L 24 -90 L 20 -18 L -20 -18 Z" fill="#d9a472" />
      <ellipse cx={0} cy={-122} rx={22} ry={27} fill="#e0b082" />
      <path d="M -18 -132 Q 0 -156 18 -132 Z" fill="#1a1210" />
      {revived > 0.45 && (
        <>
          <circle cx={-7} cy={-122} r={2.6} fill="#1a1210" />
          <circle cx={7} cy={-122} r={2.6} fill="#1a1210" />
        </>
      )}
    </g>
  );
};

/** Golden Karma Balance Scale (Shani) & Hourglass (Yama) symbolic emblems. */
export const KarmaScale: React.FC<{ x: number; y: number; scale?: number; frame: number }> = ({ x, y, scale = 1, frame }) => {
  const tilt = Math.sin(frame * 0.08) * 10;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={115} fill="url(#haloShani)" opacity={0.5} />
      <rect x={-4} y={-50} width={8} height={115} fill="url(#goldMetal)" />
      <rect x={-38} y={62} width={76} height={10} rx={4} fill="url(#goldMetal)" />
      <g transform={`translate(0, -48) rotate(${tilt})`}>
        <line x1={-68} y1={0} x2={68} y2={0} stroke={PALETTE.glowCream} strokeWidth={5} strokeLinecap="round" />
        <line x1={-68} y1={0} x2={-68} y2={48} stroke={PALETTE.celestialGold} strokeWidth={2.5} />
        <line x1={68} y1={0} x2={68} y2={48} stroke={PALETTE.celestialGold} strokeWidth={2.5} />
        <path d="M -92 48 Q -68 72 -44 48 Z" fill="url(#goldMetal)" />
        <path d="M 44 48 Q 68 72 92 48 Z" fill="url(#goldMetal)" />
      </g>
    </g>
  );
};

export const TimeHourglass: React.FC<{ x: number; y: number; scale?: number; sandProgress: number }> = ({ x, y, scale = 1, sandProgress }) => {
  const topH = Math.max(2, (1 - sandProgress) * 44);
  const botH = Math.max(4, sandProgress * 44);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={115} fill="url(#haloYama)" opacity={0.5} />
      <rect x={-42} y={-62} width={84} height={10} rx={4} fill="url(#goldMetal)" />
      <rect x={-42} y={52} width={84} height={10} rx={4} fill="url(#goldMetal)" />
      <polygon points="-34,-52 34,-52 6,0 -6,0" fill="#2a1518" stroke={PALETTE.celestialGold} strokeWidth={2.5} />
      <polygon points="-6,0 6,0 34,52 -34,52" fill="#2a1518" stroke={PALETTE.celestialGold} strokeWidth={2.5} />
      <polygon points={`${-topH * 0.65},${-topH} ${topH * 0.65},${-topH} 4,-2 -4,-2`} fill={PALETTE.glowCream} opacity={0.85} />
      <line x1={0} y1={0} x2={0} y2={50} stroke={PALETTE.glowCream} strokeWidth={2.5} opacity={sandProgress < 0.98 ? 0.8 : 0} />
      <polygon points={`${-botH * 0.72},50 ${botH * 0.72},50 0,${50 - botH}`} fill={PALETTE.celestialGold} opacity={0.9} />
    </g>
  );
};
