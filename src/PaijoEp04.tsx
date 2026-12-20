import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  type DialogueWordToken,
} from "./components/DialogueSubtitles";
import { PaijoLogoOverlay } from "./components/PaijoLogoOverlay";
import captionsData from "./data/ep04_captions.json";
import timeline from "./data/ep04_timeline.json";
import { SceneDirectorEp04 } from "./three/SceneDirectorEp04";

export type PaijoEp04Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 4 (v4.0 Pure Three.js Pixar + edge-tts):
 * "Beli Es Kopi Pake Paylater, Terus Bilang Ekonomi Lagi Susah"
 */
export const PaijoEp04: React.FC<PaijoEp04Props> = () => {
  const frame = useCurrentFrame();
  const total = timeline.totalFrames;

  const sSip = timeline.scenes.find((s) => s.id === "tole_flex")!;
  const sRoast = timeline.scenes.find((s) => s.id === "paijo_skakmat")!;
  const sPhone = timeline.scenes.find((s) => s.id === "phone_paylater")!;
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
    <AbsoluteFill style={{ backgroundColor: "#14100a" }}>
      {/* Layer 1: Pure Three.js Pixar 3D Morning Cafe World + Character Animation */}
      <AbsoluteFill>
        <SceneDirectorEp04 />
      </AbsoluteFill>

      {/* Layer 2: Official Paijo Brand Logo Badge (Top-Left, non-circular contain) */}
      <PaijoLogoOverlay fadeOutStartFrame={total - 20} />

      {/* Layer 3: Synchronized Dialogue Word-Chip Subtitles (Reels Safe Zone) */}
      <DialogueSubtitles captions={captionsData as DialogueWordToken[]} />

      {/* Layer 4: Multi-Voice edge-tts Dialogue + Morning Bossa BGM + SFX */}
      <Audio src={staticFile("audio/ep04_dialogue.wav")} volume={1.0} />
      <Audio src={staticFile("audio/ep04_bgm.wav")} volume={0.34} />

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
        from={Math.max(0, sPunch.startFrame + sPunch.durationFrames - 40)}
        durationInFrames={40}
      >
        <Audio src={staticFile("audio/sfx_outro_sting.wav")} volume={0.62} />
      </Sequence>

      {fadeToBlack > 0 && (
        <AbsoluteFill
          style={{ backgroundColor: `rgba(12, 8, 4, ${fadeToBlack})`, zIndex: 40 }}
        />
      )}
    </AbsoluteFill>
  );
};
