import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep54_captions.json";
import timeline from "./data/ep54_timeline.json";
import { SceneDirectorEp54 } from "./three/SceneDirectorEp54";

export type PaijoEp54Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 54 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Agen "Ulasan Kilat": Barang Belum Dicoba, Bintang Lima Karena Kurir Ramah!'
 */
export const PaijoEp54: React.FC<PaijoEp54Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp54 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep54_dialogue.wav"
    bgmAudioPath="audio/ep54_bgm.wav"
    phoneSceneId="phone_ulasan"
  />
);
