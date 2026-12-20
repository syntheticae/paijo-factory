import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getBalaiDesaSignTexture,
  getGoldenBalaiSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Rich golden 16:15 late-afternoon village civic hall lighting rig for Episode 23:
 * warm sunlit sky dome + golden key sunlight + crisp cool shadow fill.
 */
export const GoldenBalaiAfternoonRig3D: React.FC = () => {
  const skyTex = useMemo(() => getGoldenBalaiSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#95c2ea"]} />
      <fog attach="fog" args={["#f7e4c9", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#dbeafe", "#8d6e4c", 1.06]} />

      <directionalLight
        position={[-6.2, 5.6, 5.0]}
        intensity={2.46}
        color="#ffe3b3"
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

      <directionalLight position={[4.5, 3.0, 3.8]} intensity={0.60} color="#cbd5e1" />
      <directionalLight position={[0.8, 3.2, -5.0]} intensity={1.12} color="#fde68a" />
    </>
  );
};

/**
 * Reusable dark-teal civic receipt & utility bill pouch ("map nota bensin & listrik") for Ep 23.
 * Wrist strap loop at (0,0,0) inside Tole's fist while folder hangs cleanly outside hip.
 */
export const TagihanFolderProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Woven Strap Loop Inside Fist */}
      <mesh position={[0.010, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.023, 0.0046, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#0f766e" roughness={0.65} />
      </mesh>

      {/* Outward-Shifted Document Folder Pouch (x = 0.044) */}
      <group position={[0.044, -0.092, 0.008]} rotation={[0.06, 0.22, -0.06]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.094, 0.122, 0.024]} />
          <meshStandardMaterial color="#115e59" roughness={0.58} />
        </mesh>
        {/* Amber Elastic Clasp Band */}
        <mesh position={[0, 0.006, 0]} castShadow>
          <boxGeometry args={[0.098, 0.018, 0.027]} />
          <meshStandardMaterial color="#d97706" roughness={0.52} />
        </mesh>
        {/* Neat Utility Bill & Fuel Receipt Tabs Peeking Strictly Below Fist (local y = 0.066 -> -0.026m) */}
        <mesh position={[-0.018, 0.056, -0.002]} rotation={[0, 0, 0.08]}>
          <boxGeometry args={[0.042, 0.026, 0.008]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.62} />
        </mesh>
        <mesh position={[0.018, 0.054, 0.003]} rotation={[0, 0, -0.06]}>
          <boxGeometry args={[0.038, 0.022, 0.008]} />
          <meshStandardMaterial color="#fed7aa" roughness={0.62} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Complete Episode 23 Teras Balai Desa & Papan Info Warga environment (`16:15` afternoon).
 */
export const BalaiDesaEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#fcf4e3", "balai_wall"), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const signTex = useMemo(() => getBalaiDesaSignTexture(), []);

  const teakWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#7c4621", roughness: 0.68 }),
    []
  );
  const darkIronMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#292524", roughness: 0.56 }),
    []
  );

  return (
    <group>
      {/* Late-Afternoon Village Courtyard & Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#588938" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#545d6b" roughness={0.90} />
      </mesh>

      {/* Flush Joglo Civic Terrace Floor (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#efe5d5" roughness={0.80} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#0f766e" : "#fef3c7"}
            roughness={0.82}
          />
        </mesh>
      ))}

      {/* Balai Desa Joglo Wall, Teak Pillars & Glass Community Notice Board (glassZ=0.020!) */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#0f766e" roughness={0.66} />
        </mesh>

        {/* Glass Papan Info Warga Board (frameDepth <= 0.03, glassZ = 0.020!) */}
        <group position={[-0.95, 1.28, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#5c3416" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.22} metalness={0.08} />
          </mesh>
          {/* Crisp Non-Partisan Village Info Flyers Behind Glass */}
          {[
            [-0.38, 0.22, "#dbeafe"],
            [0.02, 0.20, "#fef3c7"],
            [0.40, 0.22, "#dcfce7"],
            [-0.20, -0.22, "#fee2e2"],
            [0.24, -0.22, "#e0e7ff"],
          ].map(([nx, ny, col], idx) => (
            <mesh key={idx} position={[nx as number, ny as number, 0.024]}>
              <planeGeometry args={[0.30, 0.36]} />
              <meshStandardMaterial color={col as string} roughness={0.68} />
            </mesh>
          ))}
        </group>

        {/* Double Teak Pendopo Doorway + Upper Glass */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#713f12" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.18} metalness={0.10} />
          </mesh>
        </group>

        {/* Teak Pillars & Terracotta Eaves */}
        {[-2.4, -0.05, 1.90].map((px, idx) => (
          <mesh key={idx} position={[px, 1.40, 0.22]} material={teakWoodMat} castShadow>
            <boxGeometry args={[0.14, 2.80, 0.14]} />
          </mesh>
        ))}
        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#9a3412" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.55} />
        </mesh>
      </group>


      {/* Balai Desa Teak Waiting Bench (bench top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={teakWoodMat} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
        </mesh>
        {[
          [-0.68, -0.20],
          [0.68, -0.20],
          [-0.68, 0.20],
          [0.68, 0.20],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={darkIronMat} castShadow>
            <boxGeometry args={[0.07, 0.40, 0.07]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={teakWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.10, 0.045]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={darkIronMat} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Civic Desk & Terracotta Village Planter Back-Right [1.18, 0, -1.72] */}
      <group position={[1.18, 0, -1.72]} rotation={[0, -0.44, 0]}>
        <mesh position={[0, 0.42, 0]} material={teakWoodMat} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.84, 0.50]} />
        </mesh>
        {/* Document Tray & Suggestion Box on Civic Desk */}
        <mesh position={[-0.18, 0.96, 0.02]} castShadow>
          <boxGeometry args={[0.24, 0.24, 0.18]} />
          <meshStandardMaterial color="#0f766e" roughness={0.44} />
        </mesh>
        <mesh position={[-0.18, 1.09, 0.02]}>
          <boxGeometry args={[0.14, 0.014, 0.03]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.5} />
        </mesh>
        <mesh position={[0.20, 0.94, 0.02]} castShadow>
          <cylinderGeometry args={[0.12, 0.09, 0.20, 12]} />
          <meshStandardMaterial color="#b45309" roughness={0.72} />
        </mesh>
        <mesh position={[0.20, 1.12, 0.02]} castShadow>
          <sphereGeometry args={[0.14, 10, 8]} />
          <meshStandardMaterial color="#15803d" roughness={0.74} />
        </mesh>
      </group>

      {/* Red-and-White Village Pennant Pole on Far Right [2.42, 0, -1.90] */}
      <group position={[2.42, 0, -1.90]}>
        <mesh position={[0, 1.50, 0]} material={darkIronMat} castShadow>
          <cylinderGeometry args={[0.032, 0.038, 3.00, 10]} />
        </mesh>
        <mesh position={[0.26, 2.74, 0]} rotation={[0, 0, Math.sin(frame * 0.08) * 0.04]} castShadow>
          <boxGeometry args={[0.50, 0.18, 0.012]} />
          <meshStandardMaterial color="#dc2626" roughness={0.62} />
        </mesh>
        <mesh position={[0.26, 2.56, 0]} rotation={[0, 0, Math.sin(frame * 0.08) * 0.04]} castShadow>
          <boxGeometry args={[0.50, 0.18, 0.012]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.62} />
        </mesh>
      </group>

      {/* Left Side Teak Table + Clay Water Kendi & Cup */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={teakWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={darkIronMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[-0.06, 0.53, -0.02]} castShadow>
          <sphereGeometry args={[0.068, 12, 10]} />
          <meshStandardMaterial color="#b45309" roughness={0.74} />
        </mesh>
        <mesh position={[0.08, 0.51, 0.04]} castShadow>
          <cylinderGeometry args={[0.038, 0.034, 0.10, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.30} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("BALAI DESA / RUANG WARGA") */}
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.94, 1.24, 0]} material={darkIronMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.48, 12]} />
        </mesh>
        <mesh position={[0.50, 2.42, 0]} material={darkIronMat} castShadow>
          <boxGeometry args={[0.94, 0.055, 0.055]} />
        </mesh>
        {[-0.24, 0.24].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.31, 0]} material={darkIronMat}>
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
