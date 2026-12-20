import React from "react";
import ep57Timeline from "../data/ep57_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  MorningTokoEmasRig3D,
  TerasTokoEmasEnvironment3D,
} from "./TerasTokoEmasAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 57 (Konten-57). */
export const SceneDirectorEp57: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep57Timeline}
    hookSceneId="hook_emas"
    phoneSceneId="phone_emas"
    screenVariant="fomoemas"
    lightingRig={<MorningTokoEmasRig3D />}
    environment={<TerasTokoEmasEnvironment3D />}
    propKind="goldJewelry"
  />
);
