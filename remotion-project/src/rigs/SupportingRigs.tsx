import React, { useMemo } from 'react';
import { PALETTE, mulberry32 } from '../components/theme';

/**
 * Goddess Parvati cradling Infant Ganesha — upgraded with flowing dark hair,
 * ornate crown, crimson-gold saree drape, bangles, gentle expression & baby ears/crown.
 */
export const ParvatiAndGaneshaRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  ganeshaHeadDetached?: boolean;
}> = ({ x, y, scale = 1, frame, ganeshaHeadDetached = false }) => {
  const breath = Math.sin(frame * 0.055) * 3;
  const palluSway = Math.sin(frame * 0.06) * 6;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={-55} rx={205} ry={245} fill="url(#haloGold)" opacity={0.52} />
      <circle cx={0} cy={-162} r={68} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.4} strokeDasharray="6 9" opacity={0.4} />

      <g transform={`translate(0, ${breath})`}>
        {/* Flowing crimson-gold saree pallu draping behind */}
        <path
          d={`M -34 -116 C -88 -58, ${-108 + palluSway} 36, ${-82 + palluSway} 152 L -28 148 C -36 62, -26 -38, 0 -98 Z`}
          fill="#751d29"
          opacity={0.9}
        />
        <path d={`M -34 -116 C -88 -58, ${-108 + palluSway} 36, ${-82 + palluSway} 152`} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2.5} opacity={0.55} />

        {/* Regal saree skirt with pleats & gold borders */}
        <path d="M -38 -18 L -82 158 L 82 158 L 38 -18 Z" fill={PALETTE.parvatiSaree} />
        <path d="M -18 -14 L -32 152 L 6 152 L 10 -14 Z" fill="#ad3240" opacity={0.45} />
        <rect x={-80} y={136} width={160} height={18} rx={3} fill="url(#goldMetal)" opacity={0.9} />
        <line x1={-76} y1={131} x2={76} y2={131} stroke={PALETTE.glowCream} strokeWidth={1.8} opacity={0.62} />

        {/* Torso & draped saree blouse */}
        <path d="M -38 -108 C -40 -116, 40 -116, 38 -108 L 30 -14 L -30 -14 Z" fill={PALETTE.parvatiSkin} />
        <path d="M -38 -108 L 36 -18 L -28 -14 L -40 -90 Z" fill={PALETTE.parvatiSaree} />
        <path d="M -38 -108 L 36 -18" stroke={PALETTE.celestialGold} strokeWidth={5} opacity={0.85} />
        {/* Necklaces */}
        <path d="M -20 -110 Q 0 -86 20 -110" fill="none" stroke={PALETTE.celestialGold} strokeWidth={4} opacity={0.9} />
        <path d="M -28 -108 Q 0 -64 28 -108" fill="none" stroke={PALETTE.glowCream} strokeWidth={2.5} strokeDasharray="4 4" opacity={0.8} />

        {/* Flowing dark hair behind head & shoulders */}
        <path d="M -36 -160 C -46 -122, -40 -86, -24 -76 L 24 -76 C 40 -86, 46 -122, 36 -160 C 30 -192, -30 -192, -36 -160 Z" fill="#170f14" />

        {/* Neck & sculpted face */}
        <rect x={-12} y={-126} width={24} height={24} rx={8} fill={PALETTE.parvatiSkin} />
        <path d="M -26 -156 C -26 -182, 26 -182, 26 -156 C 26 -128, 13 -114, 0 -113 C -13 -114, -26 -128, -26 -156 Z" fill={PALETTE.parvatiSkin} />
        <path d="M -24 -156 C -24 -180, 24 -180, 24 -156 C 24 -130, 12 -116, 0 -115" fill="none" stroke={PALETTE.glowCream} strokeWidth={1.6} opacity={0.55} />

        {/* Parted hair sheen & ornate golden crown */}
        <path d="M -26 -158 C -22 -180, 0 -184, 0 -174 C 0 -184, 22 -180, 26 -158 L 22 -170 Q 0 -192 -22 -170 Z" fill="#1a1116" />
        <g transform="translate(0, -176)">
          <path d="M -30 4 L -22 -28 L -10 -16 L 0 -54 L 10 -16 L 22 -28 L 30 4 Z" fill="url(#goldMetal)" />
          <rect x={-32} y={-2} width={64} height={10} rx={4} fill={PALETTE.glowCream} />
          <circle cx={0} cy={-24} r={5} fill="#c43b1d" />
        </g>

        {/* Gold earrings */}
        <circle cx={-28} cy={-144} r={6} fill={PALETTE.celestialGold} />
        <circle cx={28} cy={-144} r={6} fill={PALETTE.celestialGold} />

        {/* Serene motherly eyes, brow, bindi, nose & gentle smile */}
        <path d="M -17 -158 Q -10 -163 -3 -158" fill="none" stroke="#1f1410" strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 3 -158 Q 10 -163 17 -158" fill="none" stroke="#1f1410" strokeWidth={2.2} strokeLinecap="round" />
        <ellipse cx={-10} cy={-151} rx={4} ry={2.4} fill="#1f1410" />
        <ellipse cx={10} cy={-151} rx={4} ry={2.4} fill="#1f1410" />
        <circle cx={-9} cy={-152} r={1} fill="#ffffff" />
        <circle cx={11} cy={-152} r={1} fill="#ffffff" />
        <circle cx={0} cy={-166} r={3.6} fill="#c43b1d" />
        <path d="M 0 -150 L -2 -139 L 2 -138" fill="none" stroke="#9e6d44" strokeWidth={1.5} strokeLinecap="round" />
        <path d="M -7 -129 Q 0 -124 7 -129" fill="none" stroke="#9e3636" strokeWidth={2} strokeLinecap="round" />

        {/* Graceful cradle arms with golden bangles */}
        <path d="M -36 -98 C -64 -62, -66 -26, -16 -2" fill="none" stroke={PALETTE.parvatiSkin} strokeWidth={15} strokeLinecap="round" />
        <path d="M 36 -98 C 64 -62, 66 -26, 16 -2" fill="none" stroke={PALETTE.parvatiSkin} strokeWidth={15} strokeLinecap="round" />
        <circle cx={-34} cy={-12} r={5} fill="none" stroke={PALETTE.celestialGold} strokeWidth={3} />
        <circle cx={34} cy={-12} r={5} fill="none" stroke={PALETTE.celestialGold} strokeWidth={3} />

        {/* Infant Ganesha cradled in luminous golden warmth */}
        <g transform="translate(-8, -32)">
          <circle cx={0} cy={-10} r={62} fill="url(#haloGold)" opacity={0.72} />
          {/* Saffron swaddle */}
          <ellipse cx={0} cy={14} rx={30} ry={22} fill="#e89d38" />
          <path d="M -24 6 Q 0 24 24 6" fill="none" stroke={PALETTE.glowCream} strokeWidth={2.5} opacity={0.75} />
          {!ganeshaHeadDetached ? (
            <g>
              <circle cx={-19} cy={-16} r={7} fill={PALETTE.ganeshaSkin} />
              <circle cx={19} cy={-16} r={7} fill={PALETTE.ganeshaSkin} />
              <circle cx={0} cy={-18} r={20} fill={PALETTE.ganeshaSkin} />
              <path d="M -14 -34 L -8 -50 L 0 -58 L 8 -50 L 14 -34 Z" fill="url(#goldMetal)" />
              <ellipse cx={-6.5} cy={-20} rx={2.5} ry={1.8} fill="#1f1410" />
              <ellipse cx={6.5} cy={-20} rx={2.5} ry={1.8} fill="#1f1410" />
              <circle cx={0} cy={-27} r={2.2} fill="#c43b1d" />
              <path d="M -4 -10 Q 0 -7 4 -10" fill="none" stroke="#9e3636" strokeWidth={1.6} strokeLinecap="round" />
            </g>
          ) : (
            <g opacity={0.92}>
              <circle cx={0} cy={-18} r={24} fill="url(#haloGold)" />
              <circle cx={0} cy={-18} r={10} fill={PALETTE.sunWhite} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/** Lord Vishnu arriving with luminous cerulean-gold elephant-head aura (bust medallion). */
export const VishnuRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const float = Math.sin(frame * 0.06) * 6;
  return (
    <g transform={`translate(${x}, ${y + float}) scale(${scale})`}>
      <circle cx={0} cy={-95} r={220} fill="url(#haloVishnu)" opacity={0.88} />
      <circle cx={0} cy={-95} r={148} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.6} strokeDasharray="8 10" opacity={0.62} />
      {/* Draped golden shawl & blue shoulders */}
      <path d="M -62 -92 C -60 -112, 60 -112, 62 -92 L 42 4 L -42 4 Z" fill="url(#vishnuSkinGrad)" />
      <path d="M -48 -100 Q 0 -22 48 -100" fill="none" stroke={PALETTE.glowCream} strokeWidth={5} opacity={0.88} />
      {/* 4 graceful arms */}
      <path d="M -58 -92 L -94 -128" fill="none" stroke="url(#vishnuSkinGrad)" strokeWidth={16} strokeLinecap="round" />
      <path d="M 58 -92 L 96 -128" fill="none" stroke="url(#vishnuSkinGrad)" strokeWidth={16} strokeLinecap="round" />
      <path d="M -54 -72 L -82 -26" fill="none" stroke="url(#vishnuSkinGrad)" strokeWidth={14} strokeLinecap="round" />
      <path d="M 54 -72 L 82 -26" fill="none" stroke="url(#vishnuSkinGrad)" strokeWidth={14} strokeLinecap="round" />
      {/* Neck, serene face, tilak & ornate golden crown */}
      <rect x={-12} y={-122} width={24} height={24} rx={8} fill={PALETTE.vishnuBlue} />
      <path d="M -28 -154 C -28 -182, 28 -182, 28 -154 C 28 -124, 14 -110, 0 -110 C -14 -110, -28 -124, -28 -154 Z" fill="url(#vishnuSkinGrad)" />
      <ellipse cx={-10} cy={-150} rx={3.8} ry={2.3} fill="#eaf5ff" />
      <ellipse cx={10} cy={-150} rx={3.8} ry={2.3} fill="#eaf5ff" />
      <path d="M -4 -172 L 0 -158 L 4 -172" fill="none" stroke={PALETTE.glowCream} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M -28 -176 L -20 -240 L 0 -260 L 20 -240 L 28 -176 Z" fill="url(#goldMetal)" />
      <rect x={-30} y={-180} width={60} height={11} rx={4} fill={PALETTE.glowCream} />
      {/* Spinning Sudarshana Chakra */}
      <g transform={`translate(-108, -148) rotate(${frame * 4})`}>
        <circle cx={0} cy={0} r={28} fill="url(#haloGold)" />
        <circle cx={0} cy={0} r={18} fill="none" stroke={PALETTE.glowCream} strokeWidth={4} strokeDasharray="6 4" />
      </g>
      {/* Floating glowing elephant-head aura emblem */}
      <g transform="translate(116, -146)">
        <circle cx={0} cy={0} r={46} fill="url(#haloVishnu)" />
        <ellipse cx={-18} cy={0} rx={12} ry={18} fill="#d7ecff" opacity={0.9} />
        <ellipse cx={18} cy={0} rx={12} ry={18} fill="#d7ecff" opacity={0.9} />
        <circle cx={0} cy={0} r={16} fill="#eaf5ff" />
        <path d="M -3 6 Q 0 28 12 24" fill="none" stroke="#eaf5ff" strokeWidth={7} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Sleek geometric celestial horse silhouette for Dasharatha's chariot. */
const CelestialHorse: React.FC<{ x: number; y: number; color: string; mane: string; phase: number; frame: number }> = ({ x, y, color, mane, phase, frame }) => {
  const g = Math.sin(frame * 0.34 + phase);
  const bob = Math.abs(g) * -7;
  return (
    <g transform={`translate(${x}, ${y + bob})`}>
      {/* Flowing golden tail */}
      <path d={`M -66 -12 Q -108 ${-24 + g * 8} -124 ${14 + g * 6} Q -92 12 -60 4 Z`} fill={mane} opacity={0.88} />
      {/* Athletic body, arched neck & sculpted horse head */}
      <path
        d="M -64 -10 C -44 -34, 18 -32, 46 -18 L 76 -66 C 84 -80, 102 -80, 114 -68 L 136 -54 C 142 -48, 134 -36, 122 -38 L 96 -42 L 72 4 C 58 22, 26 24, -6 20 L -48 22 C -68 20, -76 6, -64 -10 Z"
        fill={color}
      />
      {/* Pointed horse ears */}
      <polygon points="94,-78 100,-96 106,-76" fill={color} />
      {/* Flowing crest mane */}
      <path d="M 52 -24 Q 68 -52 92 -72 Q 70 -76 46 -46 Z" fill={mane} opacity={0.92} />
      {/* Bridle eye accent */}
      <circle cx={112} cy={-56} r={2.4} fill="#2b1e10" />
      <line x1={82} y1={-40} x2={122} y2={-42} stroke={PALETTE.goldDeep} strokeWidth={2.5} />
      {/* 4 articulated galloping legs */}
      <path d={`M -48 16 L ${-64 - g * 18} 48 L ${-82 - g * 22} 66`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M -34 18 L ${-26 + g * 16} 50 L ${-18 + g * 20} 68`} fill="none" stroke={mane} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 42 12 L ${68 + g * 20} 36 L ${86 + g * 24} 58`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 56 10 L ${74 - g * 14} 42 L ${62 - g * 18} 64`} fill="none" stroke={mane} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** King Dasharatha in a golden sky chariot drawing the blazing Samhara Astra. */
export const DasharathaChariotRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  drawProgress?: number;
}> = ({ x, y, scale = 1, frame, drawProgress = 1 }) => {
  const bob = Math.sin(frame * 0.14) * 7;
  const wheelRot = frame * 6;
  const flagWave = Math.sin(frame * 0.28) * 10;

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale})`}>
      <ellipse cx={60} cy={-24} rx={320} ry={190} fill="url(#haloGold)" opacity={0.34} />

      {/* Back solar horse */}
      <CelestialHorse x={295} y={12} color="#e5c57f" mane="#c28e34" phase={1.4} frame={frame} />
      {/* Front luminous solar horse */}
      <CelestialHorse x={265} y={24} color="#fff2c9" mane={PALETTE.celestialGold} phase={0} frame={frame} />

      {/* Ornate curved golden chariot pole & reins */}
      <path d="M 96 22 Q 168 38 228 18" fill="none" stroke={PALETTE.goldDeep} strokeWidth={6} strokeLinecap="round" />
      <path d="M 62 -28 Q 186 2 356 -16" fill="none" stroke={PALETTE.glowCream} strokeWidth={2.5} opacity={0.85} />
      <path d="M 62 -28 Q 198 16 328 -4" fill="none" stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.75} />

      {/* Flagpole & royal crimson swallowtail banner */}
      <rect x={-104} y={-196} width={5} height={175} fill="url(#goldMetal)" />
      <circle cx={-101.5} cy={-202} r={7} fill={PALETTE.sunWhite} />
      <path d={`M -100 -192 L -190 ${-168 + flagWave} L -162 ${-154 + flagWave * 0.6} L -186 ${-134 + flagWave} L -100 -148 Z`} fill="#b53324" />
      <path d={`M -100 -192 L -190 ${-168 + flagWave}`} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.7} />

      {/* Chariot carved golden body */}
      <path d="M -126 -36 L 106 -36 C 122 2, 134 36, 128 58 L -116 58 Z" fill="url(#goldMetal)" />
      <path d="M -126 -36 L 106 -36 C 122 2, 134 36, 128 58 L -116 58 Z" fill="none" stroke={PALETTE.sunWhite} strokeWidth={2} opacity={0.62} />
      <rect x={-114} y={-14} width={226} height={10} rx={3} fill="#9c5928" opacity={0.65} />
      {/* Decorative lotus motif panels */}
      {[-62, -10, 42].map((lx, i) => (
        <path key={i} d={`M ${lx} 10 Q ${lx + 10} 28 ${lx} 42 Q ${lx - 10} 28 ${lx} 10 Z`} fill={PALETTE.sunWhite} opacity={0.5} />
      ))}

      {/* Chariot twin spoked golden wheels */}
      {[-64, 34].map((wx, idx) => (
        <g key={idx} transform={`translate(${wx}, 64) rotate(${wheelRot + idx * 22})`} opacity={idx === 0 ? 0.85 : 1}>
          <circle cx={0} cy={0} r={54} fill="none" stroke="url(#goldMetal)" strokeWidth={10} />
          <circle cx={0} cy={0} r={44} fill="none" stroke="#9c5928" strokeWidth={2.5} />
          <circle cx={0} cy={0} r={10} fill={PALETTE.sunWhite} />
          {[0, 45, 90, 135].map((deg) => (
            <line key={deg} x1={-48} y1={0} x2={48} y2={0} stroke={PALETTE.celestialGold} strokeWidth={4} transform={`rotate(${deg})`} />
          ))}
        </g>
      ))}

      {/* King Dasharatha standing tall drawing the great Samhara Astra bow */}
      <g transform="translate(8, -62)">
        <ellipse cx={6} cy={-56} rx={105} ry={135} fill="url(#haloGold)" opacity={0.48} />
        {/* Flowing crimson royal cape */}
        <path d={`M -26 -54 Q -78 ${-18 + flagWave * 0.4} -98 28 L -32 22 Z`} fill="#8f241f" opacity={0.92} />
        {/* Golden-trimmed royal torso */}
        <path d="M -30 -56 L 32 -56 L 26 24 L -26 24 Z" fill="#a83223" />
        <path d="M -26 -54 L 28 -54 L 22 -8 L -22 -8 Z" fill={PALETTE.dasharathaSkin} />
        <path d="M -24 -52 L 22 -8" stroke={PALETTE.celestialGold} strokeWidth={5} opacity={0.8} />
        {/* Muscular bent arms holding bow & pulling string */}
        <path d="M 24 -48 L 88 -52" fill="none" stroke={PALETTE.dasharathaSkin} strokeWidth={12} strokeLinecap="round" />
        <path d="M -18 -46 L -4 -26 L 28 -50" fill="none" stroke={PALETTE.dasharathaSkin} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        {/* Neck, hair, regal profile face, brow & mustache */}
        <rect x={-7} y={-68} width={18} height={18} rx={6} fill={PALETTE.dasharathaSkin} />
        <path d="M -14 -88 C -14 -114, 28 -114, 28 -88 C 28 -68, 16 -58, 4 -58 C -8 -58, -14 -68, -14 -88 Z" fill={PALETTE.dasharathaSkin} />
        <path d="M -16 -96 C -22 -82, -18 -64, -8 -62 L -2 -68 C -10 -72, -12 -88, -16 -96 Z" fill="#1a1210" />
        <path d="M 10 -92 L 22 -89" stroke="#1a1210" strokeWidth={2.5} strokeLinecap="round" />
        <ellipse cx={16} cy={-85} rx={3.2} ry={2} fill="#1a1210" />
        <path d="M 12 -72 Q 20 -75 26 -70" fill="none" stroke="#1a1210" strokeWidth={2.5} strokeLinecap="round" />
        {/* Ornate royal crown */}
        <g transform="translate(6, -102)">
          <path d="M -22 4 L -16 -28 L -6 -16 L 2 -46 L 12 -16 L 20 -26 L 24 4 Z" fill="url(#goldMetal)" />
          <rect x={-24} y={-1} width={48} height={9} rx={3} fill={PALETTE.glowCream} />
        </g>
        {/* Great recurve bow */}
        <path d="M 88 -144 Q 146 -52 88 32" fill="none" stroke={PALETTE.glowCream} strokeWidth={7} strokeLinecap="round" />
        <line x1={88} y1={-144} x2={28} y2={-52} stroke={PALETTE.sunWhite} strokeWidth={2.2} />
        <line x1={88} y1={32} x2={28} y2={-52} stroke={PALETTE.sunWhite} strokeWidth={2.2} />
        {/* Blazing Samhara Astra arrow! */}
        <g opacity={drawProgress}>
          <circle cx={128} cy={-52} r={54} fill="url(#haloSurya)" opacity={0.94} />
          <line x1={26} y1={-52} x2={166} y2={-52} stroke={PALETTE.sunWhite} strokeWidth={6} strokeLinecap="round" />
          <polygon points="188,-52 150,-68 158,-52 150,-36" fill={PALETTE.sunWhite} />
        </g>
      </g>
    </g>
  );
};

/** Starry Rohini Nakshatra constellation V-shape (Aldebaran glowing amber star). */
export const RohiniConstellation: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const pulse = 0.85 + 0.15 * Math.sin(frame * 0.12);
  const pts = [
    { px: -115, py: -52, r: 5 },
    { px: -54, py: -16, r: 4.5 },
    { px: 0, py: 0, r: 10 },
    { px: -46, py: 42, r: 5 },
    { px: -102, py: 76, r: 5.5 },
  ];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={112 * pulse} fill="url(#haloYama)" opacity={0.55} />
      <polyline points="-115,-52 -54,-16 0,0 -46,42 -102,76" fill="none" stroke={PALETTE.glowCream} strokeWidth={2} strokeDasharray="6 8" opacity={0.62} />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.px} cy={p.py} r={p.r * 2.8} fill={i === 2 ? 'url(#haloSurya)' : 'url(#haloGold)'} opacity={0.75} />
          <circle cx={p.px} cy={p.py} r={p.r} fill={i === 2 ? '#ffe082' : '#ffffff'} />
        </g>
      ))}
    </g>
  );
};

