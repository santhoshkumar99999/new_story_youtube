import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { BrassLamp } from '../components/BrassLamp';
import { DustParticles } from '../components/DustParticles';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { ShaniDevRig, CrowRig } from '../rigs/ShaniDevRig';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { SuryaDevRig } from '../rigs/SuryaDevRig';
import { PeepalTree } from '../rigs/SupportingRigs';
import { DevoteeRig } from '../rigs/StoryActionRigs';

export const CourtyardDoorway: React.FC<{ x: number; y: number; openGlow?: number }> = ({ x, y, openGlow = 0.25 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-310} y={-440} width={560} height={440} fill="#211615" />
    <rect x={-310} y={-440} width={560} height={18} fill="#3c261c" />
    <polygon points="-355,-440 295,-440 250,-535 -310,-535" fill="#4f261b" />
    <line x1={-355} y1={-440} x2={295} y2={-440} stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.35} />
    <rect x={-125} y={-340} width={250} height={340} rx={6} fill="#3d2417" />
    <rect x={-96} y={-310} width={192} height={310} fill="#140c0a" />
    <rect x={-96} y={-310} width={192} height={310} fill="url(#haloGold)" opacity={openGlow} />
    <rect x={-92} y={-306} width={90} height={306} fill="#2d1a11" />
    <rect x={2} y={-306} width={90} height={306} fill="#28170f" />
    {[-240, -170, -100].map((sy) => (
      <g key={sy} opacity={0.7}>
        <circle cx={-48} cy={sy} r={4} fill={PALETTE.celestialGold} />
        <circle cx={48} cy={sy} r={4} fill={PALETTE.celestialGold} />
      </g>
    ))}
    <rect x={-165} y={-20} width={330} height={24} rx={4} fill="#3b2c25" />
    {[-80, -48, -16, 16, 48, 80].map((tx, i) => (
      <path key={i} d={`M ${tx - 10} -336 Q ${tx} -306 ${tx + 10} -336 Z`} fill="#405929" opacity={0.85} />
    ))}
  </g>
);

