import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  DialogueWordToken,
} from "./components/DialogueSubtitles";
import { PaijoLogoOverlay } from "./components/PaijoLogoOverlay";
import { SceneDirectorEp01 } from "./three/SceneDirectorEp01";
import captionsData from "./data/ep01_captions.json";
import timeline from "./data/ep01_timeline.json";

type SceneEntry = (typeof timeline.scenes)[number];

const SCENE_MAP = Object.fromEntries(
  timeline.scenes.map((s) => [s.id, s])
) as Record<string, SceneEntry>;

export type PaijoEp01Props = {
  readonly episodeCode: string;
  readonly title: string;
};

export const PaijoEp01: React.FC<PaijoEp01Props> = () => {
  const frame = useCurrentFrame();

  const sHook = SCENE_MAP.hook_tenda;
  const sSip = SCENE_MAP.paijo_reality;
  const sRoast = SCENE_MAP.paijo_roast;
  const sPhone = SCENE_MAP.phone_notif;
  const sPunch = SCENE_MAP.punchline;

  const tingOffset = "tingOffsetFrames" in sPhone ? (sPhone.tingOffsetFrames ?? 10) : 10;
  const blackoutStart = timeline.totalFrames - 16;
  const fadeToBlack =
    frame >= blackoutStart
      ? interpolate(frame, [blackoutStart, timeline.totalFrames - 2], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#140e06", overflow: "hidden" }}>
      {/* Modular 3D World & Character Director */}
      <SceneDirectorEp01 />

      {/* Subtle Warm Cinematic Golden-Hour Edge Vignette (leaves center luminous & UI sharp) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 10,
          background:
            "radial-gradient(ellipse at 50% 44%, rgba(28, 16, 6, 0) 58%, rgba(28, 16, 6, 0.18) 100%)",
        }}
      />

      {/* Clean Top-Left Corner Brand Badge (Matched to Reference Position) */}
      <PaijoLogoOverlay fadeOutStartFrame={blackoutStart - 4} />

      {/* Clean Speaker-Coded Dialogue Subtitles */}
      <DialogueSubtitles captions={captionsData as DialogueWordToken[]} />

      {/* Audio & Comedy SFX Layers */}
      <Audio src={staticFile("audio/ep01_dialogue.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep01_bgm.wav")} volume={0.34} />

      <Sequence from={sHook.startFrame} durationInFrames={sHook.durationFrames}>
        <Audio src={staticFile("audio/sfx_hajatan_bass.wav")} loop volume={0.38} />
      </Sequence>

      <Sequence from={sSip.startFrame} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx_sip.wav")} volume={0.55} />
      </Sequence>

      <Sequence from={sRoast.startFrame} durationInFrames={22}>
        <Audio src={staticFile("audio/sfx_bass_drop.wav")} volume={0.75} />
      </Sequence>

      <Sequence from={sPhone.startFrame + tingOffset} durationInFrames={28}>
        <Audio src={staticFile("audio/sfx_phone_ting.wav")} volume={0.80} />
      </Sequence>

      <Sequence
        from={sPunch.startFrame + sPunch.durationFrames - 36}
        durationInFrames={35}
      >
        <Audio src={staticFile("audio/sfx_outro_sting.wav")} volume={0.62} />
      </Sequence>

      {/* Smooth Closing Fade */}
      {fadeToBlack > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(12, 8, 4, ${fadeToBlack})`, zIndex: 30 }} />
      )}
    </AbsoluteFill>
  );
};
