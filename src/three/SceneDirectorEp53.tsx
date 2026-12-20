import React from "react";
import ep53Timeline from "../data/ep53_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  GoldenEveningRestoRig3D,
  TerasRestoPatunganEnvironment3D,
} from "./TerasRestoPatunganAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 53 (Konten-53). */
export const SceneDirectorEp53: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep53Timeline}
    hookSceneId="hook_patungan"
    phoneSceneId="phone_patungan"
    screenVariant="splitbill"
    lightingRig={<GoldenEveningRestoRig3D />}
    environment={<TerasRestoPatunganEnvironment3D />}
    propKind="splitBillBag"
  />
);
