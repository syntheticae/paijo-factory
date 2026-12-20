import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep52_captions.json";
import timeline from "./data/ep52_timeline.json";
import { SceneDirectorEp52 } from "./three/SceneDirectorEp52";

export type PaijoEp52Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 52 (v4.3 Pure Three.js Pixar + Multi-Key Gemini 3.8 Flash TTS + Environmental Comedy):
 * 'Loker "Serba Bisa": Dicari Maks 23 Tahun Pengalaman 5 Tahun, Kerjaan 6 Divisi Gaji Kekeluargaan!'
 */
export const PaijoEp52: React.FC<PaijoEp52Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#0f172a"
    director={<SceneDirectorEp52 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep52_dialogue.wav"
    bgmAudioPath="audio/ep52_bgm.wav"
    phoneSceneId="phone_loker"
  />
);
