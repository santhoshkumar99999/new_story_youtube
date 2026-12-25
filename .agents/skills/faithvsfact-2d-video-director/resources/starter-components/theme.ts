import React from 'react';

export const PALETTE = {
  deepNight: '#0e1118',
  slateIndigo: '#181d29',
  slateMid: '#242c3e',
  burntAmber: '#6e3c1e',
  warmAmber: '#9c5928',
  celestialGold: '#f3c969',
  goldDeep: '#c88b2e',
  glowCream: '#ffe7a3',
  darkEarth: '#261b16',
  woodShelf: '#21150f',
  woodTrim: '#3d261a',
  palmLeaf: '#e8d5ab',
  palmLeafEdge: '#bda26f',
  whiteSoft: '#f7f3e8',
  mutedSub: '#9aa2b2',
} as const;

export const FONT_INDIC = `"Noto Serif Telugu", "Noto Sans Telugu", "Lohit Telugu", "Nirmala UI", serif`;
export const VIDEO_W = 1920;
export const VIDEO_H = 1080;
export const FPS = 24;

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Shared SVG gradients ONLY — ZERO <filter>, ZERO <feGaussianBlur>, ZERO drop-shadow. */
export const SharedSvgDefs: React.FC = () => (
  <defs>
    <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={PALETTE.deepNight} />
      <stop offset="52%" stopColor={PALETTE.slateIndigo} />
      <stop offset="86%" stopColor="#3c261d" />
      <stop offset="100%" stopColor={PALETTE.burntAmber} />
    </linearGradient>
    <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#141a2b" />
      <stop offset="48%" stopColor="#282f45" />
      <stop offset="78%" stopColor="#6e3c1e" />
      <stop offset="100%" stopColor="#b8732d" />
    </linearGradient>
    <linearGradient id="goldMetal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={PALETTE.glowCream} />
      <stop offset="45%" stopColor={PALETTE.celestialGold} />
      <stop offset="100%" stopColor={PALETTE.goldDeep} />
    </linearGradient>
    <linearGradient id="palmLeafGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f4e6c3" />
      <stop offset="65%" stopColor={PALETTE.palmLeaf} />
      <stop offset="100%" stopColor={PALETTE.palmLeafEdge} />
    </linearGradient>
    <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={PALETTE.glowCream} stopOpacity="0.82" />
      <stop offset="32%" stopColor={PALETTE.celestialGold} stopOpacity="0.34" />
      <stop offset="68%" stopColor={PALETTE.warmAmber} stopOpacity="0.11" />
      <stop offset="100%" stopColor={PALETTE.slateIndigo} stopOpacity="0" />
    </radialGradient>
    <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ffe59b" stopOpacity="0.92" />
      <stop offset="28%" stopColor="#f3a63b" stopOpacity="0.44" />
      <stop offset="66%" stopColor="#a04b19" stopOpacity="0.12" />
      <stop offset="100%" stopColor="#181d29" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="vignetteGrad" cx="50%" cy="50%" r="68%">
      <stop offset="55%" stopColor="#000" stopOpacity="0" />
      <stop offset="100%" stopColor="#06080f" stopOpacity="0.62" />
    </radialGradient>
  </defs>
);
