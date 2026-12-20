import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getSalonMorningSkyTexture,
  getSalonPosterTexture,
  getSalonSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright late-morning (10:45) village salon terrace lighting rig for Episode 24.
 */
export const BrightSalonLateMorningRig3D: React.FC = () => {
  const skyTex = useMemo(() => getSalonMorningSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#bfe7fb"]} />
      <fog attach="fog" args={["#dcf1fd", 17, 45]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#ffffff", "#6ca156", 1.24]} />

      <directionalLight
        position={[-4.6, 6.4, 4.8]}
        intensity={2.35}
        color="#fff6e0"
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

      <directionalLight position={[4.5, 3.0, 3.8]} intensity={0.68} color="#dbeafe" />
      <directionalLight position={[0.6, 3.2, -4.8]} intensity={1.08} color="#fef3c7" />
    </>
  );
};

/**
 * Reusable pastel salon paper bag holding anti-galau hair serum & comb (Ep 24).
 * Bag body shifted outward (x = 0.052) so contents stay clear of palm & benchTopY = 0.446.
 */
export const HairSerumBagProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const bagGeo = useMemo(
    () => new RoundedBoxGeometry(0.124, 0.165, 0.088, 2, 0.014),
    []
  );

  return (
    <group scale={scale}>
      {/* Twisted Rope Handle Loop Held at Fist Origin */}
      <mesh position={[0.014, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.030, 0.0045, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.55} />
      </mesh>

      {/* Bag Body Shifted Outward x = 0.052 */}
      <group position={[0.052, -0.116, 0.008]} rotation={[0.03, 0.14, -0.05]}>
        <mesh geometry={bagGeo} castShadow>
          <meshStandardMaterial color="#f0fdfa" roughness={0.62} />
        </mesh>
        {/* Teal Salon Accent Strip */}
        <mesh position={[0, 0.018, 0.045]}>
          <boxGeometry args={[0.106, 0.056, 0.004]} />
          <meshStandardMaterial color="#0f766e" roughness={0.50} />
        </mesh>
        {/* Peeking Hair Serum Pump Bottle */}
        <group position={[-0.020, 0.105, 0.006]} rotation={[0, 0, 0.12]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.020, 0.022, 0.072, 12]} />
            <meshStandardMaterial color="#0284c7" roughness={0.32} />
          </mesh>
          <mesh position={[0, 0.044, 0]}>
            <cylinderGeometry args={[0.008, 0.010, 0.022, 10]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.35} />
          </mesh>
        </group>
        {/* Peeking Yellow Salon Comb */}
        <mesh position={[0.024, 0.102, -0.008]} rotation={[0.08, 0.1, -0.18]} castShadow>
          <boxGeometry args={[0.026, 0.078, 0.006]} />
          <meshStandardMaterial color="#facc15" roughness={0.40} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Teras Salon "Cukur Aja Dulu — Gantengnya Menyusul" (10:45) with barber pole,
 * wooden bench (top STRICTLY y = 0.446), witty signboard & readable PROMO SALON poster.
 */
export const TerasSalonEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#f3fbf9", "salon_wall"),
    []
  );
  const signTex = useMemo(() => getSalonSignTexture(), []);
  const posterTex = useMemo(() => getSalonPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9c6334", roughness: 0.70 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.46, metalness: 0.48 }),
    []
  );

  return (
    <group>
      {/* Lawn Verge & Clean Neighborhood Asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#67a344" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#64748b" roughness={0.88} />
      </mesh>

      {/* Flush Salon Terrace Tile Floor (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#e2ece9" roughness={0.78} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#0f766e" : "#fef3c7"} roughness={0.78} />
        </mesh>
      ))}

      {/* Salon Storefront Facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.84, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.84, 0.04]} />
          <meshStandardMaterial color="#0f766e" roughness={0.62} />
        </mesh>

        {/* Left Display Window With Clean Upper PROMO SALON Poster */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#134e4a" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#e0f2fe" roughness={0.22} metalness={0.08} />
          </mesh>
          {/* High-Contrast Witty PROMO SALON Poster (Clear of Mullions & Peci) */}
          <mesh position={[0.04, 0.27, 0.028]}>
            <planeGeometry args={[0.86, 0.53]} />
            <meshStandardMaterial map={posterTex} roughness={0.46} />
          </mesh>
          {/* Lower Window Mullion + Hair Styling Bottle Shelf */}
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.012]} />
            <meshStandardMaterial color="#0f766e" roughness={0.58} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#b45309" roughness={0.60} />
          </mesh>
          {[
            [-0.42, -0.32, "#0284c7"],
            [-0.14, -0.32, "#f43f5e"],
            [0.14, -0.32, "#10b981"],
            [0.42, -0.32, "#f59e0b"],
          ].map(([bx, by, col], idx) => (
            <group key={idx} position={[bx as number, by as number, 0.036]}>
              <mesh>
                <cylinderGeometry args={[0.042, 0.046, 0.17, 12]} />
                <meshStandardMaterial color={col as string} roughness={0.34} />
              </mesh>
              <mesh position={[0, 0.10, 0]}>
                <cylinderGeometry args={[0.015, 0.024, 0.04, 10]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.36} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Salon Glass Door */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#134e4a" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#ecfeff" roughness={0.18} metalness={0.12} />
          </mesh>
          <mesh position={[0.42, 0.02, 0.045]}>
            <boxGeometry args={[0.04, 0.34, 0.04]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.7} />
          </mesh>
        </group>

        {/* Spinning Classic Barber Pole on Far-Right Door Pillar (Clear of Tole Hair) */}
        <group position={[1.68, 1.48, 0.22]} rotation={[0, frame * 0.11, 0]}>
          <mesh position={[0, 0.26, 0]}>
            <sphereGeometry args={[0.072, 14, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.26} metalness={0.72} />
          </mesh>
          {[0, 1, 2, 3, 4].map((ring) => (
            <mesh key={ring} position={[0, -0.16 + ring * 0.08, 0]}>
              <cylinderGeometry args={[0.062, 0.062, 0.08, 16]} />
              <meshStandardMaterial
                color={ring % 3 === 0 ? "#ef4444" : ring % 3 === 1 ? "#f8fafc" : "#2563eb"}
                roughness={0.30}
              />
            </mesh>
          ))}
          <mesh position={[0, -0.24, 0]}>
            <sphereGeometry args={[0.072, 14, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.26} metalness={0.72} />
          </mesh>
        </group>

        {/* Awning Roof Trim */}
        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#0f766e" roughness={0.60} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#fef08a" roughness={0.52} />
        </mesh>
      </group>

      {/* Salon Wooden Waiting Bench (Bench Top STRICTLY y = 0.446!) */}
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

      {/* Ornamental Potted Plant Left of Bench */}
      <group position={[-1.36, 0, -0.58]}>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.13, 0.36, 14]} />
          <meshStandardMaterial color="#d97706" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.46, 0]} castShadow>
          <sphereGeometry args={[0.24, 14, 12]} />
          <meshStandardMaterial color="#16a34a" roughness={0.82} />
        </mesh>
      </group>

      {/* Cantilever Salon Signboard ("SALON CUKUR AJA DULU / GANTENGNYA MENYUSUL!") */}
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.98, 1.30, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.60, 12]} />
        </mesh>
        <mesh position={[0.50, 2.52, 0]} material={steelMat} castShadow>
          <boxGeometry args={[1.02, 0.055, 0.055]} />
        </mesh>
        {[-0.26, 0.26].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.41, 0]} material={steelMat}>
            <boxGeometry args={[0.028, 0.16, 0.028]} />
          </mesh>
        ))}
        <mesh position={[0.46, 2.22, 0.01]} castShadow>
          <boxGeometry args={[0.92, 0.38, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.42} />
        </mesh>
      </group>

      {/* Distant Kampung House & Swaying Palms */}
      <group position={[-3.9, 0, -11.4]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.5, 2.2, 2.1]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.88} />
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
