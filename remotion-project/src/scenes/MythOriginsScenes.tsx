import React from 'react';
import { interpolate } from 'remotion';
import { BaseBackdrop } from '../components/BaseBackdrop';
import { DustParticles } from '../components/DustParticles';
import { SmoothEnergyBeam } from '../components/SmoothEnergyBeam';
import { FONT_INDIC, PALETTE } from '../components/theme';
import { SuryaDevRig } from '../rigs/SuryaDevRig';
import { SamjnaAndChhayaRig, MareSilhouette } from '../rigs/SamjnaAndChhayaRig';
import { YamarajaRig } from '../rigs/YamarajaRig';
import { ShaniDevRig } from '../rigs/ShaniDevRig';
import { ParvatiAndGaneshaRig } from '../rigs/SupportingRigs';

/** Scene 04 (21.78–27.35s): Shani keeps head bowed low; brief glimpse of the child's fate. */
export const Scene04ShaniLoweredGaze: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const hint = interpolate(frame, [dur * 0.45, dur * 0.65, dur * 0.9], [0, 0.72, 0.2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glance = interpolate(frame, [dur * 0.48, dur * 0.68], [0, 0.55], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="shani" groundY={815} starCount={24}>
      <g opacity={hint}>
        <ParvatiAndGaneshaRig x={540} y={615} scale={1.1} frame={frame} ganeshaHeadDetached={frame > dur * 0.66} />
      </g>
      <ShaniDevRig x={1220} y={625} scale={1.38} frame={frame} facing={-1} glanceUp={glance} showCrow />
      <SmoothEnergyBeam d="M 1185 430 Q 860 320 538 552" progress={hint * 0.7} color={PALETTE.glowCream} coreWidth={2.8} />
      <text x={960} y={115} textAnchor="middle" fill="#c7dbff" fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        శనిదేవుడు ఎప్పుడూ పైకి చూడరు
      </text>
      <DustParticles frame={frame} count={18} seed={41} color="#8fb4ff" opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 05 (27.35–34.31s): Yama stands in solemn respect beside Puranic palm-leaf scrolls. */
export const Scene05YamaStoodScrolls: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const rise = interpolate(frame, [0, 32], [38, 0], { extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={820} starCount={20}>
      <circle cx={560} cy={520} r={420} fill="url(#haloYama)" opacity={0.44} />
      <YamarajaRig x={560} y={625 + rise} scale={1.32} frame={frame} showWeapons />
      {/* 3 clean floating palm-leaf scroll plates on the right (no dots!) */}
      {[
        { title: 'మార్కండేయ పురాణం', sub: 'సంజ్ఞ — ఛాయ వృత్తాంతం', y: 310, d: 10 },
        { title: 'బ్రహ్మవైవర్త పురాణం', sub: 'కైలాసంలో శని దృష్టి', y: 495, d: 28 },
        { title: 'కఠోపనిషత్తు · మహాభారతం', sub: 'నచికేతుడు · సావిత్రి', y: 680, d: 46 },
      ].map((it, i) => {
        const op = interpolate(frame, [it.d, it.d + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const slideX = (1 - op) * 60;
        return (
          <g key={i} transform={`translate(${1290 + slideX}, ${it.y})`} opacity={op}>
            <rect x={-370} y={-68} width={740} height={136} rx={12} fill="url(#palmLeafGrad)" />
            <rect x={-388} y={-72} width={18} height={144} rx={9} fill="#6d4323" />
            <rect x={370} y={-72} width={18} height={144} rx={9} fill="#6d4323" />
            <text x={0} y={-8} textAnchor="middle" fill="#3d2410" fontFamily={FONT_INDIC} fontSize={36} fontWeight={700}>
              {it.title}
            </text>
            <text x={0} y={36} textAnchor="middle" fill="#5d3818" fontFamily={FONT_INDIC} fontSize={24} fontWeight={600}>
              {it.sub}
            </text>
          </g>
        );
      })}
      <text x={960} y={110} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700} opacity={interpolate(frame, [0, dur * 0.25], [0, 1], { extrapolateRight: 'clamp' })}>
        వివిధ గ్రంథాలలో భిన్న కథనాలు
      </text>
      <DustParticles frame={frame} count={18} seed={51} opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 06 (34.31–47.09s): Surya's glare → Samjna closes eyes → Manu, Yama, Yami appear one by one. */
export const Scene06SuryaSamjnaChildren: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const glare = interpolate(frame, [0, dur * 0.35], [0.88, 1.18], { extrapolateRight: 'clamp' });
  const c1 = interpolate(frame, [dur * 0.56, dur * 0.66], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const c2 = interpolate(frame, [dur * 0.68, dur * 0.78], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const c3 = interpolate(frame, [dur * 0.78, dur * 0.88], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={815}>
      <SuryaDevRig x={540} y={590} scale={1.48} frame={frame} intensity={glare} />
      <SamjnaAndChhayaRig x={1340} y={625} scale={1.26} frame={frame} variant="samjna" facing={-1} eyesClosed />
      <SmoothEnergyBeam d="M 730 415 L 1220 435" progress={0.65} color={PALETTE.glowCream} coreWidth={3} opacity={0.65} />

      {/* Three light-born children appear sequentially as narrator names them */}
      {[
        { name: 'మనువు', x: 850, op: c1, col: '#f3c969' },
        { name: 'యముడు', x: 990, op: c2, col: '#e08b46' },
        { name: 'యమి', x: 1130, op: c3, col: '#b3dbff' },
      ].map((ch, i) => (
        <g key={i} transform={`translate(${ch.x}, 700)`} opacity={ch.op}>
          <ellipse cx={0} cy={-38} rx={44} ry={66} fill="url(#haloGold)" opacity={0.55} />
          <path d="M -20 6 L -32 108 L 32 108 L 20 6 Z" fill={ch.col} opacity={0.9} />
          <ellipse cx={0} cy={-26} rx={18} ry={22} fill={PALETTE.samjnaIvory} />
          <text x={0} y={138} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={26} fontWeight={700}>
            {ch.name}
          </text>
        </g>
      ))}
      <text x={960} y={110} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        సూర్యుని తేజస్సు — సంజ్ఞ యొక్క భయం
      </text>
      <DustParticles frame={frame} count={20} seed={61} opacity={0.68} />
    </BaseBackdrop>
  );
};

/** Scene 07 (47.09–58.12s): Samjna peels off her shadow Chhaya, then gallops away as a mare! */
export const Scene07ChhayaAndMare: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const split = interpolate(frame, [0, dur * 0.42], [0, 1], { extrapolateRight: 'clamp' });
  const fadeSamjna = interpolate(frame, [dur * 0.5, dur * 0.7], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mareX = interpolate(frame, [dur * 0.52, dur], [760, 1680], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="night" groundY={815} starCount={22}>
      <circle cx={600} cy={520} r={460} fill="url(#haloGold)" opacity={0.44 * fadeSamjna} />
      <circle cx={1020} cy={520} r={460} fill="url(#haloChhaya)" opacity={0.6 * split} />

      <g opacity={fadeSamjna}>
        <SamjnaAndChhayaRig x={620} y={625} scale={1.26} frame={frame} variant="samjna" />
      </g>
      <SamjnaAndChhayaRig x={620 + split * 380} y={625} scale={1.26} frame={frame} variant="chhaya" facing={-1} />
      {frame > dur * 0.48 && <MareSilhouette x={mareX} y={705} scale={1.28} frame={frame} />}

      <text x={960} y={112} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        నీడ నుండి పుట్టిన ఛాయ — తపస్సుకి పయనం
      </text>
      <DustParticles frame={frame} count={18} seed={71} opacity={0.64} />
    </BaseBackdrop>
  );
};

/** Scene 08 (58.12–66.71s): Chhaya's 4 children appear sequentially, newborn Shani scorches Surya's feet! */
export const Scene08ChhayaChildren: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const s1 = interpolate(frame, [dur * 0.08, dur * 0.18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s2 = interpolate(frame, [dur * 0.18, dur * 0.28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s3 = interpolate(frame, [dur * 0.28, dur * 0.38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s4 = interpolate(frame, [dur * 0.38, dur * 0.48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scorch = interpolate(frame, [dur * 0.56, dur * 0.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={815}>
      <SuryaDevRig x={430} y={590} scale={1.36} frame={frame} />
      {/* Scorched solar fire glow at Surya's feet */}
      <ellipse cx={430} cy={795} rx={125 + scorch * 55} ry={30 + scorch * 14} fill="url(#haloYama)" opacity={scorch * 0.92} />

      <SamjnaAndChhayaRig x={1560} y={625} scale={1.18} frame={frame} variant="chhaya" facing={-1} />

      {/* Named shadow children appearing one by one */}
      <g transform="translate(1200, 700)" opacity={s1}>
        <path d="M -20 6 L -32 106 L 32 106 L 20 6 Z" fill="#463e66" />
        <ellipse cx={0} cy={-26} rx={18} ry={22} fill="#6d6491" />
        <text x={0} y={136} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={24} fontWeight={700}>సావర్ణి</text>
      </g>
      <g opacity={s2}>
        <ShaniDevRig x={960} y={668} scale={0.92} frame={frame} facing={-1} glanceUp={0.1} />
        <text x={960} y={838} textAnchor="middle" fill="#b8d1ff" fontFamily={FONT_INDIC} fontSize={26} fontWeight={700}>శని</text>
      </g>
      <g transform="translate(1335, 700)" opacity={s3}>
        <path d="M -20 6 L -32 106 L 32 106 L 20 6 Z" fill="#5d4d7c" />
        <ellipse cx={0} cy={-26} rx={18} ry={22} fill="#7e6da3" />
        <text x={0} y={136} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={24} fontWeight={700}>తప్తి</text>
      </g>
      <g transform="translate(1445, 700)" opacity={s4}>
        <path d="M -20 6 L -32 106 L 32 106 L 20 6 Z" fill="#2e2747" />
        <ellipse cx={0} cy={-26} rx={18} ry={22} fill="#504570" />
        <text x={0} y={136} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={24} fontWeight={700}>విష్టి</text>
      </g>

      <SmoothEnergyBeam d="M 920 530 Q 700 660 475 782" progress={scorch} color="#7ca8ff" coreWidth={3} />
      <text x={960} y={110} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={42} fontWeight={700}>
        సావర్ణి · శని · తప్తి · విష్టి
      </text>
      <DustParticles frame={frame} count={18} seed={81} opacity={0.62} />
    </BaseBackdrop>
  );
};

/** Scene 09 (66.71–78.38s): THE FOOT THAT NEVER FELL — hard silence 72.8–73.7s (frames 146..168). */
export const Scene09FootNeverFell: React.FC<{ frame: number; dur: number }> = ({ frame }) => {
  const isFrozen = frame >= 146 && frame <= 168;
  const footAngle = interpolate(frame, [72, 145], [0, 76], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const flashOp = frame >= 146 && frame <= 152 ? interpolate(frame, [146, 152], [0.75, 0], { extrapolateRight: 'clamp' }) : 0;
  const approachX = interpolate(frame, [0, 145], [640, 760], { extrapolateRight: 'clamp' });
  return (
    <g>
      <BaseBackdrop frame={isFrozen ? 146 : frame} variant="yama" groundY={815} starCount={20}>
        <circle cx={750} cy={560} r={420} fill="url(#haloYama)" opacity={0.48} />
        <circle cx={1260} cy={580} r={400} fill="url(#haloChhaya)" opacity={0.62} />
        <YamarajaRig x={approachX} y={640} scale={1.48} frame={isFrozen ? 146 : frame} child raisedFootDeg={footAngle} showCrown={false} showWeapons={false} frozen={isFrozen} />
        <SamjnaAndChhayaRig x={1260} y={625} scale={1.25} frame={isFrozen ? 146 : frame} variant="chhaya" facing={-1} frozen={isFrozen} />
        {isFrozen && (
          <g transform="translate(880, 620)">
            <circle cx={0} cy={0} r={145} fill="none" stroke={PALETTE.sunWhite} strokeWidth={3.5} opacity={0.72} />
            <circle cx={0} cy={0} r={220} fill="none" stroke="#8db4ff" strokeWidth={2} opacity={0.45} />
          </g>
        )}
        <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
          ఎత్తిన పాదం — ఆగిన క్షణం
        </text>
        <DustParticles frame={isFrozen ? 146 : frame} count={18} seed={91} frozen={isFrozen} opacity={0.64} />
      </BaseBackdrop>
      {flashOp > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#e8f0ff" opacity={flashOp} />}
    </g>
  );
};

/** Scene 10 (78.38–84.54s): Surya crowns Yama as Dharmaraja. */
export const Scene10CrowningYama: React.FC<{ frame: number; dur: number }> = ({ frame, dur }) => {
  const glow = interpolate(frame, [0, dur * 0.6], [0.4, 1], { extrapolateRight: 'clamp' });
  return (
    <BaseBackdrop frame={frame} variant="dawn" groundY={820}>
      <circle cx={960} cy={460} r={540 * glow} fill="url(#haloSurya)" opacity={0.42} />
      <SuryaDevRig x={560} y={565} scale={1.38} frame={frame} />
      <YamarajaRig x={1280} y={625} scale={1.36} frame={frame} facing={-1} showWeapons showCrown />
      <SmoothEnergyBeam d="M 730 375 Q 980 280 1230 390" progress={glow} color={PALETTE.glowCream} coreWidth={3.4} />
      <text x={960} y={115} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={44} fontWeight={700}>
        ధర్మరాజు — యమలోకానికి అధిపతి
      </text>
      <DustParticles frame={frame} count={20} seed={101} opacity={0.68} />
    </BaseBackdrop>
  );
};
