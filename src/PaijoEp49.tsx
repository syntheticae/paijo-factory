import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep49_captions.json";
import timeline from "./data/ep49_timeline.json";
import { SceneDirectorEp49 } from "./three/SceneDirectorEp49";

export type PaijoEp49Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 49 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Kedai "Pindai Dulu": Sok Tanpa Tunai di Kasir, Sinyal 1 Bar & Saldo Kurang Rp 2.500!'
 */
export const PaijoEp49: React.FC<PaijoEp49Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp49 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep49_dialogue.wav"
    bgmAudioPath="audio/ep49_bgm.wav"
    phoneSceneId="phone_cashless"
  />
);
