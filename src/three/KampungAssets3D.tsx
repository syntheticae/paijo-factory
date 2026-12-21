import React, { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { EsTehProp3D } from "./PaijoRig3D";
import { PhoneProp3D } from "./ToleRig3D";
import {
  getBambooTexture,
  getClayBumpTexture,
  getDappledLeafShadowTexture,
  getDirtRoadTexture,
  getGoldenSkyDomeTexture,
  getMacroBokehBgTexture,
  getSunbeamRayTexture,
  getTerracottaTileTexture,
  getWarungSignTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Configures ACESFilmic tone mapping, soft PCF shadows, and RoomEnvironment IBL reflections. */
export const SceneRendererSetup3D: React.FC<{
  exposure?: number;
  envIntensity?: number;
}> = ({ exposure = 1.06, envIntensity = 0.42 }) => {
  const { gl, scene } = useThree();

  const envTex = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const rt = pmrem.fromScene(new RoomEnvironment(), 0.04);
    pmrem.dispose();
    return rt.texture;
  }, [gl]);

  useEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = exposure;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    scene.environment = envTex;
    scene.environmentIntensity = envIntensity;
    return () => {
      if (scene.environment === envTex) scene.environment = null;
      envTex.dispose();
    };
  }, [gl, scene, envTex, exposure, envIntensity]);

  return null;
};

/** Warm golden-hour 16:00 Indonesian kampung sky dome, rim light & 1024 soft sun rig. */
export const DaylightSunRig3D: React.FC = () => {
  const skyTex = useMemo(() => getGoldenSkyDomeTexture(), []);

  return (
    <>
      <color attach="background" args={["#edd6b4"]} />
      <fog attach="fog" args={["#eed8b8", 11, 32]} />

      {/* Inverted gradient sky dome (cool azure zenith -> warm amber-peach horizon) */}
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      {/* Cool sky zenith + warm ochre earth bounce */}
      <hemisphereLight args={["#c8e5ff", "#d6954f", 0.95]} />

      {/* Warm 16:00 key sun from front-left casting crisp 1024x1024 soft shadows */}
      <directionalLight
        position={[-5.5, 6.4, 4.8]}
        intensity={2.6}
        color="#ffdda8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-4.8}
        shadow-camera-right={4.8}
        shadow-camera-top={4.8}
        shadow-camera-bottom={-4.8}
        shadow-bias={-0.0004}
        shadow-normalBias={0.018}
      />

      {/* Gentle cool sky fill from opposite right side so dark eyes/skin stay luminous */}
      <directionalLight position={[4.2, 2.6, 3.8]} intensity={0.60} color="#c6deff" />

      {/* Golden-hour rim backlight carving characters & foliage from village haze */}
      <directionalLight position={[-1.0, 3.2, -5.4]} intensity={1.35} color="#ffbc68" />
    </>
  );
};

