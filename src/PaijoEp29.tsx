import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  type DialogueWordToken,
} from "./components/DialogueSubtitles";
import { PaijoLogoOverlay } from "./components/PaijoLogoOverlay";
import captionsData from "./data/ep29_captions.json";
import timeline from "./data/ep29_timeline.json";
import { SceneDirectorEp29 } from "./three/SceneDirectorEp29";

export type PaijoEp29Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 29 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS):
 * "Toko Kue Manis Janji: Minta Harga Temen Rp 50 Ribu Buat Kue Rp 250 Ribu, Modal Bahan Rp 185 Ribu!"
 */
export const PaijoEp29: React.FC<PaijoEp29Props> = () => {
  const frame = useCurrentFrame();
  const total = timeline.totalFrames;

  const sRoast = timeline.scenes.find((s) => s.id === "paijo_skakmat")!;
  const sPhone = timeline.scenes.find((s) => s.id === "phone_hargatemen")!;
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
    <AbsoluteFill style={{ backgroundColor: "#831843" }}>
      <AbsoluteFill>
        <SceneDirectorEp29 />
      </AbsoluteFill>

      <PaijoLogoOverlay fadeOutStartFrame={total - 20} />

      <DialogueSubtitles captions={captionsData as DialogueWordToken[]} />

      <Audio src={staticFile("audio/ep29_dialogue.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep29_bgm.wav")} volume={0.32} />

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
          style={{ backgroundColor: `rgba(14, 14, 24, ${fadeToBlack})`, zIndex: 40 }}
        />
      )}
    </AbsoluteFill>
  );
};