/** Scene 01 (0.00–7.95s): Devotee steps outside doorway & lights a lamp outside. */
export const Scene01CourtyardIntro: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const walkOut = interpolate(frame, [0, dur * 0.45], [520, 690], { extrapolateRight: 'clamp' });
  const reach = interpolate(frame, [dur * 0.45, dur * 0.78], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const lampBright = interpolate(frame, [dur * 0.52, dur * 0.85], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={795} starCount={22}>
      <circle cx={430} cy={590} r={540} fill="url(#haloGold)" opacity={0.32} />
      <CourtyardDoorway x={430} y={800} openGlow={0.48 - lampBright * 0.22} />
      <PeepalTree x={1500} y={802} scale={1.32} frame={frame} />
      <CrowRig x={1385} y={488} scale={0.9} frame={frame} facing={-1} />
      {/* Devotee lighting the lamp outside the doorway */}
      <DevoteeRig x={walkOut} y={765} scale={1.1} frame={frame} facing={-1} kneeling={frame > dur * 0.46} reaching={reach} />
      <g opacity={0.35 + lampBright * 0.65}>
        <BrassLamp x={570} y={818} scale={1.72} frame={frame} phase={0.2} standing glowColor="url(#haloYama)" glowRadius={180 * lampBright + 45} />
      </g>
      <text x={960} y={118} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        ఇంటి బయట దీపం వెలిగిస్తారు
      </text>
      <DustParticles frame={frame} count={18} seed={11} opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 02 (7.95–15.35s): Dhanatrayodashi lamp (Yama) + Saturday Peepal mustard-oil lamp (Shani). */
export const Scene02TwoLampsAction: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const yamaGlow = interpolate(frame, [0, 32], [0.35, 1], { extrapolateRight: 'clamp' });
  const shaniWalk = interpolate(frame, [dur * 0.25, dur * 0.62], [1080, 1280], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shaniLamp = interpolate(frame, [dur * 0.45, dur * 0.78], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={795} starCount={24}>
      <circle cx={430} cy={600} r={560} fill="url(#haloYama)" opacity={0.44 * yamaGlow} />
      <circle cx={1490} cy={580} r={560} fill="url(#haloShani)" opacity={0.48 * shaniLamp} />
      <CourtyardDoorway x={430} y={800} />
      <BrassLamp x={570} y={818} scale={1.78} frame={frame} phase={0.2} standing glowColor="url(#haloYama)" glowRadius={195} />
      <text x={450} y={175} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={34} fontWeight={700} opacity={yamaGlow}>
        ధనత్రయోదశి — యమరాజు దీపం
      </text>

      <PeepalTree x={1490} y={802} scale={1.36} frame={frame} />
      <CrowRig x={1375} y={485} scale={0.95} frame={frame} facing={-1} />
      {frame > dur * 0.2 && (
        <DevoteeRig x={shaniWalk} y={765} scale={1.08} frame={frame} facing={1} kneeling={frame > dur * 0.56} reaching={shaniLamp} />
      )}
      <BrassLamp x={1395} y={818} scale={1.78} frame={frame} phase={1.8} standing glowColor="url(#lampGlow)" glowRadius={195 * shaniLamp + 40} />
      <text x={1460} y={175} textAnchor="middle" fill="#c7dbff" fontFamily={FONT_INDIC} fontSize={34} fontWeight={700} opacity={shaniLamp}>
        శనివారం — శనిదేవుడి ఆవనూనె దీపం
      </text>
      <DustParticles frame={frame} count={20} seed={12} opacity={0.64} />
    </BaseBackdrop>
  );
};

/** Scene 03 (15.35–21.78s): Sons of Surya — Yama & Shani split-screen (zero dots!). */
export const Scene03BrothersSplit: React.FC<{ frame: number; dur: number }> = ({ frame }) => {
  const slide = interpolate(frame, [0, 26], [70, 0], { extrapolateRight: 'clamp' });
  return (
    <g>
      <defs>
        <clipPath id="clipYamaHalf"><polygon points="0,0 1045,0 875,1080 0,1080" /></clipPath>
        <clipPath id="clipShaniHalf"><polygon points="1045,0 1920,0 1920,1080 875,1080" /></clipPath>
      </defs>
      <g clipPath="url(#clipYamaHalf)">
        <BaseBackdrop frame={frame} variant="yama" groundY={830} starCount={14}>
          <YamarajaRig x={485 - slide * 0.5} y={625} scale={1.36} frame={frame} showWeapons />
          <text x={450} y={120} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
            యమరాజు — మృత్యుదేవత
          </text>
        </BaseBackdrop>
      </g>
      <g clipPath="url(#clipShaniHalf)">
        <BaseBackdrop frame={frame} variant="shani" groundY={830} starCount={20}>
          <ShaniDevRig x={1435 + slide * 0.5} y={625} scale={1.34} frame={frame} facing={-1} showCrow />
          <text x={1450} y={120} textAnchor="middle" fill="#c7dbff" fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
            శనిదేవుడు — శనిగ్రహం
          </text>
        </BaseBackdrop>
      </g>
      {/* Clean solid golden divider */}
      <line x1={1045} y1={0} x2={875} y2={1080} stroke={PALETTE.celestialGold} strokeWidth={18} opacity={0.14} />
      <line x1={1045} y1={0} x2={875} y2={1080} stroke={PALETTE.sunWhite} strokeWidth={3.2} opacity={0.92} />
      <SuryaDevRig x={960} y={320} scale={0.44} frame={frame} bustOnly />
      <text x={960} y={965} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={34} fontWeight={700}>
        సూర్యదేవుడి కుమారులు
      </text>
    </g>
  );
};

/** Scene 23 (189.86–194.35s): Peaceful two-lamps finale bookend (zero dots!). */
export const Scene23TwoLampsFinale: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const zoom = interpolate(frame, [0, dur], [1, 1.03]);
  return (
    <g transform={`translate(960, 540) scale(${zoom}) translate(-960, -540)`}>
      <BaseBackdrop frame={frame} variant="dawn" groundY={795} starCount={18}>
        <circle cx={960} cy={380} r={540} fill="url(#haloGold)" opacity={0.34} />
        <circle cx={430} cy={620} r={520} fill="url(#haloYama)" opacity={0.42} />
        <circle cx={1490} cy={620} r={520} fill="url(#haloShani)" opacity={0.38} />
        <CourtyardDoorway x={430} y={800} />
        <PeepalTree x={1490} y={802} scale={1.36} frame={frame} />
        <CrowRig x={1375} y={485} scale={0.95} frame={frame} facing={-1} />
        <BrassLamp x={570} y={818} scale={1.82} frame={frame} phase={0.4} standing glowColor="url(#haloYama)" glowRadius={200} />
        <BrassLamp x={1395} y={818} scale={1.82} frame={frame} phase={2.1} standing glowColor="url(#lampGlow)" glowRadius={200} />
        <text x={960} y={135} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={46} fontWeight={700}>
          విభిన్న కథలు — ఒకే మూల సత్యం
        </text>
        <DustParticles frame={frame} count={20} seed={222} opacity={0.68} />
      </BaseBackdrop>
    </g>
  );
};
