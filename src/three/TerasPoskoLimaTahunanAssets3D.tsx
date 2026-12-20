import React from "react";
import * as THREE from "three";
import {
  getPoskoLimaTahunanPosterTexture,
  getPoskoLimaTahunanSignTexture,
  getPoskoLimaTahunanSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Warm neutral late-afternoon sunlight rig for Ep 46 Posko "LIMA TAHUNAN".
 */
export const LateAfternoonPoskoRig3D: React.FC = () => {
  const skyTex = getPoskoLimaTahunanSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.44} color="#fff7ed" />
      <hemisphereLight args={["#fed7aa", "#d6d3d1", 1.08]} />
      <directionalLight
        position={[4.6, 6.6, 5.2]}
        intensity={2.98}
        color="#fde68a"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 3.8, 2.5]} intensity={1.0} color="#99f6e4" />
    </group>
  );
};

/**
 * Right-hand neutral campaign swag tote (plain tee + calendar roll, zero party symbols) for Ep 46.
 */
export const CampaignSwagBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#b45309" roughness={0.5} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#78716c" roughness={0.76} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Plain spunbond souvenir tote */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.142, 0.14, 0.084]} />
        <meshStandardMaterial color="#0f766e" roughness={0.68} />
      </mesh>
      {/* Neutral paper tag */}
      <mesh position={[0, -0.006, 0.044]}>
        <planeGeometry args={[0.114, 0.092]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.6} />
      </mesh>
      {/* Folded generic cream tee peeking out top */}
      <mesh position={[-0.022, 0.068, 0.004]} rotation={[0, 0, 0.06]} castShadow>
        <boxGeometry args={[0.062, 0.046, 0.036]} />
        <meshStandardMaterial color="#fafaf9" roughness={0.8} />
      </mesh>
      {/* Rolled neutral wall calendar tube */}
      <mesh position={[0.032, 0.07, -0.004]} rotation={[0, 0, -0.14]} castShadow>
        <cylinderGeometry args={[0.016, 0.016, 0.064, 12]} />
        <meshStandardMaterial color="#fde68a" roughness={0.52} />
      </mesh>
    </group>
  </group>
);

/**
 * Neutral seasonal community post terrace for Ep 46: Posko "LIMA TAHUNAN".
 */
export const TerasPoskoLimaTahunanEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#f5f5f4", "posko_limatahunan_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getPoskoLimaTahunanSignTexture();
  const posterTex = getPoskoLimaTahunanPosterTexture();

  return (
    <group>
      {/* Village road & stone porch floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#57534e" roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#e7e5e4" roughness={0.84} />
      </mesh>

      {/* Main posko facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#44403c" roughness={0.78} />
        </mesh>

        {/* Left window + seasonal greeting schedule poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#292524" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.1, 1.2]} />
            <meshStandardMaterial color="#f5f5f4" roughness={0.22} metalness={0.18} />
          </mesh>
          <mesh position={[0.02, 0.29, 0.028]}>
            <planeGeometry args={[0.86, 0.5]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#0f766e" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#0f766e" roughness={0.65} />
          </mesh>
        </group>

        {/* Posko locked timber door */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#292524" roughness={0.74} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#78350f" roughness={0.68} />
          </mesh>
        </group>

        {/* Neutral teal corrugated awning */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#0f766e" roughness={0.7} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.36, 1.12]} castShadow>
            <cylinderGeometry args={[0.058, 0.068, 2.62, 10]} />
            <meshStandardMaterial color="#44403c" roughness={0.74} />
          </mesh>
        ))}
      </group>

      {/* Wooden village bench — seat top strictly y = 0.446 */}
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
            <meshStandardMaterial color="#44403c" roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear of poster, character heads, and top-left logo */}
      <group position={[0.24, 0, -2.06]}>
        <mesh position={[0.82, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.044, 2.48, 8]} />
          <meshStandardMaterial color="#44403c" roughness={0.65} />
        </mesh>
        <mesh position={[0.1, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.48, 8]} />
          <meshStandardMaterial color="#44403c" roughness={0.65} />
        </mesh>
        {[-0.4, 0.4].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#44403c" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#fafaf9" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.1, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: padlocked wooden Kotak Aduan + rolled generic banners */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#44403c" roughness={0.74} />
        </mesh>
        {/* Wooden suggestion box ("Kotak Aduan") */}
        <mesh position={[-0.08, 0.8, 0.02]} castShadow>
          <boxGeometry args={[0.28, 0.32, 0.24]} />
          <meshStandardMaterial color="#92400e" roughness={0.7} />
        </mesh>
        {/* Brass padlock hanging shut on front */}
        <mesh position={[-0.08, 0.78, 0.15]} castShadow>
          <boxGeometry args={[0.06, 0.07, 0.03]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.3} metalness={0.65} />
        </mesh>
        {/* Rolled generic teal & cream cloth rolls */}
        <mesh position={[0.16, 0.84, 0.02]} rotation={[0.08, 0, -0.1]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.42, 12]} />
          <meshStandardMaterial color="#0f766e" roughness={0.75} />
        </mesh>
        <mesh position={[0.1, 0.78, -0.08]} rotation={[-0.06, 0, 0.12]} castShadow>
          <cylinderGeometry args={[0.036, 0.036, 0.36, 12]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.78} />
        </mesh>
      </group>

      {/* Flanking terracotta pots */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#15803d" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
