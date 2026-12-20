import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import ep62Timeline from "../data/ep62_timeline.json";
import { MacroPhoneStage3D, SceneRendererSetup3D } from "./KampungAssets3D";
import {
  ArmPose3D,
  PaijoExpression3D,
  PaijoHandPose3D,
  PaijoRig3D,
} from "./PaijoRig3D";
import { ToleExpression3D, ToleRig3D } from "./ToleRig3D";
import type { PixarHandPose } from "./characterSculpt";
import {
  GerbangKlasterKotaEnv3D,
  HalamanRumahKampungEnv3D,
  MorningKlasterRig3D,
  TerasKebunKampungFinaleEnv3D,
} from "./KprVsKampungAssets3D";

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
 * Multi-location 3D Pixar-grade Scene Director for Paijo Ep 62 (Konten-62):
 * Cicilan KPR 25 Tahun Tipe 30 (Total Bayar 2,5x Lipat + IPL!) vs Rumah Kampung Berhalaman Kebun Sendiri!
 *   - Location 1 (GerbangKlasterKotaEnv3D):      hook_kpr, tole_ngeles
 *   - Location 2 (HalamanRumahKampungEnv3D):     paijo_heran, paijo_skakmat
 *   - Macro Phone UI ("kpr"):                    phone_kpr
 *   - Location 3 (TerasKebunKampungFinaleEnv3D): tole_panic, punchline
 */
