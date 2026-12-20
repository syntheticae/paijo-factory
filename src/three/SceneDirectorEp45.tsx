import React from "react";
import ep45Timeline from "../data/ep45_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  MorningDigitalPorchRig3D,
  TerasKonterCekDuluEnvironment3D,
} from "./TerasKonterCekDuluAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 45 (Konten-45). */
export const SceneDirectorEp45: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep45Timeline}
    hookSceneId="hook_ai"
    phoneSceneId="phone_ai"
    screenVariant="videoai"
    lightingRig={<MorningDigitalPorchRig3D />}
    environment={<TerasKonterCekDuluEnvironment3D />}
    propKind="techCheck"
  />
);
