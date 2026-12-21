import React from "react";
import ep59Timeline from "../data/ep59_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  GoldenAfternoonMatchaRig3D,
  TerasKedaiMatchaEnvironment3D,
} from "./TerasKedaiMatchaAssets3D";

/**
 * Paijo Episode 59 (v4.4 Dynamic Blocking — both standing, NO bench):
 * 'Matcha "Kalcer" Rp 98 Ribu vs Teh Poci Rp 3 Ribu!'
 */
export const SceneDirectorEp59: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep59Timeline}
    hookSceneId="hook_matcha"
    phoneSceneId="phone_matcha"
    screenVariant="matcha"
    lightingRig={<GoldenAfternoonMatchaRig3D />}
    environment={<TerasKedaiMatchaEnvironment3D />}
    propKind="matchaCarrier"
    blockingMode="both_standing_stroll"
  />
);
