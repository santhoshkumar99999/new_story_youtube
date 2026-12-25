import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { BrassLamp } from '../components/BrassLamp';
import { DustParticles } from '../components/DustParticles';
import { DottedEnergyArc } from '../components/DottedEnergyArc';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { ShaniDevRig, CrowRig } from '../rigs/ShaniDevRig';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { PeepalTree } from '../rigs/SupportingRigs';

/** Carved traditional courtyard doorway (no black outlines). */
const CourtyardDoorway: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Mud/stone house wall */}
    <rect x={-310} y={-440} width={560} height={440} fill="#211615" />
    <rect x={-310} y={-440} width={560} height={18} fill="#3c261c" />
    {/* Slanted terracotta roof overhang */}
    <polygon points="-355,-440 295,-440 250,-535 -310,-535" fill="#4f261b" />
    <line x1={-355} y1={-440} x2={295} y2={-440} stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.35} />
    {/* Outer carved door frame */}
    <rect x={-125} y={-340} width={250} height={340} rx={6} fill="#3d2417" />
    <rect x={-125} y={-340} width={250} height={340} rx={6} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.38} />
    {/* Inner dark doorway recess with warm interior lamp glow */}
    <rect x={-96} y={-310} width={192} height={310} fill="#140c0a" />
    <rect x={-96} y={-310} width={192} height={310} fill="url(#haloYama)" opacity={0.28} />
    {/* Double wooden door panels */}
    <rect x={-92} y={-306} width={90} height={306} fill="#2d1a11" />
    <rect x={2} y={-306} width={90} height={306} fill="#28170f" />
    <line x1={0} y1={-306} x2={0} y2={0} stroke="#0f0806" strokeWidth={3} />
    {/* Brass door studs */}
    {[ -240, -170, -100 ].map((sy) => (
      <g key={sy} opacity={0.7}>
        <circle cx={-48} cy={sy} r={4} fill={PALETTE.celestialGold} />
        <circle cx={48} cy={sy} r={4} fill={PALETTE.celestialGold} />
      </g>
    ))}
    {/* Stone threshold step */}
    <rect x={-165} y={-20} width={330} height={24} rx={4} fill="#3b2c25" />
    {/* Mango-leaf toranam garland across lintel */}
    {[-80, -48, -16, 16, 48, 80].map((tx, i) => (
      <path key={i} d={`M ${tx - 10} -336 Q ${tx} -306 ${tx + 10} -336 Z`} fill="#405929" opacity={0.85} />
    ))}
    {/* Subtle glowing doorway threshold kolam lines */}
    <path d="M -85 -4 Q 0 18 85 -4" fill="none" stroke={PALETTE.glowCream} strokeWidth={2} opacity={0.35} />
  </g>
);

/**
 * Scene 01 — Opening Two Lamps Courtyard (used for preview_two_lamps.png).
 * Zero bottom subtitles!
 */
export const Scene01TwoLamps: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const panX = interpolate(frame, [0, dur], [0, -28]);
  const fade = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <g opacity={fade}>
      <BaseBackdrop frame={frame} panX={panX} variant="night" groundY={795} starCount={24}>
        {/* Split atmospheric lighting: crimson-gold left (Yama) & cobalt-indigo right (Shani) */}
        <circle cx={420} cy={590} r={620} fill="url(#haloYama)" opacity={0.44} />
        <circle cx={1500} cy={560} r={620} fill="url(#haloShani)" opacity={0.48} />

        {/* Subtle golden-indigo vertical mist divider */}
        <line x1={960} y1={140} x2={960} y2={840} stroke={PALETTE.celestialGold} strokeWidth={1.6} strokeDasharray="6 14" opacity={0.22} />

        {/* Subtle celestial silhouettes of the two brothers glowing high in the dusk sky */}
        <g opacity={0.28}>
          <YamarajaRig x={430} y={248} scale={0.72} frame={frame} bustOnly showWeapons={false} />
          <ShaniDevRig x={1485} y={252} scale={0.7} frame={frame} bustOnly glanceUp={0} />
        </g>

        {/* Left: Traditional courtyard doorway & Dhanatrayodashi lamp for Yama */}
        <CourtyardDoorway x={430} y={800} />
        {/* Warm cobblestone path */}
        <ellipse cx={430} cy={835} rx={290} ry={42} fill="#36221b" opacity={0.85} />
        <BrassLamp x={565} y={818} scale={1.75} frame={frame} phase={0.2} standing glowColor="url(#haloYama)" glowRadius={185} />

        {/* Right: Towering Peepal tree silhouette & Saturday mustard-oil lamp for Shani */}
        <PeepalTree x={1470} y={802} scale={1.38} frame={frame} />
        <CrowRig x={1355} y={485} scale={0.95} frame={frame} flying={false} facing={-1} />
        <ellipse cx={1470} cy={835} rx={300} ry={44} fill="#161b29" opacity={0.85} />
        <BrassLamp x={1395} y={818} scale={1.75} frame={frame} phase={1.8} standing glowColor="url(#lampGlow)" glowRadius={185} />

        {/* Curved dotted energy arc linking the two sacred flames */}
        <DottedEnergyArc d="M 565 735 Q 960 545 1395 735" frame={frame} color={PALETTE.celestialGold} dotCount={24} />

        {/* Upper subtle poetic chapter title (never bottom subtitles) */}
        <text x={960} y={120} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700} opacity={0.9}>
          ఇంటి బయట రెండు దీపాలు
        </text>
        <line x1={740} y1={142} x2={1180} y2={142} stroke={PALETTE.celestialGold} strokeWidth={1.8} opacity={0.5} />

        <DustParticles frame={frame} count={22} seed={11} opacity={0.68} />
      </BaseBackdrop>
    </g>
  );
};

