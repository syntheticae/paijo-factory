import React from "react";
import * as THREE from "three";
import {
  getHalteKomuterSignTexture,
  getKomuterPosterTexture,
  getTerracottaTileTexture,
  getTwilightKomuterSkyTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Smooth 2048x1024 Twilight (17:50) lighting rig for Ep 60 Pos "Tua di Jalan". */
export const TwilightPosKomuterRig3D: React.FC = () => {
  const skyTex = getTwilightKomuterSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.44} color="#fed7aa" />
      <hemisphereLight args={["#c4b5fd", "#7c2d12", 0.85]} />
      <directionalLight
        position={[4.8, 3.8, 4.4]}
        intensity={2.65}
        color="#fdba74"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 4.2, 2.8]} intensity={1.08} color="#93c5fd" />
    </group>
  );
};

/** Right-hand steel-blue commuter backpack/tote (Seated-Prop Rule v4.2: x >= 0.056). */
export const CommuterBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.45} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.034, -0.03, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.054, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>
    ))}
    <group position={[0.058, -0.09, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.146, 0.142, 0.088]} />
        <meshStandardMaterial color="#0369a1" roughness={0.52} />
      </mesh>
      <mesh position={[0, 0.022, 0.046]}>
        <planeGeometry args={[0.12, 0.012]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.55} />
      </mesh>
      <mesh position={[0, -0.022, 0.046]}>
        <planeGeometry args={[0.11, 0.052]} />
        <meshStandardMaterial color="#0c4a6e" roughness={0.56} />
      </mesh>
      <mesh position={[0, -0.022, 0.049]}>
        <planeGeometry args={[0.072, 0.018]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.38} />
      </mesh>
    </group>
  </group>
);

/** Single-location kampung pos ronda terrace for Ep 60 (lincak bench top strictly y = 0.446 for standing_swap_bench). */
export const TerasPosKomuterEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fef3c7", "pos_komuter_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getHalteKomuterSignTexture();
  const posterTex = getKomuterPosterTexture();

  return (
    <group>
      {/* Stone courtyard & raised terrace floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#57534e" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.84} />
      </mesh>

      {/* Pos Ronda facade */}
      <group position={[0.38, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.26, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.52, 0.06]} />
          <meshStandardMaterial color="#0c4a6e" roughness={0.74} />
        </mesh>
        <mesh position={[0, 0.53, 0.14]} receiveShadow>
          <boxGeometry args={[5.6, 0.045, 0.07]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.44} />
        </mesh>

        {/* Left window + HITUNGAN "TUA DI JALAN" poster strictly inside Reels safe zone */}
        <group position={[-0.78, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.18, 1.32, 0.03]} />
            <meshStandardMaterial color="#0c4a6e" roughness={0.66} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.02, 1.16]} />
            <meshStandardMaterial color="#e0f2fe" roughness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.30, 0.028]}>
            <planeGeometry args={[0.84, 0.52]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.1, 0.04, 0.03]} />
            <meshStandardMaterial color="#0369a1" roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.16, 0.06, 0.15]} />
            <meshStandardMaterial color="#475569" roughness={0.62} />
          </mesh>
        </group>

        {/* Pos wooden door */}
        <group position={[1.08, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.1, 2.16, 0.05]} />
            <meshStandardMaterial color="#1e1b4b" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.9, 2.0, 0.04]} />
            <meshStandardMaterial color="#312e81" roughness={0.56} />
          </mesh>
          <mesh position={[-0.3, 0, 0.05]} castShadow>
            <boxGeometry args={[0.04, 0.24, 0.03]} />
            <meshStandardMaterial color="#fbbf24" roughness={0.34} metalness={0.5} />
          </mesh>
        </group>

        {/* Awning */}
        <mesh position={[0, 2.74, 0.68]} rotation={[0.24, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.48]} />
          <meshStandardMaterial map={tileTex} color="#0c4a6e" roughness={0.68} />
        </mesh>
        <mesh position={[0, 2.56, 1.38]} castShadow>
          <boxGeometry args={[5.76, 0.08, 0.045]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.44} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.38, 1.12]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 2.72, 10]} />
            <meshStandardMaterial color="#1e293b" roughness={0.72} />
          </mesh>
        ))}

        {/* Centered warm dusk lantern well clear of top-left logo */}
        <group position={[0.42, 2.38, 0.62]}>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.28, 6]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.075, 12, 10]} />
            <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={1.5} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Wooden pos ronda bench — seat top strictly y = 0.446 */}
      <group position={[-0.12, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.78} />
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

      {/* Cantilever signboard — clear below Reels top 13% mask and logo */}
      <group position={[-0.02, 0, -2.04]}>
        <mesh position={[0.78, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.042, 2.48, 8]} />
          <meshStandardMaterial color="#0c4a6e" roughness={0.66} />
        </mesh>
        <mesh position={[0.1, 2.48, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.4, 8]} />
          <meshStandardMaterial color="#0c4a6e" roughness={0.66} />
        </mesh>
        {[-0.38, 0.38].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.42, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.14, 6]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.38} metalness={0.45} />
          </mesh>
        ))}
        <mesh position={[0, 2.16, 0]} castShadow>
          <boxGeometry args={[1.14, 0.5, 0.06]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.48} />
        </mesh>
        <mesh position={[0, 2.16, 0.032]}>
          <planeGeometry args={[1.1, 0.46]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: wooden kentongan + enamel coffee mug */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#0c4a6e" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.65, 0]} receiveShadow>
          <boxGeometry args={[0.59, 0.03, 0.47]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.42} />
        </mesh>
        <mesh position={[-0.1, 0.84, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.06, 0.34, 10]} />
          <meshStandardMaterial color="#78350f" roughness={0.76} />
        </mesh>
        <mesh position={[0.13, 0.72, 0.04]} castShadow>
          <cylinderGeometry args={[0.052, 0.046, 0.11, 12]} />
          <meshStandardMaterial color="#15803d" roughness={0.44} />
        </mesh>
      </group>

      {/* Flanking planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#0c4a6e" roughness={0.74} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <dodecahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#15803d" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
