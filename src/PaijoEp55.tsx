import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep55_captions.json";
import timeline from "./data/ep55_timeline.json";
import { SceneDirectorEp55 } from "./three/SceneDirectorEp55";

export type PaijoEp55Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 55 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Warung "Pesan Mager": Jarak 180 Meter, Bayar 2,5 Kali Gara-Gara Pajak Malas Jalan!'
 */
export const PaijoEp55: React.FC<PaijoEp55Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp55 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep55_dialogue.wav"
    bgmAudioPath="audio/ep55_bgm.wav"
    phoneSceneId="phone_mager"
  />
);
