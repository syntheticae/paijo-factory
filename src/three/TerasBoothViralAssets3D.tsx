import React from "react";
import * as THREE from "three";
import {
  getBoothViralPosterTexture,
  getBoothViralSignTexture,
  getBoothViralSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Golden sunset lighting rig for milestone Ep 50 Lapak "IKUT VIRAL".
 */
export const SunsetBoothViralRig3D: React.FC = () => {
  const skyTex = getBoothViralSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.44} color="#fff7ed" />
      <hemisphereLight args={["#fdba74", "#7c2d12", 1.05]} />
      <directionalLight
        position={[4.8, 5.4, 5.4]}
        intensity={3.08}
        color="#fdba74"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 3.8, 2.5]} intensity={1.0} color="#c084fc" />
    </group>
  );
};

/**
 * Right-hand viral franchise starter pouch for Ep 50.
 */
export const FranchiseKitBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#fde047" roughness={0.44} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#9a3412" roughness={0.68} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Bright terracotta franchise starter pouch */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.142, 0.14, 0.084]} />
        <meshStandardMaterial color="#9a3412" roughness={0.56} />
      </mesh>
      {/* Yellow hype promo sticker panel */}
      <mesh position={[0, -0.006, 0.044]}>
        <planeGeometry args={[0.114, 0.092]} />
        <meshStandardMaterial color="#fde047" roughness={0.44} />
      </mesh>
      <mesh position={[0, 0.016, 0.046]}>
        <planeGeometry args={[0.092, 0.024]} />
        <meshStandardMaterial color="#dc2626" roughness={0.44} />
      </mesh>
      {/* Folded menu brochure peeking neatly */}
      <mesh position={[-0.022, 0.066, 0]} rotation={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[0.064, 0.048, 0.012]} />
        <meshStandardMaterial color="#ffedd5" roughness={0.46} />
      </mesh>
      {/* Novelty pastel drink cup sample peeking cleanly */}
      <mesh position={[0.03, 0.07, 0.004]} rotation={[0, 0, -0.14]} castShadow>
        <cylinderGeometry args={[0.018, 0.013, 0.044, 12]} />
        <meshStandardMaterial color="#ec4899" roughness={0.42} />
      </mesh>
    </group>
  </group>
);

/**
 * Trendy viral beverage booth terrace for milestone Ep 50: Lapak "IKUT VIRAL".
 */
export const TerasBoothViralEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fffbeb", "booth_viral_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getBoothViralSignTexture();
  const posterTex = getBoothViralPosterTexture();

  return (
    <group>
      {/* Street & warm brick-tone terrace */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#57534e" roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.84} />
      </mesh>

      {/* Main viral booth facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.78} />
        </mesh>

        {/* Left window + Viral Cycle poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#7c2d12" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.1, 1.2]} />
            <meshStandardMaterial color="#ffedd5" roughness={0.18} metalness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.29, 0.028]}>
            <planeGeometry args={[0.86, 0.5]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#ea580c" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#c2410c" roughness={0.65} />
          </mesh>
        </group>

        {/* Vibrant booth service door */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#431407" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#ea580c" roughness={0.44} metalness={0.16} />
          </mesh>
        </group>

        {/* Burnt-orange corrugated canopy */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#ea580c" roughness={0.66} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.36, 1.12]} castShadow>
            <cylinderGeometry args={[0.058, 0.068, 2.62, 10]} />
            <meshStandardMaterial color="#431407" roughness={0.74} />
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
            <meshStandardMaterial color="#431407" roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear of poster, character heads, and top-left logo */}
      <group position={[0.24, 0, -2.06]}>
        <mesh position={[0.82, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.044, 2.48, 8]} />
          <meshStandardMaterial color="#431407" roughness={0.65} />
        </mesh>
        <mesh position={[0.1, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.48, 8]} />
          <meshStandardMaterial color="#431407" roughness={0.65} />
        </mesh>
        {[-0.4, 0.4].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#431407" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.1, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: oversized promo cup mascot & cup-lid stack */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.72} />
        </mesh>
        {/* Oversized novelty drink cup display */}
        <mesh position={[-0.09, 0.78, 0.02]} castShadow>
          <cylinderGeometry args={[0.095, 0.068, 0.28, 16]} />
          <meshStandardMaterial color="#ec4899" roughness={0.38} />
        </mesh>
        <mesh position={[-0.09, 0.93, 0.02]} castShadow>
          <sphereGeometry args={[0.095, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.34} />
        </mesh>
        <mesh position={[-0.06, 1.05, 0.02]} rotation={[0, 0, -0.15]}>
          <cylinderGeometry args={[0.008, 0.008, 0.14, 8]} />
          <meshStandardMaterial color="#fde047" roughness={0.4} />
        </mesh>
        {/* Stack of spare plastic cups */}
        <mesh position={[0.16, 0.76, 0.04]} castShadow>
          <cylinderGeometry args={[0.056, 0.044, 0.22, 12]} />
          <meshStandardMaterial color="#fdba74" roughness={0.46} />
        </mesh>
      </group>

      {/* Flanking booth planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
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
