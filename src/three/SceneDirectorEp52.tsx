import React from "react";
import ep52Timeline from "../data/ep52_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  MiddayBursaKerjaRig3D,
  TerasBursaKerjaEnvironment3D,
} from "./TerasBursaKerjaAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 52 (Konten-52). */
export const SceneDirectorEp52: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep52Timeline}
    hookSceneId="hook_loker"
    phoneSceneId="phone_loker"
    screenVariant="lokersyarat"
    lightingRig={<MiddayBursaKerjaRig3D />}
    environment={<TerasBursaKerjaEnvironment3D />}
    propKind="jobFolder"
  />
);
