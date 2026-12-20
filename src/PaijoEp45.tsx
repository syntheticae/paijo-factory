import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep45_captions.json";
import timeline from "./data/ep45_timeline.json";
import { SceneDirectorEp45 } from "./three/SceneDirectorEp45";

export type PaijoEp45Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 45 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS):
 * 'Konter "Cek Dulu": Nonton Video AI 10 Detik Sudah Mau Transfer Rp 300 Ribu!'
 */
export const PaijoEp45: React.FC<PaijoEp45Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp45 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep45_dialogue.wav"
    bgmAudioPath="audio/ep45_bgm.wav"
    phoneSceneId="phone_ai"
  />
);
