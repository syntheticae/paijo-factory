import React from "react";
import ep49Timeline from "../data/ep49_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  MorningKedaiQrisRig3D,
  TerasWarungQrisEnvironment3D,
} from "./TerasWarungQrisAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 49 (Konten-49). */
export const SceneDirectorEp49: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep49Timeline}
    hookSceneId="hook_cashless"
    phoneSceneId="phone_cashless"
    screenVariant="cashless"
    lightingRig={<MorningKedaiQrisRig3D />}
    environment={<TerasWarungQrisEnvironment3D />}
    propKind="cashlessPouch"
  />
);
