import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { DustParticles } from '../components/DustParticles';
import { DottedEnergyArc } from '../components/DottedEnergyArc';
import { PalmLeafScrollScene } from '../components/PalmLeafScrollScene';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { SuryaDevRig } from '../rigs/SuryaDevRig';
import { SamjnaAndChhayaRig, MareSilhouette } from '../rigs/SamjnaAndChhayaRig';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { ShaniDevRig, CrowRig } from '../rigs/ShaniDevRig';
import { DasharathaChariotRig, RohiniConstellation } from '../rigs/SupportingRigs';

/** Scene 03 — Scripture Palm-Leaf Teaser citing distinct Puranic versions. */
export const Scene03ScriptureTeaser: React.FC<{ frame: number }> = ({ frame }) => (
  <PalmLeafScrollScene
    frame={frame}
    title="వివిధ గ్రంథాల కథనాలు"
    items={[
      { heading: 'మార్కండేయ పురాణం', body: 'సంజ్ఞ — ఛాయ · యమరాజు, శని జన్మ వృత్తాంతం', tilt: -1.4 },
      { heading: 'బ్రహ్మవైవర్త పురాణం', body: 'కైలాసంలో గణేశుడిపై శని దృష్టి · పార్వతి శాపం', tilt: 1.3 },
      { heading: 'కఠోపనిషత్తు · వాల్మీకి రామాయణం', body: 'నచికేత సంవాదం · దశరథుని సంహార అస్త్రం', tilt: -1.0 },
    ]}
  />
);

/**
 * Scene 04 — Dasharatha vs Shani in Starfield Sky at Rohini Nakshatra
 * (used for preview_dasharatha_sky.png).
 */
export const Scene04DasharathaSky: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const ascent = interpolate(frame, [0, dur], [55, -28], { extrapolateRight: 'clamp' });
  const drawProg = interpolate(frame, [0, 32], [0.5, 1], { extrapolateRight: 'clamp' });
  const glanceUp = interpolate(frame, [0, 24], [0.45, 1], { extrapolateRight: 'clamp' });

  return (
    <BaseBackdrop frame={frame} panX={-frame * 1.4} variant="cosmos" showGround={false} starCount={44}>
      {/* Blazing sun with radial ray spikes receding at lower-left */}
      <g transform={`translate(190, ${885 + frame * 0.6})`}>
        <circle cx={0} cy={0} r={340} fill="url(#haloSurya)" opacity={0.86} />
        <g transform={`rotate(${frame * 0.2})`} opacity={0.55}>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line key={deg} x1={120} y1={0} x2={deg % 60 === 0 ? 220 : 175} y2={0} stroke={PALETTE.glowCream} strokeWidth={deg % 60 === 0 ? 3.5 : 2} strokeLinecap="round" transform={`rotate(${deg})`} />
          ))}
        </g>
        <circle cx={0} cy={0} r={108} fill="url(#suryaBodyGrad)" />
        <circle cx={0} cy={0} r={148} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.6} strokeDasharray="10 12" opacity={0.58} />
      </g>

      {/* Curved golden orbital arc sweeping from sun to Rohini */}
      <path d="M 180 860 Q 820 340 1620 265" fill="none" stroke={PALETTE.celestialGold} strokeWidth={2.2} strokeDasharray="8 14" opacity={0.34} />

      {/* Rohini Nakshatra constellation (glowing amber Aldebaran) */}
      <RohiniConstellation x={1650} y={248} scale={1.32} frame={frame} />
      <text x={1650} y={142} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={32} fontWeight={700} opacity={0.9}>
        రోహిణి నక్షత్రం
      </text>

      {/* Towering Shani Dev blocking the celestial path of Rohini */}
      <ShaniDevRig x={1440} y={565} scale={1.32} frame={frame} facing={-1} glanceUp={glanceUp} />
      <CrowRig x={1675} y={405} scale={1.15} frame={frame} flying facing={-1} />

      {/* King Dasharatha in his golden sky chariot ascending past the sun */}
      <DasharathaChariotRig x={560} y={590 + ascent} scale={1.26} frame={frame} drawProgress={drawProg} />

      {/* Curved dotted energy arc from the blazing Samhara Astra straight toward Shani */}
      <DottedEnergyArc d="M 800 470 Q 1080 355 1358 450" frame={frame} color={PALETTE.glowCream} dotCount={24} />

      {/* Clean subtle top legend (shifted slightly left so Rohini label breathes cleanly) */}
      <text x={780} y={96} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={40} fontWeight={700} opacity={0.9}>
        దశరథుని సంహార అస్త్రం — రోహిణి పథంలో శని
      </text>
      <DustParticles frame={frame} count={25} seed={404} color="#c5d9ff" opacity={0.78} />
    </BaseBackdrop>
  );
};

