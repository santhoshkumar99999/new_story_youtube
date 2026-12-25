# Audio-First Storyboard Schema (`storyboard.json`)

Every Remotion project created with `faithvsfact-2d-video-director` uses a single `src/storyboard.json` file that drives **both** the individual `Scene01..SceneNN` compositions and the combined `FullPreview` composition.

## Pacing & Frame-Math Rules
1. **Target FPS:** `24` (fixed across `theme.ts`, `Root.tsx`, and CI render).
2. **Exact Integer Frames:** Compute `durationInFrames = round((endSec - startSec) * 24)` sequentially so every scene starts cleanly at the previous scene's `fromFrame + durationInFrames`.
3. **Max Shot Hold:** **No single static shot longer than `14` seconds (`336` frames).** If a narrative paragraph lasts longer (e.g. `22s`), either split it into two scenes or define `internalCuts` switching camera zoom/angle/subject every `6–12` seconds.
4. **Outro Tail:** Extend the final closing card scene by **`+6.0s` (`144` frames)** past the spoken narration end so the closing mantra/CTA and flute/bell fade-out land smoothly.

## Canonical JSON Structure
```json
{
  "project": "Story Title — FaithvsFact 24fps Cloud Edition",
  "renderer": "Remotion (React + SVG) + GitHub Actions Parallel Matrix + FFmpeg",
  "audioSource": "assets/audio/narration_clean.mp3",
  "audioMasterMix": "remotion-project/public/audio/master_mix.mp3",
  "videoSpecs": {
    "aspectRatio": "16:9",
    "width": 1920,
    "height": 1080,
    "fps": 24,
    "narrationEndSec": 120.0,
    "outroDurationSec": 6.0,
    "totalDurationSec": 126.0,
    "totalFrames": 3024
  },
  "freezeBeat": {
    "triggerSec": 64.5,
    "resumeSfxSec": 78.0,
    "spokenCue": "Optional exact phrase triggering dead silence"
  },
  "closingCard": {
    "startSec": 120.0,
    "endSec": 126.0,
    "title": "Closing Mantra or Title (no unwanted channel branding)",
    "subtitle": "",
    "showSubscribeButton": true
  },
  "scenes": [
    {
      "id": 1,
      "compId": "Scene01",
      "startSec": 0.0,
      "endSec": 9.5,
      "fromFrame": 0,
      "durationInFrames": 228,
      "title": "Opening Establishing Shot",
      "subtitle": "Exact spoken subtitle text for word-by-word highlight.",
      "sfxCue": "Soft dawn ambience, distant bell, conch swell",
      "emphasis": false
    },
    {
      "id": 2,
      "compId": "Scene02",
      "startSec": 9.5,
      "endSec": 21.0,
      "fromFrame": 228,
      "durationInFrames": 276,
      "title": "Dramatic Dialogue / Freeze",
      "subtitle": "Spoken dialogue synced to the scene.",
      "sfxCue": "Hard dead silence on triggerSec",
      "emphasis": true,
      "internalCuts": [
        { "startSec": 9.5, "endSec": 15.0, "shot": "wide_setup" },
        { "startSec": 15.0, "endSec": 21.0, "shot": "closeup_reaction" }
      ]
    }
  ]
}
```

## Checklist Before Rendering Stills
- [ ] `sum(scene.durationInFrames) === videoSpecs.totalFrames`
- [ ] `compId` values are sequential zero-padded strings (`Scene01`, `Scene02`, …, `SceneNN`) matching the GitHub Actions matrix.
- [ ] Every scene holds visually for `<= 14.0s` (or uses explicit `internalCuts`).
- [ ] `closingCard` contains zero unwanted third-party channel names.
