import React from "react";
import ep63Timeline from "../data/ep63_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  JalanSawahAct1Env3D,
  MiddayLivingKampungRig3D,
  SaungKaliAct2Env3D,
} from "./LivingSawahKaliEp63Assets3D";

/**
 * Paijo Episode 63 (v5.0 Living Kampung Cinema Pilot — 2-Act Story Continuity):
 * Act 1: Jalan Sawah + Grounded MPV/Scooter + Pixar Extras -> Act 2: Saung Kali + Fishing Pier.
 * 'Kredit Motor Panen Kampung vs Mobil Cicilan Mudik Kota!'
 */
export const SceneDirectorEp63: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep63Timeline}
    hookSceneId="hook_gengsi_roda"
    phoneSceneId="phone_gengsi_roda"
    screenVariant="gengsiroda"
    lightingRig={<MiddayLivingKampungRig3D />}
    environment={<JalanSawahAct1Env3D />}
    act2Environment={<SaungKaliAct2Env3D />}
    act2StartSceneId="tole_panic"
    paijoPropKind="fishingRod"
    propKind="vehicleBrochure"
    blockingMode="two_act_journey"
  />
);
