import React from "react";
import timelineData from "../data/ep66_timeline.json";
import { EpisodeSatireDirector3D, type SatireTimelineData } from "./EpisodeSatireDirector3D";
import {
  GoldenEveningBalaiRig3D,
  HalamanBalaiRapatEp66Env3D,
} from "./HalamanBalaiRapatEp66Assets3D";

const timeline = timelineData as SatireTimelineData;

/**
 * Episode 66 Special Finale (v5.1 Living Kampung Cinema — STRICTLY 1 Consistent Location s0..s6):
 * Halaman Balai Warga / Pendopo Rapat RT Sore (GoldenEvening 17:15) + Paijo in forged 3D Doctor Doom Mask
 * + running-gag parody extra "kapten_nyasar" + Tole carrying "Review & Ticket Bundle" prop!
 */
export const SceneDirectorEp66: React.FC = () => (
  <EpisodeSatireDirector3D
    timeline={timeline}
    hookSceneId="hook_review"
    phoneSceneId="phone_review"
    screenVariant="reviewdoomsday"
    propKind="reviewTicketBundle"
    blockingMode="walk_and_talk_pair"
    paijoPropKind="none"
    paijoWearingDoomMask={true}
    lightingRig={<GoldenEveningBalaiRig3D />}
    environment={<HalamanBalaiRapatEp66Env3D />}
  />
);
