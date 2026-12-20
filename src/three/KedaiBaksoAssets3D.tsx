import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getGoldenBaksoSkyTexture,
  getKedaiBaksoSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Warm 16:30 golden afternoon village meatball stall lighting rig for Episode 14:
 * amber-blue sky dome, golden low sun + cool cerulean sky shadow fill.
 */
export const WarmBaksoAfternoonRig3D: React.FC = () => {
  const skyTex = useMemo(() => getGoldenBaksoSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#f7cf92"]} />
      <fog attach="fog" args={["#fae0b3", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#ffeed4", "#6e8f58", 1.12]} />

      <directionalLight
        position={[-5.0, 5.4, 4.4]}
        intensity={2.42}
        color="#ffe6b5"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-5.0}
        shadow-camera-right={5.0}
        shadow-camera-top={5.0}
        shadow-camera-bottom={-5.0}
        shadow-bias={-0.0004}
        shadow-normalBias={0.018}
      />

      <directionalLight position={[4.2, 2.8, 3.6]} intensity={0.60} color="#bae6fd" />
      <directionalLight position={[1.0, 3.0, -5.0]} intensity={1.18} color="#fdba74" />
    </>
  );
};

/**
 * Reusable tied transparent bag of golden crispy kerupuk for Episode 14.
 * Red tie ribbon sits at (0,0,0) inside fist while pouch hangs at [0.034, -0.118, 0.008].
 */
export const KerupukPackProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const pouchGeo = useMemo(
    () => new RoundedBoxGeometry(0.130, 0.175, 0.140, 2, 0.022),
    []
  );

  return (
    <group scale={scale}>
      {/* Red Plastic Tie Loop Held at Origin */}
      <mesh position={[0.012, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.028, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#dc2626" roughness={0.44} />
      </mesh>

      {/* Translucent Tied Bag Hanging Outside Hip */}
      <group position={[0.034, -0.118, 0.008]} rotation={[0.04, 0.16, -0.06]}>
        {/* Red Neck Tie Collar */}
        <mesh position={[0, 0.092, 0]}>
          <cylinderGeometry args={[0.020, 0.028, 0.024, 10]} />
          <meshStandardMaterial color="#dc2626" roughness={0.46} />
        </mesh>

        {/* Outer Glossy Clear Plastic Bag Shell */}
        <mesh geometry={pouchGeo} castShadow>
          <meshStandardMaterial
            color="#fef9c3"
            transparent
            opacity={0.42}
            roughness={0.22}
          />
        </mesh>

        {/* Five Crispy Golden Kerupuk Discs Inside */}
        {[
          [0.018, -0.030, -0.022, 0.15, "#fde047"],
          [-0.016, 0.024, 0.020, -0.20, "#facc15"],
          [0.022, 0.036, -0.010, 0.30, "#fde68a"],
          [-0.018, -0.034, 0.024, -0.18, "#fbbf24"],
          [0.002, 0.002, 0.000, 0.08, "#fef08a"],
        ].map(([kx, ky, kz, kr, col], idx) => (
          <mesh
            key={idx}
            position={[kx as number, ky as number, kz as number]}
            rotation={[kr as number, Math.PI / 2 + (kr as number), 0.2]}
            castShadow
          >
            <cylinderGeometry args={[0.038, 0.040, 0.016, 12]} />
            <meshStandardMaterial color={col as string} roughness={0.72} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
/** Teras Kedai Bakso & Mie Ayam Desa Sore (16:30) with bench, gerobak bakso & sign. */
export const KedaiBaksoEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#fbf3e4", "bakso_wall"),
    []
  );
  const signTex = useMemo(() => getKedaiBaksoSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9c6334", roughness: 0.72 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.48, metalness: 0.45 }),
    []
  );

  return (
    <group>
      {/* Clean Grass Lawn Verge & Warm Late-Afternoon Asphalt Strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#5e963d" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#586170" roughness={0.90} />
      </mesh>

      {/* Flush Warm Terracotta-Stone Kedai Terrace Floor (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#e6d6c3" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#dc2626" : "#fef3c7"} roughness={0.82} />
        </mesh>
      ))}

      {/* Kedai Bakso Storefront Building (Open Top Sky on Left; WiFi Window Right) */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.68} />
        </mesh>

        {/* Kedai Wooden Shutter Window With Divider Slats & Rounded Condiment Bottles */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#451a03" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.28} />
          </mesh>
          {/* Wooden Cross Window Mullions */}
          <mesh position={[0, 0.12, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.012]} />
            <meshStandardMaterial color="#78350f" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {/* Slim Wooden Shelf Bottles (Kecap, Sambal, Cuka) */}
          {[
            [-0.44, -0.32, "#1e1b4b"],
            [-0.18, -0.32, "#dc2626"],
            [0.08, -0.32, "#eab308"],
            [0.36, -0.32, "#16a34a"],
          ].map(([bx, by, col], idx) => (
            <group key={idx} position={[bx as number, by as number, 0.034]}>
              <mesh>
                <cylinderGeometry args={[0.045, 0.050, 0.18, 12]} />
                <meshStandardMaterial color={col as string} roughness={0.38} />
              </mesh>
              <mesh position={[0, 0.11, 0]}>
                <cylinderGeometry args={[0.018, 0.032, 0.05, 10]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.4} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Kedai Wooden-Glass Door */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#451a03" roughness={0.60} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#ffedd5" roughness={0.20} metalness={0.08} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.64} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.55} />
        </mesh>
      </group>
      {/* Kedai Wooden Dining Bench (bench top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={benchWoodMat} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
        </mesh>
        {[
          [-0.68, -0.20],
          [0.68, -0.20],
          [-0.68, 0.20],
          [0.68, 0.20],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={steelMat} castShadow>
            <boxGeometry args={[0.07, 0.40, 0.07]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.10, 0.045]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={steelMat} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Authentic Village Bakso Cart (Gerobak Bakso) Framed Cleanly Back-Right */}
      <group position={[1.14, 0, -1.72]} rotation={[0, -0.45, 0]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.78, 0.56]} />
          <meshStandardMaterial color="#0284c7" roughness={0.58} />
        </mesh>
        <mesh position={[0, 0.87, 0]} castShadow>
          <boxGeometry args={[0.96, 0.05, 0.60]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.55} />
        </mesh>
        {/* Stainless Broth Pot + Ladle */}
        <mesh position={[0.24, 0.99, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.15, 0.22, 16]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.72} />
        </mesh>
        {/* Glass Display Case (frameDepth=0.03, plane well outside backing) */}
        <mesh position={[-0.18, 1.15, 0]} castShadow>
          <boxGeometry args={[0.42, 0.52, 0.46]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.38} roughness={0.18} />
        </mesh>
        {[-0.36, 0.36].map((wx, idx) => (
          <mesh key={idx} position={[wx, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.06, 14]} />
            <meshStandardMaterial color="#1e293b" roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Small Wooden Bakso Side Table + Steaming Bowl Left of Bench */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[0, 0.51, 0]} castShadow>
          <cylinderGeometry args={[0.095, 0.062, 0.09, 14]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.552, 0]}>
          <cylinderGeometry args={[0.084, 0.084, 0.012, 14]} />
          <meshStandardMaterial color="#92400e" roughness={0.40} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("BAKSO URAT & MIE AYAM") — Centered [-0.14, 0, -2.10] */}
      <group position={[-0.14, 0, -2.10]}>
        <mesh position={[0.94, 1.24, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.48, 12]} />
        </mesh>
        <mesh position={[0.50, 2.42, 0]} material={steelMat} castShadow>
          <boxGeometry args={[0.94, 0.055, 0.055]} />
        </mesh>
        {[-0.24, 0.24].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.31, 0]} material={steelMat}>
            <boxGeometry args={[0.028, 0.16, 0.028]} />
          </mesh>
        ))}
        <mesh position={[0.46, 2.14, 0.01]} castShadow>
          <boxGeometry args={[0.84, 0.34, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.48} />
        </mesh>
      </group>

      {/* Distant Kampung House & Far Palms Outside Close-Up Silhouettes */}
      <group position={[-3.8, 0, -11.4]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.5, 2.2, 2.1]} />
          <meshStandardMaterial color="#efe3cd" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.43, 1.07]}>
          <boxGeometry args={[0.44, 0.86, 0.05]} />
          <meshStandardMaterial color="#6e4427" roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[2.05, 1.0, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.86} />
        </mesh>
      </group>
      {[
        [-10.6, 0, -11.0],
        [10.8, 0, -11.2],
      ].map(([px, py, pz], idx) => (
        <group
          key={idx}
          position={[px, py, pz]}
          rotation={[0, idx * 1.1, Math.sin(frame * 0.04 + idx) * 0.03]}
        >
          <mesh position={[0, 2.4, 0]}>
            <cylinderGeometry args={[0.10, 0.16, 4.8, 10]} />
            <meshStandardMaterial color="#6e4b30" roughness={0.9} />
          </mesh>
          {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
            <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, -0.18]} scale={[1.1, 0.2, 0.7]}>
                <sphereGeometry args={[0.48, 8, 6]} />
                <meshStandardMaterial color="#497512" roughness={0.78} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};