import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import timeline from "../data/ep03_timeline.json";
import { SceneRendererSetup3D } from "./KampungAssets3D";
import {
  FloorCoinMacroStage3D,
  NightPorchRig3D,
  TerasMalamEnvironment3D,
} from "./TerasMalamAssets3D";
import {
  ArmPose3D,
  PaijoExpression3D,
  PaijoHandPose3D,
  PaijoRig3D,
} from "./PaijoRig3D";
import { ToleExpression3D, ToleRig3D } from "./ToleRig3D";
import type { PixarHandPose } from "./characterSculpt";

type SceneEntry = (typeof timeline.scenes)[number];
type TimelineWithFormants = typeof timeline & {
  mouthO?: number[];
  mouthWide?: number[];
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
 * Deterministic 3D Pixar-grade scene director for Paijo Episode 3 (Konten-3).
 * Set: Teras Rumah Kayu Kampung Malam (20:15) — Mitos "Jangan Nyapu Malam".
 */
export const SceneDirectorEp03: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const tl = timeline as TimelineWithFormants;
  const activeScene: SceneEntry =
    tl.scenes.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationFrames
    ) ?? tl.scenes[tl.scenes.length - 1];

  const sceneId = activeScene.id;
  const localFrame = Math.max(0, frame - activeScene.startFrame);

  const rawMouth = tl.mouthEnvelope[frame] ?? 0;
  const rawMouthO =
    tl.mouthO?.[frame] ?? Math.max(0, Math.sin(frame * 0.43)) * rawMouth * 0.42;
  const rawMouthWide =
    tl.mouthWide?.[frame] ?? Math.max(0, Math.cos(frame * 0.31)) * rawMouth * 0.38;

  const paijoTalking = activeScene.speaker === "paijo";
  const toleTalking = activeScene.speaker === "tole";
  const paijoMouth =
    sceneId === "punchline"
      ? Math.max(paijoTalking ? rawMouth : 0, 0.48)
      : paijoTalking
      ? rawMouth
      : 0;
  const paijoMouthWide =
    sceneId === "punchline"
      ? Math.max(paijoTalking ? rawMouthWide : 0, 0.56)
      : paijoTalking
      ? rawMouthWide
      : 0;
  const toleMouth =
    sceneId === "tole_kaget"
      ? Math.max(toleTalking ? rawMouth : 0, 0.68)
      : toleTalking
      ? rawMouth
      : 0;
  const toleMouthO =
    sceneId === "tole_kaget"
      ? Math.max(toleTalking ? rawMouthO : 0, 0.74)
      : toleTalking
      ? rawMouthO
      : 0;

  const isFloorMacro = sceneId === "floor_coin_macro";
  const tingOffset =
    "tingOffsetFrames" in activeScene ? (activeScene.tingOffsetFrames ?? 10) : 10;

  const driftX = isFloorMacro ? 0 : Math.sin(frame * 0.042) * 0.007;
  const driftY = isFloorMacro ? 0 : Math.cos(frame * 0.035) * 0.005;

  let camPos: [number, number, number] = [0.06, 1.18, 2.32];
  let lookAt: [number, number, number] = [0.0, 0.96, -0.35];
  let fov = 48;

  // Paijo defaults (seated cleanly atop teak porch bench at y = 0.446)
  let paijoPos: [number, number, number] = [-0.50, 0, -0.44];
  let paijoRotY = 0.24;
  let paijoSit = 1;
  let paijoExpr: PaijoExpression3D = "smug";
  let paijoLookX = 0.18;
  let paijoLookY = 0;
  let paijoHeadYaw = 0.14;
  let paijoHeadPitch = 0;
  let paijoHeadRoll = 0;
  let paijoTorsoLean = 0;
  let paijoLeftArm: ArmPose3D | undefined;
  let paijoRightArm: ArmPose3D | undefined;
  let paijoLeftHand: PaijoHandPose3D = "relaxed";
  let paijoRightHand: PaijoHandPose3D | undefined;
  let paijoHoldEsTeh = true;

  // Tole defaults (standing flush on raised terracotta terrace y = 0)
  let tolePos: [number, number, number] = [0.36, 0, 0.02];
  let toleRotY = -0.32;
  let toleSit = 0;
  let toleExpr: ToleExpression3D = "happy";
  let toleLookX = -0.15;
  let toleLookY = 0;
  let toleHeadYaw = -0.14;
  let toleHeadPitch = 0;
  let toleHeadRoll = 0;
  let toleTorsoLean = 0;
  let toleLeftArm: ArmPose3D | undefined;
  let toleRightArm: ArmPose3D | undefined;
  let toleLeftHand: PixarHandPose | undefined;
  let toleRightHand: PixarHandPose | undefined;
  let toleHoldBroom = true;
  let toleBroomSweep = 0;
  let toleSweat = 0;

  if (sceneId === "hook_nyapu") {
    const sweepWave = Math.sin(localFrame * 0.22);
    const gestureBlend = interpolate(localFrame, [10, 32], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    paijoPos = [-0.50, 0, -0.44];
    paijoRotY = 0.24;
    paijoSit = 1;
    paijoExpr = localFrame < 80 ? "calm" : "suspicious";
    paijoHoldEsTeh = true;
    paijoHeadYaw = 0.16;
    paijoLookX = 0.24;
    paijoLeftArm = {
      shoulderX: -0.44,
      shoulderY: 0.06,
      shoulderZ: -0.30,
      elbowX: -0.66,
      elbowZ: 0.14,
    };
    paijoLeftHand = "relaxed";

    tolePos = [0.34, 0, 0.02];
    toleRotY = -0.34;
    toleSit = 0;
    toleExpr = localFrame < 92 ? "happy" : "curious";
    toleHeadYaw = -0.18 + Math.sin(localFrame * 0.08) * 0.05;
    toleHeadPitch = localFrame < 92 ? 0.04 : -0.02;
    toleLookX = -0.20;
    toleHoldBroom = true;
    toleBroomSweep = sweepWave * 0.72 * gestureBlend;
    toleRightArm = {
      shoulderX: -0.60 + sweepWave * 0.10 * gestureBlend,
      shoulderY: 0.06,
      shoulderZ: 0.34 + sweepWave * 0.14 * gestureBlend,
      elbowX: -0.44,
      elbowZ: -0.06,
    };
    toleRightHand = "holdGlass";
    toleLeftArm = {
      shoulderX: -0.32,
      shoulderY: 0.04,
      shoulderZ: -0.22,
      elbowX: -0.58 + Math.sin(localFrame * 0.18) * 0.08,
      elbowZ: 0.16,
    };
    toleLeftHand = localFrame >= 92 ? "open" : "relaxed";

    const zoomIn = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], {
      extrapolateRight: "clamp",
    });
    camPos = [0.08, 1.14, interpolate(zoomIn, [0, 1], [2.64, 2.34])];
    lookAt = [-0.02, 1.05, -0.45];
    fov = 49;
  } else if (sceneId === "paijo_pamali") {
    const sipLift = interpolate(localFrame, [0, 16, 38], [0.22, 1.0, 0.0], {
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    const talkBeat = Math.sin(localFrame * 0.16) * (0.08 + paijoMouth * 0.12);

    paijoPos = [-0.50, 0, -0.44];
    paijoRotY = 0.28;
    paijoSit = 1;
    paijoExpr = localFrame < 140 ? "suspicious" : "smug";
    paijoHoldEsTeh = true;
    paijoHeadYaw = 0.16 + Math.sin(localFrame * 0.07) * 0.04;
    paijoHeadPitch = -0.02 - sipLift * 0.06;
    paijoHeadRoll = Math.sin(localFrame * 0.06) * 0.04;
    paijoTorsoLean = 0.04;
    paijoLookX = 0.22;
    paijoLeftArm = {
      shoulderX: -0.56 - talkBeat,
      shoulderY: 0.06,
      shoulderZ: -0.36 - paijoMouth * 0.05,
      elbowX: -0.84 - talkBeat * 0.6,
      elbowZ: 0.18,
    };
    paijoLeftHand = Math.sin(localFrame * 0.08) > 0 ? "point" : "open";
    paijoRightArm = {
      shoulderX: interpolate(sipLift, [0, 1], [-0.72, -1.04]),
      shoulderY: interpolate(sipLift, [0, 1], [-0.18, -0.34]),
      shoulderZ: interpolate(sipLift, [0, 1], [0.18, 0.12]),
      elbowX: interpolate(sipLift, [0, 1], [-0.74, -1.06]),
      elbowZ: interpolate(sipLift, [0, 1], [-0.12, -0.22]),
    };
    paijoRightHand = "holdGlass";

    camPos = [
      0.06,
      1.12,
      interpolate(localFrame, [0, activeScene.durationFrames], [0.88, 0.72], {
        extrapolateRight: "clamp",
      }),
    ];
    lookAt = [-0.47, 1.02, -0.42];
    fov = 42;
  } else if (sceneId === "tole_bingung") {
    const talkBeat = Math.sin(localFrame * 0.22) * (0.12 + toleMouth * 0.14);

    tolePos = [0.36, 0, -0.04];
    toleRotY = -0.34;
    toleSit = 0;
    toleExpr = "curious";
    toleHeadYaw = -0.14 + Math.sin(localFrame * 0.09) * 0.06;
    toleHeadRoll = Math.sin(localFrame * 0.08) * 0.05;
    toleLookX = -0.18;
    toleHoldBroom = true;
    toleBroomSweep = Math.sin(localFrame * 0.05) * 0.06;
    toleRightArm = {
      shoulderX: -0.48,
      shoulderY: 0.04,
      shoulderZ: 0.30,
      elbowX: -0.44,
      elbowZ: -0.06,
    };
    toleRightHand = "holdGlass";
    toleLeftArm = {
      shoulderX: -0.78 + talkBeat,
      shoulderY: 0.08,
      shoulderZ: -0.38 - Math.abs(talkBeat) * 0.30,
      elbowX: -0.84 - talkBeat * 0.7,
      elbowZ: 0.20,
    };
    toleLeftHand = Math.sin(localFrame * 0.09) > -0.2 ? "open" : "point";

    camPos = [
      -0.02,
      1.32,
      interpolate(localFrame, [0, activeScene.durationFrames], [1.22, 1.08], {
        extrapolateRight: "clamp",
      }),
    ];
    lookAt = [0.36, 1.25, -0.04];
    fov = 44;
  } else if (sceneId === "paijo_logika") {
    const snap = interpolate(localFrame, [0, 12], [0.94, 0.58], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const joltX =
      localFrame < 10 ? Math.sin(localFrame * 2.1) * (10 - localFrame) * 0.0028 : 0;

    paijoPos = [-0.50, 0, -0.44];
    paijoRotY = 0.24;
    paijoSit = 1;
    paijoHoldEsTeh = false;
    paijoExpr = localFrame < 62 ? "sideeye" : "smug";
    paijoLookX = interpolate(localFrame, [0, 14], [0.0, 0.82], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    paijoLookY = interpolate(localFrame, [0, 14], [0.0, -0.20], {
      extrapolateRight: "clamp",
    });
    paijoHeadYaw = 0.10;
    paijoHeadPitch = 0.03;
    paijoHeadRoll = -0.04;
    paijoTorsoLean = 0.07;
    paijoLeftArm = {
      shoulderX: -0.42,
      shoulderY: 0.10,
      shoulderZ: -0.32,
      elbowX: -0.78,
      elbowZ: 0.22,
    };
    paijoLeftHand = "fist";
    paijoRightArm = {
      shoulderX: -0.74 + Math.sin(localFrame * 0.15) * 0.06,
      shoulderY: -0.10,
      shoulderZ: 0.34,
      elbowX: -0.56,
      elbowZ: -0.10,
    };
    paijoRightHand = "point";

    camPos = [-0.04 + joltX, 1.12, snap];
    lookAt = [-0.47, 1.05, -0.42];
    fov = 40;
  } else if (sceneId === "floor_coin_macro") {
    camPos = [0, 10.02, 0.84];
    lookAt = [0, 10.0, 0];
    fov = 44;
  } else if (sceneId === "tole_kaget") {
    const whip = interpolate(localFrame, [0, 9], [-0.44, 0.04], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const shiver = Math.sin(frame * 1.9) * 0.005;

    tolePos = [0.36 + shiver, 0, -0.06];
    toleRotY = -0.24;
    toleSit = 0;
    toleExpr = "shocked";
    toleTorsoLean = 0.06;
    toleLookX = -0.14;
    toleLookY = -0.34;
    toleHeadPitch = 0.14;
    toleHeadRoll = Math.sin(frame * 1.35) * 0.03;
    toleSweat = localFrame * 0.045;
    toleHoldBroom = true;
    toleBroomSweep = 0;
    toleRightArm = {
      shoulderX: -0.52,
      shoulderY: 0.04,
      shoulderZ: 0.32,
      elbowX: -0.48,
      elbowZ: -0.06,
    };
    toleRightHand = "holdGlass";
    toleLeftArm = {
      shoulderX: -0.76,
      shoulderY: 0.10,
      shoulderZ: -0.34,
      elbowX: -1.16,
      elbowZ: 0.26,
    };
    toleLeftHand = "open";

    camPos = [whip, 1.30, 1.18];
    lookAt = [0.36, 1.22, -0.06];
    fov = 46;
  } else if (sceneId === "punchline") {
    const laughBounce = Math.sin(frame * 0.34);

    paijoPos = [-0.42, 0, 0.06];
    paijoRotY = 0.34;
    paijoSit = 0;
    paijoHoldEsTeh = false;
    paijoExpr = "laugh";
    paijoHeadYaw = 0.14;
    paijoHeadPitch = -0.06 + laughBounce * 0.048;
    paijoHeadRoll = -0.04 + laughBounce * 0.03;
    paijoTorsoLean = -0.04 + laughBounce * 0.035;
    paijoLeftArm = {
      shoulderX: -0.54,
      shoulderY: 0.14,
      shoulderZ: -0.30,
      elbowX: -0.96,
      elbowZ: 0.40,
    };
    paijoLeftHand = "open";
    paijoRightArm = {
      shoulderX: -0.80 + laughBounce * 0.08,
      shoulderY: -0.06,
      shoulderZ: 0.44,
      elbowX: -0.30,
      elbowZ: -0.08,
    };
    paijoRightHand = "point";

    tolePos = [0.14, 0, -0.42];
    toleRotY = -0.20;
    toleSit = 1;
    toleHoldBroom = false;
    toleExpr = localFrame < 140 ? "awkward" : "defeated";
    toleLookX = -0.35;
    toleLookY = -0.25;
    toleHeadPitch = 0.12;
    toleTorsoLean = 0.10;
    toleLeftArm = {
      shoulderX: -0.44,
      shoulderY: 0.08,
      shoulderZ: -0.26,
      elbowX: -0.62,
      elbowZ: 0.16,
    };
    toleRightArm = {
      shoulderX: -0.44,
      shoulderY: -0.08,
      shoulderZ: 0.26,
      elbowX: -0.62,
      elbowZ: -0.16,
    };
    toleLeftHand = "relaxed";
    toleRightHand = "relaxed";

    const pull = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], {
      extrapolateRight: "clamp",
    });
    camPos = [-0.02, 1.10, interpolate(pull, [0, 1], [2.22, 2.58])];
    lookAt = [-0.04, 0.98, -0.26];
    fov = 48;
  }

  return (
    <ThreeCanvas
      dpr={1}
      shadows
      width={width}
      height={height}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.98,
      }}
      camera={{ position: camPos, fov, near: 0.05, far: 60 }}
    >
      <SceneRendererSetup3D exposure={0.98} envIntensity={0.24} />
      <CameraRig
        camPos={[camPos[0] + driftX, camPos[1] + driftY, camPos[2]]}
        lookAt={lookAt}
        fov={fov}
      />
      <NightPorchRig3D />

      <group visible={!isFloorMacro}>
        <TerasMalamEnvironment3D
          frame={frame}
          showStandingBroom={sceneId === "punchline"}
        />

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
          walkPhase={0}
          sitProgress={paijoSit}
          leftArm={paijoLeftArm}
          rightArm={paijoRightArm}
          leftHandPose={paijoLeftHand}
          rightHandPose={paijoRightHand}
          holdingEsTeh={paijoHoldEsTeh}
          esTehShake={sceneId === "hook_nyapu" ? 0.05 : 0}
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
          walkPhase={0}
          sitProgress={toleSit}
          leftArm={toleLeftArm}
          rightArm={toleRightArm}
          leftHandPose={toleLeftHand}
          rightHandPose={toleRightHand}
          holdingPhone={false}
          holdingBroom={toleHoldBroom}
          broomSweep={toleBroomSweep}
          sweatProgress={toleSweat}
        />
      </group>

      {isFloorMacro && (
        <FloorCoinMacroStage3D localFrame={localFrame} tingOffset={tingOffset} />
      )}
    </ThreeCanvas>
  );
};