export const SceneDirectorEp62: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const activeScene =
    ep62Timeline.scenes.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationFrames
    ) ?? ep62Timeline.scenes[ep62Timeline.scenes.length - 1];

  const sceneId = activeScene.id;
  const localFrame = Math.max(0, frame - activeScene.startFrame);
  const rawMouth = ep62Timeline.mouthEnvelope[frame] ?? 0;
  const rawMouthO =
    ep62Timeline.mouthO?.[frame] ?? Math.max(0, Math.sin(frame * 0.43)) * rawMouth * 0.42;
  const rawMouthWide =
    ep62Timeline.mouthWide?.[frame] ?? Math.max(0, Math.cos(frame * 0.31)) * rawMouth * 0.38;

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

  const isPhoneMacro = sceneId === "phone_kpr";
  const isLoc1 = sceneId === "hook_kpr" || sceneId === "tole_ngeles";
  const isLoc2 = sceneId === "paijo_heran" || sceneId === "paijo_skakmat";
  const isLoc3 = sceneId === "tole_panic" || sceneId === "punchline";
  const tingOffset = activeScene.tingOffsetFrames ?? 10;

  const driftX = isPhoneMacro ? 0 : Math.sin(frame * 0.042) * 0.007;
  const driftY = isPhoneMacro ? 0 : Math.cos(frame * 0.035) * 0.005;

  let camPos: [number, number, number] = [0.06, 1.24, 2.95];
  let lookAt: [number, number, number] = [0.0, 1.08, -0.44];
  let fov = 52;

  let showPaijo = true;
  let showTole = true;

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
  let paijoHoldingMangoBasket = false;

  let tolePos: [number, number, number] = [0.36, 0, 0.02];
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
  let toleHoldBrochureBag = false;
  let toleSweat = 0;

  if (sceneId === "hook_kpr") {
    // Loc 1 — Wide crisp Morning establishing dolly-in: Klaster Cicil 25 Tahun, moving van B 257H KP, gallery board, Paijo seated, Tole walking in w/ PropertyBrochureBagProp3D
    const walkT = interpolate(localFrame, [0, 42], [0, 1], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    paijoPos = [-0.52, 0, -0.44];
    paijoRotY = 0.28;
    paijoSit = 1;
    paijoExpr = localFrame < 80 ? "calm" : "suspicious";
    paijoHeadYaw = 0.22;
    paijoLookX = 0.28;
    paijoLeftArm = { shoulderX: -0.44, shoulderY: 0.06, shoulderZ: -0.3, elbowX: -0.66, elbowZ: 0.14 };
    paijoRightArm = { shoulderX: -0.44, shoulderY: -0.06, shoulderZ: 0.28, elbowX: -0.66, elbowZ: -0.14 };

    tolePos = [
      interpolate(walkT, [0, 1], [0.88, 0.36]),
      0,
      interpolate(walkT, [0, 1], [0.16, 0.02]),
    ];
    toleRotY = -0.26;
    toleWalk = walkT < 0.99 ? localFrame * 0.3 * (1 - walkT * 0.35) : 0;
    toleExpr = "happy";
    toleHeadYaw = -0.12 + Math.sin(localFrame * 0.11) * 0.05;
    toleHeadPitch = -0.02;
    toleHoldBrochureBag = true;
    toleLeftArm = {
      shoulderX: -0.52 - Math.sin(localFrame * 0.16) * 0.08,
      shoulderY: 0.06,
      shoulderZ: -0.32,
      elbowX: -0.84,
      elbowZ: 0.18,
    };
    toleLeftHand = "open";
    toleRightArm = {
      shoulderX: -0.64 + Math.sin(localFrame * 0.12) * 0.04,
      shoulderY: -0.04,
      shoulderZ: 0.32,
      elbowX: -0.98,
      elbowZ: -0.06,
    };
    toleRightHand = "fist";

    const zoomIn = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], {
      extrapolateRight: "clamp",
    });
    camPos = [0.02, 1.38, interpolate(zoomIn, [0, 1], [3.74, 3.32])];
    lookAt = [0.02, 1.06, -0.92];
    fov = 56;
  } else if (sceneId === "paijo_heran") {
    // Loc 2 — Paijo seated calmly at Halaman Rumah Kampung beside VillageMangoTree3D & bicycle holding FreshMangoBasketProp3D
    showTole = false;
    const talkBeat = Math.sin(localFrame * 0.14) * 0.04;
    paijoPos = [-0.46, 0, -0.44];
    paijoRotY = 0.34;
    paijoSit = 1;
    paijoHoldingMangoBasket = true;
    paijoExpr = "suspicious";
    paijoHeadYaw = 0.1;
    paijoHeadPitch = 0.02;
    paijoHeadRoll = Math.sin(localFrame * 0.06) * 0.04;
    paijoLookX = 0.18;
    paijoLeftArm = {
      shoulderX: -0.5 - talkBeat,
      shoulderY: 0.08,
      shoulderZ: -0.34 - paijoMouth * 0.04,
      elbowX: -0.82 - talkBeat * 0.5,
      elbowZ: 0.18,
    };
    paijoLeftHand = paijoMouth > 0.22 ? "open" : "relaxed";
    paijoRightArm = {
      shoulderX: -0.78 + Math.sin(localFrame * 0.1) * 0.03,
      shoulderY: -0.06,
      shoulderZ: 0.34,
      elbowX: -0.84,
      elbowZ: -0.1,
    };
    paijoRightHand = "fist";

    camPos = [
      0.34,
      1.44,
      interpolate(localFrame, [0, activeScene.durationFrames], [2.56, 2.24], {
        extrapolateRight: "clamp",
      }),
    ];
    lookAt = [-0.06, 1.0, -0.96];
    fov = 54;
  } else if (sceneId === "tole_ngeles") {
    // Loc 1 — Tole proudly defending Tipe 30 cluster prestige & "gaji naik"
    showPaijo = false;
    const handWave = Math.sin(localFrame * 0.18) * 0.08;
    tolePos = [0.22, 0, 0.08];
    toleRotY = -0.18;
    toleExpr = localFrame < 75 ? "lecture" : "awkward";
    toleHeadYaw = -0.08 + Math.sin(localFrame * 0.09) * 0.05;
    toleHeadPitch = -0.02;
    toleHeadRoll = Math.sin(localFrame * 0.08) * 0.04;
    toleHoldBrochureBag = true;
    toleLeftArm = {
      shoulderX: -0.48 - handWave,
      shoulderY: 0.06,
      shoulderZ: -0.32,
      elbowX: -0.84,
      elbowZ: 0.2,
    };
    toleLeftHand = "point";
    toleRightArm = {
      shoulderX: -0.68 + Math.sin(localFrame * 0.13) * 0.05,
      shoulderY: -0.06,
      shoulderZ: 0.38,
      elbowX: -1.04,
      elbowZ: -0.06,
    };
    toleRightHand = "fist";

    camPos = [
      -0.22,
      1.38,
      interpolate(localFrame, [0, activeScene.durationFrames], [2.58, 2.34], {
        extrapolateRight: "clamp",
      }),
    ];
    lookAt = [0.22, 1.24, -0.88];
    fov = 54;
  } else if (sceneId === "paijo_skakmat") {
    // Loc 2 — Close-up deadpan roast ("Total bayar 2,5x lipat, lunas pas rambut memutih!") holding FreshMangoBasketProp3D
    showTole = false;
    const snap = interpolate(localFrame, [0, 12], [1.48, 1.18], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const joltX = localFrame < 10 ? Math.sin(localFrame * 2.1) * (10 - localFrame) * 0.0028 : 0;
    paijoPos = [-0.46, 0, -0.44];
    paijoRotY = 0.28;
    paijoSit = 1;
    paijoHoldingMangoBasket = true;
    paijoExpr = localFrame < 70 ? "sideeye" : "smug";
    paijoLookX = interpolate(localFrame, [0, 14], [0.0, 0.72], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    paijoLookY = interpolate(localFrame, [0, 14], [0.0, -0.18], {
      extrapolateRight: "clamp",
    });
    paijoHeadYaw = 0.08;
    paijoHeadPitch = 0.04;
    paijoHeadRoll = -0.04;
    paijoTorsoLean = 0.06;
    paijoLeftArm = { shoulderX: -0.48, shoulderY: 0.1, shoulderZ: -0.34, elbowX: -0.82, elbowZ: 0.22 };
    paijoLeftHand = "point";
    paijoRightArm = { shoulderX: -0.78, shoulderY: -0.06, shoulderZ: 0.34, elbowX: -0.84, elbowZ: -0.1 };
    paijoRightHand = "fist";

    camPos = [0.16 + joltX, 1.24, snap];
    lookAt = [-0.46, 0.99, -0.58];
    fov = 44;
  } else if (isPhoneMacro) {
    showPaijo = false;
    showTole = false;
    camPos = [0, 10.02, 0.74];
    lookAt = [0, 10.0, 0];
    fov = 44;
  } else if (sceneId === "tole_panic") {
    // Loc 3 — Tole shocked seeing Rp 480 Jt -> Rp 1,2 M (bunga Rp 720 Jt!) phone UI at Teras Kebun Kampung
    // Proactive Ep 62 framing: camPos slightly wider (z=1.82, lookAt x=-0.10) so poster has generous left margin & 0px top sign peek
    showPaijo = false;
    const whip = interpolate(localFrame, [0, 9], [0.8, 0.22], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const shiver = Math.sin(frame * 1.9) * 0.005;
    tolePos = [0.34 + shiver, 0, -0.08];
    toleRotY = -0.14;
    toleExpr = "shocked";
    toleTorsoLean = -0.06;
    toleHeadPitch = -0.04;
    toleHeadRoll = Math.sin(frame * 1.35) * 0.03;
    toleSweat = localFrame * 0.052;
    toleHoldPhone = true;
    tolePhoneHand = "chest";

    camPos = [whip, 1.24, 1.82];
    lookAt = [-0.1, 1.09, -0.64];
    fov = 51;
  } else if (sceneId === "punchline") {
    // Loc 3 — Wide Morning Teras Kebun Kampung finale: Paijo laughing by tea/mango stool, Tole seated defeated w/ PropertyBrochureBagProp3D
    const laughBounce = Math.sin(frame * 0.34);
    paijoPos = [-0.56, 0, 0.08];
    paijoRotY = 0.34;
    paijoSit = 0;
    paijoExpr = "laugh";
    paijoHeadYaw = 0.14;
    paijoHeadPitch = -0.06 + laughBounce * 0.048;
    paijoHeadRoll = -0.04 + laughBounce * 0.03;
    paijoTorsoLean = -0.04 + laughBounce * 0.035;
    paijoLeftArm = { shoulderX: -0.54, shoulderY: 0.14, shoulderZ: -0.3, elbowX: -0.96, elbowZ: 0.4 };
    paijoLeftHand = "open";
    paijoRightArm = {
      shoulderX: -0.8 + laughBounce * 0.08,
      shoulderY: -0.06,
      shoulderZ: 0.44,
      elbowX: -0.3,
      elbowZ: -0.08,
    };
    paijoRightHand = "point";

    // Strict Seated-Prop Rule v4.2: toleHoldPhone=false, leftHand="relaxed", raised seated rightArm
    tolePos = [0.18, 0, -0.42];
    toleRotY = -0.18;
    toleSit = 1;
    toleExpr = localFrame < 110 ? "awkward" : "defeated";
    toleLookX = -0.35;
    toleLookY = -0.25;
    toleTorsoLean = 0.08;
    toleHeadYaw = -0.2;
    toleHeadPitch = 0.1;
    toleSweat = 1.6;
    toleHoldPhone = false;
    toleHoldBrochureBag = true;
    toleLeftArm = { shoulderX: -0.48, shoulderY: 0.08, shoulderZ: -0.26, elbowX: -0.88, elbowZ: 0.16 };
    toleLeftHand = "relaxed";
    toleRightArm = { shoulderX: -0.94, shoulderY: -0.06, shoulderZ: 0.36, elbowX: -1.16, elbowZ: -0.06 };
    toleRightHand = "fist";

    const pullOut = interpolate(localFrame, [0, activeScene.durationFrames], [0, 1], {
      extrapolateRight: "clamp",
    });
    camPos = [0.02, 1.38, interpolate(pullOut, [0, 1], [3.48, 3.98])];
    lookAt = [-0.04, 1.14, -0.92];
    fov = 56;
  }

  return (
    <ThreeCanvas
      dpr={1}
      shadows
      width={width}
      height={height}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.04 }}
      camera={{ position: camPos, fov, near: 0.05, far: 100 }}
    >
      <SceneRendererSetup3D />
      <CameraRig camPos={[camPos[0] + driftX, camPos[1] + driftY, camPos[2]]} lookAt={lookAt} fov={fov} />
      <MorningKlasterRig3D />

      {isLoc1 && <GerbangKlasterKotaEnv3D frame={frame} />}
      {isLoc2 && <HalamanRumahKampungEnv3D frame={frame} />}
      {isLoc3 && <TerasKebunKampungFinaleEnv3D frame={frame} />}
      {isPhoneMacro && (
        <MacroPhoneStage3D
          localFrame={localFrame}
          tingOffset={tingOffset}
          screenVariant="kpr"
        />
      )}

      {showPaijo && (
        <PaijoRig3D
          frame={frame}
          position={paijoPos}
          rotationY={paijoRotY}
          expression={paijoExpr}
          mouthOpen={paijoMouth}
          mouthWide={paijoMouthWide}
          eyeLookX={paijoLookX}
          eyeLookY={paijoLookY}
          headYaw={paijoHeadYaw}
          headPitch={paijoHeadPitch}
          headRoll={paijoHeadRoll}
          torsoLean={paijoTorsoLean}
          sitProgress={paijoSit}
          leftArm={paijoLeftArm}
          rightArm={paijoRightArm}
          leftHandPose={paijoLeftHand}
          rightHandPose={paijoRightHand}
          holdingMangoBasket={paijoHoldingMangoBasket}
        />
      )}

      {showTole && (
        <ToleRig3D
          frame={frame}
          position={tolePos}
          rotationY={toleRotY}
          expression={toleExpr}
          mouthOpen={toleMouth}
          mouthO={toleMouthO}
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
          phoneScreenVariant="kpr"
          sweatProgress={toleSweat}
          holdingPropertyBrochureBag={toleHoldBrochureBag}
        />
      )}
    </ThreeCanvas>
  );
};
