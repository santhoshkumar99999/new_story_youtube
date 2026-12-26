import React from 'react';
import { Img, interpolate, staticFile } from 'remotion';
import { DustParticles } from './DustParticles';
import { FONT_INDIC, PALETTE, SharedSvgDefs } from './theme';

export type CameraMove = 'zoom_in' | 'zoom_out' | 'pan_right' | 'pan_left' | 'drift_up';

/**
 * Layered 2D illustrated scene renderer:
 *  - High-res Amar Chitra Katha 16:9 plate with smooth Ken Burns camera motion
 *  - Soft radial divine light / lamp glow pulse (zero SVG filters/blur)
 *  - Subtle floating golden ember particles (<= 22)
 *  - Clean cross-dissolve fade-in / fade-out
 *  - Optional subtle upper Telugu heading (bottom kept 100% clear of subtitles)
 */
export const IllustratedScene: React.FC<{
  imageFile: string;
  frame: number;
  dur: number;
  camera?: CameraMove;
  heading?: string;
  glowX?: number;
  glowY?: number;
  glowColor?: string;
  showEmbers?: boolean;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}> = ({
  imageFile,
  frame,
  dur,
  camera = 'zoom_in',
  heading,
  glowX = 960,
  glowY = 480,
  glowColor = 'url(#haloGold)',
  showEmbers = true,
  fadeInFrames = 14,
  fadeOutFrames = 14,
}) => {
  const prog = interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [Math.max(fadeInFrames, dur - fadeOutFrames), dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const op = Math.min(fadeIn, fadeOut);

  let scale = 1.04;
  let tx = 0;
  let ty = 0;
  if (camera === 'zoom_in') {
    scale = 1.0 + prog * 0.085;
  } else if (camera === 'zoom_out') {
    scale = 1.095 - prog * 0.08;
  } else if (camera === 'pan_right') {
    scale = 1.08;
    tx = -36 + prog * 72;
  } else if (camera === 'pan_left') {
    scale = 1.08;
    tx = 36 - prog * 72;
  } else if (camera === 'drift_up') {
    scale = 1.07 + prog * 0.03;
    ty = 24 - prog * 48;
  }

  const pulse = 0.16 + 0.07 * Math.sin(frame * 0.08);
  const rayRot = frame * 0.1;

  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, overflow: 'hidden', backgroundColor: '#0c0f17' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: op,
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile(`illustrations/${imageFile}`)}
          style={{ width: 1920, height: 1080, objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layered atmospheric SVG overlay (ZERO <filter>, ZERO blur, ZERO strokeDasharray) */}
      <svg
        viewBox="0 0 1920 1080"
        width="1920"
        height="1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="scHaloGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe7a3" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#f3c969" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0c0f17" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="scHaloBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7ca8ff" stopOpacity="0.54" />
            <stop offset="50%" stopColor="#2d4c96" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0c0f17" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="scVig" cx="50%" cy="50%" r="72%">
            <stop offset="60%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#05070e" stopOpacity="0.54" />
          </radialGradient>
          <linearGradient id="topScrim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#060810" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#060810" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle breathing divine light glow */}
        <circle cx={glowX} cy={glowY} r={540} fill={glowColor === 'blue' ? 'url(#scHaloBlue)' : 'url(#scHaloGold)'} opacity={pulse * op} />

        {/* Subtle warm diagonal sun-ray wash */}
        <g transform={`translate(${glowX}, ${glowY}) rotate(${rayRot})`} opacity={0.055 * op}>
          <polygon points="0,0 -110,-1200 110,-1200" fill={PALETTE.glowCream} />
          <polygon points="0,0 -110,1200 110,1200" fill={PALETTE.glowCream} />
        </g>

        {showEmbers && <DustParticles frame={frame} count={18} seed={imageFile.length * 37 + 19} opacity={0.55 * op} />}

        {/* Smooth edge vignette */}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#scVig)" />

        {/* Subtle top Telugu chapter title only (bottom stays 100% clear) */}
        {heading && (
          <g opacity={op}>
            <rect x={0} y={0} width={1920} height={110} fill="url(#topScrim)" />
            <text
              x={960}
              y={58}
              textAnchor="middle"
              fill={PALETTE.glowCream}
              fontFamily={FONT_INDIC}
              fontSize={34}
              fontWeight={700}
            >
              {heading}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/** Temporary clean dark placeholder for the 13 scenes awaiting built-in image-gen quota reset. */
export const PendingPlaceholderScene: React.FC<{
  sceneId: number;
  title: string;
  label: string;
  frame: number;
  dur: number;
}> = ({ sceneId, title, label, frame, dur }) => {
  const isFreeze = sceneId === 9 && frame >= 146 && frame <= 168;
  const flashOp = sceneId === 9 && frame >= 146 && frame <= 152 ? interpolate(frame, [146, 152], [0.55, 0], { extrapolateRight: 'clamp' }) : 0;
  const op = Math.min(
    interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(frame, [Math.max(12, dur - 12), dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: '#0e1118' }}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
        <rect x={0} y={0} width={1920} height={1080} fill="#0e1118" />
        <g opacity={op}>
          <rect x={110} y={96} width={1700} height={888} rx={22} fill="#141926" stroke={PALETTE.celestialGold} strokeWidth={2} opacity={0.85} />
          <text x={960} y={405} textAnchor="middle" fill={PALETTE.celestialGold} fontFamily="sans-serif" fontSize={34} fontWeight={700} letterSpacing={3}>
            {`SCENE ${String(sceneId).padStart(2, '0')}  ·  PENDING 2D ILLUSTRATION PLATE`}
          </text>
          <text x={960} y={505} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={48} fontWeight={700}>
            {label}
          </text>
          <text x={960} y={585} textAnchor="middle" fill={PALETTE.mutedSub} fontFamily="sans-serif" fontSize={28}>
            {title}
          </text>
          <text x={960} y={665} textAnchor="middle" fill="#8292b0" fontFamily="sans-serif" fontSize={22}>
            {isFreeze ? 'FREEZE BEAT (72.8s–73.7s) · ' : ''}
            Awaiting built-in image-generator quota reset — see pending_scenes_prompts.json
          </text>
          <DustParticles frame={isFreeze ? 146 : frame} count={14} seed={sceneId * 13} opacity={0.45} frozen={isFreeze} />
        </g>
        {flashOp > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#e8f0ff" opacity={flashOp} />}
      </svg>
    </div>
  );
};

/** Clean 6-second Telugu closing card rendered over the graded scene_24_bg.jpg twilight plate. */
export const IllustratedClosingCard: React.FC<{
  frame: number;
  dur: number;
}> = ({ frame, dur }) => {
  const scale = interpolate(frame, [0, dur], [1.0, 1.045]);
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [Math.max(20, dur - 24), dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const op = Math.min(fadeIn, fadeOut);
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, overflow: 'hidden', backgroundColor: '#090c14' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <Img src={staticFile('illustrations/scene_24_bg.jpg')} style={{ width: 1920, height: 1080, objectFit: 'cover' }} />
      </div>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ position: 'absolute', inset: 0 }} xmlns="http://www.w3.org/2000/svg">
        <SharedSvgDefs />
        <g opacity={op}>
          <rect x={54} y={54} width={1812} height={972} rx={24} fill="none" stroke={PALETTE.celestialGold} strokeWidth={2.6} opacity={0.62} />
          <rect x={72} y={72} width={1776} height={936} rx={18} fill="none" stroke={PALETTE.glowCream} strokeWidth={1.1} opacity={0.32} />

          <text x={960} y={355} textAnchor="middle" fill={PALETTE.glowCream} fontFamily={FONT_INDIC} fontSize={68} fontWeight={800}>
            శని దేవుడు మరియు యమరాజు
          </text>
          <line x1={610} y1={402} x2={1310} y2={402} stroke={PALETTE.celestialGold} strokeWidth={2.2} opacity={0.7} />

          <text x={960} y={525} textAnchor="middle" fill={PALETTE.whiteSoft} fontFamily={FONT_INDIC} fontSize={46} fontWeight={700}>
            మీ దృష్టిలో శని — శిక్షకుడా? లేక గురువా?
          </text>

          <text x={960} y={615} textAnchor="middle" fill={PALETTE.celestialGold} fontFamily={FONT_INDIC} fontSize={30} opacity={0.92}>
            మీ అభిప్రాయాన్ని కామెంట్స్‌లో తెలియజేయండి
          </text>

          <g transform="translate(960, 742)" opacity={0.85}>
            <path d="M 0 -24 C 14 -10, 14 10, 0 24 C -14 10, -14 -10, 0 -24 Z" fill={PALETTE.celestialGold} />
            <path d="M -26 4 C -14 -8, -4 0, -2 18 C -16 18, -26 12, -26 4 Z" fill={PALETTE.glowCream} opacity={0.78} />
            <path d="M 26 4 C 14 -8, 4 0, 2 18 C 16 18, 26 12, 26 4 Z" fill={PALETTE.glowCream} opacity={0.78} />
          </g>

          <DustParticles frame={frame} count={20} seed={240} opacity={0.65} />
        </g>
      </svg>
    </div>
  );
};
