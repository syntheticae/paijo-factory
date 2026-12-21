import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { BackgroundExtraSlot3D } from "./PixarExtras3D";
import {
  PixarBicycle3D,
  PixarKaliDock3D,
  PixarSawahBackdrop3D,
  PixarScooter3D,
  PixarVillageCar3D,
} from "./PixarWorldProps3D";
import {
  getGengsiRodaPosterTexture,
  getJalanSawahSignTexture,
  getMiddaySawahRoadSkyTexture,
  getSaungKaliSignTexture,
} from "./paijoTextures";

/** Sunny 12:15 Midday countryside lighting rig for Episode 63 (v5.0 Living Kampung Cinema). */
export const MiddayLivingKampungRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMiddaySawahRoadSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#9bd5f7"]} />
      <fog attach="fog" args={["#d2ecf7", 15, 42]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 36, 22]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <hemisphereLight args={["#e0f4ff", "#88a862", 1.06]} />
      <directionalLight
        position={[-4.6, 8.2, 5.2]}
        intensity={2.45}
        color="#fff6e0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={26}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.018}
      />
      <directionalLight position={[4.5, 3.4, 3.6]} intensity={0.62} color="#cce8ff" />
      <directionalLight position={[-1.4, 4.0, -5.8]} intensity={1.15} color="#fff1c4" />
    </>
  );
};

/**
 * Tole right-hand prop: shiny showroom car credit folder bag (shifted outward x = 0.056, Seated-Prop Rule v4.2).
 */
