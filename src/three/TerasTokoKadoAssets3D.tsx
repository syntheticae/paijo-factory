import React from "react";
import * as THREE from "three";
import {
  getTerracottaTileTexture,
  getTokoKadoPosterTexture,
  getTokoKadoSignTexture,
  getTokoKadoSkyTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * 09:30 sunny bright rose-morning lighting rig for Ep 42 Toko "APRESIASI DIRI".
 */
export const MorningGiftShopRig3D: React.FC = () => {
  const skyTex = getTokoKadoSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.46} color="#fff1f2" />
      <hemisphereLight args={["#e0f2fe", "#f5d0fe", 1.15]} />
      <directionalLight
        position={[4.2, 7.6, 5.2]}
        intensity={3.05}
        color="#fff7ed"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 4.2, 2.5]} intensity={1.08} color="#fbcfe8" />
    </group>
  );
};

/**
 * Right-hand pastel boutique paper bag for Ep 42 (iced coffee & gift box inside).
 * Diagonal straps meet the loop handle cleanly outside Tole's palm & bench top (y = 0.446).
 */
export const SelfRewardBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#f59e0b" roughness={0.42} metalness={0.3} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#db2777" roughness={0.72} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Main boutique shopping bag */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.145, 0.142, 0.088]} />
        <meshStandardMaterial color="#fdf2f8" roughness={0.68} />
      </mesh>
      {/* Berry-pink front panel */}
      <mesh position={[0, -0.005, 0.045]}>
        <planeGeometry args={[0.118, 0.105]} />
        <meshStandardMaterial color="#be185d" roughness={0.58} />
      </mesh>
      {/* Gold foil ribbon band */}
      <mesh position={[0, 0.018, 0.046]}>
        <planeGeometry args={[0.118, 0.022]} />
        <meshStandardMaterial color="#fde047" roughness={0.35} metalness={0.35} />
      </mesh>
      {/* Peeking iced coffee cup + tiny gift box (strictly y <= 0.092) */}
      <mesh position={[-0.028, 0.068, 0.006]} rotation={[0, 0, 0.08]} castShadow>
        <cylinderGeometry args={[0.021, 0.016, 0.046, 12]} />
        <meshStandardMaterial color="#d97706" roughness={0.45} />
      </mesh>
      <mesh position={[-0.030, 0.089, 0.006]} rotation={[0, 0, 0.08]}>
        <cylinderGeometry args={[0.022, 0.022, 0.010, 12]} />
        <meshStandardMaterial color="#ffffff" roughness={0.32} />
      </mesh>
      <mesh position={[0.028, 0.068, -0.004]} rotation={[0.08, 0.24, -0.08]} castShadow>
        <boxGeometry args={[0.044, 0.040, 0.038]} />
        <meshStandardMaterial color="#ec4899" roughness={0.5} />
      </mesh>
      <mesh position={[0.028, 0.089, -0.004]} rotation={[0.08, 0.24, -0.08]}>
        <boxGeometry args={[0.047, 0.008, 0.041]} />
        <meshStandardMaterial color="#fef08a" roughness={0.38} />
      </mesh>
    </group>
  </group>
);

/**
 * Boutique porch set for Ep 42: Toko "APRESIASI DIRI".
 */
export const TerasTokoKadoEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fdf2f8", "toko_kado_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getTokoKadoSignTexture();
  const posterTex = getTokoKadoPosterTexture();

  return (
    <group>
      {/* Cobblestone road & tiled porch sidewalk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#64748b" roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#f5d0fe" roughness={0.84} />
      </mesh>

      {/* Main boutique facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#9d174d" roughness={0.78} />
        </mesh>

        {/* Left window + high-contrast poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#500724" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.10, 1.20]} />
            <meshStandardMaterial color="#fce7f3" roughness={0.18} metalness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.22, 0.028]}>
            <planeGeometry args={[0.86, 0.50]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#831843" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#831843" roughness={0.65} />
          </mesh>
        </group>

        {/* Boutique teak door on right */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#500724" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#be185d" roughness={0.68} />
          </mesh>
        </group>

        {/* Terracotta tiled boutique roof canopy */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#f9a8d4" roughness={0.68} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.36, 1.12]} castShadow>
            <cylinderGeometry args={[0.058, 0.068, 2.62, 10]} />
            <meshStandardMaterial color="#831843" roughness={0.74} />
          </mesh>
        ))}
      </group>

      {/* Wooden waiting bench — seat top strictly y = 0.446 */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
          <meshStandardMaterial color="#9a5b32" roughness={0.78} />
        </mesh>
        {[
          [-0.68, 0.21, -0.18],
          [0.68, 0.21, -0.18],
          [-0.68, 0.21, 0.18],
          [0.68, 0.21, 0.18],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <boxGeometry args={[0.075, 0.42, 0.075]} />
            <meshStandardMaterial color="#500724" roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* Cantilever shop signboard — clear of poster, character heads, and top-left logo */}
      <group position={[0.24, 0, -2.06]}>
        <mesh position={[0.82, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.044, 2.48, 8]} />
          <meshStandardMaterial color="#831843" roughness={0.65} />
        </mesh>
        <mesh position={[0.10, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.030, 0.030, 1.48, 8]} />
          <meshStandardMaterial color="#831843" roughness={0.65} />
        </mesh>
        {[-0.40, 0.40].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#831843" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#fce7f3" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.10, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner self-reward gift & coffee showcase table */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#9d174d" roughness={0.74} />
        </mesh>
        <mesh position={[0, 0.65, 0]}>
          <boxGeometry args={[0.60, 0.04, 0.48]} />
          <meshStandardMaterial color="#fdf2f8" roughness={0.48} />
        </mesh>
        {/* Gift boxes + iced matcha cup */}
        <mesh position={[-0.12, 0.77, 0.04]} castShadow>
          <boxGeometry args={[0.18, 0.20, 0.16]} />
          <meshStandardMaterial color="#ec4899" roughness={0.45} />
        </mesh>
        <mesh position={[-0.12, 0.88, 0.04]}>
          <boxGeometry args={[0.20, 0.035, 0.18]} />
          <meshStandardMaterial color="#fde047" roughness={0.32} />
        </mesh>
        <mesh position={[0.12, 0.75, -0.02]} castShadow>
          <boxGeometry args={[0.14, 0.16, 0.14]} />
          <meshStandardMaterial color="#7c3aed" roughness={0.45} />
        </mesh>
        <mesh position={[0.12, 0.91, -0.02]} castShadow>
          <cylinderGeometry args={[0.042, 0.032, 0.14, 14]} />
          <meshStandardMaterial color="#22c55e" roughness={0.35} />
        </mesh>
      </group>

      {/* Flanking terracotta flower planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.14, 0.32, 12]} />
            <meshStandardMaterial color="#9f1239" roughness={0.76} />
          </mesh>
          <mesh position={[0, 0.36, 0]} castShadow>
            <dodecahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#16a34a" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
