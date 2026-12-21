import React from "react";
import ep64Timeline from "../data/ep64_timeline.json";
import { EpisodeSatireDirector3D } from "./EpisodeSatireDirector3D";
import {
  GoldenAfternoonBioskopRig3D,
  HalamanBioskopEp64Env3D,
} from "./HalamanBioskopEp64Assets3D";

/**
 * Paijo Episode 64 Special (v5.1 Living Kampung Cinema — STRICTLY 1 Consistent Location s0..s6):
 * Outdoor 24-Hour Cinema Plaza ("Halaman Luar Bioskop 24 Jam") + Paijo Metallic Doom Mask + Lost Captain Extra.
 * 'Avengers: Doomsday — Begadang Bioskop 24 Jam Rp 450 Ribu vs Layar Tancap Kampung!'
 */
export const SceneDirectorEp64: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={ep64Timeline}
    hookSceneId="hook_doomsday"
    phoneSceneId="phone_doomsday"
    screenVariant="doomsday"
    lightingRig={<GoldenAfternoonBioskopRig3D />}
    environment={<HalamanBioskopEp64Env3D />}
    paijoWearingDoomMask={true}
    propKind="popcornBucket"
    blockingMode="both_standing_stroll"
  />
);