export const VehicleBrochureBagProp3D: React.FC = () => {
  const bagGeo = useMemo(() => new RoundedBoxGeometry(0.18, 0.23, 0.085, 3, 0.016), []);
  return (
    <group position={[0.022, -0.152, 0.014]} rotation={[0.04, -0.16, 0.03]}>
      {/* Twin top rope handles hooked cleanly inside Tole's gripped fingers */}
      {[-0.024, 0.024].map((hz, idx) => (
        <mesh key={idx} position={[0.008, 0.132, hz]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.046, 0.006, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.55} />
        </mesh>
      ))}
      <group position={[0.026, 0, 0]}>
        <mesh geometry={bagGeo} castShadow receiveShadow>
          <meshPhysicalMaterial color="#1e3a8a" roughness={0.34} clearcoat={0.55} />
        </mesh>
        {/* Gold metallic accent badge & car emblem stripe */}
        <mesh position={[0, 0.02, 0.045]}>
          <boxGeometry args={[0.13, 0.065, 0.006]} />
          <meshStandardMaterial color="#facc15" metalness={0.55} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.05, 0.045]}>
          <boxGeometry args={[0.11, 0.022, 0.006]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Episode 63 Act 1 (s0..s3): Village Road Beside Rice Terraces.
 * Surface-Zone Grounding Contract:
 * - road (z = -1.6..+3.2): asphalt only — ZERO benches/tables/chairs!
 * - shoulder (z = -4.1..-1.6): solid gravel + curb where PixarVillageCar3D & PixarScooter3D park cleanly at y = 0.
 * - sawah (z <= -4.2): lush green PixarSawahBackdrop3D behind earthen bund.
 * - background extras via BackgroundExtraSlot3D strictly z <= -3.2 clear of Paijo/Tole heads.
 */
export const JalanSawahAct1Env3D: React.FC = () => {
  const frame = useCurrentFrame();
  const signTex = useMemo(() => getJalanSawahSignTexture(), []);
  const posterTex = useMemo(() => getGengsiRodaPosterTexture(), []);

  return (
    <group>
      {/* Village asphalt road (STRICTLY clear of benches/tables) */}
      <mesh position={[0, 0, 0.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 4.8]} />
        <meshStandardMaterial color="#475569" roughness={0.92} />
      </mesh>
      {/* Subtle dashed road center-edge stripe */}
      {[-3.2, -1.2, 0.8, 2.8].map((rx, idx) => (
        <mesh key={idx} position={[rx, 0.005, 0.95]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.95, 0.08]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
        </mesh>
      ))}

      {/* Concrete road curb + solid gravel shoulder (z = -4.2..-1.6) */}
      <mesh position={[0, 0.03, -1.58]} receiveShadow>
        <boxGeometry args={[18, 0.06, 0.14]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.002, -2.9]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 2.7]} />
        <meshStandardMaterial color="#b0926a" roughness={0.95} />
      </mesh>

      {/* Lush organic green terraced rice fields behind dirt bund */}
      <PixarSawahBackdrop3D zStart={-4.2} />

      {/* Grounded sculpted MPV parked cleanly on right gravel shoulder (plate B 63NG SI) */}
      <PixarVillageCar3D
        position={[1.42, 0, -2.88]}
        rotationY={-0.60}
        scale={0.76}
        bodyColor="#e2e8f0"
        plateText="B 63NG SI"
      />

      {/* Grounded sculpted village scooter parked cleanly on left gravel shoulder */}
      <PixarScooter3D
        position={[-1.46, 0, -2.65]}
        rotationY={0.62}
        scale={0.84}
        bodyColor="#dc2626"
        plateText="AD 4012 PJ"
      />

      {/* Non-speaking Pixar villagers in safe far-midground slots (zero overlap with Paijo/Tole) */}
      <BackgroundExtraSlot3D
        kind="petani_caping"
        frame={frame}
        position={[-1.88, 0, -3.75]}
        rotationY={0.42}
        pose="standing"
        scale={0.92}
      />
      <BackgroundExtraSlot3D
        kind="mas_ojek"
        frame={frame}
        position={[2.45, 0, -3.45]}
        rotationY={-0.65}
        pose="standing"
        scale={0.92}
      />

      {/* Roadside cantilever sign (clear below Reels top 13% & clear of top-left logo) */}
      <group position={[0.72, 0, -2.18]}>
        <mesh position={[0, 1.28, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.042, 2.56, 10]} />
          <meshStandardMaterial color="#14532d" roughness={0.65} />
        </mesh>
        <mesh position={[-0.72, 2.52, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.026, 0.026, 1.48, 8]} />
          <meshStandardMaterial color="#14532d" roughness={0.65} />
        </mesh>
        {[-1.12, -0.36].map((hx, idx) => (
          <mesh key={idx} position={[hx, 2.42, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.18, 6]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
        ))}
        <group position={[-0.74, 2.20, 0.02]}>
          <mesh castShadow>
            <boxGeometry args={[1.44, 0.56, 0.045]} />
            <meshStandardMaterial color="#14532d" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[1.38, 0.50]} />
            <meshStandardMaterial map={signTex} roughness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Freestanding village notice board on grounded twin posts (shifted left above Paijo, clear of Tole's hair!) */}
      <group position={[-0.44, 0, -2.26]}>
        {[-0.38, 0.38].map((px, idx) => (
          <mesh key={idx} position={[px, 0.94, 0]} castShadow>
            <cylinderGeometry args={[0.026, 0.030, 1.88, 8]} />
            <meshStandardMaterial color="#5c3a21" roughness={0.85} />
          </mesh>
        ))}
        <mesh position={[0, 1.62, 0.025]} castShadow>
          <boxGeometry args={[0.86, 0.52, 0.045]} />
          <meshStandardMaterial color="#451a03" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.62, 0.052]}>
          <planeGeometry args={[0.80, 0.46]} />
          <meshStandardMaterial map={posterTex} roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Episode 63 Act 2 (s5 tole_panic & s6 punchline): Shady Riverside Saung & Fishing Pier.
 * Paijo sits on grounded bamboo lincak (y = 0.446) holding fishing rod; Tole stands beside him;
 * Bapak Pemancing sits fishing on 4-pile timber pier over river (y = -0.34).
 */
