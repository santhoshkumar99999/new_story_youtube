---
name: faithvsfact-2d-video-director
description: >-
  Builds story-agnostic, minimalist flat-vector geometric 2D rigged animated
  storytelling videos (16:9 or 9:16, 24 FPS) in the FaithvsFact (@faithvsfact-en)
  aesthetic using Remotion (React + SVG), FFmpeg audio mixing, and GitHub Actions
  parallel matrix cloud rendering from any voiceover audio or script.
  Use when the user asks for flat-vector 2D devotional, historical, mythological,
  educational, or explainer videos rendered in Remotion/SVG with synced subtitles.
  Do NOT trigger for live-action video editing, 3D/CGI renders, or static image-only prompts.
---

# FaithvsFact 2D Video Director

End-to-end, **zero-API**, **zero-credit** production pipeline for creating crisp flat-vector geometric 2D rigged animated videos from any voiceover audio or script using **Remotion (React + SVG) + FFmpeg + GitHub Actions parallel matrix rendering**.

## Non-Negotiable Rules
1. **Zero Paid / Rate-Limited APIs:** Build **100% locally in code** using Remotion + articulated React SVG components. **Never** call Nano Banana, Higgsfield, Veo, or any external image-generation API, and **never** fall back to placeholder text cards/plates.
2. **Strict Performance Rules (Fast Cloud & Local Renders):**
   - **`24 FPS`**, `1920x1080` (`16:9`) or `1080x1920` (`9:16`).
   - **NEVER** use SVG `<filter>`, `<feGaussianBlur>`, CSS `filter: blur()`, or `drop-shadow()`. Simulate every halo, lamp glow, and rim-light strictly with `<radialGradient>`, `<linearGradient>`, and layered semi-transparent strokes/shapes.
   - Keep animated floating dust particles **`<= 25` per scene**. Memoize every deterministic coordinate array with `useMemo()` and a seeded PRNG (never `Math.random()`).
3. **Audio-First Storyboarding:** Inspect and align the attached voiceover **first** with exact timestamps. Split long narrative sections (using fresh angles or internal cuts) so **no single shot holds longer than `14` seconds**. Cleanly trim unwanted third-party channel CTAs when requested.
4. **Mandatory Visual Checkpoint (NO Local Full Renders):** Render **3 fast single-frame PNG previews** via `npx remotion still` into `out/previews/` for user approval **before** pushing to GitHub Actions. **Never** run a slow full-video local MP4 render on the user's PC.
5. **Cloud Parallel Matrix Rendering:** Register individual `Scene01`…`SceneNN` compositions (plus `FullPreview` with audio for local studio preview) and configure `.github/workflows/render-video.yml` so GitHub Actions renders every scene in parallel and concatenates/muxes the downloadable MP4 artifact.

## Bundled References, Scripts & Starter Templates
- Art direction, color tokens, no-filter SVG rules & typography: [art-direction.md](./references/art-direction.md)
- Millisecond storyboard JSON schema (`<= 14s` shot cap, freeze-beat & SFX cues): [storyboard-schema.md](./references/storyboard-schema.md)
- Reusable audio mixer (`-14 LUFS`, CTA trim, ducked SFX, hard-silence freeze beat, `+6s` outro): [mix_audio.py](./scripts/mix_audio.py)
- Reusable GitHub Actions dynamic matrix workflow: [render-video.yml](./resources/render-video.yml)
- Generic reusable Remotion SVG starter components: [starter-components/](./resources/starter-components/) (`theme.ts`, `BaseBackdrop.tsx`, `PalmLeafScrollScene.tsx`, `DottedEnergyArc.tsx`, `DustParticles.tsx`, `WordHighlightSubtitles.tsx`, `CleanClosingCard.tsx`)

## 5-Step Production Workflow

### Step 1 — Inspect Audio & Mix Master Track (`-14 LUFS`)
1. Probe duration and pauses with `ffprobe` / `ffmpeg silencedetect` (and listen directly if multimodal audio reading is available) to mark exact sentence boundaries, any unwanted third-party channel CTA to trim, and any dramatic silence/freeze cue.
2. Run the bundled audio mixer (adjust flags for your project):
   ```bash
   python <skill>/scripts/mix_audio.py \
     --input path/to/voiceover.mp3 \
     --out remotion-project/public/audio/master_mix.mp3 \
     --trim-end <optional_cut_sec> \
     --outro-sec 6.0 \
     --freeze-start <optional_sec> \
     --freeze-end <optional_sec>
   ```
   Confirm the resulting track duration and clean fade-out before proceeding.

### Step 2 — Build the Storyboard JSON (`<= 14s` per shot)
Follow [storyboard-schema.md](./references/storyboard-schema.md) to create `src/storyboard.json` using **integer frame counts at `24 fps`** (`fromFrame`, `durationInFrames`) whose sum equals the master audio duration (`round(totalSec * 24)`). Include:
- Subtitle text per scene in the target language (Telugu, Hindi, English, etc.)
- Internal visual cuts whenever a narrative beat exceeds `14s`
- Optional `freezeBeat` (`triggerSec`, `resumeSfxSec`, `spokenCue`) and `closingCard` (clean closing text with zero unwanted channel branding)

### Step 3 — Scaffold Remotion Project & Articulated SVG Rigs
1. Initialize a clean TypeScript Remotion project (`remotion`, `@remotion/cli`, `react`, `react-dom`, `typescript`).
2. Copy the generic components from `resources/starter-components/` into `src/components/`.
3. Build **story-specific articulated SVG rigs** in `src/rigs/` strictly obeying [art-direction.md](./references/art-direction.md):
   - Zero black outlines, moody gradients, soft radial rim-light halos
   - Animated limbs, head tilts, eye blinks, swaying cloth/garlands, subtle speaking mouth motion
   - Curved dotted golden particle beams (`DottedEnergyArc`) for connections/flashbacks
   - Diagonal split-screen wipes (`clipPath` polygons) for contrast or dramatic dialogue
4. Register **`Scene01`…`SceneNN`** (silent individual compositions so concat has zero audio seams) plus **`FullPreview`** (with `<Audio src={staticFile('audio/master_mix.mp3')} />` for local Remotion Studio).

### Step 4 — Mandatory Fast Local Visual Checkpoint
1. Run a static audit verifying **zero** `<filter>`, `<feGaussianBlur>`, `filter=`, `drop-shadow`, or `blur(` code in `src/`, and every `DustParticles` count `<= 25`.
2. Run `npx tsc --noEmit`.
3. Render **3 representative 1080p PNG stills** into `out/previews/` with `npx remotion still`:
   - One wide hero/procession/environment shot
   - One dramatic dialogue / split-screen / climax shot
   - One manuscript/scroll/info-card or closing shot
4. Visually inspect every PNG for typography shaping (e.g., Telugu/Indic conjuncts), subtitle clearance, character positioning, and lighting contrast. Show the 3 PNGs to the user and obtain approval before cloud rendering.

### Step 5 — Push & Trigger GitHub Actions Parallel Render
1. Copy `resources/render-video.yml` to `.github/workflows/render-video.yml`, updating `PROJECT_DIR`, `AUDIO_PATH`, and `SCENES` (or keep dynamic matrix discovery).
2. Ensure `.gitignore` ignores `node_modules/` and `out/`, while **keeping** `package-lock.json` and `public/audio/master_mix.mp3` tracked so `npm ci` and FFmpeg muxing succeed in CI.
3. Push to GitHub and trigger **`workflow_dispatch`** with `draft_540p` (fast sanity check) or `final_1080p` (full quality). Download the stitched MP4 from the job's **Artifacts** tab.
