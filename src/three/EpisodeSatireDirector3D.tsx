import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MacroPhoneStage3D, SceneRendererSetup3D } from "./KampungAssets3D";
import {
  ArmPose3D,
  PaijoExpression3D,
  PaijoHandPose3D,
  PaijoRig3D,
} from "./PaijoRig3D";
import { ToleExpression3D, ToleRig3D } from "./ToleRig3D";
import type { PixarHandPose } from "./characterSculpt";

export type SatireTimelineScene = {
  id: string;
  speaker: string;
  startFrame: number;
  durationFrames: number;
  tingOffsetFrames?: number;
};

export type SatireTimelineData = {
  totalFrames: number;
  scenes: SatireTimelineScene[];
  mouthEnvelope: number[];
  mouthO?: number[];
  mouthWide?: number[];
};

export type BlockingMode3D =
  | "terrace_classic"
  | "both_standing_stroll"
  | "standing_swap_bench"
  | "walk_and_talk_pair"
  | "saung_lincak_shared"
  | "two_act_journey"
  | "kali_fishing_hangout";

export type PaijoPropKind3D = "none" | "esTeh" | "fishingRod";

export type EpisodeSatireDirectorProps = {
  timeline: SatireTimelineData;
  hookSceneId: string;
  phoneSceneId: string;
  screenVariant:
    | "videoai"
    | "wakil"
    | "resolusi"
    | "parkirliar"
    | "cashless"
    | "usahafomo"
    | "kelascuan"
    | "lokersyarat"
    | "splitbill"
    | "ulasanlima"
    | "pesanmager"
    | "konserhp"
    | "fomoemas"
    | "slowliving"
    | "matcha"
    | "komuter"
    | "rapat"
    | "kpr"
    | "gengsiroda"
    | "doomsday"
    | "skripsidoomsday"
    | "reviewdoomsday";
  lightingRig: React.ReactNode;
  environment: React.ReactNode;
  /** Optional Act 2 environment (legacy Ep 63 only; banned for Ep 64+ per v5.1 single-location rule). */
  act2Environment?: React.ReactNode;
  /** Scene ID where Act 2 begins (default: "tole_panic" right after the macro phone insert). */
  act2StartSceneId?: string;
  /** Optional Paijo held prop ("esTeh" or "fishingRod" in left hand during Act 2 / hangout). */
  paijoPropKind?: PaijoPropKind3D;
  /** Optional special-episode costume prop: Paijo wears sculpted 3D metallic parody Doctor Doom mask under peci. */
  paijoWearingDoomMask?: boolean;
  propKind:
    | "techCheck"
    | "campaignSwag"
    | "plannerBundle"
    | "parkingReceipt"
    | "cashlessPouch"
    | "franchiseKit"
    | "seminarKit"
    | "jobFolder"
    | "splitBillBag"
    | "reviewParcel"
    | "magerDelivery"
    | "concertMerch"
    | "goldJewelry"
    | "resortTote"
    | "matchaCarrier"
    | "commuterBag"
    | "presentationBinder"
    | "propertyBrochure"
    | "vehicleBrochure"
    | "popcornBucket"
    | "skripsiDoomsday"
    | "reviewTicketBundle";
  blockingMode?: BlockingMode3D;
};

const CameraRig: React.FC<{
  camPos: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}> = ({ camPos, lookAt, fov }) => {
  const { camera } = useThree();
  camera.position.set(camPos[0], camPos[1], camPos[2]);
  if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  return null;
};

/**
 * Shared v4.4 Pure Three.js Pixar scene director with coherent single-location dynamic blocking.
 */
