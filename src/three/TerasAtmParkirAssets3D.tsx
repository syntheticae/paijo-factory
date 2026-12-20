import React from "react";
import * as THREE from "three";
import {
  getAtmParkirPosterTexture,
  getAtmParkirSignTexture,
  getAtmParkirSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Warm late-afternoon lighting rig for Ep 48 Area ATM "MUNCUL TIBA-TIBA".
 */
export const LateAfternoonAtmRig3D: React.FC = () => {
  const skyTex = getAtmParkirSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.44} color="#fff7ed" />
      <hemisphereLight args={["#bae6fd", "#fed7aa", 1.06]} />
      <directionalLight
        position={[4.8, 5.8, 5.4]}
        intensity={3.05}
        color="#fed7aa"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 3.8, 2.6]} intensity={1.0} color="#93c5fd" />
    </group>
  );
};

/**
 * Right-hand parking receipt & whistle organizer pouch for Ep 48.
 */
export const ParkingReceiptBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#f59e0b" roughness={0.44} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.68} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Navy pouch body (max height 0.14m, clear of bench & palm) */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.142, 0.14, 0.084]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.56} />
      </mesh>
      {/* Front bright yellow Rp 2.000 coin pocket */}
      <mesh position={[0, -0.006, 0.044]}>
        <planeGeometry args={[0.114, 0.092]} />
        <meshStandardMaterial color="#fde047" roughness={0.46} />
      </mesh>
      <mesh position={[0, 0.018, 0.046]}>
        <planeGeometry args={[0.092, 0.022]} />
        <meshStandardMaterial color="#dc2626" roughness={0.44} />
      </mesh>
      {/* Pink & cream parking stub tickets peeking neatly */}
      <mesh position={[-0.026, 0.068, 0.008]} rotation={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[0.044, 0.042, 0.01]} />
        <meshStandardMaterial color="#fbcfe8" roughness={0.48} />
      </mesh>
      <mesh position={[-0.004, 0.072, -0.006]} rotation={[0, 0, -0.06]} castShadow>
        <boxGeometry args={[0.042, 0.046, 0.01]} />
        <meshStandardMaterial color="#fef9c3" roughness={0.48} />
      </mesh>
      {/* Chrome jukir whistle */}
      <mesh position={[0.034, 0.068, 0.006]} rotation={[0, 0, -0.22]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.038, 12]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.62} />
      </mesh>
    </group>
  </group>
);

/**
 * ATM vestibule & roadside storefront terrace for Ep 48: Area ATM "MUNCUL TIBA-TIBA".
 */
export const TerasAtmParkirEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#f1f5f9", "atm_parkir_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getAtmParkirSignTexture();
  const posterTex = getAtmParkirPosterTexture();

  return (
    <group>
      {/* Roadside asphalt & concrete ATM terrace */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#475569" roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.84} />
      </mesh>

      {/* Main ATM booth building facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.78} />
        </mesh>

        {/* Left window + Shadow Jukir Rules poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.1, 1.2]} />
            <meshStandardMaterial color="#dbeafe" roughness={0.18} metalness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.29, 0.028]}>
            <planeGeometry args={[0.86, 0.5]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#0284c7" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#1e40af" roughness={0.65} />
          </mesh>
        </group>

        {/* ATM glass vestibule door & blue header */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#0f172a" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.36} metalness={0.22} />
          </mesh>
          <mesh position={[0, 0.22, 0.045]}>
            <planeGeometry args={[0.72, 0.24]} />
            <meshStandardMaterial color="#fde047" roughness={0.42} />
          </mesh>
        </group>

        {/* Navy blue corrugated canopy */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#1d4ed8" roughness={0.66} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.36, 1.12]} castShadow>
            <cylinderGeometry args={[0.058, 0.068, 2.62, 10]} />
            <meshStandardMaterial color="#1e293b" roughness={0.74} />
          </mesh>
        ))}
      </group>

      {/* Wooden terrace bench — seat top strictly y = 0.446 */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
          <meshStandardMaterial color="#a16207" roughness={0.78} />
        </mesh>
        {[
          [-0.68, 0.21, -0.18],
          [0.68, 0.21, -0.18],
          [-0.68, 0.21, 0.18],
          [0.68, 0.21, 0.18],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <boxGeometry args={[0.075, 0.42, 0.075]} />
            <meshStandardMaterial color="#1e293b" roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear of poster, character heads, and top-left logo */}
      <group position={[0.24, 0, -2.06]}>
        <mesh position={[0.82, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.044, 2.48, 8]} />
          <meshStandardMaterial color="#0f172a" roughness={0.65} />
        </mesh>
        <mesh position={[0.1, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.48, 8]} />
          <meshStandardMaterial color="#0f172a" roughness={0.65} />
        </mesh>
        {[-0.4, 0.4].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#0f172a" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.1, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: parking traffic cone & spare Rp 2.000 coin jar */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.72} />
        </mesh>
        {/* Orange traffic cone */}
        <mesh position={[-0.1, 0.66, 0.02]} castShadow>
          <boxGeometry args={[0.26, 0.04, 0.26]} />
          <meshStandardMaterial color="#ea580c" roughness={0.56} />
        </mesh>
        <mesh position={[-0.1, 0.85, 0.02]} castShadow>
          <cylinderGeometry args={[0.028, 0.11, 0.36, 16]} />
          <meshStandardMaterial color="#f97316" roughness={0.5} />
        </mesh>
        <mesh position={[-0.1, 0.84, 0.02]}>
          <cylinderGeometry args={[0.056, 0.072, 0.08, 16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
        {/* Tin coin & whistle box */}
        <mesh position={[0.16, 0.72, 0.04]} castShadow>
          <cylinderGeometry args={[0.075, 0.075, 0.16, 14]} />
          <meshStandardMaterial color="#facc15" roughness={0.42} metalness={0.28} />
        </mesh>
      </group>

      {/* Flanking safety bollards */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.065, 0.075, 0.68, 12]} />
            <meshStandardMaterial color="#facc15" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <cylinderGeometry args={[0.068, 0.068, 0.12, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.58} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