export const VishtiBhadraRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  transformProgress: number;
}> = ({ x, y, scale = 1, frame, transformProgress }) => {
  const float = Math.sin(frame * 0.07) * 5;
  return (
    <g transform={`translate(${x}, ${y + float}) scale(${scale})`}>
      <ellipse cx={0} cy={-40} rx={135} ry={185} fill={transformProgress > 0.5 ? 'url(#haloGold)' : 'url(#haloChhaya)'} opacity={0.78} />
      <g opacity={1 - transformProgress * 0.7}>
        <path d="M -34 -20 L -62 135 L 62 135 L 34 -20 Z" fill="#2c2544" />
        <path d="M -28 -95 L 28 -95 L 22 -20 L -22 -20 Z" fill="#463e66" />
        <ellipse cx={0} cy={-128} rx={22} ry={28} fill="#463e66" />
      </g>
      <g opacity={transformProgress}>
        <path d="M -34 -20 L -62 135 L 62 135 L 34 -20 Z" fill="url(#goldMetal)" />
        <path d="M -28 -95 L 28 -95 L 22 -20 L -22 -20 Z" fill={PALETTE.glowCream} />
        <ellipse cx={0} cy={-128} rx={22} ry={28} fill={PALETTE.glowCream} />
        <path d="M -18 -148 L 0 -174 L 18 -148 Z" fill={PALETTE.celestialGold} />
      </g>
    </g>
  );
};