/** Scene 05 — Surya Dev & Samjna (light too intense to bear). */
export const Scene05SuryaSamjna: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const pulse = 0.96 + 0.08 * Math.sin(frame * 0.1);
  const fade = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <g opacity={fade}>
      <BaseBackdrop frame={frame} panX={interpolate(frame, [0, dur], [0, -35])} variant="dawn" groundY={815}>
        <SuryaDevRig x={620} y={590} scale={1.55} frame={frame} intensity={pulse} />
        <SamjnaAndChhayaRig x={1320} y={625} scale={1.25} frame={frame} variant="samjna" facing={-1} eyesClosed />
        <DottedEnergyArc d="M 780 410 Q 1030 350 1230 430" frame={frame} color={PALETTE.glowCream} dotCount={18} />
        <text x={960} y={110} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
          సూర్యుని తేజస్సు — సంజ్ఞ యొక్క తపస్సు
        </text>
        <DustParticles frame={frame} count={22} seed={55} opacity={0.72} />
      </BaseBackdrop>
    </g>
  );
};

/** Scene 06 — Light & Shadow: Samjna creates Chhaya & departs as a mare. */
export const Scene06ChhayaCreation: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const split = interpolate(frame, [0, dur * 0.45], [0, 1], { extrapolateRight: 'clamp' });
  const mareX = interpolate(frame, [dur * 0.4, dur], [1160, 1690], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} panX={-frame * 0.25} variant="night" groundY={815} starCount={22}>
      {/* Golden-to-Indigo ambient transition */}
      <circle cx={600} cy={520} r={520} fill="url(#haloGold)" opacity={0.44} />
      <circle cx={1080} cy={520} r={460} fill="url(#haloChhaya)" opacity={0.58 * split} />

      <SamjnaAndChhayaRig x={620} y={625} scale={1.28} frame={frame} variant="samjna" />
      <SamjnaAndChhayaRig x={620 + split * 320} y={625} scale={1.26} frame={frame} variant="chhaya" facing={1} />
      <DottedEnergyArc d={`M 680 490 Q 820 420 ${680 + split * 280} 490`} frame={frame} progress={split} color="#8d84b8" dotCount={14} />

      {frame > dur * 0.35 && (
        <MareSilhouette x={mareX} y={700} scale={1.25} frame={frame} />
      )}

      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        వెలుగు నుండి పుట్టిన నీడ — ఛాయ
      </text>
      <DustParticles frame={frame} count={20} seed={66} opacity={0.66} />
    </BaseBackdrop>
  );
};

/** Scene 07 — Chhaya's Children (Savarni, Shani, Tapti, Vishti) & Surya's scorched feet. */
export const Scene07ChhayaChildren: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const scorch = interpolate(frame, [dur * 0.48, dur * 0.72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={815}>
      <SuryaDevRig x={460} y={590} scale={1.38} frame={frame} />
      {/* Scorched solar glow pulse at Surya's feet */}
      <ellipse cx={460} cy={795} rx={120 + scorch * 50} ry={28 + scorch * 14} fill="url(#haloYama)" opacity={scorch * 0.85} />

      <SamjnaAndChhayaRig x={1420} y={625} scale={1.2} frame={frame} variant="chhaya" facing={-1} />
      <ShaniDevRig x={1060} y={668} scale={0.9} frame={frame} facing={-1} glanceUp={0.25 + scorch * 0.55} />

      {/* Sibling flat-vector silhouettes beside Chhaya */}
      {[1240, 1595, 1705].map((sx, i) => (
        <g key={i} transform={`translate(${sx}, 700) scale(0.75)`} opacity={0.78}>
          <ellipse cx={0} cy={-40} rx={42} ry={58} fill="url(#haloChhaya)" />
          <path d="M -22 6 L -34 110 L 34 110 L 22 6 Z" fill="#3a325c" />
          <ellipse cx={0} cy={-26} rx={18} ry={22} fill="#5e5487" />
        </g>
      ))}

      {scorch > 0.1 && (
        <DottedEnergyArc d="M 985 520 Q 740 620 515 775" frame={frame} progress={scorch} color="#7ca8ff" dotCount={20} />
      )}
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        సావర్ణి · శని · తప్తి · విష్టి
      </text>
      <DustParticles frame={frame} count={20} seed={77} opacity={0.65} />
    </BaseBackdrop>
  );
};

