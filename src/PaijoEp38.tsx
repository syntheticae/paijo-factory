import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  type DialogueWordToken,
} from "./components/DialogueSubtitles";
import { PaijoLogoOverlay } from "./components/PaijoLogoOverlay";
import captionsData from "./data/ep38_captions.json";
import timeline from "./data/ep38_timeline.json";
import { SceneDirectorEp38 } from "./three/SceneDirectorEp38";

export type PaijoEp38Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 38 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS):
 * 'Agen "Kosan Estetik": Sewa Rp 2,6 Juta Sebulan Demi Foto Luas, Aslinya 2x2 Meter Jendela Tembok!'
 */
export const PaijoEp38: React.FC<PaijoEp38Props> = () => {
  const frame = useCurrentFrame();
  const total = timeline.totalFrames;

  const sRoast = timeline.scenes.find((s) => s.id === "paijo_skakmat")!;
  const sPhone = timeline.scenes.find((s) => s.id === "phone_kosan")!;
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
    <AbsoluteFill style={{ backgroundColor: "#365314" }}>
      <AbsoluteFill>
        <SceneDirectorEp38 />
      </AbsoluteFill>

      <PaijoLogoOverlay fadeOutStartFrame={total - 20} />

      <DialogueSubtitles captions={captionsData as DialogueWordToken[]} />

      <Audio src={staticFile("audio/ep38_dialogue.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep38_bgm.wav")} volume={0.32} />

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
