import React from "react";
import type { DialogueWordToken } from "./components/DialogueSubtitles";
import { PaijoSatireEpisode } from "./components/PaijoSatireEpisode";
import captionsData from "./data/ep65_captions.json";
import timeline from "./data/ep65_timeline.json";
import { SceneDirectorEp65 } from "./three/SceneDirectorEp65";

export type PaijoEp65Props = {
  episodeCode?: string;
  title?: string;
};

/**
 * Paijo Episode 65 Special (v5.1 Living Kampung Cinema):
 * 'Nonton Avengers: Doomsday Berasa Sidang Skripsi — PR 121,5 Jam Demi 2,5 Jam Film!'
 */
export const PaijoEp65: React.FC<PaijoEp65Props> = () => (
  <PaijoSatireEpisode
    backgroundColor="#3b1d5e"
    director={<SceneDirectorEp65 />}
    timeline={timeline}
    captions={captionsData as DialogueWordToken[]}
    dialogueAudioPath="audio/ep65_dialogue.wav"
    bgmAudioPath="audio/ep65_bgm.wav"
    phoneSceneId="phone_skripsi"
  />
);
