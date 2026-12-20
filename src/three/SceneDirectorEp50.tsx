import React from "react";
import ep50Timeline from "../data/ep50_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  SunsetBoothViralRig3D,
  TerasBoothViralEnvironment3D,
} from "./TerasBoothViralAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 50 (Konten-50). */
export const SceneDirectorEp50: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep50Timeline}
    hookSceneId="hook_usaha"
    phoneSceneId="phone_usaha"
    screenVariant="usahafomo"
    lightingRig={<SunsetBoothViralRig3D />}
    environment={<TerasBoothViralEnvironment3D />}
    propKind="franchiseKit"
  />
);
