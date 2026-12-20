import React from "react";
import ep46Timeline from "../data/ep46_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  LateAfternoonPoskoRig3D,
  TerasPoskoLimaTahunanEnvironment3D,
} from "./TerasPoskoLimaTahunanAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 46 (Konten-46). */
export const SceneDirectorEp46: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep46Timeline}
    hookSceneId="hook_wakil"
    phoneSceneId="phone_wakil"
    screenVariant="wakil"
    lightingRig={<LateAfternoonPoskoRig3D />}
    environment={<TerasPoskoLimaTahunanEnvironment3D />}
    propKind="campaignSwag"
  />
);
