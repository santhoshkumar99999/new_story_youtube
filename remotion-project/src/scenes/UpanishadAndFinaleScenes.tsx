import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { BrassLamp } from '../components/BrassLamp';
import { DustParticles } from '../components/DustParticles';
import { SmoothEnergyBeam } from '../components/SmoothEnergyBeam';
import { CleanClosingCard } from '../components/CleanClosingCard';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { ShaniDevRig, CrowRig } from '../rigs/ShaniDevRig';
import { SavitriRig, NachiketaRig } from '../rigs/SupportingRigs';
import {
  SatyavanRig,
  RavanaShadowRig,
  KrishnaArjunaRig,
  KarmaScale,
  TimeHourglass,
} from '../rigs/StoryActionRigs';

/** Scene 17 (130.31–139.77s): Mahabharata — Yama comes personally for Satyavan; Savitri follows. */
export const Scene17SavitriApproach: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const walk = interpolate(frame, [0, dur], [0, 95]);
  return (
    <BaseBackdrop frame={frame} variant="yama" groundY={815} starCount={18}>
      {[210, 440, 1490, 1740].map((tx, i) => (
        <rect key={i} x={tx} y={240} width={28} height={580} fill="#1f0d0f" opacity={0.58} />
      ))}
      <SatyavanRig x={430} y={640} scale={1.15} frame={frame} revived={0} />
      <YamarajaRig x={780 + walk * 0.6} y={625} scale={1.3} frame={frame} showWeapons />
      <SavitriRig x={1180 + walk * 0.55} y={640} scale={1.22} frame={frame} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        మహాభారతం — సత్యవాన్ &amp; సావిత్రి
      </text>
      <DustParticles frame={frame} count={18} seed={171} opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 18 (139.77–148.03s): Savitri's 100 sons boon → Yama blesses & Satyavan rises alive! */
export const Scene18SavitriRevives: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const boon = interpolate(frame, [0, dur * 0.65], [0, 1], { extrapolateRight: 'clamp' });
  const revive = interpolate(frame, [dur * 0.45, dur * 0.92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={815}>
      <circle cx={960} cy={460} r={490 * (0.55 + boon * 0.45)} fill="url(#haloGold)" opacity={0.44} />
      <YamarajaRig x={540} y={625} scale={1.28} frame={frame} showWeapons />
      <SavitriRig x={1120} y={640} scale={1.2} frame={frame} />
      <SatyavanRig x={1380} y={640} scale={1.2} frame={frame} revived={revive} />
      <SmoothEnergyBeam d="M 680 450 Q 1030 330 1360 520" progress={boon} color={PALETTE.glowCream} coreWidth={3.4} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        ధర్మబద్ధతకు మెచ్చిన యముని వరం
      </text>
      <DustParticles frame={frame} count={20} seed={181} opacity={0.68} />
    </BaseBackdrop>
  );
};

/** Scene 19 (148.03–158.49s): Kathopanishad — 3 moons for 3 nights fasting → Yama arrives with 3 boons. */
export const Scene19Nachiketa3Nights: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const yamaOp = interpolate(frame, [dur * 0.56, dur * 0.72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const yamaX = interpolate(frame, [dur * 0.56, dur * 0.78], [400, 620], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const m1 = interpolate(frame, [dur * 0.14, dur * 0.24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const m2 = interpolate(frame, [dur * 0.28, dur * 0.38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const m3 = interpolate(frame, [dur * 0.42, dur * 0.52], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={820} starCount={24}>
      <g transform="translate(960, 820)">
        <rect x={-320} y={-590} width={640} height={590} fill="#14131c" />
        <rect x={-320} y={-590} width={640} height={590} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2.5} opacity={0.42} />
        <rect x={-230} y={-500} width={460} height={500} fill="#0c0b12" />
        <polygon points="-370,-590 370,-590 290,-680 -290,-680" fill="#2b1b1d" />
      </g>
      {/* 3 luminous crescent moons marking the 3 nights of fasting */}
      {[
        { x: 760, op: m1 },
        { x: 960, op: m2 },
        { x: 1160, op: m3 },
      ].map((mn, i) => (
        <g key={i} transform={`translate(${mn.x}, 205)`} opacity={mn.op}>
          <circle cx={0} cy={0} r={42} fill="url(#haloGold)" opacity={0.55} />
          <path d="M 8 -20 A 22 22 0 1 0 8 20 A 16 16 0 1 1 8 -20 Z" fill={PALETTE.glowCream} />
        </g>
      ))}
      <BrassLamp x={670} y={810} scale={1.32} frame={frame} phase={0.2} standing glowColor="url(#haloYama)" glowRadius={130} />
      <BrassLamp x={1250} y={810} scale={1.32} frame={frame} phase={1.7} standing glowColor="url(#haloYama)" glowRadius={130} />
      <NachiketaRig x={1080} y={760} scale={1.35} frame={frame} />
      <g opacity={yamaOp}>
        <YamarajaRig x={yamaX} y={625} scale={1.25} frame={frame} showWeapons />
        {/* 3 glowing golden boon spheres */}
        {[0, 1, 2].map((b) => (
          <circle key={b} cx={820 + b * 48} cy={435 - (b === 1 ? 26 : 0)} r={16} fill="url(#atmanGlow)" opacity={yamaOp} />
        ))}
      </g>
      <text x={960} y={92} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        కఠోపనిషత్తు — మూడు రాత్రుల ఉపవాసం
      </text>
      <DustParticles frame={frame} count={18} seed={191} opacity={0.64} />
    </BaseBackdrop>
  );
};

/** Scene 20 (158.49–168.74s): Eternal Atman Orb between Yama & Nachiketa → smooth fade to Krishna & Arjuna Gita chariot! */
export const Scene20AtmanAndGita: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const pulse = 0.94 + 0.08 * Math.sin(frame * 0.1);
  const gitaProg = interpolate(frame, [dur * 0.62, dur * 0.78], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="cosmos" groundY={815} starCount={30}>
      <g opacity={1 - gitaProg * 0.85}>
        <YamarajaRig x={540} y={625} scale={1.28} frame={frame} showWeapons />
        <NachiketaRig x={1360} y={730} scale={1.48} frame={frame} />
      </g>
      {/* Pure glowing Atman orb (zero dots!) */}
      <g transform={`translate(960, ${430 + Math.sin(frame * 0.07) * 9})`} opacity={1 - gitaProg * 0.35}>
        <circle cx={0} cy={0} r={190 * pulse} fill="url(#atmanGlow)" opacity={0.92} />
        <g transform={`rotate(${frame * 0.35})`}>
          <circle cx={0} cy={0} r={96} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.6} opacity={0.55} />
        </g>
        <g transform={`rotate(${-frame * 0.28})`}>
          <polygon points="0,-72 62,36 -62,36" fill="none" stroke={PALETTE.sunWhite} strokeWidth={1.5} opacity={0.48} />
          <polygon points="0,72 62,-36 -62,-36" fill="none" stroke={PALETTE.sunWhite} strokeWidth={1.5} opacity={0.48} />
        </g>
        <circle cx={0} cy={0} r={34} fill={PALETTE.sunWhite} />
      </g>
      <g opacity={gitaProg}>
        <KrishnaArjunaRig x={960} y={635} scale={1.52} frame={frame} />
      </g>
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        {gitaProg > 0.45 ? 'భగవద్గీత — కృష్ణార్జున సంవాదం' : 'ఆత్మ చంపబడదు — చావదు'}
      </text>
      <DustParticles frame={frame} count={20} seed={201} opacity={0.7} />
    </BaseBackdrop>
  );
};

/** Scene 21 (168.74–179.59s): Ravana looms → Yama turns into crow → pecks shraddha offering → lands beside Shani! */
export const Scene21RavanaCrowShani: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const ravanaOp = interpolate(frame, [0, dur * 0.25, dur * 0.5], [0.95, 0.9, 0], { extrapolateRight: 'clamp' });
  const crowX = interpolate(frame, [0, dur * 0.58, dur * 0.92], [650, 960, 1345], { extrapolateRight: 'clamp' });
  const crowY = interpolate(frame, [0, dur * 0.35, dur * 0.58, dur * 0.92], [530, 310, 690, 480], { extrapolateRight: 'clamp' });
  const shaniOp = interpolate(frame, [dur * 0.65, dur * 0.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={810} starCount={24}>
      <g opacity={ravanaOp}>
        <RavanaShadowRig x={360} y={610} scale={1.08} frame={frame} />
      </g>
      {/* Shraddha offering leaf & diya at center */}
      <g opacity={0.85 - shaniOp * 0.25}>
        <ellipse cx={960} cy={790} rx={78} ry={22} fill="#3d612a" />
        <circle cx={945} cy={778} r={14} fill="#f2ebd9" />
        <circle cx={975} cy={778} r={12} fill="#f2ebd9" />
        <BrassLamp x={820} y={790} scale={1.25} frame={frame} phase={0.5} glowRadius={150} />
      </g>
      <g opacity={shaniOp}>
        <ShaniDevRig x={1485} y={625} scale={1.28} frame={frame} facing={-1} glanceUp={0.15} />
      </g>
      <CrowRig x={crowX} y={crowY} scale={1.55} frame={frame} flying={frame < dur * 0.52 || (frame > dur * 0.66 && frame < dur * 0.88)} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        కాకి రూపం — శ్రాద్ధ వరం &amp; శని వాహనం
      </text>
      <DustParticles frame={frame} count={18} seed={211} opacity={0.64} />
    </BaseBackdrop>
  );
};

/** Scene 22 (179.59–189.86s): Brothers crowned with Karma Scale (Shani) & Time Hourglass (Yama). */
export const Scene22KarmaVsTime: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const sand = interpolate(frame, [0, dur], [0.18, 0.92]);
  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={820}>
      <circle cx={580} cy={520} r={420} fill="url(#haloShani)" opacity={0.54} />
      <circle cx={1340} cy={520} r={420} fill="url(#haloYama)" opacity={0.54} />
      <ShaniDevRig x={520} y={625} scale={1.32} frame={frame} showCrow />
      <KarmaScale x={810} y={495} scale={1.08} frame={frame} />
      <TimeHourglass x={1110} y={495} scale={1.08} sandProgress={sand} />
      <YamarajaRig x={1400} y={625} scale={1.32} frame={frame} facing={-1} showWeapons showCrown />
      <text x={580} y={120} textAnchor="middle" fill="#c7dbff" fontFamily={FONT_INDIC} fontSize={36} fontWeight={700}>
        జీవితకాలంలో శని (కర్మఫలం)
      </text>
      <text x={1340} y={120} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={36} fontWeight={700}>
        అంతంలో యముడు (కాలం)
      </text>
      <DustParticles frame={frame} count={20} seed={221} opacity={0.68} />
    </BaseBackdrop>
  );
};

/** Scene 24 (194.35–200.42s): Clean 6-second closing card with two lamps & Telugu comment prompt. */
export const Scene24ClosingCard: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => (
  <CleanClosingCard
    frame={frame}
    dur={dur}
    title="శని దేవుడు మరియు యమరాజు"
    question="మీ దృష్టిలో శని — శిక్షకుడా? లేక గురువా?"
    subtitle="మీ అభిప్రాయాన్ని కామెంట్స్‌లో తెలియజేయండి"
  />
);
