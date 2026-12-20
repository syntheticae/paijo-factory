import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep58_captions.json";
import timeline from "./data/ep58_timeline.json";
import { SceneDirectorEp58 } from "./three/SceneDirectorEp58";

export type PaijoEp58Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 58 (v4.3 Pure Three.js Pixar + Multi-Location World + Figuran + City SUV + Fishing):
 * 'Wisata "Slow Living" Rp 2,5 Juta vs Hidup Warga Kampung Gratis Tiap Hari!'
 */
export const PaijoEp58: React.FC<PaijoEp58Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#7dd3fc"
    director={<SceneDirectorEp58 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep58_dialogue.wav"
    bgmAudioPath="audio/ep58_bgm.wav"
    phoneSceneId="phone_slowliving"
  />
);
