import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getMorningMarketSkyTexture,
  getPasarSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Crisp 07:45 morning village market lighting rig for Episode 22:
 * fresh blue-gold morning sky dome + warm directional sunlight.
 */
export const MorningMarketRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMorningMarketSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#8ac9f5"]} />
      <fog attach="fog" args={["#f1f5f9", 18, 46]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#e0f2fe", "#8b6d49", 1.06]} />

      <directionalLight
        position={[-6.0, 5.8, 5.2]}
        intensity={2.48}
        color="#ffebc7"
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

      <directionalLight position={[4.6, 3.1, 3.9]} intensity={0.60} color="#cbd5e1" />
      <directionalLight position={[0.6, 3.4, -5.0]} intensity={1.10} color="#fde68a" />
    </>
  );
};

/**
 * Reusable woven rattan market vegetable basket for Episode 22.
 * Handle arc at (0,0,0) in fist; basket body offset outward (x = 0.048) with
 * leafy greens & carrots peaking cleanly below palm (local y <= -0.036).
 */
export const SayurBasketProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Rattan Carry Handle Arc Inside Fist */}
      <mesh position={[0.012, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.026, 0.0048, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#854d0e" roughness={0.78} />
      </mesh>

      {/* Outward-Offset Woven Market Basket Body (x = 0.048 obeys v4.2 open-bag clearance) */}
      <group position={[0.048, -0.105, 0.008]} rotation={[0.04, 0.24, -0.06]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.068, 0.052, 0.092, 14]} />
          <meshStandardMaterial color="#ca8a04" roughness={0.82} />
        </mesh>
        {/* Woven Rim Band */}
        <mesh position={[0, 0.045, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.066, 0.007, 8, 16]} />
          <meshStandardMaterial color="#854d0e" roughness={0.78} />
        </mesh>
        {/* Leafy Green Tops, Tomato & Orange Carrot Strictly Below Wrist (-0.105 + 0.064 = -0.041m) */}
        <mesh position={[-0.018, 0.048, 0.010]} castShadow>
          <sphereGeometry args={[0.024, 10, 8]} />
          <meshStandardMaterial color="#16a34a" roughness={0.72} />
        </mesh>
        <mesh position={[0.018, 0.050, -0.008]} castShadow>
          <sphereGeometry args={[0.022, 10, 8]} />
          <meshStandardMaterial color="#22c55e" roughness={0.70} />
        </mesh>
        <mesh position={[0.022, 0.046, 0.018]} rotation={[0.2, 0, -0.35]} castShadow>
          <coneGeometry args={[0.013, 0.042, 10]} />
          <meshStandardMaterial color="#f97316" roughness={0.62} />
        </mesh>
        <mesh position={[-0.008, 0.046, -0.020]} castShadow>
          <sphereGeometry args={[0.015, 10, 8]} />
          <meshStandardMaterial color="#dc2626" roughness={0.44} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Complete Episode 22 Teras Pasar Pagi & Lapak Sayur Desa environment (`07:45` morning).
 */
export const TerasPasarSayurEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#fef9ed", "pasar_wall"), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const signTex = useMemo(() => getPasarSignTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8b5328", roughness: 0.72 }),
    []
  );
  const darkIronMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#3f2e21", roughness: 0.60 }),
    []
  );

  return (
    <group>
      {/* Morning Market Ground & Cobble Street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#588f3b" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#5b6370" roughness={0.90} />
      </mesh>

      {/* Flush Market Brick-Stone Terrace (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#ece1cf" roughness={0.84} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#15803d" : "#fde68a"}
            roughness={0.82}
          />
        </mesh>
      ))}

      {/* Market Kiosk Back Wall, Produce Window & Emerald/Terracotta Striped Awning */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#166534" roughness={0.68} />
        </mesh>

        {/* Market Window with Woven Spice Baskets on Sill (glassZ=0.020!) */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#5c3b18" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#fffbeb" roughness={0.24} metalness={0.06} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {[
            [-0.36, "#dc2626"],
            [0.0, "#16a34a"],
            [0.36, "#f59e0b"],
          ].map(([bx, col], idx) => (
            <mesh key={idx} position={[bx as number, -0.34, 0.036]}>
              <cylinderGeometry args={[0.09, 0.06, 0.09, 12]} />
              <meshStandardMaterial color={col as string} roughness={0.45} />
            </mesh>
          ))}
        </group>

        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#14532d" roughness={0.60} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#dcfce7" roughness={0.22} metalness={0.08} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#15803d" roughness={0.64} />
        </mesh>
        {[-2.2, -1.1, 0.0, 1.1, 2.2].map((ax, idx) => (
          <mesh key={idx} position={[ax, 2.79, 0.56]}>
            <boxGeometry args={[0.98, 0.08, 0.04]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#c2410c" : "#fef3c7"} roughness={0.55} />
          </mesh>
        ))}
      </group>


      {/* Market Stall Waiting Bench (bench top STRICTLY y = 0.446!) */}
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
          <mesh key={idx} position={[lx, 0.20, lz]} material={darkIronMat} castShadow>
            <boxGeometry args={[0.07, 0.40, 0.07]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.10, 0.045]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={darkIronMat} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Tiered Wooden Vegetable Rack & Red Market Scale Back-Right [1.18, 0, -1.72] */}
      <group position={[1.18, 0, -1.72]} rotation={[0, -0.44, 0]}>
        <mesh position={[0, 0.42, 0]} material={benchWoodMat} castShadow receiveShadow>
          <boxGeometry args={[0.90, 0.84, 0.52]} />
        </mesh>
        {/* Crate of Fresh Red Tomatoes & Orange Carrots */}
        <mesh position={[-0.22, 0.92, 0.04]} castShadow>
          <boxGeometry args={[0.34, 0.14, 0.36]} />
          <meshStandardMaterial color="#a16207" roughness={0.80} />
        </mesh>
        {[-0.28, -0.18, -0.12].map((tx, idx) => (
          <mesh key={idx} position={[tx, 1.02, 0.04 + (idx % 2) * 0.08]} castShadow>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color="#dc2626" roughness={0.42} />
          </mesh>
        ))}
        {/* Crate of Leafy Greens */}
        <mesh position={[0.22, 0.92, 0.04]} castShadow>
          <boxGeometry args={[0.34, 0.14, 0.36]} />
          <meshStandardMaterial color="#a16207" roughness={0.80} />
        </mesh>
        {[0.16, 0.26].map((gx, idx) => (
          <mesh key={idx} position={[gx, 1.03, 0.04]} castShadow>
            <sphereGeometry args={[0.056, 10, 8]} />
            <meshStandardMaterial color="#16a34a" roughness={0.72} />
          </mesh>
        ))}
        {/* Red Dial Market Scale on Rear Shelf */}
        <mesh position={[0, 0.96, -0.14]} castShadow>
          <boxGeometry args={[0.18, 0.22, 0.14]} />
          <meshStandardMaterial color="#dc2626" roughness={0.46} />
        </mesh>
        <mesh position={[0, 1.08, -0.14]} castShadow>
          <cylinderGeometry args={[0.11, 0.08, 0.03, 12]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.62} />
        </mesh>
      </group>

      {/* Left Side Wooden Stool + Rattan Herb Basket & Morning Thermos */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={darkIronMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[-0.06, 0.51, -0.02]} castShadow>
          <cylinderGeometry args={[0.065, 0.052, 0.10, 12]} />
          <meshStandardMaterial color="#ca8a04" roughness={0.78} />
        </mesh>
        <mesh position={[0.08, 0.55, 0.04]} castShadow>
          <cylinderGeometry args={[0.046, 0.046, 0.18, 12]} />
          <meshStandardMaterial color="#15803d" roughness={0.38} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("PASAR PAGI DESA / SAYUR SEGAR") */}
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
