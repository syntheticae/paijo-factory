import React from "react";
import ep54Timeline from "../data/ep54_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  CrispMorningUlasanRig3D,
  TerasAgenUlasanEnvironment3D,
} from "./TerasAgenUlasanAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 54 (Konten-54). */
export const SceneDirectorEp54: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep54Timeline}
    hookSceneId="hook_ulasan"
    phoneSceneId="phone_ulasan"
    screenVariant="ulasanlima"
    lightingRig={<CrispMorningUlasanRig3D />}
    environment={<TerasAgenUlasanEnvironment3D />}
    propKind="reviewParcel"
  />
);
