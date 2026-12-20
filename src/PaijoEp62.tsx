import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep62_captions.json";
import timeline from "./data/ep62_timeline.json";
import { SceneDirectorEp62 } from "./three/SceneDirectorEp62";

export type PaijoEp62Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 62 (v4.3 Pure Three.js Pixar + Morning 08:00 + Multi-Location + Moving Box Van + Mango Tree):
 * 'Cicilan KPR 25 Tahun Tipe 30 (Total Bayar 2,5x Lipat + IPL!) vs Rumah Kampung Berhalaman Kebun Sendiri!'
 */
export const PaijoEp62: React.FC<PaijoEp62Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#38bdf8"
    director={<SceneDirectorEp62 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep62_dialogue.wav"
    bgmAudioPath="audio/ep62_bgm.wav"
    phoneSceneId="phone_kpr"
  />
);
