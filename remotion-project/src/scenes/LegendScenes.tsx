import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { DustParticles } from '../components/DustParticles';
import { SmoothEnergyBeam } from '../components/SmoothEnergyBeam';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { ShaniDevRig, CrowRig } from '../rigs/ShaniDevRig';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { ParvatiAndGaneshaRig } from '../rigs/SupportingRigs';
import { ShivaSatiRig, ShaniWifeRig, ChitraguptaRig } from '../rigs/StoryActionRigs';

const FourEyedHound: React.FC<{ x: number; y: number; scale?: number; facing?: 1 | -1 }> = ({ x, y, scale = 1, facing = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`}>
    <path d="M -52 12 C -32 -16, 22 -18, 42 4 L 62 -24 L 78 -12 L 58 14 L 56 54 L 40 54 L 38 24 L -32 24 L -38 54 L -54 54 Z" fill="#182124" stroke={PALETTE.celestialGold} strokeWidth={1.3} opacity={0.92} />
    <circle cx={60} cy={-14} r={2.6} fill={PALETTE.glowCream} />
    <circle cx={68} cy={-12} r={2.6} fill={PALETTE.glowCream} />
    <circle cx={58} cy={-7} r={1.8} fill="#d95b38" />
    <circle cx={66} cy={-6} r={1.8} fill="#d95b38" />
  </g>
);

/** Scene 11 (84.54–94.71s): Continuous Vedas scene — Yama walks first → 4-eyed dogs → Chitragupta writes. */
export const Scene11VedasContinuous: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const walkX = interpolate(frame, [0, dur * 0.6], [360, 560], { extrapolateRight: 'clamp' });
  const showDogs = interpolate(frame, [dur * 0.42, dur * 0.56], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const showChitra = interpolate(frame, [dur * 0.68, dur * 0.82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="yama" groundY={815} starCount={20}>
      <circle cx={600} cy={520} r={440} fill="url(#haloYama)" opacity={0.44} />
      <YamarajaRig x={walkX} y={625} scale={1.28} frame={frame} showWeapons />
      <g opacity={showDogs}>
        <FourEyedHound x={930} y={762} scale={1.12} facing={-1} />
        <FourEyedHound x={1120} y={762} scale={1.08} facing={-1} />
      </g>
      <g opacity={showChitra}>
        <ChitraguptaRig x={1485} y={690} scale={1.22} frame={frame} />
      </g>
      <text x={960} y={110} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={40} fontWeight={700}>
        వైవస్వతుడు · నాలుగు కళ్ళ శునకాలు · చిత్రగుప్తుడు
      </text>
      <DustParticles frame={frame} count={18} seed={111} opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 12 (94.71–105.29s): Shani meditates before Sri Krishna flute; wife enters & curses him! */
export const Scene12ShaniYogiCurse: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const wifeX = interpolate(frame, [dur * 0.34, dur * 0.55], [220, 520], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const wifeOp = interpolate(frame, [dur * 0.34, dur * 0.44], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const angry = interpolate(frame, [dur * 0.62, dur * 0.74], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="shani" groundY={815} starCount={24}>
      <g transform={`translate(1160, 235) scale(${1 + 0.04 * Math.sin(frame * 0.08)})`} opacity={1 - angry * 0.45}>
        <circle cx={0} cy={0} r={195} fill="url(#haloGold)" opacity={0.65} />
        <rect x={-95} y={-8} width={190} height={16} rx={8} transform="rotate(-10)" fill="url(#goldMetal)" />
        <ellipse cx={45} cy={-38} rx={16} ry={26} transform="rotate(20)" fill="#2a7b8c" opacity={0.9} />
        <circle cx={47} cy={-40} r={7} fill={PALETTE.glowCream} />
      </g>
      <ShaniDevRig x={1160} y={670} scale={1.38} frame={frame} meditating glanceUp={angry} />
      <g opacity={wifeOp}>
        <ShaniWifeRig x={wifeX} y={640} scale={1.26} frame={frame} angry={angry} />
      </g>
      <SmoothEnergyBeam d="M 650 550 Q 900 440 1125 465" progress={angry} color={PALETTE.crimsonGlow} coreWidth={3.6} />
      <text x={960} y={108} textAnchor="middle" fill="#c7dbff" fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        {angry > 0.35 ? 'భార్య శాపం — వినాశకర దృష్టి' : 'శ్రీకృష్ణ ధ్యానంలో శనిదేవుడు'}
      </text>
      <DustParticles frame={frame} count={20} seed={121} color="#8db4ff" opacity={0.64} />
    </BaseBackdrop>
  );
};

/** Scene 13 (105.29–115.86s): Shiva cradling Sati under tear rain → Shani turns tears into Vaitarani → Parvati lotus. */
export const Scene13ShivaVaitarani: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const shift = (frame * 3.2) % 360;
  const rebirth = interpolate(frame, [dur * 0.68, dur * 0.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="vaitarani" groundY={690} starCount={20}>
      {[280, 440, 620, 820, 1020, 1220, 1420].map((tx, i) => {
        const y = ((frame * 8 + i * 130) % 660) + 40;
        return <ellipse key={i} cx={tx} cy={y} rx={3.5} ry={13} fill="#8ec5ff" opacity={0.48} />;
      })}
      <path d="M 0 695 Q 480 650 960 715 T 1920 690 L 1920 1080 L 0 1080 Z" fill="url(#riverVaitarani)" />
      {[0, 1, 2, 3].map((r) => (
        <path
          key={r}
          d={`M ${-220 + shift + r * 480} ${790 + (r % 2) * 50} Q ${-60 + shift + r * 480} ${770 + (r % 2) * 50} ${120 + shift + r * 480} ${795 + (r % 2) * 50}`}
          fill="none"
          stroke={PALETTE.glowCream}
          strokeWidth={2.5}
          opacity={0.32}
        />
      ))}
      <ShivaSatiRig x={460} y={560} scale={1.15} frame={frame} />
      <ShaniDevRig x={1020} y={595} scale={1.18} frame={frame} glanceUp={0.2} />
      <g transform="translate(1520, 505)" opacity={0.18 + rebirth * 0.82}>
        <circle cx={0} cy={0} r={160} fill="url(#haloGold)" opacity={0.62} />
        <path d="M 0 -64 C 34 -18, 34 26, 0 54 C -34 26, -34 -18, 0 -64 Z" fill={PALETTE.glowCream} />
        <path d="M -60 8 C -26 -24, 0 -4, 0 42 C -32 42, -52 28, -60 8 Z" fill={PALETTE.celestialGold} />
        <path d="M 60 8 C 26 -24, 0 -4, 0 42 C 32 42, 52 28, 60 8 Z" fill={PALETTE.celestialGold} />
      </g>
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        వైతరణీ నది — సతి పార్వతిగా పునర్జన్మ
      </text>
      <DustParticles frame={frame} count={18} seed={131} opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 14 (115.86–122.41s): Brahma Vaivarta Purana — Shani arrives at Kailasa with head bowed low. */
export const Scene14KailasaArrival: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const walkX = interpolate(frame, [0, dur * 0.72], [1560, 1340], { extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="kailasa" groundY={815} starCount={24}>
      <circle cx={960} cy={220} r={260} fill="url(#haloVishnu)" opacity={0.44} />
      <ParvatiAndGaneshaRig x={580} y={625} scale={1.34} frame={frame} />
      <ShaniDevRig x={walkX} y={625} scale={1.34} frame={frame} facing={-1} glanceUp={0} />
      <text x={960} y={108} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        బ్రహ్మవైవర్త పురాణం — కైలాస ప్రవేశం
      </text>
      <DustParticles frame={frame} count={20} seed={141} color="#d4e7ff" opacity={0.68} />
    </BaseBackdrop>
  );
};

/** Scene 15 (122.41–126.90s): Parvati asks → Shani glances UP → smooth light beam → Ganesha's head rises. */
export const Scene15KailasaGaze: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const glance = interpolate(frame, [0, dur * 0.42], [0, 1], { extrapolateRight: 'clamp' });
  const beamOp = interpolate(frame, [dur * 0.35, dur * 0.55, dur * 0.88], [0, 1, 0.25], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const orbRise = interpolate(frame, [dur * 0.55, dur], [0, -340], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const detached = frame >= dur * 0.56;
  return (
    <BaseBackdrop frame={frame} variant="kailasa" groundY={815} starCount={24}>
      <circle cx={960} cy={220} r={260} fill="url(#haloVishnu)" opacity={0.48} />
      <ParvatiAndGaneshaRig x={580} y={625} scale={1.36} frame={frame} ganeshaHeadDetached={detached} />
      <ShaniDevRig x={1350} y={625} scale={1.36} frame={frame} facing={-1} glanceUp={glance} />
      <SmoothEnergyBeam d="M 1318 412 Q 950 265 568 528" progress={beamOp} color={PALETTE.glowCream} coreWidth={3.6} />
      {detached && (
        <g transform={`translate(568, ${528 + orbRise})`}>
          <circle cx={0} cy={0} r={54} fill="url(#haloGold)" opacity={0.92} />
          <circle cx={0} cy={0} r={18} fill={PALETTE.sunWhite} />
        </g>
      )}
      <text x={960} y={108} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        గణేశుడిపై శని దృష్టి
      </text>
      <DustParticles frame={frame} count={20} seed={151} color="#d4e7ff" opacity={0.7} />
    </BaseBackdrop>
  );
};

/** Scene 16 (126.90–130.31s): Exact match for "అందుకే భద్ర సమయంలో రాఖీ కట్టరు" — Sister pauses with Rakhi thread. */
export const Scene16BhadraRakhi: React.FC<{ frame: number; dur: number }> = ({ frame }) => {
  const glow = 0.8 + 0.2 * Math.sin(frame * 0.14);
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={815} starCount={24}>
      <circle cx={960} cy={520} r={460} fill="url(#haloGold)" opacity={0.38} />
      {/* Brother silhouette left */}
      <g transform="translate(740, 625) scale(1.22)">
        <path d="M -32 -18 L -52 146 L 52 146 L 32 -18 Z" fill="#2c3a61" />
        <path d="M -30 -96 L 30 -96 L 24 -18 L -24 -18 Z" fill="#d49b66" />
        <ellipse cx={0} cy={-130} rx={24} ry={29} fill="#d49b66" />
        <path d="M 24 -52 L 96 -26" fill="none" stroke="#d49b66" strokeWidth={13} strokeLinecap="round" />
      </g>
      {/* Sister silhouette right holding golden Rakhi gently paused */}
      <g transform="translate(1180, 625) scale(-1.2, 1.2)">
        <path d="M -32 -18 L -56 146 L 56 146 L 32 -18 Z" fill="#8e2c3a" />
        <path d="M -28 -96 L 28 -96 L 22 -18 L -22 -18 Z" fill="#dba676" />
        <ellipse cx={0} cy={-130} rx={22} ry={28} fill="#dba676" />
        <path d="M 24 -52 L 106 -38" fill="none" stroke="#dba676" strokeWidth={12} strokeLinecap="round" />
      </g>
      {/* Luminous Rakhi thread suspended in the pause between them */}
      <g transform="translate(960, 575)">
        <circle cx={0} cy={0} r={48 * glow} fill="url(#haloGold)" opacity={0.85} />
        <line x1={-88} y1={14} x2={88} y2={2} stroke={PALETTE.crimsonGlow} strokeWidth={5} strokeLinecap="round" />
        <circle cx={0} cy={8} r={14} fill="url(#goldMetal)" />
        <circle cx={0} cy={8} r={6} fill={PALETTE.crimsonGlow} />
      </g>
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        భద్ర సమయంలో రాఖీ కట్టరు
      </text>
      <CrowRig x={1560} y={320} scale={0.95} frame={frame} flying={false} facing={-1} />
      <DustParticles frame={frame} count={18} seed={161} opacity={0.62} />
    </BaseBackdrop>
  );
};