/**
 * Scene 08 — THE FOOT THAT NEVER FELL (Hard Micro-Silence + Visual Flash at 72.8s–73.7s).
 * Scene spans 66.70s..78.40s -> local freeze is frame 146..168!
 */
export const Scene08FootNeverFell: React.FC<{ frame: number; dur: number }> = ({ frame }) => {
  const isFrozen = frame >= 146 && frame <= 168;
  const footAngle = interpolate(frame, [60, 145], [0, 74], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const flashOp = frame >= 146 && frame <= 151 ? interpolate(frame, [146, 151], [0.75, 0], { extrapolateRight: 'clamp' }) : 0;
  const glideX = isFrozen ? interpolate(frame, [146, 168], [0, -16]) : 0;

  return (
    <g transform={`translate(${glideX}, 0)`}>
      <BaseBackdrop frame={isFrozen ? 146 : frame} variant="yama" groundY={815} starCount={20}>
        <circle cx={720} cy={560} r={420} fill="url(#haloYama)" opacity={0.48} />
        <circle cx={1250} cy={580} r={400} fill="url(#haloChhaya)" opacity={0.62} />

        {/* Child Yama raising his foot — frozen in mid-air during micro-silence! */}
        <YamarajaRig
          x={740}
          y={640}
          scale={1.48}
          frame={isFrozen ? 146 : frame}
          child
          raisedFootDeg={footAngle}
          showCrown={false}
          showWeapons={false}
          frozen={isFrozen}
        />

        {/* Shadow mother Chhaya stepping back in shock/curse */}
        <SamjnaAndChhayaRig x={1250} y={625} scale={1.25} frame={isFrozen ? 146 : frame} variant="chhaya" facing={-1} frozen={isFrozen} />

        {/* Dramatic layered freeze shockwave rings */}
        {isFrozen && (
          <g transform="translate(880, 620)">
            <circle cx={0} cy={0} r={140} fill="none" stroke={PALETTE.sunWhite} strokeWidth={4} opacity={0.75} />
            <circle cx={0} cy={0} r={220} fill="none" stroke="#8db4ff" strokeWidth={2.5} strokeDasharray="10 10" opacity={0.55} />
          </g>
        )}

        <text x={960} y={118} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
          ఎత్తిన పాదం — ఆగిన క్షణం
        </text>
        <DustParticles frame={isFrozen ? 146 : frame} count={20} seed={88} frozen={isFrozen} opacity={0.68} />
      </BaseBackdrop>

      {/* Brief crisp visual flash overlay (pure rect opacity, zero blur!) */}
      {flashOp > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#e8f0ff" opacity={flashOp} />}
    </g>
  );
};

/** Scene 09 — Surya Dev crowns Yamaraja as Dharmaraja. */
export const Scene09CrowningYama: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const glow = interpolate(frame, [0, dur * 0.5], [0.4, 1], { extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={820}>
      <circle cx={960} cy={460} r={540 * glow} fill="url(#haloSurya)" opacity={0.42} />
      <SuryaDevRig x={560} y={560} scale={1.38} frame={frame} />
      <YamarajaRig x={1280} y={625} scale={1.35} frame={frame} facing={-1} showWeapons showCrown />
      <DottedEnergyArc d="M 690 360 Q 980 280 1230 370" frame={frame} progress={glow} color={PALETTE.glowCream} dotCount={20} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        ధర్మరాజు — యమలోకానికి అధిపతి
      </text>
      <DustParticles frame={frame} count={22} seed={99} opacity={0.72} />
    </BaseBackdrop>
  );
};
