import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep46_captions.json";
import timeline from "./data/ep46_timeline.json";
import { SceneDirectorEp46 } from "./three/SceneDirectorEp46";

export type PaijoEp46Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 46 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS):
 * 'Posko "Lima Tahunan": Merakyatnya Musiman, Habis Suara Bungkus Kaus Kembali!'
 */
export const PaijoEp46: React.FC<PaijoEp46Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#1c1917"
    director={<SceneDirectorEp46 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep46_dialogue.wav"
    bgmAudioPath="audio/ep46_bgm.wav"
    phoneSceneId="phone_wakil"
  />
);
