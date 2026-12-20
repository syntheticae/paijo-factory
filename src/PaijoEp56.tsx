import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep56_captions.json";
import timeline from "./data/ep56_timeline.json";
import { SceneDirectorEp56 } from "./three/SceneDirectorEp56";

export type PaijoEp56Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 56 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Loket "Rekam Terus": Bayar Tiket Rp 1,8 Juta, Ujungnya Nonton Konser Lewat Layar Hape!'
 */
export const PaijoEp56: React.FC<PaijoEp56Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#1e1b4b"
    director={<SceneDirectorEp56 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep56_dialogue.wav"
    bgmAudioPath="audio/ep56_bgm.wav"
    phoneSceneId="phone_konser"
  />
);
