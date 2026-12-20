import React from "react";
import ep55Timeline from "../data/ep55_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  BrightMiddayMagerRig3D,
  TerasWarungMagerEnvironment3D,
} from "./TerasWarungMagerAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 55 (Konten-55). */
export const SceneDirectorEp55: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep55Timeline}
    hookSceneId="hook_mager"
    phoneSceneId="phone_mager"
    screenVariant="pesanmager"
    lightingRig={<BrightMiddayMagerRig3D />}
    environment={<TerasWarungMagerEnvironment3D />}
    propKind="magerDelivery"
  />
);
