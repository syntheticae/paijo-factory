import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep50_captions.json";
import timeline from "./data/ep50_timeline.json";
import { SceneDirectorEp50 } from "./three/SceneDirectorEp50";

export type PaijoEp50Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 50 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Lapak "Ikut Viral": Cairin Rp 18,5 Juta Demi Usaha Tren, Bulan Ke-3 Sisa 6 Gelas/Hari!'
 */
export const PaijoEp50: React.FC<PaijoEp50Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp50 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep50_dialogue.wav"
    bgmAudioPath="audio/ep50_bgm.wav"
    phoneSceneId="phone_usaha"
  />
);
