import React from "react";
import timelineData from "../data/ep65_timeline.json";
import { EpisodeSatireDirector3D, type SatireTimelineData } from "./EpisodeSatireDirector3D";
import { LayarTancapEp65Env3D, TwilightLayarTancapRig3D } from "./LayarTancapEp65Assets3D";

const timeline = timelineData as SatireTimelineData;

/**
 * Episode 65 Special (v5.1 Living Kampung Cinema — STRICTLY 1 Consistent Location s0..s5):
 * Lapangan Layar Tancap Kampung Senja (Twilight) + Paijo in forged 3D Doctor Doom Mask + Es Teh
 * + running-gag parody extra "kapten_nyasar" + Tole carrying "SKRIPSI DOOMSDAY" binder stack!
 */
export const SceneDirectorEp65: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={timeline}
    hookSceneId="hook_skripsi"
    phoneSceneId="phone_skripsi"
    screenVariant="skripsidoomsday"
    propKind="skripsiDoomsday"
    blockingMode="standing_swap_bench"
    paijoPropKind="esTeh"
    paijoWearingDoomMask={true}
    lightingRig={<TwilightLayarTancapRig3D />}
    environment={<LayarTancapEp65Env3D />}
  />
);
