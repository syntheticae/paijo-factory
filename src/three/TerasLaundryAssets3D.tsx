import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getLaundrySignTexture,
  getMorningLaundrySkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Crisp 09:15 sunny morning village laundry shop lighting rig for Episode 17.
 */
export const MorningLaundryRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMorningLaundrySkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#bae6fd"]} />
      <fog attach="fog" args={["#e0f2fe", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#f0f9ff", "#6e9c63", 1.16]} />

      <directionalLight
        position={[-5.2, 6.6, 4.4]}
        intensity={2.42}
        color="#fff6de"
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

      <directionalLight position={[4.2, 3.0, 3.6]} intensity={0.62} color="#dbeafe" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.14} color="#fef3c7" />
    </>
  );
};

/**
 * Reusable classic red & cream twin-bell alarm clock for Episode 17.
 * Brass carry handle loop sits at (0,0,0) inside fist while body hangs cleanly at [0.032, -0.100, 0.008].
 */
export const AlarmClockProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Brass Carry Loop Held at Origin */}
      <mesh position={[0.012, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.026, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.28} metalness={0.55} />
      </mesh>

      {/* Main Alarm Clock Body Hung Outside Hip */}
      <group position={[0.032, -0.100, 0.008]} rotation={[0.04, 0.18, -0.05]}>
        {/* Red Glossy Clock Casing */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.072, 0.072, 0.052, 20]} />
          <meshPhysicalMaterial
            color="#dc2626"
            roughness={0.22}
            clearcoat={0.85}
            clearcoatRoughness={0.10}
          />
        </mesh>

        {/* Cream Dial Face Front (+Z) */}
        <mesh position={[0, 0, 0.027]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.060, 0.060, 0.004, 20]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.35} />
        </mesh>

        {/* Hour & Minute Hands (09:12) */}
        <mesh position={[-0.018, 0.002, 0.030]} rotation={[0, 0, Math.PI / 2 - 0.1]}>
          <boxGeometry args={[0.005, 0.034, 0.002]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.014, 0.020, 0.030]} rotation={[0, 0, -0.58]}>
          <boxGeometry args={[0.004, 0.044, 0.002]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* Twin Brass Bells + Center Hammer on Top */}
        {[-0.048, 0.048].map((bx, idx) => (
          <mesh key={idx} position={[bx, 0.070, 0]} castShadow>
            <sphereGeometry args={[0.024, 12, 10]} />
            <meshStandardMaterial color="#fbbf24" roughness={0.24} metalness={0.62} />
          </mesh>
        ))}
        <mesh position={[0, 0.076, 0]}>
          <cylinderGeometry args={[0.004, 0.004, 0.022, 8]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.6} />
        </mesh>

        {/* Twin Short Chrome Legs */}
        {[-0.036, 0.036].map((lx, idx) => (
          <mesh key={idx} position={[lx, -0.070, 0]}>
            <cylinderGeometry args={[0.007, 0.009, 0.024, 8]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * Teras Kios Laundry Desa Pagi (09:15) with wooden waiting bench (y = 0.446),
 * front-load washing machine, laundry window, cyan detergent table & grounded sign.
 */
export const TerasLaundryEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#f8fafc", "laundry_wall"),
    []
  );
  const signTex = useMemo(() => getLaundrySignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9c6638", roughness: 0.70 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.46, metalness: 0.42 }),
    []
  );

  return (
    <group>
      {/* Crisp Morning Lawn Verge & Pathway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#659e42" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#64748b" roughness={0.90} />
      </mesh>

      {/* Flush Pale Stone Laundry Terrace (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#e6eff5" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#0891b2" : "#f8fafc"} roughness={0.82} />
        </mesh>
      ))}

      {/* Laundry Shop Kiosk Wall */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#0891b2" roughness={0.66} />
        </mesh>

        {/* Glass Window With Folded Laundry Stacks & Detergent Bottles (glassZ=0.020!) */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#ecfeff" roughness={0.22} metalness={0.08} />
          </mesh>
          <mesh position={[0, 0.08, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.012]} />
            <meshStandardMaterial color="#0e7490" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {[
            [-0.46, -0.34, "#f472b6"],
            [-0.46, -0.25, "#38bdf8"],
            [-0.14, -0.34, "#fbbf24"],
            [-0.14, -0.25, "#f8fafc"],
            [0.20, -0.34, "#a78bfa"],
            [0.20, -0.25, "#34d399"],
          ].map(([fx, fy, col], idx) => (
            <mesh key={idx} position={[fx as number, fy as number, 0.034]}>
              <boxGeometry args={[0.24, 0.075, 0.028]} />
              <meshStandardMaterial color={col as string} roughness={0.68} />
            </mesh>
          ))}
          {[
            [0.50, -0.30, "#0284c7"],
            [0.50, 0.22, "#ec4899"],
            [-0.30, 0.22, "#22c55e"],
          ].map(([bx, by, col], idx) => (
            <mesh key={idx} position={[bx as number, by as number, 0.034]}>
              <boxGeometry args={[0.14, 0.24, 0.024]} />
              <meshStandardMaterial color={col as string} roughness={0.42} />
            </mesh>
          ))}
        </group>

        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#cffafe" roughness={0.18} metalness={0.10} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#0891b2" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.55} />
        </mesh>
      </group>

      {/* Laundry Waiting Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Front-Load Washing Machine & Laundry Basket Back-Right [1.18, 0, -1.72] */}
      <group position={[1.18, 0, -1.72]} rotation={[0, -0.45, 0]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.74, 0.92, 0.62]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.34} />
        </mesh>
        {/* Top Blue Detergent Control Panel */}
        <mesh position={[0, 0.84, 0.315]}>
          <boxGeometry args={[0.72, 0.14, 0.02]} />
          <meshStandardMaterial color="#0284c7" roughness={0.40} />
        </mesh>
        {/* Circular Silver Drum Door & Tumbling Soap Glass */}
        <mesh position={[0, 0.44, 0.315]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.03, 20]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.28} metalness={0.55} />
        </mesh>
        <group position={[0, 0.44, 0.332]} rotation={[0, 0, frame * 0.08]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.19, 0.19, 0.014, 18]} />
            <meshStandardMaterial color="#0369a1" roughness={0.22} />
          </mesh>
          <mesh position={[0.07, 0.04, 0.008]}>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshStandardMaterial color="#f472b6" roughness={0.7} />
          </mesh>
          <mesh position={[-0.06, -0.05, 0.008]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#fef08a" roughness={0.7} />
          </mesh>
        </group>
        {/* Woven Pastel Laundry Basket on Top of Washer */}
        <mesh position={[0, 1.04, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.18, 0.24, 14]} />
          <meshStandardMaterial color="#d97706" roughness={0.82} />
        </mesh>
      </group>

      {/* Side Table + Coffee Mug & Cyan Detergent Bottle Left of Bench */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[-0.08, 0.56, -0.02]} castShadow>
          <cylinderGeometry args={[0.05, 0.06, 0.20, 12]} />
          <meshStandardMaterial color="#0284c7" roughness={0.36} />
        </mesh>
        <mesh position={[-0.08, 0.68, -0.02]}>
          <cylinderGeometry args={[0.025, 0.025, 0.04, 10]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
        <mesh position={[0.10, 0.505, 0.06]} castShadow>
          <cylinderGeometry args={[0.04, 0.036, 0.09, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.38} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("LAUNDRY KILAT / BUKA JAM 7") */}
      <group position={[-0.14, 0, -2.06]}>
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
