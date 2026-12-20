import React from "react";
import ep51Timeline from "../data/ep51_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  MorningAulaSeminarRig3D,
  TerasAulaSeminarEnvironment3D,
} from "./TerasAulaSeminarAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 51 (Konten-51). */
export const SceneDirectorEp51: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep51Timeline}
    hookSceneId="hook_kelas"
    phoneSceneId="phone_kelas"
    screenVariant="kelascuan"
    lightingRig={<MorningAulaSeminarRig3D />}
    environment={<TerasAulaSeminarEnvironment3D />}
    propKind="seminarKit"
  />
);
