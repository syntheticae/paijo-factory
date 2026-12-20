import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep51_captions.json";
import timeline from "./data/ep51_timeline.json";
import { SceneDirectorEp51 } from "./three/SceneDirectorEp51";

export type PaijoEp51Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 51 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Kelas "Cuan Kilat": Bayar Rp 2,9 Juta Dapat Slide Motivasi, Yang Kaya Duluan Panitianya!'
 */
export const PaijoEp51: React.FC<PaijoEp51Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp51 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep51_dialogue.wav"
    bgmAudioPath="audio/ep51_bgm.wav"
    phoneSceneId="phone_kelas"
  />
);