export const SavitriRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const walk = Math.sin(frame * 0.14) * 3;
  return (
    <g transform={`translate(${x}, ${y + walk}) scale(${scale})`}>
      <ellipse cx={0} cy={-40} rx={115} ry={165} fill="url(#haloGold)" opacity={0.5} />
      <path d="M -30 -18 L -56 142 L 56 142 L 30 -18 Z" fill={PALETTE.savitriSaree} />
      <rect x={-54} y={124} width={108} height={14} rx={3} fill="url(#goldMetal)" opacity={0.82} />
      <path d="M -28 -94 L 28 -94 L 22 -18 L -22 -18 Z" fill={PALETTE.savitriSkin} />
      <path d="M -28 -92 L 26 -20 L -16 -18 Z" fill={PALETTE.savitriSaree} />
      <ellipse cx={0} cy={-128} rx={22} ry={28} fill={PALETTE.savitriSkin} />
      <circle cx={-10} cy={-150} r={12} fill="#1f1410" />
      <path d="M 18 -72 L 42 -58 L 36 -84 Z" fill={PALETTE.savitriSkin} />
    </g>
  );
};

export const NachiketaRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const breath = Math.sin(frame * 0.05) * 2.5;
  return (
    <g transform={`translate(${x}, ${y + breath}) scale(${scale})`}>
      <ellipse cx={0} cy={-20} rx={105} ry={115} fill="url(#haloGold)" opacity={0.52} />
      <ellipse cx={0} cy={38} rx={58} ry={20} fill={PALETTE.nachiketaDhoti} />
      <path d="M -28 -44 L 28 -44 L 24 28 L -24 28 Z" fill={PALETTE.nachiketaSkin} />
      <path d="M -22 -42 L 22 14" stroke="#f7f3e8" strokeWidth={3} opacity={0.8} />
      <ellipse cx={0} cy={-74} rx={22} ry={26} fill={PALETTE.nachiketaSkin} />
      <path d="M -20 -82 Q 0 -106 20 -82 Z" fill="#1f1410" />
      <path d="M -10 -72 Q -6 -68 -2 -72" fill="none" stroke="#1f1410" strokeWidth={2} />
      <path d="M 2 -72 Q 6 -68 10 -72" fill="none" stroke="#1f1410" strokeWidth={2} />
    </g>
  );
};