/**
 * Scene 02 — Brothers Split-Screen: Yamaraja (warm crimson-gold) vs Shani Dev (cobalt-indigo).
 */
export const Scene02BrothersSplit: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const slide = interpolate(frame, [0, 26], [80, 0], { extrapolateRight: 'clamp' });
  const fade = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <g opacity={fade}>
      <defs>
        <clipPath id="clipYamaHalf">
          <polygon points="0,0 1055,0 865,1080 0,1080" />
        </clipPath>
        <clipPath id="clipShaniHalf">
          <polygon points="1055,0 1920,0 1920,1080 865,1080" />
        </clipPath>
      </defs>

      {/* Left half — Yamaraja */}
      <g clipPath="url(#clipYamaHalf)">
        <BaseBackdrop frame={frame} panX={-20} variant="yama" groundY={830} starCount={16}>
          <circle cx={490} cy={470} r={460} fill="url(#haloYama)" opacity={0.75} />
          <YamarajaRig x={490 - slide * 0.5} y={625} scale={1.38} frame={frame} showWeapons />
          <text x={450} y={125} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
            యమరాజు — మృత్యుదేవత
          </text>
          <DustParticles frame={frame} count={14} seed={21} color="#f5a25b" opacity={0.62} />
        </BaseBackdrop>
      </g>

      {/* Right half — Shani Dev */}
      <g clipPath="url(#clipShaniHalf)">
        <BaseBackdrop frame={frame} panX={20} variant="shani" groundY={830} starCount={24}>
          <circle cx={1435} cy={470} r={460} fill="url(#haloShani)" opacity={0.78} />
          <ShaniDevRig x={1435 + slide * 0.5} y={625} scale={1.36} frame={frame} facing={-1} glanceUp={0} showCrow />
          <text x={1450} y={125} textAnchor="middle" fill="#c7dbff" fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
            శనిదేవుడు — కర్మఫలదాత
          </text>
          <DustParticles frame={frame} count={14} seed={22} color="#8fb4ff" opacity={0.62} />
        </BaseBackdrop>
      </g>

      {/* Layered golden diagonal divider (zero SVG filters) */}
      <line x1={1055} y1={0} x2={865} y2={1080} stroke={PALETTE.celestialGold} strokeWidth={24} opacity={0.14} />
      <line x1={1055} y1={0} x2={865} y2={1080} stroke={PALETTE.celestialGold} strokeWidth={9} opacity={0.42} />
      <line x1={1055} y1={0} x2={865} y2={1080} stroke={PALETTE.sunWhite} strokeWidth={3.5} opacity={0.95} />

      {/* Solar crest symbolizing their shared father Surya Dev */}
      <g transform={`translate(960, ${220 + Math.sin(frame * 0.05) * 6})`}>
        <circle cx={0} cy={0} r={118} fill="url(#haloSurya)" opacity={0.85} />
        <circle cx={0} cy={0} r={54} fill="none" stroke={PALETTE.glowCream} strokeWidth={2} strokeDasharray="8 6" />
        <circle cx={0} cy={0} r={26} fill={PALETTE.sunWhite} />
      </g>
      <text x={960} y={965} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={32} fontWeight={600} opacity={interpolate(frame, [0, dur * 0.4], [0, 0.9], { extrapolateRight: 'clamp' })}>
        సూర్యదేవుడి కుమారులు
      </text>
    </g>
  );
};

/** Scene 22 — Bookend Finale: Two Lamps in Harmony before closing card. */
export const Scene22TwoLampsFinale: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const fade = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const zoom = interpolate(frame, [0, dur], [1, 1.035]);
  return (
    <g opacity={fade} transform={`translate(960, 540) scale(${zoom}) translate(-960, -540)`}>
      <BaseBackdrop frame={frame} variant="dawn" groundY={795} starCount={18}>
        <circle cx={960} cy={380} r={540} fill="url(#haloGold)" opacity={0.34} />
        <circle cx={430} cy={620} r={520} fill="url(#haloYama)" opacity={0.42} />
        <circle cx={1490} cy={620} r={520} fill="url(#haloShani)" opacity={0.38} />

        <CourtyardDoorway x={430} y={800} />
        <PeepalTree x={1470} y={802} scale={1.36} frame={frame} />
        <CrowRig x={1355} y={485} scale={0.95} frame={frame} facing={-1} />

        <BrassLamp x={565} y={818} scale={1.82} frame={frame} phase={0.4} standing glowColor="url(#haloYama)" glowRadius={200} />
        <BrassLamp x={1395} y={818} scale={1.82} frame={frame} phase={2.1} standing glowColor="url(#lampGlow)" glowRadius={200} />

        <DottedEnergyArc d="M 565 730 Q 960 510 1395 730" frame={frame} color={PALETTE.celestialGold} dotCount={24} />

        <text x={960} y={135} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={48} fontWeight={700}>
          విభిన్న కథలు — ఒకే మూల సత్యం
        </text>
        <DustParticles frame={frame} count={24} seed={222} opacity={0.72} />
      </BaseBackdrop>
    </g>
  );
};
