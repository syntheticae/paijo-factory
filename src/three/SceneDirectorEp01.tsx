import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import timeline from "../data/ep01_timeline.json";
import {
  DaylightSunRig3D,
  KampungEnvironment3D,
  MacroPhoneStage3D,
  SceneRendererSetup3D,
} from "./KampungAssets3D";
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
 * Deterministic 3D Pixar-grade scene director for Paijo Konten-1.
 * Drives pure Three.js sculpted PaijoRig3D & ToleRig3D (zero GLB preloading,
 * 3-band Gemini 3.8 Flash TTS lip-sync, expressive arm/hand/head/eye choreography,
 * and golden-hour 16:00 Kampung world) strictly from Remotion `frame`.
 */
export const SceneDirectorEp01: React.FC = () => {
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
      ? Math.max(paijoTalking ? rawMouth : 0, 0.74)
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
    sceneId === "tole_panic"
      ? Math.max(toleTalking ? rawMouth : 0, 0.72)
      : toleTalking
      ? rawMouth
      : 0;
  const toleMouthO =
    sceneId === "tole_panic"
      ? Math.max(toleTalking ? rawMouthO : 0, 0.78)
      : toleTalking
      ? rawMouthO
      : 0;

  const isPhoneMacro = sceneId === "phone_notif";
  const tingOffset =
    "tingOffsetFrames" in activeScene ? (activeScene.tingOffsetFrames ?? 10) : 10;
  const isWide = sceneId === "hook_tenda" || sceneId === "punchline";

  // Subtle organic handheld camera drift
  const driftX = isPhoneMacro ? 0 : Math.sin(frame * 0.042) * 0.007;
  const driftY = isPhoneMacro ? 0 : Math.cos(frame * 0.035) * 0.005;

  let camPos: [number, number, number] = [0.06, 1.18, 2.32];
  let lookAt: [number, number, number] = [0.0, 0.96, -0.35];
  let fov = 48;

  // Paijo animation defaults (seated cleanly atop bamboo lincak slats y=0.446m at position.y=0)
  let paijoPos: [number, number, number] = [-0.50, 0, -0.44];
  let paijoRotY = 0.24;
  let paijoSit = 1;
  let paijoWalk = 0;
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

  // Tole animation defaults (standing feet flush on dirt road y=0)
  let tolePos: [number, number, number] = [0.40, 0, -0.04];
  let toleRotY = -0.30;
  let toleSit = 0;
  let toleWalk = 0;
  let toleExpr: ToleExpression3D = "curious";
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
  let toleHoldPhone = true;
  let tolePhoneHand: "left" | "right" | "chest" = "left";
  let tolePhoneBack = true;
  let toleSweat = 0;

  if (sceneId === "hook_tenda") {
    // Tole walks in along dirt road (frames 0..40), then points back excitedly at the tenda hajatan
    const walkT = interpolate(localFrame, [0, 40], [0, 1], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const pointBlend = interpolate(localFrame, [28, 48], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    paijoPos = [-0.50, 0, -0.44];
    paijoRotY = 0.24;
    paijoSit = 1;
    paijoExpr = "smug";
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

    tolePos = [
      interpolate(walkT, [0, 1], [0.62, 0.34]),
      0,
      interpolate(walkT, [0, 1], [-1.10, -0.04]),
    ];
    toleRotY = -0.32;
    toleSit = 0;
    // Smooth walking cycle that settles cleanly to 0 when Tole stops
    toleWalk = walkT < 0.99 ? localFrame * 0.28 * (1 - walkT * 0.35) : 0;
    toleExpr = pointBlend > 0.5 ? "curious" : "happy";
    toleHeadYaw = -0.18 + Math.sin(localFrame * 0.08) * 0.05;
    toleHeadPitch = -0.02 + toleMouth * 0.03;
    toleLookX = -0.20;
    toleHoldPhone = true;
    tolePhoneHand = "left";
    tolePhoneBack = true;
    toleLeftHand = "holdPhone";

    // Right arm transitions smoothly from walking swing to animated gesture pointing back toward tenda
    const gesturePulse = Math.sin(localFrame * 0.18) * 0.10 * (0.4 + toleMouth * 0.8);
    toleRightArm = {
      shoulderX: interpolate(pointBlend, [0, 1], [0.08, -0.68 + gesturePulse]),
      shoulderY: interpolate(pointBlend, [0, 1], [0, -0.28]),
      shoulderZ: interpolate(pointBlend, [0, 1], [0.16, 0.52 + gesturePulse * 0.4]),
      elbowX: interpolate(pointBlend, [0, 1], [-0.22, -0.48]),
      elbowZ: interpolate(pointBlend, [0, 1], [-0.06, -0.14]),
    };
    toleRightHand = pointBlend > 0.45 ? "point" : "relaxed";

    const zoomIn = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], {
      extrapolateRight: "clamp",
    });
    const bassTremble = Math.sin(frame * 1.45) * 0.004;
    camPos = [0.04, 1.24 + bassTremble, interpolate(zoomIn, [0, 1], [2.72, 2.38])];
    lookAt = [-0.04, 0.98, -0.50];
    fov = 49;
  } else if (sceneId === "paijo_reality") {
    // 3/4 medium close-up: Paijo lifts Es Teh to sip on intro, then gestures casually while roasting
    const sipLift = interpolate(localFrame, [0, 16, 38], [0.22, 1.0, 0.0], {
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    const talkBeat = Math.sin(localFrame * 0.16) * (0.08 + paijoMouth * 0.12);

    paijoPos = [-0.50, 0, -0.44];
    paijoRotY = 0.28;
    paijoSit = 1;
    paijoExpr = "smug";
    paijoHoldEsTeh = true;
    paijoHeadYaw = 0.16 + Math.sin(localFrame * 0.07) * 0.04;
    paijoHeadPitch = -0.02 - sipLift * 0.06;
    paijoHeadRoll = Math.sin(localFrame * 0.06) * 0.04;
    paijoLookX = 0.22;
    paijoLeftArm = {
      shoulderX: -0.46 - talkBeat,
      shoulderY: 0.06,
      shoulderZ: -0.32 - paijoMouth * 0.05,
      elbowX: -0.74 - talkBeat * 0.6,
      elbowZ: 0.14,
    };
    paijoLeftHand = paijoMouth > 0.25 ? "open" : "relaxed";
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
  } else if (sceneId === "tole_lecture") {
    // Reverse 3/4 medium close-up: standing Tole animated lecturing with clean sky/village behind him
    const lectureWave = Math.sin(localFrame * 0.22) * (0.12 + toleMouth * 0.14);

    tolePos = [0.38, 0, -0.08];
    toleRotY = -0.34;
    toleSit = 0;
    toleExpr = "lecture";
    toleHeadYaw = -0.12 + Math.sin(localFrame * 0.09) * 0.06;
    toleHeadRoll = Math.sin(localFrame * 0.08) * 0.04;
    toleLookX = -0.16;
    toleHoldPhone = true;
    tolePhoneHand = "left";
    tolePhoneBack = true;
    toleLeftHand = "holdPhone";
    toleRightArm = {
      shoulderX: -0.82 + lectureWave,
      shoulderY: -0.08,
      shoulderZ: 0.34 + Math.abs(lectureWave) * 0.35,
      elbowX: -0.92 - lectureWave * 0.8,
      elbowZ: -0.16,
    };
    toleRightHand = Math.sin(localFrame * 0.09) > -0.25 ? "point" : "open";

    camPos = [
      0.0,
      1.32,
      interpolate(localFrame, [0, activeScene.durationFrames], [1.24, 1.08], {
        extrapolateRight: "clamp",
      }),
    ];
    lookAt = [0.38, 1.26, -0.08];
    fov = 44;
  } else if (sceneId === "paijo_roast") {
    // Bass-drop snap zoom + dramatic 3D side-eye pupil glide toward Tole's flagship phone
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
    paijoExpr = localFrame < 60 ? "sideeye" : "suspicious";
    paijoLookX = interpolate(localFrame, [0, 14], [0.0, 0.85], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    paijoLookY = interpolate(localFrame, [0, 14], [0.0, -0.26], {
      extrapolateRight: "clamp",
    });
    paijoHeadYaw = 0.08;
    paijoHeadPitch = 0.04;
    paijoHeadRoll = -0.04;
    paijoTorsoLean = 0.08;
    // Sly pointing hand toward Tole's phone as Paijo delivers the roast
    paijoLeftArm = {
      shoulderX: -0.42,
      shoulderY: 0.10,
      shoulderZ: -0.30,
      elbowX: -0.78,
      elbowZ: 0.20,
    };
    paijoLeftHand = "fist";
    paijoRightArm = {
      shoulderX: -0.72 + Math.sin(localFrame * 0.15) * 0.06,
      shoulderY: -0.12,
      shoulderZ: 0.34,
      elbowX: -0.58,
      elbowZ: -0.10,
    };
    paijoRightHand = "point";

    camPos = [-0.04 + joltX, 1.12, snap];
    lookAt = [-0.47, 1.05, -0.42];
    fov = 40;
  } else if (sceneId === "phone_notif") {
    camPos = [0, 10.02, 0.74];
    lookAt = [0, 10.0, 0];
    fov = 44;
  } else if (sceneId === "tole_panic") {
    // Whip-pan onto panicked Tole cradling phone tight against chest + sliding sweat drop
    const whip = interpolate(localFrame, [0, 9], [-0.44, 0.04], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const shiver = Math.sin(frame * 1.9) * 0.005;

    tolePos = [0.36 + shiver, 0, -0.08];
    toleRotY = -0.22;
    toleSit = 0;
    toleExpr = "shocked";
    toleTorsoLean = -0.06;
    toleHeadPitch = -0.04;
    toleHeadRoll = Math.sin(frame * 1.35) * 0.03;
    toleSweat = localFrame * 0.045;
    toleHoldPhone = true;
    tolePhoneHand = "chest";
    tolePhoneBack = true;

    camPos = [whip, 1.30, 1.18];
    lookAt = [0.36, 1.22, -0.08];
    fov = 46;
  } else if (sceneId === "punchline") {
    // Comedy finale: standing Paijo pointing & laughing heartily next to slumped seated Tole
    const laughBounce = Math.sin(frame * 0.34);

    paijoPos = [-0.42, 0, 0.04];
    paijoRotY = 0.34;
    paijoSit = 0;
    paijoHoldEsTeh = false;
    paijoExpr = "laugh";
    paijoHeadYaw = 0.14;
    paijoHeadPitch = -0.06 + laughBounce * 0.048;
    paijoHeadRoll = -0.04 + laughBounce * 0.03;
    paijoTorsoLean = -0.04 + laughBounce * 0.035;
    // Left arm clutching belly cleanly proud of shirt; right arm pointing playfully toward slumped Tole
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

    tolePos = [0.12, 0, -0.42];
    toleRotY = -0.20;
    toleSit = 1;
    toleExpr = localFrame < 140 ? "awkward" : "defeated";
    toleLookX = -0.35;
    toleLookY = -0.25;
    toleHeadPitch = 0.12;
    toleTorsoLean = 0.10;
    toleHoldPhone = true;
    tolePhoneHand = "chest";
    tolePhoneBack = true;

    const pull = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], {
      extrapolateRight: "clamp",
    });
    camPos = [-0.04, 1.12, interpolate(pull, [0, 1], [2.18, 2.55])];
    lookAt = [-0.08, 0.92, -0.22];
    fov = 47;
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
        toneMappingExposure: 1.06,
      }}
      camera={{ position: camPos, fov, near: 0.05, far: 60 }}
    >
      <SceneRendererSetup3D />
      <CameraRig
        camPos={[camPos[0] + driftX, camPos[1] + driftY, camPos[2]]}
        lookAt={lookAt}
        fov={fov}
      />
      <DaylightSunRig3D />

      {/* Main Golden-Hour 16:00 Indonesian Kampung World + Pure Three.js Pixar Characters */}
      <group visible={!isPhoneMacro}>
        <KampungEnvironment3D
          frame={frame}
          bassVibration={isWide ? (sceneId === "hook_tenda" ? 0.85 : 0.15) : 0}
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
          walkPhase={paijoWalk}
          sitProgress={paijoSit}
          leftArm={paijoLeftArm}
          rightArm={paijoRightArm}
          leftHandPose={paijoLeftHand}
          rightHandPose={paijoRightHand}
          holdingEsTeh={paijoHoldEsTeh}
          esTehShake={sceneId === "hook_tenda" ? 0.75 : 0}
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
          phoneFacingBack={tolePhoneBack}
          sweatProgress={toleSweat}
        />
      </group>

      {/* Dedicated 3D Macro Smartphone Stage (Scene 5A) */}
      <group visible={isPhoneMacro}>
        <MacroPhoneStage3D localFrame={localFrame} tingOffset={tingOffset} />
      </group>
    </ThreeCanvas>
  );
};
