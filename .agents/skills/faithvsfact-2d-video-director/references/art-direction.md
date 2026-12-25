# FaithvsFact Flat-Vector Art Direction & Typography Guide

Lock every scene and SVG character rig to these exact visual and performance rules.

## 1. Core Look (Zero Black Outlines)
- Build every character, prop, and architectural element from clean layered **flat geometric vector paths** (`<path>`, `<rect>`, `<ellipse>`, `<polygon>`).
- **NO black outlines (`stroke="none"`).** Separate silhouettes from moody backgrounds using:
  1. Strong figure-ground value contrast (bright golden/amber subjects against slate-indigo dusk/night).
  2. Internal `<linearGradient>` shading across torsos, folds, and architecture.
  3. A **thin luminous golden or cool-white rim-light edge** (`stroke="#ffe7a3"` or `"#b3d9f7"`, `opacity: 0.45–0.75`) plus a soft `<radialGradient>` back-glow ellipse behind heroes.

## 2. Signature Dusk/Night Palette
| Role | Hex | Usage |
| --- | --- | --- |
| Deep Night | `#0e1118` | Upper sky, vignette corners, subtitle box backing |
| Slate Indigo | `#181d29` | Atmospheric dusk/night sky & cool contrast panels |
| Slate Mid | `#242c3e` | Distant hills, clouds, cool shadow silhouettes |
| Burnt Amber | `#6e3c1e` | Horizon glow, warm temple stone walls, shelves |
| Warm Amber | `#9c5928` | Mid-ground pillars, architectural trim |
| Celestial Gold | `#f3c969` | Crowns, jewelry, sacred geometry, rim highlights, accents |
| Glow Cream | `#ffe7a3` | Flame cores, bright rim edges, emphasis subtitle text |
| Dark Earth | `#261b16` | Foreground ground plane, hut base, wooden desks |
| Soft Parchment | `#e8d5ab` | Floating scrolls / palm-leaf manuscripts (`తాళపత్రాలు`) |
| Muted Subtitle | `#9aa2b2` | Unspoken words in word-by-word subtitle highlight |

*(Customize character skin/costume hexes per story while keeping the atmospheric slate-indigo + burnt-amber + celestial-gold world intact.)*

## 3. Strict Performance Rules (No SVG Filters / No Blur)
Headless Chromium renders software SVG filters **5x–15x slower** per frame. To keep 16-scene GitHub Actions matrix renders fast and deterministic:
- **FORBIDDEN:** `<filter>`, `<feGaussianBlur>`, `<feDropShadow>`, CSS `filter: blur(...)`, CSS `drop-shadow(...)`, `backdrop-filter`.
- **REQUIRED REPLACEMENTS:**
  - **Halos / auras:** `<circle fill="url(#haloGold)" />` using a `<radialGradient>` fading cleanly to `stopOpacity="0"`.
  - **Glow beams / dividers:** Stack 2–3 strokes (`width=18, opacity=0.14` → `width=9, opacity=0.34` → `width=4, opacity=0.95`).
  - **Rim lighting:** Soft `<ellipse fill="url(#rimGlow)" />` behind the character + crisp 2px rim accent stroke along the lit edge.
  - **Particles:** Keep animated floating dust **`<= 25` per scene** and falling petals **`<= 25` per scene**. Always use a deterministic seeded PRNG (`mulberry32`) memoized via `useMemo()`.

## 4. Signature Motion Language
- **Curved Dotted Energy Arcs (`DottedEnergyArc`):** Animated `strokeDasharray` dots arcing between characters, flashbacks, or heavenward offerings.
- **Sacred-Geometry Halos:** Thin concentric circles and dashed rings rotating slowly (`0.2–0.3 deg/frame`).
- **Diagonal Split-Screens:** Crisp tilted `<clipPath>` polygons (`~10°–14°` slant) divided by a glowing golden layered line for confrontations or metaphors (e.g., greed vs. devotion).
- **Parallax Environments:** Translate far hills (`0.18x`), mid hills (`0.35x`), architecture (`0.45x–0.55x`), and foreground props (`0.65x–1.0x`) for instant 2.5D depth.
- **Flickering Oil Lamps:** Layer a radial glow circle, outer translucent flame, inner amber flame, and bright cream core modulated by dual sine waves.
- **Hard-Freeze Moment:** On dramatic shock cues, freeze `t = 0` on characters, petals, and dust simultaneously with a brief cool indigo tint + gentle horizontal camera glide.

## 5. Subtitles & Indic / Multilingual Typography
- **Font Stack (Linux CI + Windows Local):**
  ```css
  "Noto Serif Telugu", "Noto Sans Telugu", "Lohit Telugu", "Nirmala UI", serif
  ```
  Swap/extend for Hindi (`"Noto Sans Devanagari"`), Tamil (`"Noto Sans Tamil"`), or English (`"Cinzel", "Georgia", serif`). In Linux CI, install `fonts-noto-core` and `fonts-lohit-telu` (plus `fc-cache -fv`) so OpenType/HarfBuzz conjuncts shape cleanly offline.
- **Subtitle Placement:** Centered lower-third safe zone (`bottom: 60px` on `1920x1080`, `bottom: 220px` on `1080x1920` Shorts), word-by-word highlight transitioning from muted gray (`#9aa2b2`) to crisp white (`#ffffff`) or glow cream (`#ffe7a3`) on emphasis beats. Keep character feet/props cleared above `y ≈ 860` on `1080p`.
- **No Unwanted Watermarks:** Keep all generated artwork/SVG clean; never embed third-party channel names when stripped by the user.
