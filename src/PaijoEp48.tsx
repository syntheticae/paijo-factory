import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep48_captions.json";
import timeline from "./data/ep48_timeline.json";
import { SceneDirectorEp48 } from "./three/SceneDirectorEp48";

export type PaijoEp48Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 48 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Area ATM "Muncul Tiba-Tiba": Datang Sepi, Nyalain Motor Langsung Kena Peluit!'
 */
export const PaijoEp48: React.FC<PaijoEp48Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp48 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep48_dialogue.wav"
    bgmAudioPath="audio/ep48_bgm.wav"
    phoneSceneId="phone_parkir"
  />
);