export const KashyapaRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const breath = Math.sin(frame * 0.05 + 1) * 3;
  return (
    <g transform={`translate(${x}, ${y + breath}) scale(${scale})`}>
      <ellipse cx={0} cy={-60} rx={170} ry={225} fill="url(#haloGold)" opacity={0.48} />
      {/* Saffron sage dhoti with fold shading */}
      <path d="M -44 10 L -64 148 L -8 152 L 0 92 L 8 152 L 64 148 L 44 10 Z" fill="#b86c29" />
      <path d="M -26 16 L -40 144 L -14 146 L -8 20 Z" fill="#d98c38" opacity={0.42} />
      <rect x={-45} y={4} width={90} height={14} rx={4} fill="#8a4718" />
      {/* Muscular torso & draped saffron uttariya shawl */}
      <path d="M -52 -96 C -54 -112, 54 -112, 52 -96 L 40 10 L -40 10 Z" fill="#c98f5c" />
      <path d="M -50 -102 L 42 2 L -16 8 L -52 -80 Z" fill="#cf7626" opacity={0.92} />
      <path d="M -34 -106 Q 0 -46 34 -106" fill="none" stroke="#613314" strokeWidth={5} strokeDasharray="6 6" opacity={0.85} />
      {/* Sage arms — right raised in blessing, left holding golden kamandalu */}
      <path d="M -48 -94 L -76 -42 L -60 -2" fill="none" stroke="#c98f5c" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 48 -94 L 78 -50 L 72 -94" fill="none" stroke="#c98f5c" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      {/* Kamandalu water pot */}
      <g transform="translate(-62, 16)">
        <ellipse cx={0} cy={14} rx={18} ry={14} fill="url(#goldMetal)" />
        <path d="M -10 2 L -6 -10 L 6 -10 L 10 2 Z" fill={PALETTE.goldDeep} />
      </g>
      {/* Neck, sculpted face, serene brow, eyes, tilak, beard & jata hair */}
      <rect x={-13} y={-124} width={26} height={24} rx={9} fill="#c98f5c" />
      <ellipse cx={0} cy={-152} rx={29} ry={35} fill="#c98f5c" />
      <path d="M -17 -158 L -6 -155" stroke="#3d2817" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M 17 -158 L 6 -155" stroke="#3d2817" strokeWidth={2.5} strokeLinecap="round" />
      <ellipse cx={-10} cy={-149} rx={3.6} ry={2.2} fill="#1f1410" />
      <ellipse cx={10} cy={-149} rx={3.6} ry={2.2} fill="#1f1410" />
      <line x1={-7} y1={-168} x2={7} y2={-168} stroke={PALETTE.glowCream} strokeWidth={2.2} />
      <path d="M -24 -138 C -26 -110, -10 -78, 0 -72 C 10 -78, 26 -110, 24 -138 Q 0 -122 -24 -138 Z" fill={PALETTE.whiteSoft} />
      <path d="M -26 -170 Q 0 -196 26 -170 L 22 -180 Q 0 -204 -22 -180 Z" fill="#dcd5c5" />
      <ellipse cx={0} cy={-194} rx={20} ry={16} fill="#ebe5d5" />
    </g>
  );
};

