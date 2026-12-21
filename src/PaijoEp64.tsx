import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep64_captions.json";
import timeline from "./data/ep64_timeline.json";
import { SceneDirectorEp64 } from "./three/SceneDirectorEp64";

export type PaijoEp64Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 64 Special (v5.1 Living Kampung Cinema):
 * 'Avengers: Doomsday — Begadang Bioskop 24 Jam Rp 450 Ribu vs Layar Tancap Kampung!'
 */
export const PaijoEp64: React.FC<PaijoEp64Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#f7be82"
    director={<SceneDirectorEp64 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep64_dialogue.wav"
    bgmAudioPath="audio/ep64_bgm.wav"
    phoneSceneId="phone_doomsday"
  />
);
