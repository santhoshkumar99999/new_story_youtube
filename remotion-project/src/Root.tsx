import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from 'remotion';
import storyboard from './storyboard.json';
import { FPS, SharedSvgDefs, VIDEO_H, VIDEO_W } from './components/theme';
import { Scene01TwoLamps, Scene02BrothersSplit, Scene22TwoLampsFinale } from './scenes/CourtyardScenes';
import {
  Scene03ScriptureTeaser,
  Scene04DasharathaSky,
  Scene05SuryaSamjna,
  Scene06ChhayaCreation,
  Scene07ChhayaChildren,
  Scene08FootNeverFell,
  Scene09CrowningYama,
} from './scenes/MythOriginsScenes';
import {
  Scene10VedasFirstWalk,
  Scene11ShaniYogi,
  Scene12VaitaraniRiver,
  Scene13BrahmaVaivartaScroll,
  Scene14KailasaStandoff,
  Scene15VishtiBhadra,
} from './scenes/LegendScenes';
import {
  Scene16SavitriApproach,
  Scene17SavitriBoons,
  Scene18NachiketaGate,
  Scene19AtmanOrb,
  Scene20CrowMotif,
  Scene21BrothersCrowned,
  Scene23ClosingCard,
} from './scenes/UpanishadAndFinaleScenes';

interface SceneMeta {
  id: number;
  compId: string;
  fromFrame: number;
  durationInFrames: number;
}

const renderSceneBody = (id: number, frame: number, dur: number): React.ReactNode => {
  switch (id) {
    case 1: return <Scene01TwoLamps frame={frame} dur={dur} />;
    case 2: return <Scene02BrothersSplit frame={frame} dur={dur} />;
    case 3: return <Scene03ScriptureTeaser frame={frame} />;
    case 4: return <Scene04DasharathaSky frame={frame} dur={dur} />;
    case 5: return <Scene05SuryaSamjna frame={frame} dur={dur} />;
    case 6: return <Scene06ChhayaCreation frame={frame} dur={dur} />;
    case 7: return <Scene07ChhayaChildren frame={frame} dur={dur} />;
    case 8: return <Scene08FootNeverFell frame={frame} dur={dur} />;
    case 9: return <Scene09CrowningYama frame={frame} dur={dur} />;
    case 10: return <Scene10VedasFirstWalk frame={frame} dur={dur} />;
    case 11: return <Scene11ShaniYogi frame={frame} dur={dur} />;
    case 12: return <Scene12VaitaraniRiver frame={frame} dur={dur} />;
    case 13: return <Scene13BrahmaVaivartaScroll frame={frame} />;
    case 14: return <Scene14KailasaStandoff frame={frame} dur={dur} />;
    case 15: return <Scene15VishtiBhadra frame={frame} dur={dur} />;
    case 16: return <Scene16SavitriApproach frame={frame} dur={dur} />;
    case 17: return <Scene17SavitriBoons frame={frame} dur={dur} />;
    case 18: return <Scene18NachiketaGate frame={frame} dur={dur} />;
    case 19: return <Scene19AtmanOrb frame={frame} dur={dur} />;
    case 20: return <Scene20CrowMotif frame={frame} dur={dur} />;
    case 21: return <Scene21BrothersCrowned frame={frame} />;
    case 22: return <Scene22TwoLampsFinale frame={frame} dur={dur} />;
    case 23: return <Scene23ClosingCard frame={frame} dur={dur} />;
    default: return <Scene01TwoLamps frame={frame} dur={dur} />;
  }
};

/** Silent single-scene SVG canvas (no bottom subtitles). */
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

/** Full-timeline preview composition WITH master -14 LUFS audio for local Remotion Studio. */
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