/** Organic layered Peepal tree flat-vector silhouette (zero giant circle ring!). */
export const PeepalTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const clusters = useMemo(() => {
    const rng = mulberry32(313);
    return Array.from({ length: 18 }, () => ({
      cx: (rng() - 0.5) * 310,
      cy: -230 - rng() * 145,
      s: 0.72 + rng() * 0.65,
      rot: (rng() - 0.5) * 55,
      col: rng() > 0.48 ? '#101627' : '#18223d',
    }));
  }, []);
  const sway = Math.sin(frame * 0.03) * 3.5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Textured wide gnarled roots & trunk */}
      <path d="M -68 4 C -44 -20, -32 -120, -24 -225 L 24 -225 C 32 -120, 46 -18, 72 4 Z" fill="#171216" />
      <path d="M -22 -185 L -118 -278 L -102 -292 L -10 -202 Z" fill="#171216" />
      <path d="M 22 -180 L 124 -270 L 108 -286 L 10 -198 Z" fill="#171216" />
      <path d="M -4 -220 L 2 -320 L 14 -318 L 10 -216 Z" fill="#171216" />
      <g transform={`translate(${sway}, 0)`}>
        {/* Organic scalloped canopy silhouette */}
        <path
          d="M -185 -250 C -200 -315, -140 -365, -80 -358 C -60 -425, 45 -430, 82 -370 C 148 -382, 204 -322, 185 -256 C 210 -212, 165 -170, 108 -182 C 56 -152, -56 -152, -108 -184 C -165 -170, -210 -210, -185 -250 Z"
          fill="#0f1526"
        />
        {/* Subtle indigo rim-light along canopy top */}
        <path
          d="M -180 -258 C -196 -318, -138 -364, -80 -358 C -60 -425, 45 -430, 82 -370 C 148 -382, 200 -322, 182 -260"
          fill="none"
          stroke={PALETTE.cobaltGlow}
          strokeWidth={2}
          opacity={0.34}
        />
        {/* Layered pointed Peepal leaf clusters */}
        {clusters.map((c, i) => (
          <path
            key={i}
            d="M 0 -36 C 28 -18, 34 18, 0 40 C -34 18, -28 -18, 0 -36 Z"
            transform={`translate(${c.cx}, ${c.cy}) rotate(${c.rot}) scale(${c.s})`}
            fill={c.col}
            opacity={0.86}
          />
        ))}
      </g>
    </g>
  );
};
