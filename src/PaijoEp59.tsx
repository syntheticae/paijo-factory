import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep59_captions.json";
import timeline from "./data/ep59_timeline.json";
import { SceneDirectorEp59 } from "./three/SceneDirectorEp59";

export type PaijoEp59Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 59 (v4.3 Pure Three.js Pixar + Golden Afternoon + Multi-Location + Scooter + Gerobak Teh Poci):
 * 'Matcha "Kalcer" Kota Rp 98 Ribu (Es Batu 70%) vs Teh Poci Kampung Rp 3 Ribu!'
 */
export const PaijoEp59: React.FC<PaijoEp59Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#fed7aa"
    director={<SceneDirectorEp59 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep59_dialogue.wav"
    bgmAudioPath="audio/ep59_bgm.wav"
    phoneSceneId="phone_matcha"
  />
);
