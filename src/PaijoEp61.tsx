import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep61_captions.json";
import timeline from "./data/ep61_timeline.json";
import { SceneDirectorEp61 } from "./three/SceneDirectorEp61";

export type PaijoEp61Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 61 (v4.3 Pure Three.js Pixar + GoldenEvening 17:10 + Multi-Location + Sedan + Pickup Truck):
 * '6 Rapat Sehari Belum Kerja (Bahas Rapat Berikutnya!) vs Rembug Kampung 10 Menit Langsung Beres!'
 */
export const PaijoEp61: React.FC<PaijoEp61Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#f59e0b"
    director={<SceneDirectorEp61 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep61_dialogue.wav"
    bgmAudioPath="audio/ep61_bgm.wav"
    phoneSceneId="phone_rapat"
  />
);
