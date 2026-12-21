import React from "react";
import ep61Timeline from "../data/ep61_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  GoldenEveningBalaiRig3D,
  TerasBalaiRembugEnvironment3D,
} from "./TerasBalaiRembugAssets3D";

/**
 * Paijo Episode 61 (v4.4 Dynamic Blocking — walk-and-talk pair, NO bench):
 * '6 Rapat Sehari vs Rembug Kampung 10 Menit!'
 */
export const SceneDirectorEp61: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep61Timeline}
    hookSceneId="hook_rapat"
    phoneSceneId="phone_rapat"
    screenVariant="rapat"
    lightingRig={<GoldenEveningBalaiRig3D />}
    environment={<TerasBalaiRembugEnvironment3D />}
    propKind="presentationBinder"
    blockingMode="walk_and_talk_pair"
  />
);
