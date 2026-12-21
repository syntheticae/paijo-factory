import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep66_captions.json";
import timeline from "./data/ep66_timeline.json";
import { SceneDirectorEp66 } from "./three/SceneDirectorEp66";

export type PaijoEp66Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 66 Special Finale (v5.1 Living Kampung Cinema):
 * 'Dihujat "Avengers Terjelek", 40 Pahlawan Numpuk & Senior Balik Lembur — Tapi Tetap Antre!'
 */
export const PaijoEp66: React.FC<PaijoEp66Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#7c2d12"
    director={<SceneDirectorEp66 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep66_dialogue.wav"
    bgmAudioPath="audio/ep66_bgm.wav"
    phoneSceneId="phone_review"
  />
);
