import React from 'react';
import { FONT_INDIC, PALETTE } from './theme';

/** Clean centered lower-third subtitle bar with word-by-word highlight (zero CSS blur/drop-shadow). */
export const WordHighlightSubtitles: React.FC<{
  text: string;
  progress: number;
  emphasis?: boolean;
  fontFamily?: string;
  bottomPx?: number;
}> = ({ text, progress, emphasis = false, fontFamily = FONT_INDIC, bottomPx = 60 }) => {
  if (!text.trim()) return null;
  const words = text.trim().split(/\s+/);
  const activeCount = Math.min(words.length, Math.max(1, Math.floor(progress * words.length * 1.06)));

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: bottomPx,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 130px',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: emphasis ? 44 : 36,
          fontWeight: 700,
          lineHeight: 1.44,
          textAlign: 'center',
          maxWidth: 1540,
          padding: '14px 36px',
          borderRadius: 16,
          border: emphasis ? '1.5px solid rgba(243,201,105,0.45)' : '1px solid rgba(255,255,255,0.08)',
          background: 'linear-gradient(180deg, rgba(14,17,24,0.68) 0%, rgba(14,17,24,0.88) 100%)',
        }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              color: i < activeCount ? (emphasis ? PALETTE.glowCream : '#ffffff') : PALETTE.mutedSub,
              marginRight: 10,
              display: 'inline-block',
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
};
