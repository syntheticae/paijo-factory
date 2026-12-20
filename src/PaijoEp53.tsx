import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep53_captions.json";
import timeline from "./data/ep53_timeline.json";
import { SceneDirectorEp53 } from "./three/SceneDirectorEp53";

export type PaijoEp53Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 53 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Resto "Bagi Rata": Cuma Pesan Nasi Goreng & Es Teh Rp 28 Ribu, Disuruh Patungan Rp 169 Ribu!'
 */
export const PaijoEp53: React.FC<PaijoEp53Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp53 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep53_dialogue.wav"
    bgmAudioPath="audio/ep53_bgm.wav"
    phoneSceneId="phone_patungan"
  />
);
