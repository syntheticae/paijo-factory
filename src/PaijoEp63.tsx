import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep63_captions.json";
import timeline from "./data/ep63_timeline.json";
import { SceneDirectorEp63 } from "./three/SceneDirectorEp63";

export type PaijoEp63Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 63 (v5.0 Living Kampung Cinema Pilot):
 * 'Kredit Motor Panen Kampung vs Mobil Cicilan Mudik Kota!'
 */
export const PaijoEp63: React.FC<PaijoEp63Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#5cb8f5"
    director={<SceneDirectorEp63 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep63_dialogue.wav"
    bgmAudioPath="audio/ep63_bgm.wav"
    phoneSceneId="phone_gengsi_roda"
  />
);
