import React from "react";
import ep60Timeline from "../data/ep60_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  TerasPosKomuterEnvironment3D,
  TwilightPosKomuterRig3D,
} from "./TerasPosKomuterAssets3D";

/**
 * Paijo Episode 60 (v4.4 Dynamic Blocking — Paijo stands then sits at punchline):
 * 'Pejuang Komuter "Tua di Jalan" vs Sepeda Kampung!'
 */
export const SceneDirectorEp60: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep60Timeline}
    hookSceneId="hook_komuter"
    phoneSceneId="phone_komuter"
    screenVariant="komuter"
    lightingRig={<TwilightPosKomuterRig3D />}
    environment={<TerasPosKomuterEnvironment3D />}
    propKind="commuterBag"
    blockingMode="standing_swap_bench"
  />
);
