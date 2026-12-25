import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { BrassLamp } from '../components/BrassLamp';
import { DustParticles } from '../components/DustParticles';
import { DottedEnergyArc } from '../components/DottedEnergyArc';
import { PalmLeafScrollScene } from '../components/PalmLeafScrollScene';
import { CleanClosingCard } from '../components/CleanClosingCard';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { ShaniDevRig, CrowRig } from '../rigs/ShaniDevRig';
import { SavitriRig, NachiketaRig } from '../rigs/SupportingRigs';

/** Scene 16 — Mahabharata: Yama & Savitri walking through dusk forest. */
export const Scene16SavitriApproach: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const walk = interpolate(frame, [0, dur], [0, 85]);
  return (
    <BaseBackdrop frame={frame} panX={-walk * 0.6} variant="yama" groundY={815} starCount={18}>
      <circle cx={680} cy={520} r={420} fill="url(#haloYama)" opacity={0.5} />
      {/* Subtle forest tree trunks */}
      {[200, 440, 1460, 1740].map((tx, i) => (
        <rect key={i} x={tx} y={240} width={28} height={580} fill="#1f0d0f" opacity={0.6} />
      ))}
      <YamarajaRig x={680 + walk * 0.5} y={625} scale={1.3} frame={frame} showWeapons />
      <SavitriRig x={1180 + walk * 0.35} y={640} scale={1.22} frame={frame} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        మహాభారతం — సత్యవాన్ &amp; సావిత్రి
      </text>
      <DustParticles frame={frame} count={20} seed={166} opacity={0.65} />
    </BaseBackdrop>
  );
};

/** Scene 17 — Savitri's boons granted, Satyavan's life restored. */
export const Scene17SavitriBoons: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const boon = interpolate(frame, [0, dur * 0.6], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={815}>
      <circle cx={960} cy={460} r={480 * (0.6 + boon * 0.4)} fill="url(#haloGold)" opacity={0.44} />
      <YamarajaRig x={560} y={625} scale={1.28} frame={frame} showWeapons />
      <SavitriRig x={1180} y={640} scale={1.2} frame={frame} />
      {/* Satyavan silhouette brightening into life */}
      <g transform="translate(1390, 640)" opacity={0.25 + boon * 0.75}>
        <ellipse cx={0} cy={-40} rx={90} ry={145} fill="url(#haloGold)" opacity={0.65} />
        <path d="M -28 -18 L -42 135 L 42 135 L 28 -18 Z" fill="#d9a472" />
        <ellipse cx={0} cy={-128} rx={22} ry={28} fill="#e8bf90" />
      </g>
      <DottedEnergyArc d="M 700 440 Q 960 320 1160 460" frame={frame} progress={boon} color={PALETTE.glowCream} dotCount={20} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        ధర్మబద్ధతకు మెచ్చిన యముని వరం
      </text>
      <DustParticles frame={frame} count={22} seed={177} opacity={0.72} />
    </BaseBackdrop>
  );
};

/** Scene 18 — Kathopanishad scroll transitioning to Nachiketa at Yama's towering gate. */
export const Scene18NachiketaGate: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  if (frame < Math.round(dur * 0.36)) {
    return (
      <PalmLeafScrollScene
        frame={frame}
        title="ఉపనిషత్ జ్ఞానం"
        items={[
          { heading: 'కఠోపనిషత్తు', body: 'యమద్వారం వద్ద మూడు రాత్రులు ఉపవాసం ఉన్న బాలుడు నచికేతుడు', tilt: -1.3 },
        ]}
      />
    );
  }
  const f = frame - Math.round(dur * 0.36);
  return (
    <BaseBackdrop frame={f} variant="night" groundY={820} starCount={24}>
      {/* Towering obsidian Yamaloka gate */}
      <g transform="translate(960, 820)">
        <rect x={-320} y={-590} width={640} height={590} fill="#14131c" />
        <rect x={-320} y={-590} width={640} height={590} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2.5} opacity={0.42} />
        <rect x={-230} y={-500} width={460} height={500} fill="#0c0b12" />
        <rect x={-230} y={-500} width={460} height={500} fill="url(#haloYama)" opacity={0.2} />
        <polygon points="-370,-590 370,-590 290,-680 -290,-680" fill="#2b1b1d" />
      </g>
      <BrassLamp x={670} y={810} scale={1.35} frame={f} phase={0.2} standing glowColor="url(#haloYama)" glowRadius={140} />
      <BrassLamp x={1250} y={810} scale={1.35} frame={f} phase={1.7} standing glowColor="url(#haloYama)" glowRadius={140} />
      <NachiketaRig x={960} y={760} scale={1.38} frame={f} />
      <text x={960} y={96} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        యమద్వారం వద్ద నచికేతుడు
      </text>
      <DustParticles frame={f} count={20} seed={188} opacity={0.68} />
    </BaseBackdrop>
  );
};