export const SaungKaliAct2Env3D: React.FC = () => {
  const frame = useCurrentFrame();
  const signTex = useMemo(() => getSaungKaliSignTexture(), []);
  const posterTex = useMemo(() => getGengsiRodaPosterTexture(), []);

  return (
    <group>
      {/* Solid grassy riverfront ground + raised wooden saung porch floor (top y = 0) */}
      <mesh position={[0, -0.02, 0.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 4.6]} />
        <meshStandardMaterial color="#5d8233" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.035, -0.25]} receiveShadow>
        <boxGeometry args={[3.4, 0.07, 2.7]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.86} />
      </mesh>

      {/* Open-back shady bamboo saung pillars & warm overhanging roof */}
      {[
        [-1.58, -1.48],
        [1.58, -1.48],
        [-1.58, 0.92],
        [1.58, 0.92],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 1.32, pz]} castShadow>
          <cylinderGeometry args={[0.058, 0.064, 2.64, 10]} />
          <meshStandardMaterial color="#784b26" roughness={0.86} />
        </mesh>
      ))}
      <mesh position={[0, 2.68, -0.25]} rotation={[0.06, 0, 0]} castShadow>
        <boxGeometry args={[3.72, 0.14, 3.1]} />
        <meshStandardMaterial color="#7c2d12" roughness={0.88} />
      </mesh>
      <mesh position={[0, 2.52, -1.48]} castShadow>
        <boxGeometry args={[3.3, 0.09, 0.09]} />
        <meshStandardMaterial color="#6b4423" roughness={0.86} />
      </mesh>

      {/* Grounded 4-leg bamboo lincak bench (seat top strictly y = 0.446!) */}
      <group position={[-0.44, 0, -0.46]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.06, 0.46]} />
          <meshStandardMaterial color="#a16a38" roughness={0.8} />
        </mesh>
        {[
          [-0.56, -0.16],
          [0.56, -0.16],
          [-0.56, 0.16],
          [0.56, 0.16],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.195, lz]} castShadow>
            <cylinderGeometry args={[0.032, 0.035, 0.39, 8]} />
            <meshStandardMaterial color="#6b4423" roughness={0.88} />
          </mesh>
        ))}
      </group>

      {/* River pond (y = -0.34), solid stone bank & 4-pile timber fishing dock centered in open gap */}
      <PixarKaliDock3D position={[0.02, 0, -3.55]} withBench={true} />

      {/* Distant green trees across the river */}
      <PixarSawahBackdrop3D zStart={-7.6} />

      {/* Grounded background fisherman sitting peacefully on the pier bench in open gap between Paijo & Tole */}
      <BackgroundExtraSlot3D
        kind="bapak_pemancing"
        frame={frame}
        position={[0.0, 0, -3.72]}
        rotationY={2.55}
        pose="seated"
        holdingRod={true}
        scale={0.92}
      />

      {/* Grounded village bicycle parked on solid grass beside right saung post */}
      <PixarBicycle3D
        position={[1.42, 0, -2.12]}
        rotationY={-0.68}
        scale={0.84}
        frameColor="#0f766e"
      />

      {/* Saung Kali header sign suspended cleanly under back beam */}
      <group position={[0.0, 2.22, -1.46]}>
        {[-0.48, 0.48].map((hx, idx) => (
          <mesh key={idx} position={[hx, 0.26, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.20, 6]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
        ))}
        <mesh castShadow>
          <boxGeometry args={[1.44, 0.54, 0.045]} />
          <meshStandardMaterial color="#134e4a" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0, 0.026]}>
          <planeGeometry args={[1.38, 0.48]} />
          <meshStandardMaterial map={signTex} roughness={0.5} />
        </mesh>
      </group>

      {/* Poster mounted on bamboo frame shifted left above seated Paijo's peci, 100% clear of Tole's hair */}
      <group position={[-0.46, 0, -1.52]}>
        {[-0.37, 0.37].map((px, idx) => (
          <mesh key={idx} position={[px, 0.90, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.028, 1.80, 8]} />
            <meshStandardMaterial color="#6b4423" roughness={0.85} />
          </mesh>
        ))}
        <mesh position={[0, 1.58, 0.025]} castShadow>
          <boxGeometry args={[0.84, 0.50, 0.04]} />
          <meshStandardMaterial color="#1e293b" roughness={0.78} />
        </mesh>
        <mesh position={[0, 1.58, 0.048]}>
          <planeGeometry args={[0.78, 0.44]} />
          <meshStandardMaterial map={posterTex} roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
};