/** Diagonal additive afternoon sunbeams filtering through the banyan tree canopy. */
export const GoldenSunRays3D: React.FC<{ frame: number }> = ({ frame }) => {
  const rayTex = useMemo(() => getSunbeamRayTexture(), []);
  const rays = [
    { pos: [-1.45, 2.35, -1.65] as [number, number, number], rotZ: -0.46, w: 1.5, h: 4.8, op: 0.16 },
    { pos: [-0.85, 2.55, -2.55] as [number, number, number], rotZ: -0.44, w: 1.9, h: 5.4, op: 0.14 },
    { pos: [-0.20, 2.75, -3.50] as [number, number, number], rotZ: -0.42, w: 2.2, h: 5.8, op: 0.12 },
    { pos: [0.35, 2.40, -1.35] as [number, number, number], rotZ: -0.48, w: 1.15, h: 4.5, op: 0.10 },
  ];

  return (
    <group>
      {rays.map((r, idx) => {
        const pulse = 0.90 + 0.10 * Math.sin(frame * 0.03 + idx * 1.4);
        return (
          <mesh
            key={idx}
            position={r.pos}
            rotation={[0.08, 0.18, r.rotZ]}
            renderOrder={4}
          >
            <planeGeometry args={[r.w, r.h]} />
            <meshBasicMaterial
              map={rayTex}
              transparent
              opacity={r.op * pulse}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
};

function deterministicHash(idx: number, salt: number): number {
  const s = Math.sin((idx + 1) * 19.37 + salt * 73.19) * 43758.5453;
  return s - Math.floor(s);
}

/** Slow floating golden-hour pollen & dust motes illuminated inside sunbeams. */
export const AfternoonDustMotes3D: React.FC<{ frame: number }> = ({ frame }) => {
  const motes = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        x0: -1.6 + deterministicHash(i, 1) * 2.8,
        y0: 0.45 + deterministicHash(i, 2) * 2.2,
        z0: -3.2 + deterministicHash(i, 3) * 3.0,
        r: 0.008 + deterministicHash(i, 4) * 0.009,
        freq: 0.035 + deterministicHash(i, 5) * 0.025,
        phase: deterministicHash(i, 6) * Math.PI * 2,
      })),
    []
  );

  return (
    <group>
      {motes.map((m, idx) => {
        const dx = Math.sin(frame * m.freq + m.phase) * 0.12;
        const dy = Math.cos(frame * m.freq * 0.8 + m.phase) * 0.09 + ((frame * 0.0018) % 0.35);
        return (
          <mesh key={idx} position={[m.x0 + dx, m.y0 + dy, m.z0]}>
            <sphereGeometry args={[m.r, 6, 6]} />
            <meshBasicMaterial color="#fff3cf" transparent opacity={0.58} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Reusable 3D Indonesian bamboo resting bench ("lincak") with rattan ties & old tires underneath. */
export const LincakBench3D: React.FC<{ position?: [number, number, number] }> = ({
  position = [-0.15, 0, -0.58],
}) => {
  const bambooTex = useMemo(() => getBambooTexture(), []);
  const bambooMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: bambooTex, roughness: 0.72 }),
    [bambooTex]
  );
  const darkTieMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5c3b18", roughness: 0.86 }),
    []
  );
  const tireMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#27272a", roughness: 0.90 }),
    []
  );

  return (
    <group position={position}>
      {/* 4 corner bamboo posts + rattan lashings */}
      {[
        [-0.72, 0.21, -0.30],
        [0.72, 0.21, -0.30],
        [-0.72, 0.21, 0.30],
        [0.72, 0.21, 0.30],
      ].map(([x, y, z], idx) => (
        <group key={idx}>
          <mesh position={[x, y, z]} material={bambooMat} castShadow receiveShadow>
            <cylinderGeometry args={[0.036, 0.038, 0.42, 12]} />
          </mesh>
          <mesh position={[x, 0.38, z]} rotation={[Math.PI / 2, 0, 0]} material={darkTieMat}>
            <torusGeometry args={[0.042, 0.009, 6, 12]} />
          </mesh>
        </group>
      ))}
      {/* Frame rails */}
      <mesh position={[0, 0.39, 0.30]} rotation={[0, 0, Math.PI / 2]} material={darkTieMat} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 1.54, 12]} />
      </mesh>
      <mesh position={[0, 0.39, -0.30]} rotation={[0, 0, Math.PI / 2]} material={darkTieMat} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 1.54, 12]} />
      </mesh>
      <mesh position={[0, 0.14, 0.30]} rotation={[0, 0, Math.PI / 2]} material={bambooMat}>
        <cylinderGeometry args={[0.022, 0.022, 1.48, 10]} />
      </mesh>
      {/* 7 Horizontal Bamboo Deck Slats (top y ~ 0.446) */}
      {Array.from({ length: 7 }).map((_, i) => {
        const z = -0.25 + i * 0.083;
        return (
          <mesh
            key={i}
            position={[0, 0.42, z]}
            rotation={[0, 0, Math.PI / 2]}
            material={bambooMat}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[0.026, 0.026, 1.56, 10]} />
          </mesh>
        );
      })}
      {/* 2 Worn Spare Tires tucked underneath lincak (authentic detail from ref_village.jpg) */}
      <mesh position={[-0.28, 0.065, 0.06]} rotation={[Math.PI / 2, 0.08, 0]} material={tireMat} castShadow receiveShadow>
        <torusGeometry args={[0.19, 0.065, 10, 22]} />
      </mesh>
      <mesh position={[0.24, 0.065, -0.04]} rotation={[Math.PI / 2, -0.05, 0]} material={tireMat} castShadow receiveShadow>
        <torusGeometry args={[0.18, 0.062, 10, 22]} />
      </mesh>
    </group>
  );
};

