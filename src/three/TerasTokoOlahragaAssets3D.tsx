import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getOlahragaAfternoonSkyTexture,
  getOlahragaPosterTexture,
  getOlahragaSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Warm 16:40 neighborhood sport-shop golden afternoon lighting rig for Episode 28.
 */
export const GoldenSportShopRig3D: React.FC = () => {
  const skyTex = useMemo(() => getOlahragaAfternoonSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#f7cf92"]} />
      <fog attach="fog" args={["#fae2b6", 17, 45]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#ffeed6", "#6a8e56", 1.15]} />

      <directionalLight
        position={[-5.2, 5.2, 4.4]}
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

      <directionalLight position={[4.2, 2.8, 3.6]} intensity={0.65} color="#bae6fd" />
      <directionalLight position={[1.0, 3.0, -5.0]} intensity={1.16} color="#fdba74" />
    </>
  );
};

/**
 * Reusable navy-orange padel/racket cover + shuttlecock tube prop for Ep 28.
 * Compact height & outward x = 0.052 shift keeps seated grip clear of benchTopY = 0.446.
 */
export const RacketBagProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const caseGeo = useMemo(
    () => new RoundedBoxGeometry(0.106, 0.130, 0.036, 2, 0.016),
    []
  );

  return (
    <group scale={scale}>
      {/* Carry Strap Loop Held at Fist Origin */}
      <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.026, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#ea580c" roughness={0.44} />
      </mesh>

      {/* Sport Racket Cover Shifted Outward x = 0.052 */}
      <group position={[0.052, -0.092, 0.008]} rotation={[0.04, 0.14, -0.22]}>
        <mesh geometry={caseGeo} castShadow>
          <meshStandardMaterial color="#1e3a8a" roughness={0.42} />
        </mesh>
        {/* Bright Orange Racing Stripe */}
        <mesh position={[0, -0.006, 0.019]}>
          <boxGeometry args={[0.090, 0.024, 0.004]} />
          <meshStandardMaterial color="#ea580c" roughness={0.40} />
        </mesh>
        {/* White Pro Emblem Patch */}
        <mesh position={[0, 0.026, 0.019]}>
          <boxGeometry args={[0.044, 0.026, 0.004]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.50} />
        </mesh>
        {/* Side Shuttlecock Tube */}
        <mesh position={[0.056, -0.002, 0]} castShadow>
          <cylinderGeometry args={[0.020, 0.020, 0.118, 12]} />
          <meshStandardMaterial color="#facc15" roughness={0.38} />
        </mesh>
        <mesh position={[0.056, 0.056, 0]}>
          <cylinderGeometry args={[0.021, 0.021, 0.018, 12]} />
          <meshStandardMaterial color="#ea580c" roughness={0.42} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Teras Toko Olahraga "Hobi Sebentar — Alat Pro, Semangat Seminggu!" (16:40) set.
 */
export const TerasTokoOlahragaEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#f8fafc", "olahraga_wall"), []);
  const signTex = useMemo(() => getOlahragaSignTexture(), []);
  const posterTex = useMemo(() => getOlahragaPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const benchWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8c572e", roughness: 0.74 }), []);
  const steelMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.48, metalness: 0.52 }), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#5d943c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#525a66" roughness={0.92} />
      </mesh>
      {/* Flush Terrace Floor (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#1e3a8a" : "#ea580c"} roughness={0.78} />
        </mesh>
      ))}
      {/* Sport Shop Storefront Facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.84, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.84, 0.04]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.68} />
        </mesh>
        {/* Left Display Window With PROMO HOBI MUSIMAN Poster + Balls & Yoga Roll */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#0f172a" roughness={0.60} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.34} />
          </mesh>
          <mesh position={[0.04, 0.27, 0.028]}>
            <planeGeometry args={[0.86, 0.53]} />
            <meshStandardMaterial map={posterTex} roughness={0.48} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.012]} />
            <meshStandardMaterial color="#334155" roughness={0.58} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#475569" roughness={0.58} />
          </mesh>
          <mesh position={[-0.38, -0.32, 0.04]}><sphereGeometry args={[0.09, 12, 10]} /><meshStandardMaterial color="#ea580c" roughness={0.48} /></mesh>
          <mesh position={[0.0, -0.33, 0.04]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.06, 0.06, 0.24, 12]} /><meshStandardMaterial color="#0d9488" roughness={0.56} /></mesh>
          <mesh position={[0.38, -0.32, 0.04]}><cylinderGeometry args={[0.045, 0.045, 0.18, 12]} /><meshStandardMaterial color="#facc15" roughness={0.40} /></mesh>
        </group>
        {/* Sport Store Glass Door */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh><boxGeometry args={[1.28, 2.02, 0.03]} /><meshStandardMaterial color="#0f172a" roughness={0.60} /></mesh>
          <mesh position={[0, 0.04, 0.020]}><planeGeometry args={[1.12, 1.76]} /><meshStandardMaterial color="#93c5fd" roughness={0.35} /></mesh>
        </group>
        {/* Corner Vertical Dumbbell / Gear Display Stand Clear of Hair (x = 1.72) */}
        <group position={[1.72, 0, 0.34]}>
          <mesh position={[0, 0.56, 0]} castShadow><boxGeometry args={[0.30, 1.12, 0.24]} /><meshStandardMaterial color="#1e3a8a" roughness={0.52} /></mesh>
          <mesh position={[0, 1.18, 0]} castShadow><sphereGeometry args={[0.11, 12, 10]} /><meshStandardMaterial color="#ea580c" roughness={0.44} /></mesh>
        </group>
        <mesh position={[0, 2.86, 0.28]} castShadow><boxGeometry args={[5.90, 0.14, 0.56]} /><meshStandardMaterial color="#1e3a8a" roughness={0.58} /></mesh>
        <mesh position={[0, 2.79, 0.56]}><boxGeometry args={[5.92, 0.08, 0.04]} /><meshStandardMaterial color="#ea580c" roughness={0.48} /></mesh>
      </group>
      {/* Waiting Bench (Top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={benchWoodMat} castShadow receiveShadow><boxGeometry args={[1.66, 0.06, 0.56]} /></mesh>
        {[[-0.68, -0.20], [0.68, -0.20], [-0.68, 0.20], [0.68, 0.20]].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={steelMat} castShadow><boxGeometry args={[0.07, 0.40, 0.07]} /></mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow><boxGeometry args={[1.64, 0.10, 0.045]} /></mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={steelMat} castShadow><boxGeometry args={[0.06, 0.34, 0.05]} /></mesh>
        ))}
      </group>
      {/* Left Terrace Stacked Sneaker Boxes & Training Cone */}
      <group position={[-1.36, 0, -0.66]}>
        <mesh position={[0, 0.14, 0]} castShadow><boxGeometry args={[0.36, 0.28, 0.26]} /><meshStandardMaterial color="#ea580c" roughness={0.54} /></mesh>
        <mesh position={[0, 0.40, 0]} castShadow><boxGeometry args={[0.32, 0.22, 0.22]} /><meshStandardMaterial color="#1e3a8a" roughness={0.54} /></mesh>
        <mesh position={[0, 0.64, 0]} castShadow><coneGeometry args={[0.10, 0.24, 12]} /><meshStandardMaterial color="#f97316" roughness={0.44} /></mesh>
      </group>
      {/* Back-Right Teal Rolled Yoga Mat Basket */}
      <group position={[1.28, 0, -1.68]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow><cylinderGeometry args={[0.20, 0.18, 0.68, 14]} /><meshStandardMaterial color="#0f766e" roughness={0.56} /></mesh>
      </group>
      {/* Cantilever Signboard */}
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.98, 1.30, 0]} material={steelMat} castShadow><cylinderGeometry args={[0.042, 0.046, 2.60, 12]} /></mesh>
        <mesh position={[0.50, 2.52, 0]} material={steelMat} castShadow><boxGeometry args={[1.02, 0.055, 0.055]} /></mesh>
        {[-0.26, 0.26].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.41, 0]} material={steelMat}><boxGeometry args={[0.028, 0.16, 0.028]} /></mesh>
        ))}
        <mesh position={[0.46, 2.22, 0.01]} castShadow><boxGeometry args={[0.92, 0.38, 0.04]} /><meshStandardMaterial map={signTex} roughness={0.44} /></mesh>
      </group>
      {/* Distant Kampung House & Swaying Palms */}
      <group position={[-3.8, 0, -11.4]}>
        <mesh position={[0, 1.1, 0]}><boxGeometry args={[2.5, 2.2, 2.1]} /><meshStandardMaterial color="#efe3cd" roughness={0.88} /></mesh>
        <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[2.05, 1.0, 4]} /><meshStandardMaterial map={roofTex} roughness={0.86} /></mesh>
      </group>
      {[[-10.6, 0, -11.0], [10.8, 0, -11.2]].map(([px, py, pz], idx) => (
        <group key={idx} position={[px, py, pz]} rotation={[0, idx * 1.1, Math.sin(frame * 0.04 + idx) * 0.03]}>
          <mesh position={[0, 2.4, 0]}><cylinderGeometry args={[0.10, 0.16, 4.8, 10]} /><meshStandardMaterial color="#6e4b30" roughness={0.9} /></mesh>
          {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
            <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, -0.18]} scale={[1.1, 0.2, 0.7]}>
                <sphereGeometry args={[0.48, 8, 6]} /><meshStandardMaterial color="#497512" roughness={0.78} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};
