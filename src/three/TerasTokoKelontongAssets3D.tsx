import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getKelontongSignTexture,
  getLateMorningMarketSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright 11:00 late-morning village kelontong shop lighting rig for Episode 19:
 * vivid azure-cream sky dome, crisp overhead morning sunlight + warm terrace fill.
 */
export const LateMorningMarketRig3D: React.FC = () => {
  const skyTex = useMemo(() => getLateMorningMarketSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#93d5fa"]} />
      <fog attach="fog" args={["#cbe9fb", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#eff6ff", "#8a7352", 1.12]} />

      <directionalLight
        position={[5.8, 8.6, 5.2]}
        intensity={2.65}
        color="#fff9e8"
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

      <directionalLight position={[-4.4, 3.2, 3.8]} intensity={0.62} color="#dbeafe" />
      <directionalLight position={[-1.0, 3.4, -5.0]} intensity={1.08} color="#fef3c7" />
    </>
  );
};

/**
 * Reusable mint canvas shopping tote overflowing with random impulse-buy goodies for Episode 19:
 * yellow rubber duck, stainless egg whisk handle, coral snack box & charger cord hanging from fist.
 */
export const ToteBelanjaProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Double Canvas Carry Straps Held at Origin Inside Fist */}
      {[-0.012, 0.012].map((sx, idx) => (
        <mesh key={idx} position={[0.012, -0.012, sx]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.030, 0.0055, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#0f766e" roughness={0.68} />
        </mesh>
      ))}

      {/* Overflowing Mint Canvas Shopping Tote Hanging Outside Hip */}
      <group position={[0.048, -0.116, 0.010]} rotation={[0.04, 0.16, -0.06]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.114, 0.154, 0.182]} />
          <meshPhysicalMaterial
            color="#2dd4bf"
            roughness={0.78}
            sheen={0.35}
            sheenColor="#ccfbf1"
          />
        </mesh>
        {/* Dark Teal Top Rim & Front Pocket */}
        <mesh position={[0, 0.070, 0]}>
          <boxGeometry args={[0.120, 0.020, 0.188]} />
          <meshStandardMaterial color="#0f766e" roughness={0.72} />
        </mesh>
        <mesh position={[0.059, -0.012, 0]} castShadow>
          <boxGeometry args={[0.012, 0.086, 0.122]} />
          <meshStandardMaterial color="#f0fdfa" roughness={0.76} />
        </mesh>

        {/* Yellow Rubber Duck Peeking Out Top-Back */}
        <group position={[0.006, 0.098, -0.042]} rotation={[0, 0.48, 0]}>
          <mesh scale={[1.1, 0.88, 0.96]} castShadow>
            <sphereGeometry args={[0.030, 14, 12]} />
            <meshPhysicalMaterial color="#facc15" roughness={0.28} clearcoat={0.55} />
          </mesh>
          <mesh position={[0.016, 0.032, 0]} castShadow>
            <sphereGeometry args={[0.021, 14, 12]} />
            <meshPhysicalMaterial color="#facc15" roughness={0.28} clearcoat={0.55} />
          </mesh>
          <mesh position={[0.036, 0.030, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.009, 0.018, 8]} />
            <meshStandardMaterial color="#f97316" roughness={0.40} />
          </mesh>
          {[-0.010, 0.010].map((ez, idx) => (
            <mesh key={idx} position={[0.032, 0.037, ez]}>
              <sphereGeometry args={[0.0035, 6, 6]} />
              <meshStandardMaterial color="#0f172a" roughness={0.2} />
            </mesh>
          ))}
        </group>

        {/* Stainless Balloon Egg Whisk Handle Sticking Out Top-Right */}
        <group position={[-0.012, 0.104, 0.048]} rotation={[-0.22, 0, 0.16]}>
          <mesh position={[0, 0.018, 0]}>
            <cylinderGeometry args={[0.009, 0.008, 0.075, 10]} />
            <meshStandardMaterial color="#334155" roughness={0.42} metalness={0.35} />
          </mesh>
          {[0, Math.PI / 3, (2 * Math.PI) / 3].map((ang, wIdx) => (
            <mesh key={wIdx} position={[0, 0.074, 0]} rotation={[0, ang, 0]} scale={[0.75, 1.35, 0.75]}>
              <torusGeometry args={[0.020, 0.0022, 6, 16]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.22} metalness={0.85} />
            </mesh>
          ))}
        </group>

        {/* Coral Impulse Snack Box + White Coiled Charger Cord */}
        <mesh position={[-0.014, 0.088, 0.002]} rotation={[0.05, 0.14, -0.08]} castShadow>
          <boxGeometry args={[0.042, 0.058, 0.052]} />
          <meshStandardMaterial color="#fb7185" roughness={0.45} />
        </mesh>
        <mesh position={[0.032, 0.084, 0.048]} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[0.018, 0.0045, 8, 16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.42} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Complete Episode 19 Teras Toko Kelontong & Agen Beras environment (`11:00` late morning):
 * emerald-cream terrace curb, stocked kelontong snack-jar display window, burlap rice sack stack,
 * classic blue-lid kaleng kerupuk on left table, grounded bench (top y = 0.446), and village signpost.
 */
export const TerasTokoKelontongEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#fef9ed", "kelontong_wall"), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const signTex = useMemo(() => getKelontongSignTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8c572c", roughness: 0.72 }),
    []
  );
  const frameWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#065f46", roughness: 0.56 }),
    []
  );

  return (
    <group>
      {/* Crisp Late-Morning Grass & Asphalt Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#679b42" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#5c6573" roughness={0.90} />
      </mesh>

      {/* Flush Pale Terrazzo Kelontong Terrace (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#efeae0" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#047857" : "#fef3c7"}
            roughness={0.82}
          />
        </mesh>
      ))}

      {/* Toko Kelontong Storefront Wall */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#047857" roughness={0.66} />
        </mesh>

        {/* Glass Display Window With Shelves of Village Snack Toples Jars (glassZ=0.020!) */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#065f46" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#ecfdf5" roughness={0.22} metalness={0.08} />
          </mesh>
          <mesh position={[0, 0.06, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.04]} />
            <meshStandardMaterial color="#78350f" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {[
            [-0.46, -0.27, "#fb7185"],
            [-0.22, -0.27, "#f59e0b"],
            [0.02, -0.27, "#22c55e"],
            [0.26, -0.27, "#38bdf8"],
            [0.48, -0.27, "#facc15"],
          ].map(([jx, jy, col], idx) => (
            <group key={idx} position={[jx as number, jy as number, 0.040]}>
              <mesh>
                <cylinderGeometry args={[0.072, 0.072, 0.22, 12]} />
                <meshStandardMaterial color={col as string} roughness={0.32} />
              </mesh>
              <mesh position={[0, 0.12, 0]}>
                <cylinderGeometry args={[0.062, 0.062, 0.032, 12]} />
                <meshStandardMaterial color="#dc2626" roughness={0.45} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Shop Door Right */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#065f46" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#f0fdf4" roughness={0.18} metalness={0.10} />
          </mesh>
        </group>

        {/* Storefront Awning & Trim */}
        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#047857" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.55} />
        </mesh>
      </group>

      {/* Kelontong Waiting Wooden Bench (bench top STRICTLY y = 0.446!) */}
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
          <mesh key={idx} position={[lx, 0.20, lz]} material={frameWoodMat} castShadow>
            <boxGeometry args={[0.07, 0.40, 0.07]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.10, 0.045]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={frameWoodMat} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Stacked Burlap Rice Sacks on Wooden Pallet Back-Right [1.20, 0, -1.72] */}
      <group position={[1.20, 0, -1.72]} rotation={[0, -0.40, 0]}>
        <mesh position={[0, 0.045, 0]} material={benchWoodMat} castShadow receiveShadow>
          <boxGeometry args={[0.74, 0.09, 0.58]} />
        </mesh>
        {[
          [-0.16, 0.21, 0.0, "#f5deb3"],
          [0.16, 0.21, 0.0, "#e9cf9f"],
          [0.0, 0.43, -0.02, "#f8e7c2"],
        ].map(([sx, sy, sz, col], idx) => (
          <mesh key={idx} position={[sx as number, sy as number, sz as number]} scale={[1.0, 0.68, 1.32]} castShadow>
            <sphereGeometry args={[0.20, 14, 12]} />
            <meshStandardMaterial color={col as string} roughness={0.92} />
          </mesh>
        ))}
      </group>

      {/* Left Side Table + Blue Kaleng Kerupuk Tin & Nota Pad */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={frameWoodMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[-0.04, 0.57, -0.02]} castShadow>
          <boxGeometry args={[0.15, 0.22, 0.15]} />
          <meshStandardMaterial color="#0284c7" roughness={0.34} metalness={0.35} />
        </mesh>
        <mesh position={[-0.04, 0.69, -0.02]}>
          <cylinderGeometry args={[0.055, 0.055, 0.022, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.32} metalness={0.45} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("TOKO KELONTONG / MURAH & LENGKAP") */}
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.94, 1.24, 0]} material={frameWoodMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.48, 12]} />
        </mesh>
        <mesh position={[0.50, 2.42, 0]} material={frameWoodMat} castShadow>
          <boxGeometry args={[0.94, 0.055, 0.055]} />
        </mesh>
        {[-0.24, 0.24].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.31, 0]} material={frameWoodMat}>
            <boxGeometry args={[0.028, 0.16, 0.028]} />
          </mesh>
        ))}
        <mesh position={[0.46, 2.14, 0.01]} castShadow>
          <boxGeometry args={[0.84, 0.34, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.48} />
        </mesh>
      </group>

      {/* Distant Kampung House & Far Swaying Palms */}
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