/** Reusable 3D Indonesian Warung Side Table with glass kerupuk jar, plate of gorengan & hot thermos. */
export const WarungTableSnacks3D: React.FC<{ position?: [number, number, number] }> = ({
  position = [-0.14, 0, -1.28],
}) => {
  const woodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#6d4523", roughness: 0.86 }),
    []
  );
  const lidMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#2563eb", roughness: 0.45 }),
    []
  );
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#e2f1f8",
        transparent: true,
        opacity: 0.42,
        roughness: 0.14,
        clearcoat: 0.9,
      }),
    []
  );
  const kerupukMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#f8ecd2", roughness: 0.82 }),
    []
  );
  const gorenganMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#c9741f", roughness: 0.78 }),
    []
  );

  return (
    <group position={position}>
      {/* Low rustic wooden warung table */}
      <mesh position={[0, 0.48, 0]} material={woodMat} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.045, 0.40]} />
      </mesh>
      {[
        [-0.22, 0.23, -0.14],
        [0.22, 0.23, -0.14],
        [-0.22, 0.23, 0.14],
        [0.22, 0.23, 0.14],
      ].map(([lx, ly, lz], idx) => (
        <mesh key={idx} position={[lx, ly, lz]} material={woodMat} castShadow>
          <boxGeometry args={[0.045, 0.46, 0.045]} />
        </mesh>
      ))}

      {/* Clear Glass Kerupuk Jar ("Toples Kerupuk") + Blue Lid + White Curly Crackers */}
      <group position={[-0.14, 0.62, -0.04]}>
        <mesh material={glassMat} castShadow>
          <cylinderGeometry args={[0.088, 0.086, 0.23, 18]} />
        </mesh>
        <mesh position={[0, 0.128, 0]} material={lidMat} castShadow>
          <cylinderGeometry args={[0.092, 0.092, 0.032, 18]} />
        </mesh>
        {[
          [-0.025, -0.05, 0.02, 0.3],
          [0.026, -0.02, -0.02, -0.4],
          [-0.012, 0.03, -0.015, 0.6],
          [0.020, 0.04, 0.025, -0.2],
        ].map(([kx, ky, kz, kr], idx) => (
          <mesh key={idx} position={[kx, ky, kz]} rotation={[kr, kr * 2, 0]} material={kerupukMat}>
            <torusGeometry args={[0.030, 0.012, 8, 14]} />
          </mesh>
        ))}
      </group>

      {/* Ceramic Plate of Golden Gorengan */}
      <group position={[0.13, 0.515, 0.06]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.105, 0.078, 0.022, 18]} />
          <meshStandardMaterial color="#e5e7eb" roughness={0.38} />
        </mesh>
        {[
          [-0.032, 0.024, 0.015, 0.2],
          [0.030, 0.022, 0.022, -0.35],
          [0.0, 0.028, -0.028, 0.12],
          [0.005, 0.050, 0.006, 0.55],
        ].map(([gx, gy, gz, gr], idx) => (
          <mesh
            key={idx}
            position={[gx, gy, gz]}
            rotation={[gr, gr * 1.4, gr * 0.5]}
            scale={[1.2, 0.55, 0.9]}
            material={gorenganMat}
            castShadow
          >
            <sphereGeometry args={[0.034, 10, 8]} />
          </mesh>
        ))}
      </group>

      {/* Vintage Red-Cream Thermos beside jar */}
      <group position={[0.16, 0.61, -0.10]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.052, 0.056, 0.22, 14]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.125, 0]}>
          <cylinderGeometry args={[0.044, 0.052, 0.038, 14]} />
          <meshStandardMaterial color="#f5e9d3" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};

