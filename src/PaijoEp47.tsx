import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep47_captions.json";
import timeline from "./data/ep47_timeline.json";
import { SceneDirectorEp47 } from "./three/SceneDirectorEp47";

export type PaijoEp47Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 47 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS):
 * 'Toko "Agenda Baru": Niatnya Setahun Penuh, Jalannya Cuma Seminggu!'
 */
export const PaijoEp47: React.FC<PaijoEp47Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#064e3b"
    director={<SceneDirectorEp47 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep47_dialogue.wav"
    bgmAudioPath="audio/ep47_bgm.wav"
    phoneSceneId="phone_resolusi"
  />
);
