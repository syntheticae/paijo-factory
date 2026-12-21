import React from "react";
import ep62Timeline from "../data/ep62_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  MorningKlasterCicilRig3D,
  TerasKlasterCicilEnvironment3D,
} from "./TerasKlasterCicilAssets3D";

/**
 * Paijo Episode 62 (v4.4 Dynamic Blocking — both standing, NO bench):
 * 'Cicilan KPR 25 Tahun Tipe 30 vs Rumah Kampung!'
 */
export const SceneDirectorEp62: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep62Timeline}
    hookSceneId="hook_kpr"
    phoneSceneId="phone_kpr"
    screenVariant="kpr"
    lightingRig={<MorningKlasterCicilRig3D />}
    environment={<TerasKlasterCicilEnvironment3D />}
    propKind="propertyBrochure"
    blockingMode="both_standing_stroll"
  />
);