/** Reusable 3D Indonesian Warung Kopi with weathered plaster, timber eaves, red cooler & potted plant. */
export const WarungKopi3D: React.FC<{ position?: [number, number, number] }> = ({
  position = [-2.25, 0, -2.0],
}) => {
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const signTex = useMemo(() => getWarungSignTexture(), []);
  const clayBump = useMemo(() => getClayBumpTexture(), []);
  const ochreTex = useMemo(() => getWeatheredPlasterTexture("#ddb066", "ochre"), []);
  const blueTex = useMemo(() => getWeatheredPlasterTexture("#84afc6", "blue"), []);
  const woodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5c391c", roughness: 0.86 }),
    []
  );
  const fridgeGeo = useMemo(
    () => new RoundedBoxGeometry(0.50, 1.38, 0.50, 3, 0.035),
    []
  );

  return (
    <group position={position}>
      {/* Main Weathered Ochre Warung Wall */}
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 2.1, 2.4]} />
        <meshStandardMaterial map={ochreTex} roughness={0.88} bumpMap={clayBump} bumpScale={0.005} />
      </mesh>
      {/* Pastel Blue Side Neighbor House */}
      <mesh position={[-0.25, 0.98, -2.55]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.96, 2.2]} />
        <meshStandardMaterial map={blueTex} roughness={0.88} bumpMap={clayBump} bumpScale={0.004} />
      </mesh>
      {/* Terracotta Pitched Roofs + Overhanging Wooden Eaves */}
      <mesh position={[0.15, 2.38, 0]} rotation={[0, 0, -0.34]} castShadow>
        <boxGeometry args={[3.15, 0.14, 2.85]} />
        <meshStandardMaterial map={roofTex} roughness={0.84} />
      </mesh>
      <mesh position={[1.55, 1.88, 0]} rotation={[0, 0, -0.34]} material={woodMat}>
        <boxGeometry args={[0.06, 0.08, 2.85]} />
      </mesh>
      {/* Timber Veranda Posts supporting warung front overhang */}
      {[-1.12, 1.12].map((pz, idx) => (
        <mesh key={idx} position={[1.48, 0.92, pz]} material={woodMat} castShadow>
          <cylinderGeometry args={[0.042, 0.048, 1.84, 10]} />
        </mesh>
      ))}
      <mesh position={[-0.15, 2.22, -2.55]} rotation={[0, 0, -0.34]} castShadow>
        <boxGeometry args={[2.65, 0.14, 2.55]} />
        <meshStandardMaterial map={roofTex} roughness={0.84} />
      </mesh>

      {/* Wooden Warung Door & Shuttered Window + Frames */}
      <mesh position={[1.26, 0.92, -0.32]} material={woodMat} castShadow>
        <boxGeometry args={[0.07, 1.65, 0.72]} />
      </mesh>
      <mesh position={[1.30, 0.92, -0.58]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#d97706" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[1.26, 1.18, 0.56]} castShadow>
        <boxGeometry args={[0.07, 0.68, 0.64]} />
        <meshStandardMaterial color="#4e3017" roughness={0.86} />
      </mesh>

      {/* Warm Porch Lamp Hanging Under Eave */}
      <mesh position={[1.45, 1.75, -0.15]}>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={1.2} />
      </mesh>

      {/* Clean Indonesian "WARUNG KOPI & ES TEH" Signboard (zero Indian text) */}
      <mesh position={[1.30, 1.82, 0.18]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <planeGeometry args={[1.08, 0.54]} />
        <meshStandardMaterial map={signTex} roughness={0.78} />
      </mesh>

      {/* Terracotta Potted Tropical Bush beside warung door */}
      <group position={[1.46, 0, -0.95]}>
        <mesh position={[0, 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.11, 0.32, 14]} />
          <meshStandardMaterial color="#b4532a" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.42, 0]} castShadow>
          <sphereGeometry args={[0.24, 12, 10]} />
          <meshStandardMaterial color="#4a7c2c" roughness={0.84} />
        </mesh>
        <mesh position={[0.12, 0.48, 0.08]} castShadow>
          <sphereGeometry args={[0.16, 10, 8]} />
          <meshStandardMaterial color="#65a33c" roughness={0.82} />
        </mesh>
      </group>

      {/* Red Drinks Cooler Fridge tucked cleanly beside window (avoids overwhelming Paijo's close-up) */}
      <group position={[1.36, 0.70, 0.42]} rotation={[0, 0.22, 0]}>
        <mesh geometry={fridgeGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#b91c1c" roughness={0.44} metalness={0.08} />
        </mesh>
        {/* Top White Lightbox Crown */}
        <mesh position={[0.02, 0.60, 0]}>
          <boxGeometry args={[0.47, 0.14, 0.46]} />
          <meshStandardMaterial color="#f8fafc" emissive="#fef3c7" emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
        {/* Illuminated Interior Glass Door */}
        <mesh position={[0.252, -0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.38, 0.95]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fde68a"
            emissiveIntensity={0.42}
            roughness={0.30}
          />
        </mesh>
        {/* Tiny colorful drink rows */}
        {[-0.32, -0.10, 0.12, 0.30].map((sy, idx) => (
          <mesh key={idx} position={[0.256, sy, 0]}>
            <boxGeometry args={[0.02, 0.13, 0.32]} />
            <meshStandardMaterial
              color={["#dc2626", "#ea580c", "#eab308", "#16a34a"][idx]}
              roughness={0.38}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/** Reusable Giant Shady Indonesian Banyan Tree with aerial roots & dappled canopy ground shadows. */
export const BanyanTree3D: React.FC<{ position?: [number, number, number] }> = ({
  position = [-2.4, 0, -4.4],
}) => {
  const dappledTex = useMemo(() => getDappledLeafShadowTexture(), []);
  const trunkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#523822", roughness: 0.94 }),
    []
  );
  const leafDark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#335e21", roughness: 0.88 }),
    []
  );
  const leafMid = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4a8230", roughness: 0.84 }),
    []
  );
  const leafSun = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#68ab3f", roughness: 0.80 }),
    []
  );

  const clusters: Array<[number, number, number, number, "dark" | "mid" | "sun"]> = [
    [0.0, 4.05, 0.35, 1.55, "dark"],
    [-0.95, 3.72, -0.25, 1.38, "dark"],
    [1.15, 3.85, 0.90, 1.30, "mid"],
    [0.40, 4.68, -0.15, 1.42, "sun"],
    [1.68, 3.65, 0.25, 1.05, "sun"],
    [-1.45, 4.18, 0.45, 1.15, "mid"],
    [0.85, 4.35, 1.10, 1.12, "sun"],
    [-0.45, 4.75, 0.55, 1.18, "sun"],
    [2.10, 4.05, -0.35, 0.92, "mid"],
    [0.20, 3.55, 1.35, 0.95, "mid"],
    [-0.75, 3.45, 1.15, 0.90, "dark"],
    [1.45, 4.55, 0.45, 0.95, "sun"],
    [-0.25, 4.15, -1.05, 1.20, "dark"],
    [0.95, 3.70, -0.85, 1.08, "mid"],
    [1.85, 3.35, 0.95, 0.78, "sun"],
    [-1.15, 3.30, 0.15, 0.92, "dark"],
  ];

  return (
    <group position={position}>
      {/* Gnarled Main Trunk & Buttress Roots */}
      <mesh position={[0, 1.85, 0]} material={trunkMat} castShadow receiveShadow>
        <cylinderGeometry args={[0.36, 0.62, 3.7, 14]} />
      </mesh>
      {[0.25, -0.32, 0.18].map((ang, rIdx) => (
        <mesh
          key={rIdx}
          position={[Math.cos(ang * 4) * 0.42, 0.45, Math.sin(ang * 4) * 0.42]}
          rotation={[ang, 0, -ang * 1.1]}
          material={trunkMat}
          castShadow
        >
          <cylinderGeometry args={[0.14, 0.26, 1.05, 10]} />
        </mesh>
      ))}
      {/* Spreading Heavy Banyan Boughs */}
      <mesh position={[0.72, 3.10, 0.50]} rotation={[0.32, 0, -0.58]} material={trunkMat} castShadow>
        <cylinderGeometry args={[0.17, 0.28, 2.35, 10]} />
      </mesh>
      <mesh position={[-0.65, 3.00, 0.15]} rotation={[0.12, 0, 0.55]} material={trunkMat} castShadow>
        <cylinderGeometry args={[0.14, 0.24, 2.0, 10]} />
      </mesh>
      {/* Hanging Aerial Banyan Roots */}
      {[
        [1.15, 2.65, 0.95, 1.65],
        [1.55, 2.75, 0.40, 1.35],
        [-0.78, 2.55, 0.55, 1.50],
      ].map(([ax, ay, az, len], idx) => (
        <mesh key={idx} position={[ax, ay, az]} material={trunkMat}>
          <cylinderGeometry args={[0.018, 0.024, len, 6]} />
        </mesh>
      ))}

      {/* Lush 16-Cluster Layered Leaf Canopy */}
      {clusters.map(([cx, cy, cz, r, tone], idx) => (
        <mesh
          key={idx}
          position={[cx, cy, cz]}
          scale={[1.22, 0.80, 1.14]}
          material={tone === "dark" ? leafDark : tone === "mid" ? leafMid : leafSun}
          castShadow
        >
          <sphereGeometry args={[r, 14, 10]} />
        </mesh>
      ))}

      {/* Dappled Afternoon Canopy Shadow Projected onto Warung Front & Dirt Road */}
      <mesh position={[2.25, 0.006, 3.25]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
        <planeGeometry args={[5.4, 5.4]} />
        <meshBasicMaterial map={dappledTex} transparent depthWrite={false} />
      </mesh>
    </group>
  );
};

/** Festive Blue-and-White Indonesian Tenda Hajatan + Pennant Bunting + Pulsing Speaker Stack. */
export const TendaHajatan3D: React.FC<{
  frame: number;
  position?: [number, number, number];
}> = ({ frame, position = [0.68, 0, -7.2] }) => {
  const pulse = Math.abs(Math.sin(frame * 0.42)) * 0.06;

  return (
    <group position={position}>
      {/* Tent Steel Corner Poles */}
      {[
        [-1.35, 1.15, -1.1],
        [1.35, 1.15, -1.1],
        [-1.35, 1.15, 1.1],
        [1.35, 1.15, 1.1],
      ].map(([px, py, pz], idx) => (
        <mesh key={idx} position={[px, py, pz]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 2.3, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {/* Festive Blue & White Gable Indonesian Tenda Hajatan Canopy */}
      <mesh position={[-0.70, 2.52, 0]} rotation={[0, 0, 0.28]} castShadow>
        <boxGeometry args={[1.55, 0.08, 2.30]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.68} />
      </mesh>
      <mesh position={[0.70, 2.52, 0]} rotation={[0, 0, -0.28]} castShadow>
        <boxGeometry args={[1.55, 0.08, 2.30]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.68} />
      </mesh>
      <mesh position={[0, 2.72, 0]}>
        <boxGeometry args={[0.32, 0.09, 2.32]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.72} />
      </mesh>
      {/* White & Blue Draped Front Valance Scallops */}
      <mesh position={[0, 2.22, 1.13]}>
        <boxGeometry args={[2.76, 0.24, 0.07]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.75} />
      </mesh>
      {[-0.82, 0.0, 0.82].map((vx, idx) => (
        <mesh key={idx} position={[vx, 2.18, 1.15]}>
          <boxGeometry args={[0.55, 0.26, 0.08]} />
          <meshStandardMaterial color="#2563eb" roughness={0.75} />
        </mesh>
      ))}
      {/* Festive Triangular Pennant Bunting Hanging Along Front Valance */}
      {[-1.08, -0.64, -0.22, 0.22, 0.64, 1.08].map((bx, idx) => (
        <mesh key={idx} position={[bx, 2.02, 1.16]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.07, 0.14, 3]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#f59e0b" : "#38bdf8"} roughness={0.65} />
        </mesh>
      ))}

      {/* Stacked Sound-System Black Speaker Boxes (with Animated Bass Cones!) */}
      <group position={[-1.45, 0, 1.18]} rotation={[0, 0.16, 0]}>
        {[0.32, 0.92, 1.48].map((sy, idx) => (
          <group key={idx} position={[0, sy, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.56, 0.56, 0.48]} />
              <meshStandardMaterial color="#18181b" roughness={0.78} />
            </mesh>
            {/* Speaker Cone pulsing with hajatan bass */}
            <mesh
              position={[0, 0, 0.25]}
              scale={[1 + pulse, 1 + pulse, 1]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.19, 0.14, 0.04, 18]} />
              <meshStandardMaterial color="#27272a" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0, 0.265]} scale={[1 + pulse * 1.4, 1 + pulse * 1.4, 1]}>
              <torusGeometry args={[0.17, 0.014, 8, 20]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

/** Full Golden-Hour 16:00 Indonesian Kampung Environment Module. */
export const KampungEnvironment3D: React.FC<{
  frame: number;
  bassVibration?: number;
  showTendaHajatan?: boolean;
  showSnackTable?: boolean;
}> = ({ frame, bassVibration = 0, showTendaHajatan = true, showSnackTable = false }) => {
  const roadTex = useMemo(() => getDirtRoadTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const neighborPlaster = useMemo(() => getWeatheredPlasterTexture("#e4cda3", "right_house"), []);
  const grassMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#588c34", roughness: 0.92 }),
    []
  );
  const poleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4e3928", roughness: 0.90 }),
    []
  );
  const wireMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1c1917", roughness: 0.65 }),
    []
  );

  // Two sagging overhead utility wire curves spanning wooden village poles
  const cableGeos = useMemo(() => {
    const c1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.8, 4.15, -3.5),
      new THREE.Vector3(0.4, 3.68, -5.6),
      new THREE.Vector3(4.2, 4.10, -7.8),
    ]);
    const c2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.8, 3.92, -3.5),
      new THREE.Vector3(0.4, 3.46, -5.6),
      new THREE.Vector3(4.2, 3.88, -7.8),
    ]);
    return [
      new THREE.TubeGeometry(c1, 20, 0.011, 5, false),
      new THREE.TubeGeometry(c2, 20, 0.010, 5, false),
    ];
  }, []);

  return (
    <group>
      {/* Green Sunlit Rice Fields & Grass Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -6]} receiveShadow>
        <planeGeometry args={[52, 52]} />
        <meshStandardMaterial color="#679e40" roughness={0.94} />
      </mesh>

      {/* Winding Warm Kampung Dirt Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.18, 0.0, -7.5]} receiveShadow>
        <planeGeometry args={[3.5, 28]} />
        <meshStandardMaterial map={roadTex} roughness={0.92} />
      </mesh>

      {/* Soft Layered Grass Verge Tufts Bordering Left & Right Road Edges */}
      {[
        [-1.38, -0.4], [-1.42, -1.7], [-1.35, -3.1], [-1.46, -5.0], [-1.38, -6.5],
        [1.72, -0.6], [1.78, -2.0], [1.68, -3.8], [1.75, -5.4], [1.70, -7.2],
      ].map(([gx, gz], idx) => (
        <group key={idx} position={[gx, 0, gz]}>
          <mesh position={[0, 0.05, 0]} material={grassMat} scale={[1.35, 0.65, 1.25]}>
            <sphereGeometry args={[0.14 + (idx % 3) * 0.02, 8, 6]} />
          </mesh>
          <mesh position={[0.09, 0.04, 0.07]} material={grassMat} scale={[1.1, 0.55, 1.1]}>
            <sphereGeometry args={[0.10, 8, 6]} />
          </mesh>
        </group>
      ))}

      {/* Warung Kopi + Banyan Tree + Bamboo Lincak + Tire Underlay */}
      <WarungKopi3D position={[-2.25, 0, -2.0]} />
      <BanyanTree3D position={[-2.4, 0, -4.5]} />
      <LincakBench3D position={[-0.34, 0, -0.58]} />

      {/* Volumetric Sun Shafts & Floating Golden Afternoon Dust Motes */}
      <GoldenSunRays3D frame={frame} />
      <AfternoonDustMotes3D frame={frame} />

      {/* Resting Es Teh Glass on Lincak when Paijo isn't holding it in hand */}
      {bassVibration > 0 && (
        <group position={[-0.90, 0.52, -0.45]}>
          <EsTehProp3D shake={bassVibration} frame={frame} />
        </group>
      )}

      {/* Festive Blue-White Tenda Hajatan + Pulsing Speaker Stack */}
      {showTendaHajatan && <TendaHajatan3D frame={frame} position={[0.55, 0, -7.2]} />}

      {/* Warung Side Table with Kerupuk Jar, Gorengan & Thermos */}
      {showSnackTable && <WarungTableSnacks3D position={[-0.14, 0, -1.28]} />}

      {/* Right-Side Kampung Wooden Fence & House */}
      <mesh position={[2.65, 0.85, -3.5]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 1.7, 3.2]} />
        <meshStandardMaterial map={neighborPlaster} roughness={0.88} />
      </mesh>
      <mesh position={[2.55, 1.92, -3.5]} rotation={[0, 0, 0.34]} castShadow>
        <boxGeometry args={[2.2, 0.14, 3.5]} />
        <meshStandardMaterial map={roofTex} roughness={0.84} />
      </mesh>
      {/* Low Wooden Kampung Fence Along Right Yard */}
      <group position={[1.76, 0, -2.8]}>
        {[-0.9, -0.3, 0.3, 0.9].map((fz, idx) => (
          <mesh key={idx} position={[0, 0.28, fz]} material={poleMat} castShadow>
            <boxGeometry args={[0.05, 0.56, 0.06]} />
          </mesh>
        ))}
        <mesh position={[0, 0.42, 0]} material={poleMat}>
          <boxGeometry args={[0.03, 0.05, 2.0]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={poleMat}>
          <boxGeometry args={[0.03, 0.05, 2.0]} />
        </mesh>
      </group>

      {/* Wooden Village Utility Poles + Overhead Power Wires (authentic kampung horizon cue) */}
      <mesh position={[-2.8, 2.15, -3.5]} material={poleMat} castShadow>
        <cylinderGeometry args={[0.065, 0.085, 4.3, 8]} />
      </mesh>
      <mesh position={[4.2, 2.15, -7.8]} material={poleMat} castShadow>
        <cylinderGeometry args={[0.065, 0.085, 4.3, 8]} />
      </mesh>
      {cableGeos.map((geo, idx) => (
        <mesh key={idx} geometry={geo} material={wireMat} />
      ))}

      {/* Distant Rice Fields + Rolling Village Treeline + Detailed Javanese Joglo Balai Desa Hall */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.5, 0.01, -15.5]} receiveShadow>
        <planeGeometry args={[18, 12]} />
        <meshStandardMaterial color="#7bb828" roughness={0.92} />
      </mesh>
      {[
        [-4.2, -20.5, 2.4, "#4b7b2b"],
        [-1.6, -21.2, 2.7, "#3f6a24"],
        [1.2, -21.8, 2.5, "#4c7d2b"],
        [4.0, -20.8, 2.8, "#3e6924"],
        [6.5, -20.0, 2.3, "#4f812e"],
      ].map(([tx, tz, tr, col], idx) => (
        <mesh key={idx} position={[tx as number, 1.15, tz as number]} scale={[1.4, 0.9, 1.0]}>
          <sphereGeometry args={[tr as number, 10, 8]} />
          <meshStandardMaterial color={col as string} roughness={0.94} />
        </mesh>
      ))}
      <group position={[1.3, 0, -16.5]}>
        <mesh position={[0, 0.85, 0]}>
          <boxGeometry args={[3.6, 1.7, 2.4]} />
          <meshStandardMaterial color="#efe2c8" roughness={0.86} />
        </mesh>
        {/* Joglo Pendopo Wooden Columns, Doorway & Windows */}
        {[-1.55, -0.55, 0.55, 1.55].map((px, idx) => (
          <mesh key={idx} position={[px, 0.85, 1.24]} material={poleMat}>
            <boxGeometry args={[0.14, 1.65, 0.14]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, 1.22]} material={poleMat}>
          <boxGeometry args={[0.65, 1.25, 0.06]} />
        </mesh>
        {[-1.05, 1.05].map((wx, idx) => (
          <mesh key={idx} position={[wx, 0.92, 1.22]} material={poleMat}>
            <boxGeometry args={[0.42, 0.45, 0.06]} />
          </mesh>
        ))}
        <mesh position={[0, 2.25, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[2.85, 1.35, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.84} />
        </mesh>
      </group>

      {/* Curved Coconut Palm Trees placed strictly OUTSIDE character head silhouettes */}
      {[
        [-3.8, 0, -10.5],
        [5.8, 0, -11.8],
        [5.0, 0, -14.5],
      ].map(([px, py, pz], idx) => {
        const sway = Math.sin(frame * 0.04 + idx) * 0.035;
        return (
          <group key={idx} position={[px, py, pz]} rotation={[0, idx * 1.15, sway]}>
            <mesh position={[0, 2.4, 0]} rotation={[0, 0, idx % 2 === 0 ? 0.05 : -0.05]} castShadow>
              <cylinderGeometry args={[0.10, 0.17, 4.8, 10]} />
              <meshStandardMaterial color="#6e4b30" roughness={0.9} />
            </mesh>
            {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
              <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
                {/* 3-segment smoothly drooping tapered palm frond */}
                <mesh position={[0.42, 0.14, 0]} rotation={[0, 0, 0.25]} scale={[1.0, 0.25, 0.9]}>
                  <sphereGeometry args={[0.46, 8, 6]} />
                  <meshStandardMaterial color="#497512" roughness={0.78} />
                </mesh>
                <mesh position={[1.08, 0.02, 0]} rotation={[0, 0, -0.36]} scale={[1.0, 0.22, 0.85]}>
                  <sphereGeometry args={[0.44, 8, 6]} />
                  <meshStandardMaterial color="#588a18" roughness={0.76} />
                </mesh>
                <mesh position={[1.56, -0.28, 0]} rotation={[0, 0, -0.78]} scale={[1.0, 0.20, 0.65]}>
                  <sphereGeometry args={[0.32, 8, 6]} />
                  <meshStandardMaterial color="#62981c" roughness={0.76} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}

      {/* Soft Drifting Clay Clouds */}
      {[
        [-2.2 + (frame * 0.002) % 3, 5.5, -14.5],
        [2.4 + (frame * 0.0015) % 3, 6.0, -16.5],
      ].map(([cx, cy, cz], idx) => (
        <group key={idx} position={[cx, cy, cz]}>
          <mesh>
            <sphereGeometry args={[0.85, 12, 10]} />
            <meshStandardMaterial color="#fff7eb" roughness={0.95} />
          </mesh>
          <mesh position={[0.75, -0.1, 0]}>
            <sphereGeometry args={[0.62, 10, 8]} />
            <meshStandardMaterial color="#fff7eb" roughness={0.95} />
          </mesh>
          <mesh position={[-0.7, -0.12, 0]}>
            <sphereGeometry args={[0.58, 10, 8]} />
            <meshStandardMaterial color="#fff7eb" roughness={0.95} />
          </mesh>
        </group>
      ))}

      {/* Flying Village Kites ("Layang-layang") with Fluttering Tails */}
      {[
        [1.9, 4.9 + Math.sin(frame * 0.08) * 0.14, -10.8, "#f97316"],
        [2.7, 5.4 + Math.cos(frame * 0.07) * 0.12, -11.6, "#38bdf8"],
      ].map(([kx, ky, kz, col], idx) => (
        <group
          key={idx}
          position={[kx as number, ky as number, kz as number]}
          rotation={[0.2, 0, Math.PI / 4 + Math.sin(frame * 0.1 + idx) * 0.18]}
        >
          <mesh>
            <boxGeometry args={[0.24, 0.24, 0.02]} />
            <meshStandardMaterial color={col as string} roughness={0.58} />
          </mesh>
          <mesh position={[-0.20, -0.20, 0]} rotation={[0, 0, -0.78 + Math.sin(frame * 0.25 + idx) * 0.22]}>
            <boxGeometry args={[0.04, 0.42, 0.01]} />
            <meshStandardMaterial color="#fef08a" roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Macro 3D Smartphone Stage for Close-Up Notification & m-Banking Inserts. */
export const MacroPhoneStage3D: React.FC<{
  localFrame: number;
  tingOffset: number;
  screenVariant?:
    | "cicilan"
    | "mbanking"
    | "paylater"
    | "healing"
    | "hoaks"
    | "diskon"
    | "screentime"
    | "gym"
    | "otw"
    | "utang"
    | "gejala"
    | "paket"
    | "nongkrong"
    | "diet"
    | "buku"
    | "alarm"
    | "nabung"
    | "ongkir"
    | "begadang"
    | "langganan"
    | "nawar"
    | "politik"
    | "salon"
    | "bengkel"
    | "exposure"
    | "deadline"
    | "hobi"
    | "hargatemen"
    | "antreviral"
    | "kondangan"
    | "liburan"
    | "skincare"
    | "wfc"
    | "gadget"
    | "pedas"
    | "laundry"
    | "kosan"
    | "dolar"
    | "shrinkflation"
    | "parkir"
    | "selfreward"
    | "funrun"
    | "badak"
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
}> = ({ localFrame, tingOffset, screenVariant = "cicilan" }) => {
  const bokehTex = useMemo(() => getMacroBokehBgTexture(), []);
  const screenOn = localFrame >= tingOffset;
  const rise = Math.min(1, localFrame / 14);
  const easedRise = 1 - Math.pow(1 - rise, 3);
  const phoneY = -0.18 + easedRise * 0.18;
  const swayZ = Math.sin(localFrame * 0.07) * 0.025;
  const handGeo = useMemo(
    () => new RoundedBoxGeometry(0.085, 0.26, 0.045, 3, 0.022),
    []
  );
  const fingerGeo = useMemo(
    () => new RoundedBoxGeometry(0.024, 0.020, 0.022, 2, 0.008),
    []
  );

  return (
    <group position={[0, 10, 0]}>
      {/* Warm golden-hour out-of-focus bokeh outdoor kampung backdrop */}
      <mesh position={[0, 0, -2.5]}>
        <planeGeometry args={[5.5, 8.5]} />
        <meshBasicMaterial map={bokehTex} fog={false} />
      </mesh>
      <pointLight position={[-0.6, 0.5, 0.8]} intensity={1.8} color="#ffdfa8" />

      {/* Large Triple-Camera Phone tilted toward camera (+Z) with fingers gripping bezel cleanly */}
      <group
        position={[0, phoneY, 0]}
        rotation={[0.04, 0.04, swayZ]}
        scale={2.45}
      >
        <PhoneProp3D facingBack={false} screenOn={screenOn} screenVariant={screenVariant} />
        {/* Palm & thumb behind left edge */}
        <mesh geometry={handGeo} position={[-0.068, -0.055, -0.028]}>
          <meshStandardMaterial color="#e6a77f" roughness={0.62} />
        </mesh>
        {/* Fingers curl snugly around outer right metal bezel (x=0.052) so 100% of screen text stays unobstructed */}
        {[-0.045, -0.015, 0.015].map((fy, idx) => (
          <mesh key={idx} geometry={fingerGeo} position={[0.052, fy, -0.003]}>
            <meshStandardMaterial color="#e6a77f" roughness={0.62} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
