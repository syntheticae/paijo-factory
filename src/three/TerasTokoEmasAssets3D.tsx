import React from "react";
import * as THREE from "three";
import {
  getTerracottaTileTexture,
  getTokoEmasPosterTexture,
  getTokoEmasSignTexture,
  getTokoEmasSkyTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Fresh crisp morning lighting rig for Ep 57 Toko "Beli Pucuk".
 */
export const MorningTokoEmasRig3D: React.FC = () => {
  const skyTex = getTokoEmasSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.5} color="#fffbeb" />
      <hemisphereLight args={["#e0f2fe", "#14532d", 0.92]} />
      <directionalLight
        position={[4.6, 6.4, 5.2]}
        intensity={3.05}
        color="#fff7ed"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 4.0, 2.6]} intensity={1.05} color="#bae6fd" />
    </group>
  );
};

/**
 * Right-hand emerald velvet gold-bar boutique pouch + peeking crimson box & certificate card
 * (strict Seated-Prop Rule v4.2: body offset x >= 0.048, contents below fist base).
 */
export const GoldJewelryBagProp3D: React.FC = () => (
  <group>
    {/* Gold handle ring gripped cleanly by fist */}
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#f59e0b" roughness={0.3} metalness={0.55} />
    </mesh>
    {/* Two gold cord straps */}
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#d97706" roughness={0.38} metalness={0.4} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Emerald boutique bag body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.144, 0.142, 0.088]} />
        <meshStandardMaterial color="#065f46" roughness={0.5} />
      </mesh>
      {/* Gold foil emblem panel */}
      <mesh position={[0, -0.004, 0.046]}>
        <planeGeometry args={[0.114, 0.09]} />
        <meshStandardMaterial color="#fefce8" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.018, 0.048]}>
        <planeGeometry args={[0.096, 0.026]} />
        <meshStandardMaterial color="#d97706" roughness={0.28} metalness={0.55} />
      </mesh>
      <mesh position={[0, -0.018, 0.048]}>
        <planeGeometry args={[0.072, 0.018]} />
        <meshStandardMaterial color="#047857" roughness={0.45} />
      </mesh>
      {/* Bottom gold rim accent */}
      <mesh position={[0, -0.064, 0.045]}>
        <planeGeometry args={[0.136, 0.012]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Peeking crimson velvet gold-bar box (kept low below wrist) */}
      <mesh position={[-0.02, 0.072, -0.002]} rotation={[0, 0.12, 0.08]} castShadow>
        <boxGeometry args={[0.058, 0.036, 0.052]} />
        <meshStandardMaterial color="#991b1b" roughness={0.62} />
      </mesh>
      {/* Peeking gold bar ingot edge */}
      <mesh position={[-0.02, 0.092, 0.006]} rotation={[0, 0.12, 0.08]} castShadow>
        <boxGeometry args={[0.036, 0.01, 0.022]} />
        <meshStandardMaterial color="#facc15" roughness={0.22} metalness={0.72} />
      </mesh>
      {/* Peeking gold-bordered certificate card */}
      <mesh position={[0.028, 0.074, -0.006]} rotation={[0, -0.14, -0.09]} castShadow>
        <boxGeometry args={[0.048, 0.056, 0.008]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.42} />
      </mesh>
    </group>
  </group>
);

/**
 * Gold bullion shop terrace for Ep 57: Toko "Beli Pucuk".
 */
