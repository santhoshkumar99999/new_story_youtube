import React from 'react';

export const PALETTE = {
  deepNight: '#0c0f17',
  cosmosBlack: '#060812',
  slateIndigo: '#181d29',
  slateMid: '#242c3e',
  cobaltDeep: '#132042',
  cobaltGlow: '#3b67b8',
  indigoAura: '#2d3f7a',
  burntAmber: '#6e3c1e',
  warmAmber: '#9c5928',
  crimsonDeep: '#5b1a1c',
  crimsonWarm: '#a63426',
  crimsonGlow: '#d95b38',
  celestialGold: '#f3c969',
  goldDeep: '#c88b2e',
  glowCream: '#ffe7a3',
  sunWhite: '#fff8db',
  darkEarth: '#221712',
  woodShelf: '#21150f',
  woodTrim: '#3d261a',
  palmLeaf: '#e8d5ab',
  palmLeafEdge: '#bda26f',
  whiteSoft: '#f7f3e8',
  mutedSub: '#9aa2b2',
  // Character tones
  yamaSkinDark: '#122624',
  yamaSkinMid: '#1f423c',
  yamaSkinLit: '#35665c',
  shaniSkinDark: '#121829',
  shaniSkinMid: '#1e2845',
  shaniSkinLit: '#384c82',
  suryaGoldDark: '#b86814',
  suryaGoldMid: '#e8a229',
  suryaGoldLit: '#ffdf75',
  samjnaIvory: '#f6e7c4',
  samjnaShade: '#ccb07d',
  chhayaSlate: '#4a4362',
  chhayaDeep: '#28233a',
  chhayaRim: '#8d84b8',
  parvatiSkin: '#e6c08f',
  parvatiSaree: '#8e2430',
  ganeshaSkin: '#eab98c',
  vishnuBlue: '#2f5d91',
  vishnuBlueLight: '#5a94cc',
  dasharathaSkin: '#c78b56',
  savitriSkin: '#d9a472',
  savitriSaree: '#a83e2b',
  nachiketaSkin: '#d8a675',
  nachiketaDhoti: '#e89d38',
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
    {/* Skies */}
    <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={PALETTE.deepNight} />
      <stop offset="50%" stopColor={PALETTE.slateIndigo} />
      <stop offset="84%" stopColor="#35221a" />
      <stop offset="100%" stopColor={PALETTE.burntAmber} />
    </linearGradient>
    <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#141a2b" />
      <stop offset="46%" stopColor="#2c334a" />
      <stop offset="78%" stopColor="#7c421e" />
      <stop offset="100%" stopColor="#c77d32" />
    </linearGradient>
    <linearGradient id="skyCosmos" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#050711" />
      <stop offset="45%" stopColor="#0e1630" />
      <stop offset="82%" stopColor="#1b264a" />
      <stop offset="100%" stopColor="#2c243d" />
    </linearGradient>
    <linearGradient id="skyKailasa" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0b1020" />
      <stop offset="48%" stopColor="#1b2844" />
      <stop offset="80%" stopColor="#2f4263" />
      <stop offset="100%" stopColor="#4c5c75" />
    </linearGradient>
    <linearGradient id="skyYama" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#130a0c" />
      <stop offset="52%" stopColor="#381518" />
      <stop offset="86%" stopColor="#6e281d" />
      <stop offset="100%" stopColor="#9c4824" />
    </linearGradient>
    <linearGradient id="skyShani" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#060914" />
      <stop offset="48%" stopColor="#0f1833" />
      <stop offset="85%" stopColor="#1c2a54" />
      <stop offset="100%" stopColor="#2a3a6b" />
    </linearGradient>
    <linearGradient id="skyVaitarani" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0e101c" />
      <stop offset="50%" stopColor="#281d2c" />
      <stop offset="82%" stopColor="#522626" />
      <stop offset="100%" stopColor="#7a3b2a" />
    </linearGradient>

    {/* Metals & Materials */}
    <linearGradient id="goldMetal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={PALETTE.glowCream} />
      <stop offset="46%" stopColor={PALETTE.celestialGold} />
      <stop offset="100%" stopColor={PALETTE.goldDeep} />
    </linearGradient>
    <linearGradient id="brassMetal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f0ca72" />
      <stop offset="55%" stopColor="#b87e2d" />
      <stop offset="100%" stopColor="#6e4414" />
    </linearGradient>
    <linearGradient id="palmLeafGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f4e6c3" />
      <stop offset="68%" stopColor={PALETTE.palmLeaf} />
      <stop offset="100%" stopColor={PALETTE.palmLeafEdge} />
    </linearGradient>

    {/* Character Skin / Robe Gradients */}
    <linearGradient id="suryaBodyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={PALETTE.sunWhite} />
      <stop offset="32%" stopColor={PALETTE.suryaGoldLit} />
      <stop offset="72%" stopColor={PALETTE.suryaGoldMid} />
      <stop offset="100%" stopColor={PALETTE.suryaGoldDark} />
    </linearGradient>
    <linearGradient id="samjnaBodyGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#fff8e3" />
      <stop offset="55%" stopColor={PALETTE.samjnaIvory} />
      <stop offset="100%" stopColor={PALETTE.samjnaShade} />
    </linearGradient>
    <linearGradient id="chhayaBodyGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#6d6491" />
      <stop offset="55%" stopColor={PALETTE.chhayaSlate} />
      <stop offset="100%" stopColor={PALETTE.chhayaDeep} />
    </linearGradient>
    <linearGradient id="yamaSkinGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={PALETTE.yamaSkinLit} />
      <stop offset="50%" stopColor={PALETTE.yamaSkinMid} />
      <stop offset="100%" stopColor={PALETTE.yamaSkinDark} />
    </linearGradient>
    <linearGradient id="yamaRobeGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#b83d29" />
      <stop offset="58%" stopColor="#751d1a" />
      <stop offset="100%" stopColor="#3d0f10" />
    </linearGradient>
    <linearGradient id="shaniSkinGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={PALETTE.shaniSkinLit} />
      <stop offset="48%" stopColor={PALETTE.shaniSkinMid} />
      <stop offset="100%" stopColor={PALETTE.shaniSkinDark} />
    </linearGradient>
    <linearGradient id="shaniRobeGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#263869" />
      <stop offset="55%" stopColor="#141e3b" />
      <stop offset="100%" stopColor="#090d1a" />
    </linearGradient>
    <linearGradient id="vishnuSkinGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={PALETTE.vishnuBlueLight} />
      <stop offset="100%" stopColor={PALETTE.vishnuBlue} />
    </linearGradient>
    <linearGradient id="snowRidge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d7e4f5" />
      <stop offset="35%" stopColor="#6c85a8" />
      <stop offset="100%" stopColor="#1f2d47" />
    </linearGradient>
    <linearGradient id="riverVaitarani" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#7d322b" />
      <stop offset="50%" stopColor="#451921" />
      <stop offset="100%" stopColor="#1f0e16" />
    </linearGradient>
    <linearGradient id="riverGodavari" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#58859c" />
      <stop offset="50%" stopColor="#284c66" />
      <stop offset="100%" stopColor="#14293b" />
    </linearGradient>

    {/* Radial Halos & Rim Glows */}
    <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={PALETTE.glowCream} stopOpacity="0.86" />
      <stop offset="30%" stopColor={PALETTE.celestialGold} stopOpacity="0.38" />
      <stop offset="68%" stopColor={PALETTE.warmAmber} stopOpacity="0.12" />
      <stop offset="100%" stopColor={PALETTE.slateIndigo} stopOpacity="0" />
    </radialGradient>
    <radialGradient id="haloSurya" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#fffbe6" stopOpacity="0.95" />
      <stop offset="22%" stopColor="#ffd452" stopOpacity="0.65" />
      <stop offset="52%" stopColor="#d97b1e" stopOpacity="0.22" />
      <stop offset="100%" stopColor="#181d29" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="haloYama" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#f5a25b" stopOpacity="0.72" />
      <stop offset="34%" stopColor={PALETTE.crimsonGlow} stopOpacity="0.36" />
      <stop offset="70%" stopColor={PALETTE.crimsonDeep} stopOpacity="0.12" />
      <stop offset="100%" stopColor="#0e0a0b" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="haloShani" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#7ca8ff" stopOpacity="0.64" />
      <stop offset="36%" stopColor={PALETTE.cobaltGlow} stopOpacity="0.32" />
      <stop offset="70%" stopColor={PALETTE.indigoAura} stopOpacity="0.14" />
      <stop offset="100%" stopColor="#0a0f1f" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="haloChhaya" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#8d84b8" stopOpacity="0.52" />
      <stop offset="48%" stopColor="#433a6b" stopOpacity="0.22" />
      <stop offset="100%" stopColor="#121426" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="haloVishnu" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#e8f6ff" stopOpacity="0.88" />
      <stop offset="34%" stopColor="#6eb4f5" stopOpacity="0.42" />
      <stop offset="68%" stopColor="#f3c969" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#0e1630" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ffe59b" stopOpacity="0.95" />
      <stop offset="28%" stopColor="#f3a63b" stopOpacity="0.46" />
      <stop offset="66%" stopColor="#a04b19" stopOpacity="0.13" />
      <stop offset="100%" stopColor="#181d29" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="atmanGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
      <stop offset="24%" stopColor="#ffe799" stopOpacity="0.78" />
      <stop offset="56%" stopColor="#f3b644" stopOpacity="0.28" />
      <stop offset="100%" stopColor="#181d29" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="vignetteGrad" cx="50%" cy="50%" r="68%">
      <stop offset="52%" stopColor="#000" stopOpacity="0" />
      <stop offset="100%" stopColor="#05070e" stopOpacity="0.65" />
    </radialGradient>
  </defs>
);
