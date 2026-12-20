import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  type DialogueWordToken,
} from "./components/DialogueSubtitles";
import { PaijoLogoOverlay } from "./components/PaijoLogoOverlay";
import captionsData from "./data/ep03_captions.json";
import timeline from "./data/ep03_timeline.json";
import { SceneDirectorEp03 } from "./three/SceneDirectorEp03";

export type PaijoEp03Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 3 (v4.0 Pure Three.js Pixar + Gemini 3.8 Flash-Lite TTS):
 * "Jangan Nyapu Malam-Malam, Nanti Rezeki Seret!"
 */
export const PaijoEp03: React.FC<PaijoEp03Props> = () => {
  const frame = useCurrentFrame();
  const total = timeline.totalFrames;

  const sPamali = timeline.scenes.find((s) => s.id === "paijo_pamali")!;
  const sLogika = timeline.scenes.find((s) => s.id === "paijo_logika")!;
  const sMacro = timeline.scenes.find((s) => s.id === "floor_coin_macro")!;
  const sPunch = timeline.scenes.find((s) => s.id === "punchline")!;

  const fadeToBlack =
    frame >= total - 12
      ? interpolate(frame, [total - 12, total - 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const tingOffset =
    "tingOffsetFrames" in sMacro ? (sMacro.tingOffsetFrames ?? 10) : 10;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0e172c" }}>
      {/* Layer 1: Pure Three.js Pixar 3D Night Porch World + Character Animation */}
      <AbsoluteFill>
        <SceneDirectorEp03 />
      </AbsoluteFill>

      {/* Layer 2: Official Paijo Brand Logo Badge (Top-Left, non-circular contain) */}
      <PaijoLogoOverlay fadeOutStartFrame={total - 20} />

      {/* Layer 3: Synchronized Dialogue Word-Chip Subtitles (Reels Safe Zone) */}
      <DialogueSubtitles captions={captionsData as DialogueWordToken[]} />

      {/* Layer 4: Multi-Voice Gemini TTS Dialogue + Acoustic Night BGM + SFX */}
      <Audio src={staticFile("audio/ep03_dialogue.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep03_bgm.wav")} volume={0.34} />

      <Sequence from={sPamali.startFrame} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx_sip.wav")} volume={0.55} />
      </Sequence>

      <Sequence from={sLogika.startFrame} durationInFrames={22}>
        <Audio src={staticFile("audio/sfx_bass_drop.wav")} volume={0.75} />
      </Sequence>

      <Sequence from={sMacro.startFrame + tingOffset} durationInFrames={28}>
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
          style={{ backgroundColor: `rgba(8, 12, 24, ${fadeToBlack})`, zIndex: 40 }}
        />
      )}
    </AbsoluteFill>
  );
};