/** Scene 19 — Glowing Golden Atman Orb floating between Yama & Nachiketa. */
export const Scene19AtmanOrb: React.FC<{ frame: number; dur: number }> = ({ frame }) => {
  const pulse = 0.94 + 0.08 * Math.sin(frame * 0.1);
  return (
    <BaseBackdrop frame={frame} variant="cosmos" groundY={815} starCount={34}>
      <YamarajaRig x={560} y={625} scale={1.3} frame={frame} showWeapons />
      <NachiketaRig x={1350} y={730} scale={1.52} frame={frame} />

      {/* Luminous floating Atman orb with rotating sacred geometry */}
      <g transform={`translate(960, ${445 + Math.sin(frame * 0.07) * 10})`}>
        <circle cx={0} cy={0} r={190 * pulse} fill="url(#atmanGlow)" opacity={0.92} />
        <g transform={`rotate(${frame * 0.4})`}>
          <circle cx={0} cy={0} r={96} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.6} strokeDasharray="8 10" opacity={0.7} />
        </g>
        <g transform={`rotate(${-frame * 0.3})`}>
          <polygon points="0,-72 62,36 -62,36" fill="none" stroke={PALETTE.sunWhite} strokeWidth={1.5} opacity={0.5} />
          <polygon points="0,72 62,-36 -62,-36" fill="none" stroke={PALETTE.sunWhite} strokeWidth={1.5} opacity={0.5} />
        </g>
        <circle cx={0} cy={0} r={34} fill={PALETTE.sunWhite} />
      </g>

      <DottedEnergyArc d="M 695 470 Q 820 420 900 445" frame={frame} color={PALETTE.glowCream} dotCount={14} />
      <DottedEnergyArc d="M 1020 445 Q 1160 460 1280 560" frame={frame} color={PALETTE.glowCream} dotCount={14} />

      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        ఆత్మ చంపబడదు — చావదు
      </text>
      <DustParticles frame={frame} count={24} seed={199} opacity={0.78} />
    </BaseBackdrop>
  );
};

/** Scene 20 — Crow motif linking Yama & Shani. */
export const Scene20CrowMotif: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const flyX = interpolate(frame, [0, dur], [480, 1260]);
  const flyY = interpolate(frame, [0, dur * 0.6], [300, 445], { extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={810} starCount={24}>
      <circle cx={960} cy={380} r={460} fill="url(#haloShani)" opacity={0.38} />
      <BrassLamp x={520} y={790} scale={1.55} frame={frame} phase={0.5} glowRadius={180} />
      <ShaniDevRig x={1440} y={625} scale={1.26} frame={frame} facing={-1} glanceUp={0.15} />
      <CrowRig x={flyX} y={flyY} scale={1.65} frame={frame} flying={frame < dur * 0.72} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        యముడు మరియు శని — కాకి సంకేతం
      </text>
      <DustParticles frame={frame} count={20} seed={200} opacity={0.68} />
    </BaseBackdrop>
  );
};

/** Scene 21 — Both brothers crowned along with their curses. */
export const Scene21BrothersCrowned: React.FC<{ frame: number }> = ({ frame }) => (
  <BaseBackdrop frame={frame} variant="dawn" groundY={820}>
    <circle cx={600} cy={520} r={420} fill="url(#haloYama)" opacity={0.52} />
    <circle cx={1320} cy={520} r={420} fill="url(#haloShani)" opacity={0.56} />
    <YamarajaRig x={620} y={625} scale={1.34} frame={frame} showWeapons showCrown />
    <ShaniDevRig x={1300} y={625} scale={1.34} frame={frame} facing={-1} showCrow />
    <DottedEnergyArc d="M 750 420 Q 960 320 1170 420" frame={frame} color={PALETTE.celestialGold} dotCount={20} />
    <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
      శాపాలతో పాటు కిరీటాలు పొందిన సోదరులు
    </text>
    <DustParticles frame={frame} count={22} seed={211} opacity={0.72} />
  </BaseBackdrop>
);

/** Scene 23 — Clean 6-second closing card with two lamps & Telugu comment prompt. */
export const Scene23ClosingCard: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => (
  <CleanClosingCard
    frame={frame}
    dur={dur}
    title="శని దేవుడు మరియు యమరాజు"
    question="మీ దృష్టిలో శని — శిక్షకుడా? లేక గురువా?"
    subtitle="మీ అభిప్రాయాన్ని కామెంట్స్‌లో తెలియజేయండి"
  />
);