export const TerasTokoEmasEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fefce8", "toko_emas_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getTokoEmasSignTexture();
  const posterTex = getTokoEmasPosterTexture();

  return (
    <group>
      {/* Street & warm ivory concrete terrace */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#52525b" roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.82} />
      </mesh>

      {/* Main gold shop facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        {/* Emerald wainscoting base */}
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#065f46" roughness={0.72} />
        </mesh>
        {/* Thin gold trim strip */}
        <mesh position={[0, 0.49, 0.14]} receiveShadow>
          <boxGeometry args={[5.6, 0.04, 0.065]} />
          <meshStandardMaterial color="#d97706" roughness={0.35} metalness={0.45} />
        </mesh>

        {/* Left window + Aturan Investor FOMO Emas poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#064e3b" roughness={0.62} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.1, 1.2]} />
            <meshStandardMaterial color="#e0f2fe" roughness={0.16} metalness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.29, 0.028]}>
            <planeGeometry args={[0.86, 0.5]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#065f46" roughness={0.58} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#d97706" roughness={0.5} metalness={0.32} />
          </mesh>
        </group>

        {/* Emerald shop door with gold handle */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#064e3b" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#047857" roughness={0.44} metalness={0.14} />
          </mesh>
          <mesh position={[-0.32, 0.0, 0.05]} castShadow>
            <boxGeometry args={[0.04, 0.26, 0.03]} />
            <meshStandardMaterial color="#facc15" roughness={0.25} metalness={0.65} />
          </mesh>
        </group>

        {/* Emerald & gold corrugated awning */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#047857" roughness={0.64} />
        </mesh>
        {/* Awning gold fascia trim */}
        <mesh position={[0, 2.48, 1.38]} castShadow>
          <boxGeometry args={[5.76, 0.08, 0.04]} />
          <meshStandardMaterial color="#d97706" roughness={0.34} metalness={0.45} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.36, 1.12]} castShadow>
            <cylinderGeometry args={[0.058, 0.068, 2.62, 10]} />
            <meshStandardMaterial color="#064e3b" roughness={0.7} />
          </mesh>
        ))}
      </group>

      {/* Wooden terrace bench — seat top strictly y = 0.446 */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
          <meshStandardMaterial color="#92400e" roughness={0.76} />
        </mesh>
        {[
          [-0.68, 0.21, -0.18],
          [0.68, 0.21, -0.18],
          [-0.68, 0.21, 0.18],
          [0.68, 0.21, 0.18],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <boxGeometry args={[0.075, 0.42, 0.075]} />
            <meshStandardMaterial color="#064e3b" roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear of poster, character heads, and top-left logo */}
      <group position={[0.24, 0, -2.06]}>
        <mesh position={[0.82, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.044, 2.48, 8]} />
          <meshStandardMaterial color="#064e3b" roughness={0.62} />
        </mesh>
        <mesh position={[0.1, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.48, 8]} />
          <meshStandardMaterial color="#064e3b" roughness={0.62} />
        </mesh>
        {[-0.4, 0.4].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#d97706" roughness={0.35} metalness={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#fefce8" roughness={0.48} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.1, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: emerald pedestal with miniature stepped gold bars + brass display frame */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#065f46" roughness={0.68} />
        </mesh>
        {/* Gold plinth cap trim */}
        <mesh position={[0, 0.65, 0]} receiveShadow>
          <boxGeometry args={[0.59, 0.03, 0.47]} />
          <meshStandardMaterial color="#d97706" roughness={0.32} metalness={0.48} />
        </mesh>
        {/* Stepped miniature gold bullion pyramid */}
        <mesh position={[-0.12, 0.71, 0.02]} castShadow>
          <boxGeometry args={[0.16, 0.06, 0.09]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.24} metalness={0.68} />
        </mesh>
        <mesh position={[-0.08, 0.71, -0.09]} castShadow>
          <boxGeometry args={[0.16, 0.06, 0.09]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.24} metalness={0.68} />
        </mesh>
        <mesh position={[-0.1, 0.77, -0.035]} castShadow>
          <boxGeometry args={[0.14, 0.06, 0.08]} />
          <meshStandardMaterial color="#facc15" roughness={0.2} metalness={0.72} />
        </mesh>
        {/* Brass display frame */}
        <mesh position={[0.14, 0.77, 0.04]} rotation={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.18, 0.22, 0.035]} />
          <meshStandardMaterial color="#d97706" roughness={0.28} metalness={0.6} />
        </mesh>
        <mesh position={[0.14, 0.77, 0.06]} rotation={[0, -0.2, 0]}>
          <planeGeometry args={[0.14, 0.17]} />
          <meshStandardMaterial color="#fefce8" roughness={0.4} />
        </mesh>
      </group>

      {/* Flanking planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#064e3b" roughness={0.74} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#16a34a" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
