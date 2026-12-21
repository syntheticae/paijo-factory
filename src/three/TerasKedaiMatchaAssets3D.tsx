import React from "react";
import * as THREE from "three";
import {
  getGoldenAfternoonSkyTexture,
  getKedaiMatchaSignTexture,
  getMatchaPosterTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Warm 16:15 golden afternoon lighting rig for Ep 59 Kedai "Hijau Kalcer". */
export const GoldenAfternoonMatchaRig3D: React.FC = () => {
  const skyTex = getGoldenAfternoonSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.46} color="#ffedd5" />
      <hemisphereLight args={["#fde68a", "#3f6212", 0.88]} />
      <directionalLight
        position={[5.2, 4.8, 4.4]}
        intensity={2.95}
        color="#fed7aa"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.2, 3.6, 2.5]} intensity={0.92} color="#bae6fd" />
    </group>
  );
};

/** Right-hand kraft matcha cup carrier (Seated-Prop Rule v4.2: body offset x >= 0.054). */
export const MatchaCarrierProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#d97706" roughness={0.42} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.034, -0.03, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.054, 6]} />
        <meshStandardMaterial color="#92400e" roughness={0.55} />
      </mesh>
    ))}
    <group position={[0.056, -0.088, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.136, 0.128, 0.086]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.56} />
      </mesh>
      <mesh position={[0, -0.004, 0.045]}>
        <planeGeometry args={[0.106, 0.08]} />
        <meshStandardMaterial color="#14532d" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.008, 0.047]}>
        <planeGeometry args={[0.084, 0.024]} />
        <meshStandardMaterial color="#86efac" roughness={0.4} />
      </mesh>
      {/* Green iced matcha cup peeking from carrier */}
      <mesh position={[0, 0.082, 0]} castShadow>
        <cylinderGeometry args={[0.034, 0.026, 0.078, 12]} />
        <meshStandardMaterial color="#65a30d" roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.122, 0]} castShadow>
        <cylinderGeometry args={[0.036, 0.036, 0.014, 12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.32} />
      </mesh>
      <mesh position={[0.008, 0.148, 0]} rotation={[0, 0, -0.14]} castShadow>
        <cylinderGeometry args={[0.004, 0.004, 0.06, 6]} />
        <meshStandardMaterial color="#14532d" roughness={0.4} />
      </mesh>
    </group>
  </group>
);

/** Single-location cafe/warung terrace for Ep 59 — NO bench (both_standing_stroll). */
export const TerasKedaiMatchaEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fffbeb", "kedai_matcha_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getKedaiMatchaSignTexture();
  const posterTex = getMatchaPosterTexture();

  return (
    <group>
      {/* Clean warm stone terrace courtyard (NO road, NO bench!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#78716c" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#e7e5e4" roughness={0.82} />
      </mesh>

      {/* Main cafe facade */}
      <group position={[0.38, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.26, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.52, 0.06]} />
          <meshStandardMaterial color="#14532d" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.53, 0.14]} receiveShadow>
          <boxGeometry args={[5.6, 0.045, 0.07]} />
          <meshStandardMaterial color="#65a30d" roughness={0.45} />
        </mesh>

        {/* Left window + TARIF "TEH HIJAU" KOTA poster inside safe zone */}
        <group position={[-0.78, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.18, 1.32, 0.03]} />
            <meshStandardMaterial color="#14532d" roughness={0.62} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.02, 1.16]} />
            <meshStandardMaterial color="#ecfccb" roughness={0.2} />
          </mesh>
          <mesh position={[0.02, 0.30, 0.028]}>
            <planeGeometry args={[0.84, 0.52]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.1, 0.04, 0.03]} />
            <meshStandardMaterial color="#166534" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.16, 0.06, 0.15]} />
            <meshStandardMaterial color="#a16207" roughness={0.62} />
          </mesh>
        </group>

        {/* Cafe doorway */}
        <group position={[1.08, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.1, 2.16, 0.05]} />
            <meshStandardMaterial color="#14532d" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.9, 2.0, 0.04]} />
            <meshStandardMaterial color="#365314" roughness={0.5} />
          </mesh>
          <mesh position={[-0.3, 0, 0.05]} castShadow>
            <boxGeometry args={[0.04, 0.24, 0.03]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.32} metalness={0.5} />
          </mesh>
        </group>

        {/* Matcha-green tiled awning */}
        <mesh position={[0, 2.74, 0.68]} rotation={[0.24, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.48]} />
          <meshStandardMaterial map={tileTex} color="#166534" roughness={0.66} />
        </mesh>
        <mesh position={[0, 2.56, 1.38]} castShadow>
          <boxGeometry args={[5.76, 0.08, 0.045]} />
          <meshStandardMaterial color="#d97706" roughness={0.44} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.38, 1.12]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 2.72, 10]} />
            <meshStandardMaterial color="#14532d" roughness={0.72} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear below Reels top 13% mask, NO pole through letters, NO bulb behind logo */}
      <group position={[-0.02, 0, -2.04]}>
        <mesh position={[0.78, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.042, 2.48, 8]} />
          <meshStandardMaterial color="#14532d" roughness={0.66} />
        </mesh>
        <mesh position={[0.1, 2.48, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.4, 8]} />
          <meshStandardMaterial color="#14532d" roughness={0.66} />
        </mesh>
        {[-0.38, 0.38].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.42, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.14, 6]} />
            <meshStandardMaterial color="#d97706" roughness={0.38} metalness={0.45} />
          </mesh>
        ))}
        <mesh position={[0, 2.16, 0]} castShadow>
          <boxGeometry args={[1.14, 0.5, 0.06]} />
          <meshStandardMaterial color="#fefce8" roughness={0.48} />
        </mesh>
        <mesh position={[0, 2.16, 0.032]}>
          <planeGeometry args={[1.1, 0.46]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: terracotta teh poci teapot + ceramic cup */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.65, 0]} receiveShadow>
          <boxGeometry args={[0.59, 0.03, 0.47]} />
          <meshStandardMaterial color="#d97706" roughness={0.46} />
        </mesh>
        <mesh position={[-0.08, 0.77, 0.02]} castShadow>
          <sphereGeometry args={[0.1, 14, 12]} />
          <meshStandardMaterial color="#b45309" roughness={0.62} />
        </mesh>
        <mesh position={[-0.08, 0.87, 0.02]} castShadow>
          <sphereGeometry args={[0.032, 10, 8]} />
          <meshStandardMaterial color="#92400e" roughness={0.62} />
        </mesh>
        <mesh position={[0.14, 0.72, 0.04]} castShadow>
          <cylinderGeometry args={[0.055, 0.044, 0.11, 12]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.42} />
        </mesh>
      </group>

      {/* Flanking planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#14532d" roughness={0.74} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <dodecahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#16a34a" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
