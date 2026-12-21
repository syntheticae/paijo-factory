import React from "react";
import ep58Timeline from "../data/ep58_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  MiddaySaungWisataRig3D,
  TerasSaungWisataEnvironment3D,
} from "./TerasSaungWisataAssets3D";

/**
 * Paijo Episode 58 (v4.4 Dynamic Blocking — single coherent saung terrace):
 * 'Wisata "Slow Living" Rp 2,5 Juta vs Hidup Kampung Gratis!'
 */
export const SceneDirectorEp58: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep58Timeline}
    hookSceneId="hook_wisata"
    phoneSceneId="phone_slowliving"
    screenVariant="slowliving"
    lightingRig={<MiddaySaungWisataRig3D />}
    environment={<TerasSaungWisataEnvironment3D />}
    propKind="resortTote"
    blockingMode="saung_lincak_shared"
  />
);
