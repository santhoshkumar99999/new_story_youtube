import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from 'remotion';
import storyboard from './storyboard.json';
import { FPS, SharedSvgDefs, VIDEO_H, VIDEO_W } from './components/theme';
import {
  Scene01CourtyardIntro,
  Scene02TwoLampsAction,
  Scene03BrothersSplit,
  Scene23TwoLampsFinale,
} from './scenes/CourtyardScenes';
import {
  Scene04ShaniLoweredGaze,
  Scene05YamaStoodScrolls,
  Scene06SuryaSamjnaChildren,
  Scene07ChhayaAndMare,
  Scene08ChhayaChildren,
  Scene09FootNeverFell,
  Scene10CrowningYama,
} from './scenes/MythOriginsScenes';
import {
  Scene11VedasContinuous,
  Scene12ShaniYogiCurse,
  Scene13ShivaVaitarani,
  Scene14KailasaArrival,
  Scene15KailasaGaze,
  Scene16BhadraRakhi,
} from './scenes/LegendScenes';
import {
  Scene17SavitriApproach,
  Scene18SavitriRevives,
  Scene19Nachiketa3Nights,
  Scene20AtmanAndGita,
  Scene21RavanaCrowShani,
  Scene22KarmaVsTime,
  Scene24ClosingCard,
} from './scenes/UpanishadAndFinaleScenes';

interface SceneMeta {
  id: number;
  compId: string;
  fromFrame: number;
  durationInFrames: number;
}

const renderSceneBody = (id: number, frame: number, dur: number): React.ReactNode => {
  switch (id) {
    case 1: return <Scene01CourtyardIntro frame={frame} dur={dur} />;
    case 2: return <Scene02TwoLampsAction frame={frame} dur={dur} />;
    case 3: return <Scene03BrothersSplit frame={frame} dur={dur} />;
    case 4: return <Scene04ShaniLoweredGaze frame={frame} dur={dur} />;
    case 5: return <Scene05YamaStoodScrolls frame={frame} dur={dur} />;
    case 6: return <Scene06SuryaSamjnaChildren frame={frame} dur={dur} />;
    case 7: return <Scene07ChhayaAndMare frame={frame} dur={dur} />;
    case 8: return <Scene08ChhayaChildren frame={frame} dur={dur} />;
    case 9: return <Scene09FootNeverFell frame={frame} dur={dur} />;
    case 10: return <Scene10CrowningYama frame={frame} dur={dur} />;
    case 11: return <Scene11VedasContinuous frame={frame} dur={dur} />;
    case 12: return <Scene12ShaniYogiCurse frame={frame} dur={dur} />;
    case 13: return <Scene13ShivaVaitarani frame={frame} dur={dur} />;
    case 14: return <Scene14KailasaArrival frame={frame} dur={dur} />;
    case 15: return <Scene15KailasaGaze frame={frame} dur={dur} />;
    case 16: return <Scene16BhadraRakhi frame={frame} dur={dur} />;
    case 17: return <Scene17SavitriApproach frame={frame} dur={dur} />;
    case 18: return <Scene18SavitriRevives frame={frame} dur={dur} />;
    case 19: return <Scene19Nachiketa3Nights frame={frame} dur={dur} />;
    case 20: return <Scene20AtmanAndGita frame={frame} dur={dur} />;
    case 21: return <Scene21RavanaCrowShani frame={frame} dur={dur} />;
    case 22: return <Scene22KarmaVsTime frame={frame} dur={dur} />;
    case 23: return <Scene23TwoLampsFinale frame={frame} dur={dur} />;
    case 24: return <Scene24ClosingCard frame={frame} dur={dur} />;
    default: return <Scene01CourtyardIntro frame={frame} dur={dur} />;
  }
};

const SceneWrapper: React.FC<{ sceneId: number; dur: number }> = ({ sceneId, dur }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#0c0f17' }}>
      <svg viewBox={`0 0 ${VIDEO_W} ${VIDEO_H}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <SharedSvgDefs />
        {renderSceneBody(sceneId, frame, dur)}
        <rect x={0} y={0} width={VIDEO_W} height={VIDEO_H} fill="url(#vignetteGrad)" pointerEvents="none" />
      </svg>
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
          <SceneWrapper sceneId={s.id} dur={s.durationInFrames} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  const scenes = storyboard.scenes as SceneMeta[];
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
      {scenes.map((s) => (
        <Composition
          key={s.compId}
          id={s.compId}
          component={() => <SceneWrapper sceneId={s.id} dur={s.durationInFrames} />}
          durationInFrames={s.durationInFrames}
          fps={FPS}
          width={VIDEO_W}
          height={VIDEO_H}
        />
      ))}
    </>
  );
};
