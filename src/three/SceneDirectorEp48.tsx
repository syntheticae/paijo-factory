import React from "react";
import ep48Timeline from "../data/ep48_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  LateAfternoonAtmRig3D,
  TerasAtmParkirEnvironment3D,
} from "./TerasAtmParkirAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 48 (Konten-48). */
export const SceneDirectorEp48: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep48Timeline}
    hookSceneId="hook_parkir"
    phoneSceneId="phone_parkir"
    screenVariant="parkirliar"
    lightingRig={<LateAfternoonAtmRig3D />}
    environment={<TerasAtmParkirEnvironment3D />}
    propKind="parkingReceipt"
  />
);
