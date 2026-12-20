import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneRendererSetup3D } from "./KampungAssets3D";
import { PaijoRig3D } from "./PaijoRig3D";
import { ToleRig3D } from "./ToleRig3D";

const ShowcaseCameraRig: React.FC<{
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
 * 120-frame Pixar Turntable & Hero Portrait Studio Showcase for Paijo & Tole.
 * - Frame 0..29:  Duo full-body studio portrait (side-by-side)
 * - Frame 30..59: Paijo hero close-up (smug smile matching paijo.png)
 * - Frame 60..89: Tole hero close-up (bright curious smile matching tole.png)
 * - Frame 90..119: Side/back 3/4 turnaround view of both characters
 */
export const CharacterShowcase3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const shotIdx = frame < 30 ? 0 : frame < 60 ? 1 : frame < 90 ? 2 : 3;
  const localFrame = frame % 30;
  // Subtle gentle studio turntable micro-motion on non-key frames (exact clean pose at 0, 30, 60, 90)
  const microTurn = localFrame === 0 ? 0 : Math.sin((localFrame / 30) * Math.PI) * 0.08;

  let camPos: [number, number, number] = [0, 0.90, 3.85];
  let lookAt: [number, number, number] = [0, 0.78, 0];
  let fov = 38;

  if (shotIdx === 1) {
    // Paijo hero close-up face & upper body (face center y=1.123, peci top y=1.36)
    camPos = [0.02, 1.07, 1.48];
    lookAt = [0, 1.05, 0];
    fov = 34;
  } else if (shotIdx === 2) {
    // Tole hero close-up face & upper body (face center y=1.345, hair top y=1.56)
    camPos = [-0.02, 1.29, 1.54];
    lookAt = [0, 1.26, 0];
    fov = 34;
  } else if (shotIdx === 3) {
    // Side/back 3/4 turnaround view showing hair back, peci, rattan & olive bags, sash, sandals
    camPos = [0, 0.92, 3.85];
    lookAt = [0, 0.78, 0];
    fov = 38;
  }

  const showPaijo = shotIdx !== 2;
  const showTole = shotIdx !== 1;

  // Keep studio portraits crisp and awake (avoid blink window on showcase frames)
  const safeFrame = localFrame;

  const paijoPos: [number, number, number] =
    shotIdx === 1 ? [0, 0, 0] : shotIdx === 3 ? [-0.34, 0, 0] : [-0.32, 0, 0];
  const paijoRotY =
    shotIdx === 1
      ? 0.16 + microTurn
      : shotIdx === 3
      ? Math.PI * 0.78 + microTurn
      : 0.14 + microTurn;

  const tolePos: [number, number, number] =
    shotIdx === 2 ? [0, 0, 0] : shotIdx === 3 ? [0.34, 0, 0] : [0.32, 0, 0];
  const toleRotY =
    shotIdx === 2
      ? -0.16 - microTurn
      : shotIdx === 3
      ? -Math.PI * 0.78 - microTurn
      : -0.16 - microTurn;

  return (
    <AbsoluteFill style={{ backgroundColor: "#f5efe6" }}>
      <ThreeCanvas
        dpr={1}
        shadows
        width={width}
        height={height}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
        camera={{ position: camPos, fov, near: 0.05, far: 40 }}
      >
        <SceneRendererSetup3D />
        <ShowcaseCameraRig camPos={camPos} lookAt={lookAt} fov={fov} />

        {/* Warm Pixar Studio Backdrop */}
        <color attach="background" args={["#f5efe6"]} />

        {/* 3-Point Soft Pixar Studio Lighting Rig */}
        <hemisphereLight args={["#fff8ee", "#e2ccb2", 0.76]} />
        <directionalLight
          position={[-3.2, 4.6, 4.2]}
          intensity={2.15}
          color="#fff0d8"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={0.5}
          shadow-camera-far={16}
          shadow-camera-left={-2.2}
          shadow-camera-right={2.2}
          shadow-camera-top={2.6}
          shadow-camera-bottom={-0.6}
          shadow-bias={-0.0003}
          shadow-normalBias={0.015}
        />
        {/* Soft cool-sky fill from opposite right */}
        <directionalLight position={[3.8, 2.5, 3.2]} intensity={0.78} color="#dce9ff" />
        {/* Warm studio rim backlight separating hair, velvet peci & shoulders from cream wall */}
        <directionalLight position={[0.4, 3.2, -4.0]} intensity={1.18} color="#ffe0b2" />

        {/* Seamless Studio Floor Shadow Catcher */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[18, 18]} />
          <shadowMaterial transparent opacity={0.22} color="#543e2a" />
        </mesh>

        {/* Paijo Hero Rig */}
        {showPaijo && (
          <PaijoRig3D
            frame={safeFrame}
            position={paijoPos}
            rotationY={paijoRotY}
            expression="smug"
            mouthOpen={shotIdx === 1 ? 0.16 : 0.12}
            mouthWide={shotIdx === 1 ? 0.30 : 0.22}
            eyeLookX={shotIdx === 1 ? -0.10 : -0.06}
            eyeLookY={0.02}
            headYaw={shotIdx === 1 ? -0.08 : -0.05}
            headPitch={shotIdx === 1 ? -0.04 : -0.02}
            headRoll={shotIdx === 1 ? 0.03 : 0}
            sitProgress={0}
            holdingEsTeh={false}
            leftArm={{
              shoulderX: -0.04,
              shoulderZ: -0.26,
              elbowX: -0.18,
              elbowZ: 0.06,
            }}
            rightArm={{
              shoulderX: -0.04,
              shoulderZ: 0.26,
              elbowX: -0.18,
              elbowZ: -0.06,
            }}
            leftHandPose="relaxed"
            rightHandPose="relaxed"
          />
        )}

        {/* Tole Hero Rig */}
        {showTole && (
          <ToleRig3D
            frame={safeFrame}
            position={tolePos}
            rotationY={toleRotY}
            expression="happy"
            mouthOpen={shotIdx === 2 ? 0.38 : 0.35}
            mouthWide={shotIdx === 2 ? 0.54 : 0.50}
            eyeLookX={shotIdx === 2 ? 0.08 : 0.05}
            eyeLookY={0.02}
            headYaw={shotIdx === 2 ? 0.08 : 0.05}
            headPitch={shotIdx === 2 ? -0.03 : -0.01}
            headRoll={shotIdx === 2 ? -0.03 : 0}
            sitProgress={0}
            holdingPhone={false}
            leftArm={{
              shoulderX: -0.04,
              shoulderZ: -0.22,
              elbowX: -0.18,
              elbowZ: 0.05,
            }}
            rightArm={{
              shoulderX: -0.04,
              shoulderZ: 0.22,
              elbowX: -0.18,
              elbowZ: -0.05,
            }}
            leftHandPose="relaxed"
            rightHandPose="relaxed"
          />
        )}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
