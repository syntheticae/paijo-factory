import React from "react";
import ep56Timeline from "../data/ep56_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  TerasLoketKonserEnvironment3D,
  TwilightConcertRig3D,
} from "./TerasLoketKonserAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 56 (Konten-56). */
export const SceneDirectorEp56: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep56Timeline}
    hookSceneId="hook_konser"
    phoneSceneId="phone_konser"
    screenVariant="konserhp"
    lightingRig={<TwilightConcertRig3D />}
    environment={<TerasLoketKonserEnvironment3D />}
    propKind="concertMerch"
  />
);
