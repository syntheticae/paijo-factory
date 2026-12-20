import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep57_captions.json";
import timeline from "./data/ep57_timeline.json";
import { SceneDirectorEp57 } from "./three/SceneDirectorEp57";

export type PaijoEp57Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 57 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Toko "Beli Pucuk": Antre 3 Jam Beli Emas Pas Rekor Rp 3,1 Juta, Harga Jual Kembali Minus Rp 280 Ribu!'
 */
export const PaijoEp57: React.FC<PaijoEp57Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#bae6fd"
    director={<SceneDirectorEp57 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep57_dialogue.wav"
    bgmAudioPath="audio/ep57_bgm.wav"
    phoneSceneId="phone_emas"
  />
);
