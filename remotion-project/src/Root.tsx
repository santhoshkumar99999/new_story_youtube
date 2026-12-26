import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from 'remotion';
import storyboard from './storyboard.json';
import { FPS, VIDEO_H, VIDEO_W } from './components/theme';
import {
  CameraMove,
  IllustratedClosingCard,
  IllustratedScene,
  PendingPlaceholderScene,
} from './components/IllustratedScene';

interface SceneMeta {
  id: number;
  compId: string;
  fromFrame: number;
  durationInFrames: number;
  title: string;
  label: string;
}

/** Map of completed Amar Chitra Katha 2D plates -> Ken Burns direction & lighting anchor. */
const READY_SCENES: Record<number, { file: string; camera: CameraMove; glowX: number; glowY: number; glowColor: string; heading?: string }> = {
  1:  { file: 'scene_01.jpg', camera: 'zoom_in',   glowX: 670,  glowY: 730, glowColor: 'gold', heading: 'ఇంటి బయట దీపం వెలిగిస్తారు' },
  2:  { file: 'scene_02.jpg', camera: 'pan_right', glowX: 1580, glowY: 720, glowColor: 'gold', heading: 'ధనత్రయోదశి యమ దీపం · శనివారం రావిచెట్టు దీపం' },
  3:  { file: 'scene_03.jpg', camera: 'zoom_out',  glowX: 960,  glowY: 250, glowColor: 'gold', heading: 'యమరాజు & శనిదేవుడు' },
  4:  { file: 'scene_04.jpg', camera: 'pan_left',  glowX: 1410, glowY: 420, glowColor: 'blue', heading: 'శనిదేవుడు ఎప్పుడూ పైకి చూడరు' },
  13: { file: 'scene_13.jpg', camera: 'zoom_in',   glowX: 1700, glowY: 440, glowColor: 'gold', heading: 'వైతరణీ నది — సతి పార్వతిగా పునర్జన్మ' },
  16: { file: 'scene_16.jpg', camera: 'zoom_in',   glowX: 960,  glowY: 575, glowColor: 'gold', heading: 'భద్ర సమయంలో రాఖీ కట్టరు' },
  17: { file: 'scene_17.jpg', camera: 'pan_right', glowX: 960,  glowY: 430, glowColor: 'gold', heading: 'మహాభారతం — సత్యవాన్ & సావిత్రి' },
  20: { file: 'scene_20.jpg', camera: 'pan_left',  glowX: 1080, glowY: 360, glowColor: 'gold', heading: 'భగవద్గీత — కృష్ణార్జున సంవాదం' },
  21: { file: 'scene_21.jpg', camera: 'zoom_out',  glowX: 720,  glowY: 420, glowColor: 'gold', heading: 'దశకంఠ రావణుడు · కాకి రూపం & శ్రాద్ధ వరం' },
  23: { file: 'scene_23.jpg', camera: 'zoom_in',   glowX: 960,  glowY: 500, glowColor: 'gold', heading: 'విభిన్న కథలు — ఒకే మూల సత్యం' },
};

const SceneWrapper: React.FC<{ meta: SceneMeta }> = ({ meta }) => {
  const frame = useCurrentFrame();
  if (meta.id === 24) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#090c14' }}>
        <IllustratedClosingCard frame={frame} dur={meta.durationInFrames} />
      </AbsoluteFill>
    );
  }
  const ready = READY_SCENES[meta.id];
  if (ready) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#0c0f17' }}>
        <IllustratedScene
          imageFile={ready.file}
          frame={frame}
          dur={meta.durationInFrames}
          camera={ready.camera}
          heading={ready.heading}
          glowX={ready.glowX}
          glowY={ready.glowY}
          glowColor={ready.glowColor}
        />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1118' }}>
      <PendingPlaceholderScene
        sceneId={meta.id}
        title={meta.title}
        label={meta.label}
        frame={frame}
        dur={meta.durationInFrames}
      />
    </AbsoluteFill>
  );
};

const FullPreview: React.FC = () => {
  const scenes = storyboard.scenes as SceneMeta[];
  return (
    <AbsoluteFill style={{ backgroundColor: '#0c0f17' }}>
      <Audio src={staticFile('audio/master_mix.mp3')} />
      {scenes.map((s) => (
        <Sequence key={s.compId} from={s.fromFrame} durationInFrames={s.durationInFrames}>
          <SceneWrapper meta={s} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Preview01to04: React.FC = () => {
  const scenes = (storyboard.scenes as SceneMeta[]).slice(0, 4);
  return (
    <AbsoluteFill style={{ backgroundColor: '#0c0f17' }}>
      <Audio src={staticFile('audio/master_mix.mp3')} />
      {scenes.map((s) => (
        <Sequence key={s.compId} from={s.fromFrame} durationInFrames={s.durationInFrames}>
          <SceneWrapper meta={s} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  const scenes = storyboard.scenes as SceneMeta[];
  const preview01to04Frames = scenes.slice(0, 4).reduce((sum, s) => sum + s.durationInFrames, 0);

  return (
    <>
      <Composition
        id="FullPreview"
        component={FullPreview}
        durationInFrames={storyboard.videoSpecs.totalFrames}
        fps={FPS}
        width={VIDEO_W}
        height={VIDEO_H}
      />
      <Composition
        id="Preview01to04"
        component={Preview01to04}
        durationInFrames={preview01to04Frames}
        fps={FPS}
        width={VIDEO_W}
        height={VIDEO_H}
      />
      {scenes.map((s) => (
        <Composition
          key={s.compId}
          id={s.compId}
          component={() => <SceneWrapper meta={s} />}
          durationInFrames={s.durationInFrames}
          fps={FPS}
          width={VIDEO_W}
          height={VIDEO_H}
        />
      ))}
    </>
  );
};
