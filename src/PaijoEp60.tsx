import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep60_captions.json";
import timeline from "./data/ep60_timeline.json";
import { SceneDirectorEp60 } from "./three/SceneDirectorEp60";

export type PaijoEp60Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 60 (v4.3 Pure Three.js Pixar + Twilight 17:50 + Multi-Location + Angkot + Village Bicycle):
 * 'Pejuang Komuter "Tua di Jalan" (4 Jam/Hari & Rp 2 Juta/Bulan) vs 7 Menit Sepeda Kampung!'
 */
export const PaijoEp60: React.FC<PaijoEp60Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#4338ca"
    director={<SceneDirectorEp60 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep60_dialogue.wav"
    bgmAudioPath="audio/ep60_bgm.wav"
    phoneSceneId="phone_komuter"
  />
);