export const EpisodeSatireDirector3D: React.FC<EpisodeSatireDirectorProps> = ({
  timeline,
  hookSceneId,
  phoneSceneId,
  screenVariant,
  lightingRig,
  environment,
  act2Environment,
  act2StartSceneId = "tole_panic",
  paijoPropKind = "none",
  paijoWearingDoomMask = false,
  propKind,
  blockingMode = "terrace_classic",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const activeScene =
    timeline.scenes.find((s) => frame >= s.startFrame && frame < s.startFrame + s.durationFrames) ??
    timeline.scenes[timeline.scenes.length - 1];

  const sceneId = activeScene.id;
  const localFrame = Math.max(0, frame - activeScene.startFrame);
  const rawMouth = timeline.mouthEnvelope[frame] ?? 0;
  const rawMouthO = timeline.mouthO?.[frame] ?? Math.max(0, Math.sin(frame * 0.43)) * rawMouth * 0.42;
  const rawMouthWide = timeline.mouthWide?.[frame] ?? Math.max(0, Math.cos(frame * 0.31)) * rawMouth * 0.38;

  const isClassic = blockingMode === "terrace_classic";
  const paijoTalking = activeScene.speaker === "paijo";
  const toleTalking = activeScene.speaker === "tole";
  const paijoMouth =
    sceneId === "punchline"
      ? isClassic
        ? Math.max(paijoTalking ? rawMouth : 0, 0.48)
        : paijoTalking
        ? Math.max(rawMouth, 0.18)
        : 0.12
      : paijoTalking
      ? rawMouth
      : 0;
  const paijoMouthWide =
    sceneId === "punchline"
      ? isClassic
        ? Math.max(paijoTalking ? rawMouthWide : 0, 0.56)
        : paijoTalking
        ? Math.max(rawMouthWide, 0.24)
        : 0.22
      : paijoTalking
      ? rawMouthWide
      : 0;
  const toleMouth =
    sceneId === "tole_panic"
      ? isClassic
        ? Math.max(toleTalking ? rawMouth : 0, 0.72)
        : toleTalking
        ? Math.max(rawMouth, 0.16)
        : 0.14
      : toleTalking
      ? rawMouth
      : 0;
  const toleMouthO =
    sceneId === "tole_panic"
      ? isClassic
        ? Math.max(toleTalking ? rawMouthO : 0, 0.78)
        : toleTalking
        ? Math.max(rawMouthO, 0.22)
        : 0.18
      : toleTalking
      ? rawMouthO
      : 0;

  const activeSceneIdx = Math.max(
    0,
    timeline.scenes.findIndex((s) => s.id === sceneId)
  );
  const act2StartIdx = act2Environment
    ? timeline.scenes.findIndex((s) => s.id === act2StartSceneId)
    : -1;
  const isAct2 = Boolean(act2Environment && act2StartIdx >= 0 && activeSceneIdx >= act2StartIdx);
  const activeEnvironment = isAct2 ? act2Environment : environment;

  const paijoHoldsEsTeh =
    paijoPropKind === "esTeh" &&
    (!act2Environment || isAct2 || blockingMode === "kali_fishing_hangout");
  const paijoHoldsRod =
    paijoPropKind === "fishingRod" &&
    (blockingMode === "kali_fishing_hangout" || (isAct2 && sceneId === "punchline"));
  const isPhoneMacro = sceneId === phoneSceneId;
  const tingOffset = activeScene.tingOffsetFrames ?? 10;
  const driftX = isPhoneMacro ? 0 : Math.sin(frame * 0.042) * 0.007;
  const driftY = isPhoneMacro ? 0 : Math.cos(frame * 0.035) * 0.005;

  let camPos: [number, number, number] = [0.06, 1.2, 2.52];
  let lookAt: [number, number, number] = [0.0, 1.04, -0.4];
  let fov = 48;

  let paijoPos: [number, number, number] = [-0.48, 0, -0.44];
  let paijoRotY = 0.26;
  let paijoSit = 1;
  let paijoExpr: PaijoExpression3D = "smug";
  let paijoLookX = 0.2;
  let paijoLookY = 0;
  let paijoHeadYaw = 0.14;
  let paijoHeadPitch = 0;
  let paijoHeadRoll = 0;
  let paijoTorsoLean = 0;
  let paijoLeftArm: ArmPose3D | undefined;
  let paijoRightArm: ArmPose3D | undefined;
  let paijoLeftHand: PaijoHandPose3D = "relaxed";
  let paijoRightHand: PaijoHandPose3D | undefined;

  let paijoWalk = 0;
  let tolePos: [number, number, number] = [0.34, 0, -0.04];
  let toleRotY = -0.26;
  let toleSit = 0;
  let toleWalk = 0;
  let toleExpr: ToleExpression3D = "happy";
  let toleLookX = -0.15;
  let toleLookY = 0;
  let toleHeadYaw = -0.12;
  let toleHeadPitch = 0;
  let toleHeadRoll = 0;
  let toleTorsoLean = 0;
  let toleLeftArm: ArmPose3D | undefined;
  let toleRightArm: ArmPose3D | undefined;
  let toleLeftHand: PixarHandPose | undefined;
  let toleRightHand: PixarHandPose | undefined;
  let toleHoldPhone = false;
  let tolePhoneHand: "left" | "right" | "chest" = "chest";
  let toleHoldProp = false;
  let toleSweat = 0;

  if (isClassic) {
  if (sceneId === hookSceneId) {
    const walkT = interpolate(localFrame, [0, 42], [0, 1], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    paijoPos = [-0.48, 0, -0.44];
    paijoRotY = 0.26;
    paijoSit = 1;
    paijoExpr = localFrame < 90 ? "calm" : "suspicious";
    paijoHeadYaw = 0.2;
    paijoLookX = 0.28;
    paijoLeftArm = { shoulderX: -0.44, shoulderY: 0.06, shoulderZ: -0.3, elbowX: -0.66, elbowZ: 0.14 };
    paijoRightArm = { shoulderX: -0.44, shoulderY: -0.06, shoulderZ: 0.28, elbowX: -0.66, elbowZ: -0.14 };

    tolePos = [interpolate(walkT, [0, 1], [0.68, 0.34]), 0, interpolate(walkT, [0, 1], [-0.84, -0.04])];
    toleRotY = -0.26;
    toleWalk = walkT < 0.99 ? localFrame * 0.3 * (1 - walkT * 0.35) : 0;
    toleExpr = "happy";
    toleHeadYaw = -0.12 + Math.sin(localFrame * 0.11) * 0.05;
    toleHeadPitch = -0.02;
    toleHoldProp = true;
    toleLeftArm = { shoulderX: -0.5 - Math.sin(localFrame * 0.16) * 0.08, shoulderY: 0.06, shoulderZ: -0.32, elbowX: -0.84, elbowZ: 0.18 };
    toleLeftHand = "open";
    toleRightArm = { shoulderX: -0.64 + Math.sin(localFrame * 0.12) * 0.04, shoulderY: -0.04, shoulderZ: 0.32, elbowX: -0.98, elbowZ: -0.06 };
    toleRightHand = "fist";

    const zoomIn = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], { extrapolateRight: "clamp" });
    camPos = [0.1, 1.24, interpolate(zoomIn, [0, 1], [2.92, 2.64])];
    lookAt = [0.0, 1.08, -0.44];
    fov = 52;
  } else if (sceneId === "paijo_heran") {
    const talkBeat = Math.sin(localFrame * 0.16) * 0.05;
    paijoPos = [-0.48, 0, -0.44];
    paijoRotY = 0.24;
    paijoSit = 1;
    paijoExpr = "suspicious";
    paijoHeadYaw = 0.12;
    paijoHeadPitch = 0.03;
    paijoHeadRoll = Math.sin(localFrame * 0.06) * 0.04;
    paijoLookX = 0.24;
    paijoLeftArm = { shoulderX: -0.52 - talkBeat, shoulderY: 0.06, shoulderZ: -0.34 - paijoMouth * 0.05, elbowX: -0.82 - talkBeat * 0.6, elbowZ: 0.18 };
    paijoLeftHand = paijoMouth > 0.22 ? "open" : "relaxed";
    paijoRightArm = { shoulderX: -0.68 + Math.sin(localFrame * 0.14) * 0.05, shoulderY: -0.12, shoulderZ: 0.3, elbowX: -0.78, elbowZ: -0.12 };
    paijoRightHand = "point";
    camPos = [0.08, 1.13, interpolate(localFrame, [0, activeScene.durationFrames], [0.92, 0.76], { extrapolateRight: "clamp" })];
    lookAt = [-0.45, 1.04, -0.42];
    fov = 43;
  } else if (sceneId === "tole_ngeles") {
    const handWave = Math.sin(localFrame * 0.18) * 0.08;
    tolePos = [0.34, 0, -0.06];
    toleRotY = -0.16;
    toleExpr = localFrame < 75 ? "lecture" : "awkward";
    toleHeadYaw = -0.1 + Math.sin(localFrame * 0.09) * 0.05;
    toleHeadPitch = -0.02;
    toleHeadRoll = Math.sin(localFrame * 0.08) * 0.04;
    toleHoldProp = true;
    toleLeftArm = { shoulderX: -0.48 - handWave, shoulderY: 0.06, shoulderZ: -0.32, elbowX: -0.84, elbowZ: 0.2 };
    toleLeftHand = "point";
    toleRightArm = { shoulderX: -0.64 + Math.sin(localFrame * 0.13) * 0.05, shoulderY: -0.06, shoulderZ: 0.32, elbowX: -0.98, elbowZ: -0.06 };
    toleRightHand = "fist";
    camPos = [0.52, 1.35, interpolate(localFrame, [0, activeScene.durationFrames], [1.62, 1.44], { extrapolateRight: "clamp" })];
    lookAt = [0.35, 1.23, -0.06];
    fov = 47;
  } else if (sceneId === "paijo_skakmat") {
    const snap = interpolate(localFrame, [0, 12], [0.94, 0.6], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const joltX = localFrame < 10 ? Math.sin(localFrame * 2.1) * (10 - localFrame) * 0.0028 : 0;
    paijoPos = [-0.48, 0, -0.44];
    paijoRotY = 0.24;
    paijoSit = 1;
    paijoExpr = localFrame < 70 ? "sideeye" : "smug";
    paijoLookX = interpolate(localFrame, [0, 14], [0.0, 0.85], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    paijoLookY = interpolate(localFrame, [0, 14], [0.0, -0.22], { extrapolateRight: "clamp" });
    paijoHeadYaw = 0.08;
    paijoHeadPitch = 0.04;
    paijoHeadRoll = -0.04;
    paijoTorsoLean = 0.08;
    paijoLeftArm = { shoulderX: -0.42, shoulderY: 0.1, shoulderZ: -0.32, elbowX: -0.78, elbowZ: 0.22 };
    paijoLeftHand = "fist";
    paijoRightArm = { shoulderX: -0.72 + Math.sin(localFrame * 0.15) * 0.06, shoulderY: -0.1, shoulderZ: 0.34, elbowX: -0.58, elbowZ: -0.1 };
    paijoRightHand = "point";
    camPos = [-0.04 + joltX, 1.13, snap];
    lookAt = [-0.45, 1.06, -0.42];
    fov = 40;
  } else if (sceneId === phoneSceneId) {
    camPos = [0, 10.02, 0.74];
    lookAt = [0, 10.0, 0];
    fov = 44;
  } else if (sceneId === "tole_panic") {
    const whip = interpolate(localFrame, [0, 9], [0.92, 0.52], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const shiver = Math.sin(frame * 1.9) * 0.005;
    tolePos = [0.36 + shiver, 0, -0.08];
    toleRotY = -0.14;
    toleExpr = "shocked";
    toleTorsoLean = -0.06;
    toleHeadPitch = -0.04;
    toleHeadRoll = Math.sin(frame * 1.35) * 0.03;
    toleSweat = localFrame * 0.052;
    toleHoldPhone = true;
    tolePhoneHand = "chest";
    camPos = [whip, 1.32, 1.2];
    lookAt = [0.35, 1.22, -0.08];
    fov = 46;
  } else if (sceneId === "punchline") {
    const laughBounce = Math.sin(frame * 0.34);
    paijoPos = [-0.36, 0, 0.06];
    paijoRotY = 0.34;
    paijoSit = 0;
    paijoExpr = "laugh";
    paijoHeadYaw = 0.14;
    paijoHeadPitch = -0.06 + laughBounce * 0.048;
    paijoHeadRoll = -0.04 + laughBounce * 0.03;
    paijoTorsoLean = -0.04 + laughBounce * 0.035;
    paijoLeftArm = { shoulderX: -0.54, shoulderY: 0.14, shoulderZ: -0.3, elbowX: -0.96, elbowZ: 0.4 };
    paijoLeftHand = "open";
    paijoRightArm = { shoulderX: -0.8 + laughBounce * 0.08, shoulderY: -0.06, shoulderZ: 0.44, elbowX: -0.3, elbowZ: -0.08 };
    paijoRightHand = "point";

    // Seated-Prop Rule v4.2: toleHoldPhone=false, leftHand="relaxed", raised seated rightArm
    tolePos = [0.12, 0, -0.42];
    toleRotY = -0.2;
    toleSit = 1;
    toleExpr = localFrame < 105 ? "awkward" : "defeated";
    toleLookX = -0.35;
    toleLookY = -0.25;
    toleHeadPitch = 0.12;
    toleTorsoLean = 0.1;
    toleSweat = 1.6;
    toleHoldPhone = false;
    toleLeftArm = { shoulderX: -0.48, shoulderY: 0.08, shoulderZ: -0.26, elbowX: -0.88, elbowZ: 0.16 };
    toleLeftHand = "relaxed";
    toleHoldProp = true;
    toleRightArm = { shoulderX: -0.94, shoulderY: -0.06, shoulderZ: 0.36, elbowX: -1.16, elbowZ: -0.06 };
    toleRightHand = "fist";

    const pull = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], { extrapolateRight: "clamp" });
    camPos = [-0.04, 1.18, interpolate(pull, [0, 1], [2.36, 2.74])];
    lookAt = [-0.06, 1.06, -0.3];
    fov = 50;
  }
  } else {
    // v5.0 Living Kampung Cinema Choreography (1–2 coherent story Acts, zero ping-pong teleporting).
    const isBenchSwap =
      blockingMode === "standing_swap_bench" || blockingMode === "two_act_journey";
    const isSaungShared =
      blockingMode === "saung_lincak_shared" || blockingMode === "kali_fishing_hangout";
    const isWalkPair = blockingMode === "walk_and_talk_pair";
    const paijoStandsInHook = blockingMode !== "kali_fishing_hangout";
    const basePaijoX = isWalkPair ? -0.42 : -0.44;
    const basePaijoZ = isWalkPair ? -0.14 : isBenchSwap ? -0.18 : isSaungShared ? -0.16 : -0.22;
    const baseToleX = 0.36;
    const baseToleZ = isBenchSwap || isSaungShared ? -0.04 : -0.08;

    if (sceneId === hookSceneId) {
      const walkT = interpolate(localFrame, [0, 42], [0, 1], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      paijoPos = isWalkPair
        ? [interpolate(walkT, [0, 1], [-0.56, basePaijoX]), 0, interpolate(walkT, [0, 1], [-0.52, basePaijoZ])]
        : [basePaijoX, 0, basePaijoZ];
      paijoWalk = isWalkPair && walkT < 0.99 ? localFrame * 0.26 * (1 - walkT * 0.35) : 0;
      paijoRotY = 0.28;
      paijoSit = paijoStandsInHook ? 0 : 1;
      paijoExpr = localFrame < 90 ? "calm" : "suspicious";
      paijoHeadYaw = 0.18;
      paijoLookX = 0.26;
      paijoLeftArm = { shoulderX: -0.32, shoulderY: 0.06, shoulderZ: -0.24, elbowX: -0.58, elbowZ: 0.14 };
      paijoRightArm = { shoulderX: -0.36, shoulderY: -0.06, shoulderZ: 0.24, elbowX: -0.62, elbowZ: -0.12 };

      tolePos = [interpolate(walkT, [0, 1], [0.72, baseToleX]), 0, interpolate(walkT, [0, 1], [-0.58, baseToleZ])];
      toleRotY = -0.26;
      toleWalk = walkT < 0.99 ? localFrame * 0.3 * (1 - walkT * 0.35) : 0;
      toleExpr = "happy";
      toleHeadYaw = -0.12 + Math.sin(localFrame * 0.11) * 0.05;
      toleHeadPitch = -0.02;
      toleHoldProp = true;
      toleLeftArm = { shoulderX: -0.5 - Math.sin(localFrame * 0.16) * 0.08, shoulderY: 0.06, shoulderZ: -0.32, elbowX: -0.84, elbowZ: 0.18 };
      toleLeftHand = "open";
      toleRightArm = { shoulderX: -0.64 + Math.sin(localFrame * 0.12) * 0.04, shoulderY: -0.04, shoulderZ: 0.32, elbowX: -0.98, elbowZ: -0.06 };
      toleRightHand = "fist";

      const zoomIn = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], { extrapolateRight: "clamp" });
      camPos = [0.04, 1.32, interpolate(zoomIn, [0, 1], [3.08, 2.74])];
      lookAt = [0.0, 1.18, -0.44];
      fov = 52;
    } else if (sceneId === "paijo_heran") {
      const talkBeat = Math.sin(localFrame * 0.16) * 0.05;
      paijoPos = [basePaijoX, 0, basePaijoZ];
      paijoRotY = 0.26;
      paijoSit = 0;
      paijoExpr = "suspicious";
      paijoHeadYaw = 0.12;
      paijoHeadPitch = 0.02;
      paijoHeadRoll = Math.sin(localFrame * 0.06) * 0.04;
      paijoLookX = 0.24;
      paijoLeftArm = { shoulderX: -0.48 - talkBeat, shoulderY: 0.06, shoulderZ: -0.32 - paijoMouth * 0.05, elbowX: -0.78 - talkBeat * 0.5, elbowZ: 0.16 };
      paijoLeftHand = paijoMouth > 0.2 ? "open" : "relaxed";
      paijoRightArm = { shoulderX: -0.64 + Math.sin(localFrame * 0.14) * 0.05, shoulderY: -0.1, shoulderZ: 0.3, elbowX: -0.72, elbowZ: -0.1 };
      paijoRightHand = "point";
      tolePos = [baseToleX, 0, baseToleZ];
      toleHoldProp = true;
      camPos = [0.16, 1.32, interpolate(localFrame, [0, activeScene.durationFrames], [1.34, 1.12], { extrapolateRight: "clamp" })];
      lookAt = [basePaijoX + 0.04, 1.24, basePaijoZ - 0.12];
      fov = 44;
    } else if (sceneId === "tole_ngeles") {
      const handWave = Math.sin(localFrame * 0.18) * 0.08;
      paijoPos = [basePaijoX, 0, basePaijoZ];
      paijoSit = 0;
      tolePos = [baseToleX, 0, baseToleZ];
      toleRotY = -0.18;
      toleExpr = localFrame < 75 ? "lecture" : "awkward";
      toleHeadYaw = -0.1 + Math.sin(localFrame * 0.09) * 0.05;
      toleHeadPitch = -0.02;
      toleHeadRoll = Math.sin(localFrame * 0.08) * 0.04;
      toleHoldProp = true;
      toleLeftArm = { shoulderX: -0.48 - handWave, shoulderY: 0.06, shoulderZ: -0.32, elbowX: -0.84, elbowZ: 0.2 };
      toleLeftHand = "point";
      toleRightArm = { shoulderX: -0.64 + Math.sin(localFrame * 0.13) * 0.05, shoulderY: -0.06, shoulderZ: 0.32, elbowX: -0.98, elbowZ: -0.06 };
      toleRightHand = "fist";
      camPos = [0.54, 1.36, interpolate(localFrame, [0, activeScene.durationFrames], [1.68, 1.48], { extrapolateRight: "clamp" })];
      lookAt = [baseToleX - 0.02, 1.24, baseToleZ - 0.12];
      fov = 47;
    } else if (sceneId === "paijo_skakmat") {
      const snap = interpolate(localFrame, [0, 12], [1.46, 1.24], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const joltX = localFrame < 10 ? Math.sin(localFrame * 2.1) * (10 - localFrame) * 0.0028 : 0;
      paijoPos = [basePaijoX, 0, basePaijoZ];
      paijoRotY = 0.24;
      paijoSit = 0;
      paijoExpr = localFrame < 65 ? "sideeye" : "smug";
      paijoLookX = interpolate(localFrame, [0, 14], [0.0, 0.78], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
      paijoLookY = interpolate(localFrame, [0, 14], [0.0, -0.18], { extrapolateRight: "clamp" });
      paijoHeadYaw = 0.08;
      paijoHeadPitch = 0.01;
      paijoHeadRoll = -0.04;
      paijoTorsoLean = 0.04;
      paijoLeftArm = { shoulderX: -0.38, shoulderY: 0.1, shoulderZ: -0.3, elbowX: -0.74, elbowZ: 0.22 };
      paijoLeftHand = "fist";
      paijoRightArm = { shoulderX: -0.7 + Math.sin(localFrame * 0.15) * 0.06, shoulderY: -0.1, shoulderZ: 0.34, elbowX: -0.56, elbowZ: -0.1 };
      paijoRightHand = "point";
      tolePos = [baseToleX, 0, baseToleZ];
      camPos = [-0.02 + joltX, 1.3, snap];
      lookAt = [basePaijoX + 0.03, 1.18, basePaijoZ - 0.1];
      fov = 44;
    } else if (sceneId === phoneSceneId) {
      camPos = [0, 10.02, 0.74];
      lookAt = [0, 10.0, 0];
      fov = 44;
    } else if (sceneId === "tole_panic") {
      const whip = interpolate(localFrame, [0, 9], [0.94, 0.54], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const shiver = Math.sin(frame * 1.9) * 0.004;
      paijoPos = [basePaijoX, 0, basePaijoZ];
      paijoSit = 0;
      tolePos = [baseToleX + shiver, 0, baseToleZ];
      toleRotY = -0.16;
      toleExpr = "shocked";
      toleLookY = -0.32;
      toleTorsoLean = -0.04;
      toleHeadPitch = 0.12;
      toleHeadRoll = Math.sin(frame * 1.35) * 0.025;
      toleSweat = localFrame * 0.052;
      toleHoldPhone = true;
      tolePhoneHand = "chest";
      camPos = [whip, 1.34, 1.26];
      lookAt = [baseToleX, 1.24, baseToleZ - 0.06];
      fov = 46;
    } else if (sceneId === "punchline") {
      const laughBounce = Math.sin(frame * 0.34);
      paijoExpr = "laugh";
      paijoHeadYaw = 0.14;
      paijoHeadPitch = -0.05 + laughBounce * 0.04;
      paijoHeadRoll = -0.03 + laughBounce * 0.025;
      paijoTorsoLean = -0.03 + laughBounce * 0.028;
      paijoLeftArm = { shoulderX: -0.46, shoulderY: 0.12, shoulderZ: -0.28, elbowX: -0.84, elbowZ: 0.32 };
      paijoLeftHand = "open";
      paijoRightArm = { shoulderX: -0.72 + laughBounce * 0.06, shoulderY: -0.16, shoulderZ: 0.42, elbowX: -0.36, elbowZ: -0.1 };
      paijoRightHand = "point";

      toleExpr = localFrame < 95 ? "awkward" : "defeated";
      toleLookX = -0.32;
      toleLookY = -0.24;
      toleHeadPitch = 0.14;
      toleTorsoLean = 0.11;
      toleSweat = 1.4;
      toleHoldPhone = false;
      toleHoldProp = true;
      toleLeftHand = "relaxed";
      toleRightHand = "fist";

      if (isSaungShared) {
        paijoPos = [-0.46, 0, -0.44];
        paijoRotY = 0.28;
        paijoSit = 1;
        tolePos = [0.24, 0, -0.44];
        toleRotY = -0.22;
        toleSit = 1;
        toleLeftArm = { shoulderX: -0.46, shoulderY: 0.08, shoulderZ: -0.26, elbowX: -0.82, elbowZ: 0.16 };
        toleRightArm = { shoulderX: -1.02, shoulderY: -0.06, shoulderZ: 0.36, elbowX: -1.24, elbowZ: -0.06 };
      } else if (isBenchSwap) {
        paijoPos = [-0.42, 0, -0.44];
        paijoRotY = 0.26;
        paijoSit = 1;
        tolePos = [0.34, 0, -0.06];
        toleRotY = -0.2;
        toleSit = 0;
        toleLeftArm = { shoulderX: -0.34, shoulderY: 0.04, shoulderZ: -0.22, elbowX: -0.44, elbowZ: 0.12 };
        toleRightArm = { shoulderX: -0.58, shoulderY: -0.04, shoulderZ: 0.3, elbowX: -0.88, elbowZ: -0.06 };
      } else {
        paijoPos = [basePaijoX + 0.04, 0, -0.1];
        paijoRotY = 0.3;
        paijoSit = 0;
        tolePos = [baseToleX - 0.02, 0, -0.16];
        toleRotY = -0.2;
        toleSit = 0;
        toleLeftArm = { shoulderX: -0.32, shoulderY: 0.04, shoulderZ: -0.22, elbowX: -0.42, elbowZ: 0.12 };
        toleRightArm = { shoulderX: -0.58, shoulderY: -0.04, shoulderZ: 0.3, elbowX: -0.88, elbowZ: -0.06 };
      }

      const pull = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], { extrapolateRight: "clamp" });
      camPos = [0.0, 1.3, interpolate(pull, [0, 1], [2.56, 2.94])];
      lookAt = [0.0, 1.15, -0.36];
      fov = 51;
    }
  }

  return (
    <ThreeCanvas
      dpr={1}
      shadows
      width={width}
      height={height}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.06 }}
      camera={{ position: camPos, fov, near: 0.05, far: 60 }}
    >
      <SceneRendererSetup3D exposure={1.06} envIntensity={0.44} />
      <CameraRig camPos={[camPos[0] + driftX, camPos[1] + driftY, camPos[2]]} lookAt={lookAt} fov={fov} />
      {lightingRig}

      <group visible={!isPhoneMacro}>
        {activeEnvironment}
        <PaijoRig3D
          frame={frame}
          position={paijoPos}
          rotationY={paijoRotY}
          expression={paijoExpr}
          mouthOpen={paijoMouth}
          mouthO={paijoTalking ? rawMouthO : 0}
          mouthWide={paijoMouthWide}
          eyeLookX={paijoLookX}
          eyeLookY={paijoLookY}
          headYaw={paijoHeadYaw}
          headPitch={paijoHeadPitch}
          headRoll={paijoHeadRoll}
          torsoLean={paijoTorsoLean}
          walkPhase={paijoWalk}
          sitProgress={paijoSit}
          leftArm={paijoLeftArm}
          rightArm={paijoRightArm}
          leftHandPose={paijoLeftHand}
          rightHandPose={paijoRightHand}
          holdingEsTeh={paijoHoldsEsTeh}
          esTehShake={0}
          holdingFishingRod={paijoHoldsRod}
          wearingDoomMask={paijoWearingDoomMask}
        />
        <ToleRig3D
          frame={frame}
          position={tolePos}
          rotationY={toleRotY}
          expression={toleExpr}
          mouthOpen={toleMouth}
          mouthO={toleMouthO}
          mouthWide={toleTalking ? rawMouthWide : 0}
          eyeLookX={toleLookX}
          eyeLookY={toleLookY}
          headYaw={toleHeadYaw}
          headPitch={toleHeadPitch}
          headRoll={toleHeadRoll}
          torsoLean={toleTorsoLean}
          walkPhase={toleWalk}
          sitProgress={toleSit}
          leftArm={toleLeftArm}
          rightArm={toleRightArm}
          leftHandPose={toleLeftHand}
          rightHandPose={toleRightHand}
          holdingPhone={toleHoldPhone}
          phoneHand={tolePhoneHand}
          phoneFacingBack={true}
          phoneScreenOn={false}
          phoneScreenVariant={screenVariant}
          holdingTechCheckBag={toleHoldProp && propKind === "techCheck"}
          holdingCampaignSwagBag={toleHoldProp && propKind === "campaignSwag"}
          holdingPlannerBundleBag={toleHoldProp && propKind === "plannerBundle"}
          holdingParkingReceiptBag={toleHoldProp && propKind === "parkingReceipt"}
          holdingCashlessPouch={toleHoldProp && propKind === "cashlessPouch"}
          holdingFranchiseKitBag={toleHoldProp && propKind === "franchiseKit"}
          holdingSeminarKitBag={toleHoldProp && propKind === "seminarKit"}
          holdingJobFolderBag={toleHoldProp && propKind === "jobFolder"}
          holdingSplitBillBag={toleHoldProp && propKind === "splitBillBag"}
          holdingReviewParcelBag={toleHoldProp && propKind === "reviewParcel"}
          holdingMagerDeliveryBag={toleHoldProp && propKind === "magerDelivery"}
          holdingConcertMerchBag={toleHoldProp && propKind === "concertMerch"}
          holdingGoldJewelryBag={toleHoldProp && propKind === "goldJewelry"}
          holdingResortTote={toleHoldProp && propKind === "resortTote"}
          holdingMatchaCarrier={toleHoldProp && propKind === "matchaCarrier"}
          holdingCommuterBag={toleHoldProp && propKind === "commuterBag"}
          holdingPresentationBinder={toleHoldProp && propKind === "presentationBinder"}
          holdingPropertyBrochureBag={toleHoldProp && propKind === "propertyBrochure"}
          holdingVehicleBrochureBag={toleHoldProp && propKind === "vehicleBrochure"}
          holdingPopcornCollectorBucket={toleHoldProp && propKind === "popcornBucket"}
          holdingSkripsiDoomsdayBinder={toleHoldProp && propKind === "skripsiDoomsday"}
          holdingReviewTicketBundle={toleHoldProp && propKind === "reviewTicketBundle"}
          sweatProgress={toleSweat}
        />
      </group>

      {isPhoneMacro && (
        <MacroPhoneStage3D localFrame={localFrame} tingOffset={tingOffset} screenVariant={screenVariant} />
      )}
    </ThreeCanvas>
  );
};
