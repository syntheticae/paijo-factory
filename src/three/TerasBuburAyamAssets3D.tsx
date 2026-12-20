import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getBuburSignTexture,
  getSunriseBuburSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Soft warm 06:45 dawn-gold early-morning village lighting rig for Episode 20:
 * sunrise sky dome, low-angle warm morning sun + cool pre-morning shadow fill.
 */
export const SunriseBuburRig3D: React.FC = () => {
  const skyTex = useMemo(() => getSunriseBuburSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#93b8e8"]} />
      <fog attach="fog" args={["#f7e2c6", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#dbeafe", "#8d6e4c", 1.06]} />

      <directionalLight
        position={[-6.4, 5.4, 5.0]}
        intensity={2.48}
        color="#ffe2b5"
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
 * Reusable plush U-shaped sky-blue memory-foam travel neck pillow for Episode 20.
 * Navy carry loop sits cleanly at (0,0,0) in Tole's fist while U-cushion hangs outside hip.
 */
export const NeckPillowProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Navy Fabric Hang-Strap Held at Origin Inside Fist */}
      <mesh position={[0.012, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.026, 0.0052, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.62} />
      </mesh>

      {/* Plush Sky-Blue U-Shaped Travel Pillow Body Hanging Outside Hip */}
      <group position={[0.032, -0.108, 0.008]} rotation={[0.06, 0.24, -0.08]}>
        {/* Main U-Arc Torus */}
        <mesh rotation={[0, 0, -Math.PI * 0.24]} castShadow receiveShadow>
          <torusGeometry args={[0.072, 0.030, 14, 26, Math.PI * 1.48]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            roughness={0.74}
            sheen={0.55}
            sheenColor="#e0f2fe"
          />
        </mesh>

        {/* Rounded Hemispherical End Caps So Pillow Ends Look Plush & Closed */}
        {[
          [0.054, -0.049],
          [-0.054, -0.049],
        ].map(([cx, cy], idx) => (
          <mesh key={idx} position={[cx, cy, 0]} castShadow>
            <sphereGeometry args={[0.030, 12, 10]} />
            <meshPhysicalMaterial
              color="#38bdf8"
              roughness={0.74}
              sheen={0.55}
              sheenColor="#e0f2fe"
            />
          </mesh>
        ))}

        {/* Front Snap-Button Collar & Cozy Star Embroidery Patch */}
        <mesh position={[0, -0.052, 0.010]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.014, 0.064, 0.016]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.58} />
        </mesh>
        <mesh position={[0, 0.074, 0.022]}>
          <sphereGeometry args={[0.011, 10, 8]} />
          <meshStandardMaterial color="#fef08a" roughness={0.48} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Complete Episode 20 Teras Warung Bubur Ayam Desa environment (`06:45` early morning):
 * warm dawn stone curb, steaming glass gerobak bubur with rooster-bowl stacks,
 * warm morning tea mug on left table, grounded bench (top y = 0.446), and village signpost.
 */
export const TerasBuburAyamEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#fdf5e6", "bubur_wall"), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const signTex = useMemo(() => getBuburSignTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8b5328", roughness: 0.72 }),
    []
  );
  const darkIronMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#451a03", roughness: 0.56 }),
    []
  );

  return (
    <group>
      {/* Early-Morning Dewy Lawn & Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#588839" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#545d6b" roughness={0.90} />
      </mesh>

      {/* Flush Warm Terracotta Terrace Floor (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#ede4d6" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#991b1b" : "#fef3c7"}
            roughness={0.82}
          />
        </mesh>
      ))}

      {/* Warung Bubur Ayam Wall & Warm Window */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#991b1b" roughness={0.66} />
        </mesh>

        {/* Glass Window With Rooster Ceramic Bowls & Kerupuk Jars (glassZ=0.020!) */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#451a03" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#fffbeb" roughness={0.22} metalness={0.08} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {[-0.36, 0.0, 0.36].map((bx, idx) => (
            <group key={idx} position={[bx, -0.34, 0.036]}>
              <mesh>
                <cylinderGeometry args={[0.085, 0.052, 0.09, 14]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.24} />
              </mesh>
              <mesh position={[0, 0.02, 0]}>
                <cylinderGeometry args={[0.086, 0.082, 0.018, 14]} />
                <meshStandardMaterial color="#dc2626" roughness={0.32} />
              </mesh>
            </group>
          ))}
        </group>

        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.18} metalness={0.10} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#991b1b" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.55} />
        </mesh>
      </group>

      {/* Bubur Stall Waiting Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Steaming Gerobak Bubur Ayam Cart Back-Right [1.18, 0, -1.72] */}
      <group position={[1.18, 0, -1.72]} rotation={[0, -0.44, 0]}>
        <mesh position={[0, 0.42, 0]} material={benchWoodMat} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.84, 0.50]} />
        </mesh>
        {/* Amber Glass Top Cabinet */}
        <mesh position={[0, 1.08, 0]} castShadow>
          <boxGeometry args={[0.84, 0.48, 0.46]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.28} metalness={0.08} />
        </mesh>
        {/* Stainless Bubur Cauldron Pot & Animated Rising Morning Steam Puffs */}
        <mesh position={[-0.18, 1.38, 0.02]} castShadow>
          <cylinderGeometry args={[0.14, 0.13, 0.18, 14]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.82} />
        </mesh>
        {[0, 1, 2].map((sIdx) => {
          const cycle = ((frame * 0.03 + sIdx * 0.34) % 1);
          return (
            <mesh
              key={sIdx}
              position={[-0.18 + Math.sin(frame * 0.05 + sIdx) * 0.03, 1.54 + cycle * 0.28, 0.02]}
              scale={[1.45, 0.62, 1.45]}
            >
              <sphereGeometry args={[0.034 * (1 - cycle * 0.35), 8, 8]} />
              <meshStandardMaterial color="#f8fafc" transparent opacity={0.22 * (1 - cycle)} roughness={1} />
            </mesh>
          );
        })}
        {/* Teal Glass Kerupuk Jar on Cart */}
        <mesh position={[0.20, 1.44, 0.04]} castShadow>
          <boxGeometry args={[0.18, 0.24, 0.18]} />
          <meshStandardMaterial color="#0ea5e9" roughness={0.32} metalness={0.25} />
        </mesh>
      </group>

      {/* Left Side Table + Warm Morning Tea Mug & Tissue Dispenser */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={darkIronMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[-0.06, 0.51, -0.02]} castShadow>
          <cylinderGeometry args={[0.042, 0.038, 0.10, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.28} />
        </mesh>
        <mesh position={[0.08, 0.50, 0.04]} castShadow>
          <boxGeometry args={[0.14, 0.08, 0.10]} />
          <meshStandardMaterial color="#dc2626" roughness={0.48} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("BUBUR AYAM DESA / HANGAT PAGI") */}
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