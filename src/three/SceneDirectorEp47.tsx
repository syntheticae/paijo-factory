import React from "react";
import ep47Timeline from "../data/ep47_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  CrispBookshopMorningRig3D,
  TerasTokoAgendaBaruEnvironment3D,
} from "./TerasTokoAgendaBaruAssets3D";

/** Deterministic 3D Pixar-grade scene director for Paijo Episode 47 (Konten-47). */
export const SceneDirectorEp47: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep47Timeline}
    hookSceneId="hook_resolusi"
    phoneSceneId="phone_resolusi"
    screenVariant="resolusi"
    lightingRig={<CrispBookshopMorningRig3D />}
    environment={<TerasTokoAgendaBaruEnvironment3D />}
    propKind="plannerBundle"
  />
);
