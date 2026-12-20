import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  type DialogueWordToken,
} from "./components/DialogueSubtitles";
import { PaijoLogoOverlay } from "./components/PaijoLogoOverlay";
import captionsData from "./data/ep18_captions.json";
import timeline from "./data/ep18_timeline.json";
import { SceneDirectorEp18 } from "./three/SceneDirectorEp18";

export type PaijoEp18Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 18 (v4.1 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS):
 * "Niat Nabung Nunggu Sisa Gaji, Eh Saldo Tinggal Rp 14 Ribu Gara-Gara Jajan Receh!"
 */
export const PaijoEp18: React.FC<PaijoEp18Props> = () => {
  const frame = useCurrentFrame();
  const total = timeline.totalFrames;

  const sRoast = timeline.scenes.find((s) => s.id === "paijo_skakmat")!;
  const sPhone = timeline.scenes.find((s) => s.id === "phone_nabung")!;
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
    <AbsoluteFill style={{ backgroundColor: "#241911" }}>
      {/* Layer 1: Pure Three.js Pixar 3D Teras Pangkas Rambut Desa Sore (16:00 Afternoon) */}
      <AbsoluteFill>
        <SceneDirectorEp18 />
      </AbsoluteFill>

      {/* Layer 2: Official Paijo Brand Logo Badge (Top-Left, non-circular contain) */}
      <PaijoLogoOverlay fadeOutStartFrame={total - 20} />

      {/* Layer 3: Synchronized Dialogue Word-Chip Subtitles (Reels Safe Zone) */}
      <DialogueSubtitles captions={captionsData as DialogueWordToken[]} />

      {/* Layer 4: Multi-Voice Gemini 3.8 Flash TTS Dialogue + Barbershop Acoustic BGM + SFX */}
      <Audio src={staticFile("audio/ep18_dialogue.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep18_bgm.wav")} volume={0.32} />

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
          style={{ backgroundColor: `rgba(18, 12, 8, ${fadeToBlack})`, zIndex: 40 }}
        />
      )}
    </AbsoluteFill>
  );
};
