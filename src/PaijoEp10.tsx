import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  type DialogueWordToken,
} from "./components/DialogueSubtitles";
import { PaijoLogoOverlay } from "./components/PaijoLogoOverlay";
import captionsData from "./data/ep10_captions.json";
import timeline from "./data/ep10_timeline.json";
import { SceneDirectorEp10 } from "./three/SceneDirectorEp10";

export type PaijoEp10Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 10 (v4.1 Pure Three.js Pixar + edge-tts Selective Comma):
 * "Bilang Udah OTW Dari Jam Satu, Padahal Baru Mandi!"
 */
export const PaijoEp10: React.FC<PaijoEp10Props> = () => {
  const frame = useCurrentFrame();
  const total = timeline.totalFrames;

  const sRoast = timeline.scenes.find((s) => s.id === "paijo_skakmat")!;
  const sPhone = timeline.scenes.find((s) => s.id === "phone_otw")!;
  const sPunch = timeline.scenes.find((s) => s.id === "punchline")!;

  const fadeToBlack =
    frame >= total - 12
      ? interpolate(frame, [total - 12, total - 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const tingOffset =
    "tingOffsetFrames" in sPhone ? (sPhone.tingOffsetFrames ?? 10) : 10;

  return (
    <AbsoluteFill style={{ backgroundColor: "#141d26" }}>
      {/* Layer 1: Pure Three.js Pixar 3D Village Bus Stop Shelter (15:15 Overcast) */}
      <AbsoluteFill>
        <SceneDirectorEp10 />
      </AbsoluteFill>

      {/* Layer 2: Official Paijo Brand Logo Badge (Top-Left, non-circular contain) */}
      <PaijoLogoOverlay fadeOutStartFrame={total - 20} />

      {/* Layer 3: Synchronized Dialogue Word-Chip Subtitles (Reels Safe Zone) */}
      <DialogueSubtitles captions={captionsData as DialogueWordToken[]} />

      {/* Layer 4: Multi-Voice edge-tts Dialogue + Overcast Acoustic BGM + SFX */}
      <Audio src={staticFile("audio/ep10_dialogue.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep10_bgm.wav")} volume={0.32} />

      <Sequence from={sRoast.startFrame} durationInFrames={22}>
        <Audio src={staticFile("audio/sfx_bass_drop.wav")} volume={0.75} />
      </Sequence>

      <Sequence from={sPhone.startFrame + tingOffset} durationInFrames={28}>
        <Audio src={staticFile("audio/sfx_phone_ting.wav")} volume={0.80} />
      </Sequence>

      <Sequence
        from={Math.max(0, sPunch.startFrame + sPunch.durationFrames - 40)}
        durationInFrames={40}
      >
        <Audio src={staticFile("audio/sfx_outro_sting.wav")} volume={0.62} />
      </Sequence>

      {fadeToBlack > 0 && (
        <AbsoluteFill
          style={{ backgroundColor: `rgba(8, 12, 16, ${fadeToBlack})`, zIndex: 40 }}
        />
      )}
    </AbsoluteFill>
  );
};
