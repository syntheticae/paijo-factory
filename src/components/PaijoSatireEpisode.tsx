import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  DialogueSubtitles,
  type DialogueWordToken,
} from "./DialogueSubtitles";
import { PaijoLogoOverlay } from "./PaijoLogoOverlay";
import type { SatireTimelineData } from "../three/EpisodeSatireDirector3D";

export type PaijoSatireEpisodeProps = {
  backgroundColor: string;
  director: React.ReactNode;
  timeline: SatireTimelineData;
  captions: DialogueWordToken[];
  dialogueAudioPath: string;
  bgmAudioPath: string;
  phoneSceneId: string;
};

/**
 * Shared v4.3 composition wrapper binding 3D director, logo, subtitles, audio tracks, and SFX cues.
 */
export const PaijoSatireEpisode: React.FC<PaijoSatireEpisodeProps> = ({
  backgroundColor,
  director,
  timeline,
  captions,
  dialogueAudioPath,
  bgmAudioPath,
  phoneSceneId,
}) => {
  const frame = useCurrentFrame();
  const total = timeline.totalFrames;

  const sRoast = timeline.scenes.find((s) => s.id === "paijo_skakmat")!;
  const sPhone = timeline.scenes.find((s) => s.id === phoneSceneId)!;
  const sPunch = timeline.scenes.find((s) => s.id === "punchline")!;

  const fadeToBlack =
    frame >= total - 12
      ? interpolate(frame, [total - 12, total - 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const tingOffset = sPhone.tingOffsetFrames ?? 10;

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <AbsoluteFill>{director}</AbsoluteFill>

      <PaijoLogoOverlay fadeOutStartFrame={total - 20} />

      <DialogueSubtitles captions={captions} />

      <Audio src={staticFile(dialogueAudioPath)} volume={1.0} />
      <Audio src={staticFile(bgmAudioPath)} volume={0.32} />

      <Sequence from={sRoast.startFrame} durationInFrames={22}>
        <Audio src={staticFile("audio/sfx_bass_drop.wav")} volume={0.75} />
      </Sequence>

      <Sequence from={sPhone.startFrame + tingOffset} durationInFrames={28}>
        <Audio src={staticFile("audio/sfx_phone_ting.wav")} volume={0.8} />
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
