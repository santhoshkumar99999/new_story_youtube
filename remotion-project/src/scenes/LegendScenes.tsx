import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { DustParticles } from '../components/DustParticles';
import { DottedEnergyArc } from '../components/DottedEnergyArc';
import { PalmLeafScrollScene } from '../components/PalmLeafScrollScene';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { ShaniDevRig, CrowRig } from '../rigs/ShaniDevRig';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { SuryaDevRig } from '../rigs/SuryaDevRig';
import {
  ParvatiAndGaneshaRig,
  VishnuRig,
  KashyapaRig,
  VishtiBhadraRig,
} from '../rigs/SupportingRigs';

/** Flat-vector stylized four-eyed guard dog silhouette (Sarameya). */
const FourEyedHound: React.FC<{ x: number; y: number; scale?: number; facing?: 1 | -1 }> = ({ x, y, scale = 1, facing = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`}>
    <path d="M -52 12 C -32 -16, 22 -18, 42 4 L 62 -24 L 78 -12 L 58 14 L 56 54 L 40 54 L 38 24 L -32 24 L -38 54 L -54 54 Z" fill="#182124" stroke={PALETTE.celestialGold} strokeWidth={1.3} opacity={0.92} />
    {/* Four luminous watchful eyes */}
    <circle cx={60} cy={-14} r={2.5} fill={PALETTE.glowCream} />
    <circle cx={68} cy={-12} r={2.5} fill={PALETTE.glowCream} />
    <circle cx={58} cy={-7} r={1.8} fill="#d95b38" />
    <circle cx={66} cy={-6} r={1.8} fill="#d95b38" />
  </g>
);

/** Scene 10 — Vedas (First to Walk), four-eyed hounds & Chitragupta. */
export const Scene10VedasFirstWalk: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  if (frame < Math.round(dur * 0.44)) {
    return (
      <PalmLeafScrollScene
        frame={frame}
        title="వేదాల ప్రకారం యమరాజు"
        items={[
          { heading: 'వైవస్వతుడు — మొదటి మార్గదర్శి', body: 'మరణించి మోక్ష మార్గాన్ని చూపిన తొలి వ్యక్తి', tilt: -1.4 },
          { heading: 'నాలుగు కళ్ళ శునకాలు · చిత్రగుప్తుడు', body: 'యమద్వారాన్ని కాపలా కాస్తూ కర్మలను నమోదు చేస్తారు', tilt: 1.3 },
        ]}
      />
    );
  }
  const f = frame - Math.round(dur * 0.44);
  return (
    <BaseBackdrop frame={f} variant="yama" groundY={810} starCount={20}>
      <circle cx={960} cy={460} r={420} fill="url(#haloYama)" opacity={0.44} />
      <YamarajaRig x={960} y={625} scale={1.32} frame={f} showWeapons />
      <FourEyedHound x={590} y={760} scale={1.15} facing={1} />
      <FourEyedHound x={1330} y={760} scale={1.15} facing={-1} />
      {/* Floating golden Chitragupta scroll badge */}
      <g transform="translate(1480, 405)">
        <rect x={-130} y={-85} width={260} height={170} rx={12} fill="url(#palmLeafGrad)" opacity={0.92} />
        <text x={0} y={-10} textAnchor="middle" fill="#3d2410" fontFamily={FONT_INDIC} fontSize={32} fontWeight={700}>
          చిత్రగుప్తుడు
        </text>
        <text x={0} y={32} textAnchor="middle" fill="#5d3818" fontFamily={FONT_INDIC} fontSize={22} fontWeight={600}>
          కర్మ ఫలితాల పత్రం
        </text>
      </g>
      <DustParticles frame={f} count={20} seed={110} opacity={0.65} />
    </BaseBackdrop>
  );
};

/** Scene 11 — Shani the Yogi meditating on Sri Krishna & Wife's Curse. */
export const Scene11ShaniYogi: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const cursePhase = interpolate(frame, [dur * 0.56, dur * 0.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="shani" groundY={815} starCount={26}>
      {/* Golden Krishna flute / devotion aura above Shani */}
      <g transform={`translate(960, 235) scale(${1 + 0.04 * Math.sin(frame * 0.08)})`} opacity={1 - cursePhase * 0.55}>
        <circle cx={0} cy={0} r={200} fill="url(#haloGold)" opacity={0.65} />
        {/* Stylized bamboo flute & peacock-feather teardrop */}
        <rect x={-95} y={-8} width={190} height={16} rx={8} transform="rotate(-10)" fill="url(#goldMetal)" />
        <ellipse cx={45} cy={-38} rx={16} ry={26} transform="rotate(20)" fill="#2a7b8c" opacity={0.9} />
        <circle cx={47} cy={-40} r={7} fill={PALETTE.glowCream} />
      </g>

      <ShaniDevRig x={960} y={675} scale={1.45} frame={frame} meditating glanceUp={cursePhase} />

      {/* Curse lightning arc from left */}
      {cursePhase > 0.05 && (
        <DottedEnergyArc d="M 320 450 Q 620 380 905 450" frame={frame} progress={cursePhase} color={PALETTE.crimsonGlow} dotCount={20} />
      )}
      <text x={960} y={108} textAnchor="middle" fill="#c7dbff" fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        {cursePhase > 0.4 ? 'భార్య శాపం — వినాశకర దృష్టి' : 'శ్రీకృష్ణ ధ్యానంలో శనిదేవుడు'}
      </text>
      <DustParticles frame={frame} count={22} seed={111} color="#8db4ff" opacity={0.68} />
    </BaseBackdrop>
  );
};

/** Scene 12 — Shiva's Tears channeled into Vaitarani River; Sati → Parvati. */
export const Scene12VaitaraniRiver: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const shift = (frame * 3.2) % 360;
  const rebirth = interpolate(frame, [dur * 0.65, dur * 0.92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="vaitarani" groundY={690} starCount={20}>
      {/* Falling cerulean teardrop streaks */}
      {[280, 460, 650, 860, 1080, 1290, 1510].map((tx, i) => {
        const y = ((frame * 9 + i * 140) % 660) + 40;
        return <ellipse key={i} cx={tx} cy={y} rx={3.5} ry={14} fill="#8ec5ff" opacity={0.48} />;
      })}

      {/* Flowing Vaitarani river across lower third */}
      <path d="M 0 695 Q 480 650 960 715 T 1920 690 L 1920 1080 L 0 1080 Z" fill="url(#riverVaitarani)" />
      {[0, 1, 2, 3].map((r) => (
        <path
          key={r}
          d={`M ${-220 + shift + r * 480} ${790 + (r % 2) * 50} Q ${-60 + shift + r * 480} ${770 + (r % 2) * 50} ${120 + shift + r * 480} ${795 + (r % 2) * 50}`}
          fill="none"
          stroke={PALETTE.glowCream}
          strokeWidth={2.5}
          opacity={0.34}
        />
      ))}

      <ShaniDevRig x={540} y={595} scale={1.18} frame={frame} glanceUp={0.2} />

      {/* Golden lotus rebirth emblem for Sati → Parvati */}
      <g transform="translate(1380, 490)" opacity={0.35 + rebirth * 0.65}>
        <circle cx={0} cy={0} r={160} fill="url(#haloGold)" opacity={0.62} />
        <path d="M 0 -64 C 34 -18, 34 26, 0 54 C -34 26, -34 -18, 0 -64 Z" fill={PALETTE.glowCream} />
        <path d="M -60 8 C -26 -24, 0 -4, 0 42 C -32 42, -52 28, -60 8 Z" fill={PALETTE.celestialGold} />
        <path d="M 60 8 C 26 -24, 0 -4, 0 42 C 32 42, 52 28, 60 8 Z" fill={PALETTE.celestialGold} />
      </g>
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        వైతరణీ నది — సతి పునర్జన్మ
      </text>
      <DustParticles frame={frame} count={20} seed={122} opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 13 — Brahma Vaivarta Purana Palm-Leaf Scroll. */
export const Scene13BrahmaVaivartaScroll: React.FC<{ frame: number }> = ({ frame }) => (
  <PalmLeafScrollScene
    frame={frame}
    title="పురాణ ప్రమాణం"
    items={[
      { heading: 'బ్రహ్మవైవర్త పురాణం', body: 'కైలాసంలో బాల గణేశుడిని దర్శించడానికి వచ్చిన శనిదేవుడు', tilt: -1.3 },
      { heading: 'పార్వతి ఆగ్రహం — శనిపై శాపం', body: 'ఒక కన్ను తెరచిన క్షణంలో గణేశుడి శిరస్సు గోలోకానికి చేరింది', tilt: 1.4 },
    ]}
  />
);

/**
 * Scene 14 — Kailasa Standoff (used for preview_kailasa_standoff.png at frame ~34).
 * Second beat switches into tri-panel diagonal split-screen (Yama / Surya / Kashyapa) + Vishnu!
 */
export const Scene14KailasaStandoff: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const showTriPanel = frame >= Math.round(dur * 0.65);

  if (!showTriPanel) {
    const glance = interpolate(frame, [0, 22], [0.2, 1], { extrapolateRight: 'clamp' });
    const detached = frame >= 48;
    return (
      <BaseBackdrop frame={frame} variant="kailasa" groundY={815} starCount={24}>
        {/* Radiant moonlight aura behind snow peaks */}
        <circle cx={960} cy={220} r={260} fill="url(#haloVishnu)" opacity={0.45} />

        {/* Left: Goddess Parvati holding infant Ganesha */}
        <ParvatiAndGaneshaRig x={560} y={625} scale={1.36} frame={frame} ganeshaHeadDetached={detached} />

        {/* Right: Shani Dev glancing UP with glowing eyes */}
        <ShaniDevRig x={1390} y={625} scale={1.36} frame={frame} facing={-1} glanceUp={glance} />

        {/* Curved dotted white/gold energy beam firing DIRECTLY from Shani's glowing eyes to baby Ganesha's head */}
        <DottedEnergyArc d="M 1368 412 Q 960 250 549 528" frame={frame} progress={glance} color={PALETTE.glowCream} dotCount={24} />

        <text x={960} y={108} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
          కైలాసం — గణేశుడిపై శని దృష్టి
        </text>
        <DustParticles frame={frame} count={22} seed={144} color="#d4e7ff" opacity={0.72} />
      </BaseBackdrop>
    );
  }

  // Tri-panel diagonal split-screen: Yama, Surya, Kashyapa + Vishnu elephant-head aura!
  const tf = frame - Math.round(dur * 0.65);
  return (
    <g>
      <defs>
        <clipPath id="tri1"><polygon points="0,0 710,0 560,1080 0,1080" /></clipPath>
        <clipPath id="tri2"><polygon points="710,0 1320,0 1170,1080 560,1080" /></clipPath>
        <clipPath id="tri3"><polygon points="1320,0 1920,0 1920,1080 1170,1080" /></clipPath>
      </defs>
      <g clipPath="url(#tri1)">
        <BaseBackdrop frame={tf} variant="yama" groundY={850} starCount={10}>
          <YamarajaRig x={315} y={640} scale={1.15} frame={tf} showWeapons />
        </BaseBackdrop>
      </g>
      <g clipPath="url(#tri2)">
        <BaseBackdrop frame={tf} variant="dawn" groundY={850} starCount={10}>
          <SuryaDevRig x={960} y={625} scale={1.12} frame={tf} />
        </BaseBackdrop>
      </g>
      <g clipPath="url(#tri3)">
        <BaseBackdrop frame={tf} variant="kailasa" groundY={850} starCount={10}>
          <KashyapaRig x={1580} y={645} scale={1.12} frame={tf} />
        </BaseBackdrop>
      </g>
      {/* Layered golden dividers */}
      <line x1={710} y1={0} x2={560} y2={1080} stroke={PALETTE.glowCream} strokeWidth={5} opacity={0.9} />
      <line x1={1320} y1={0} x2={1170} y2={1080} stroke={PALETTE.glowCream} strokeWidth={5} opacity={0.9} />
      {/* Vishnu elephant-head aura medallion cresting cleanly above Surya's rays */}
      <VishnuRig x={960} y={215} scale={0.58} frame={tf} />
    </g>
  );
};

/** Scene 15 — Vishti transforming into Golden Bhadra by Godavari river + limping Shani. */
export const Scene15VishtiBhadra: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const morph = interpolate(frame, [0, dur * 0.65], [0, 1], { extrapolateRight: 'clamp' });
  const shift = (frame * 2.4) % 300;
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={705} starCount={20}>
      {/* Shimmering Godavari river */}
      <path d="M 0 705 Q 480 680 960 725 T 1920 705 L 1920 1080 L 0 1080 Z" fill="url(#riverGodavari)" />
      {[0, 1, 2, 3].map((k) => (
        <line key={k} x1={-120 + shift + k * 480} y1={790 + (k % 2) * 45} x2={80 + shift + k * 480} y2={790 + (k % 2) * 45} stroke={PALETTE.glowCream} strokeWidth={2.5} opacity={0.42} />
      ))}

      {/* Vishti -> Golden Bhadra morph */}
      <VishtiBhadraRig x={700} y={565} scale={1.32} frame={frame} transformProgress={morph} />
      {/* Shani gently limping after Parvati's curse */}
      <ShaniDevRig x={1350 + frame * 0.6} y={595} scale={1.15} frame={frame} limpWalk showCrow />

      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        గోదావరి తీరాన విష్టి → భద్ర
      </text>
      <DustParticles frame={frame} count={20} seed={155} opacity={0.68} />
    </BaseBackdrop>
  );
};
