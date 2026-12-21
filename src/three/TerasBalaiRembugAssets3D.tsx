import React from "react";
import * as THREE from "three";
import {
  getBalaiRembugSignTexture,
  getGoldenEveningRapatSkyTexture,
  getRapatPosterTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Smooth 2048x1024 GoldenEvening (17:10) lighting rig for Ep 61 Balai "Rembug Kilat". */
export const GoldenEveningBalaiRig3D: React.FC = () => {
  const skyTex = getGoldenEveningRapatSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.46} color="#ffedd5" />
      <hemisphereLight args={["#fed7aa", "#3f6212", 0.88]} />
      <directionalLight
        position={[5.0, 4.4, 4.6]}
        intensity={2.8}
        color="#fdba74"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 4.0, 2.6]} intensity={0.96} color="#93c5fd" />
    </group>
  );
};

/** Right-hand navy presentation binder tote (Seated-Prop Rule v4.2: x >= 0.056). */
export const PresentationBinderProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#94a3b8" roughness={0.34} metalness={0.5} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.034, -0.03, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.054, 6]} />
        <meshStandardMaterial color="#0f172a" roughness={0.55} />
      </mesh>
    ))}
    <group position={[0.058, -0.09, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.148, 0.14, 0.072]} />
        <meshStandardMaterial color="#0f172a" roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.004, 0.038]}>
        <planeGeometry args={[0.118, 0.088]} />
        <meshStandardMaterial color="#e0f2fe" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.018, 0.04]}>
        <planeGeometry args={[0.096, 0.02]} />
        <meshStandardMaterial color="#0284c7" roughness={0.42} />
      </mesh>
      <mesh position={[0, -0.016, 0.04]}>
        <planeGeometry args={[0.086, 0.018]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.45} />
      </mesh>
      {/* Peeking sticky tab */}
      <mesh position={[0.024, 0.076, 0]} castShadow>
        <boxGeometry args={[0.046, 0.03, 0.01]} />
        <meshStandardMaterial color="#fde047" roughness={0.45} />
      </mesh>
    </group>
  </group>
);

/** Single-location kampung balai warga courtyard for Ep 61 — NO bench (walk_and_talk_pair). */
export const TerasBalaiRembugEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fefce8", "balai_rembug_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getBalaiRembugSignTexture();
  const posterTex = getRapatPosterTexture();

  return (
    <group>
      {/* Courtyard paving (NO road, NO bench!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#78716c" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#fde68a" roughness={0.84} />
      </mesh>

      {/* Main balai warga facade */}
      <group position={[0.38, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.26, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.52, 0.06]} />
          <meshStandardMaterial color="#166534" roughness={0.74} />
        </mesh>
        <mesh position={[0, 0.53, 0.14]} receiveShadow>
          <boxGeometry args={[5.6, 0.045, 0.07]} />
          <meshStandardMaterial color="#d97706" roughness={0.44} />
        </mesh>

        {/* Left window + REKAP "RAPAT TERUS" poster safely inside Reels left 6% margin */}
        <group position={[-0.78, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.18, 1.32, 0.03]} />
            <meshStandardMaterial color="#0f172a" roughness={0.66} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.02, 1.16]} />
            <meshStandardMaterial color="#e0f2fe" roughness={0.2} />
          </mesh>
          <mesh position={[0.02, 0.30, 0.028]}>
            <planeGeometry args={[0.84, 0.52]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.1, 0.04, 0.03]} />
            <meshStandardMaterial color="#334155" roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.16, 0.06, 0.15]} />
            <meshStandardMaterial color="#7c2d12" roughness={0.62} />
          </mesh>
        </group>

        {/* Double balai door */}
        <group position={[1.08, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.1, 2.16, 0.05]} />
            <meshStandardMaterial color="#451a03" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.9, 2.0, 0.04]} />
            <meshStandardMaterial color="#78350f" roughness={0.58} />
          </mesh>
          <mesh position={[-0.3, 0, 0.05]} castShadow>
            <boxGeometry args={[0.04, 0.24, 0.03]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.34} metalness={0.5} />
          </mesh>
        </group>

        {/* Terracotta awning */}
        <mesh position={[0, 2.74, 0.68]} rotation={[0.24, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.48]} />
          <meshStandardMaterial map={tileTex} color="#9a3412" roughness={0.68} />
        </mesh>
        <mesh position={[0, 2.56, 1.38]} castShadow>
          <boxGeometry args={[5.76, 0.08, 0.045]} />
          <meshStandardMaterial color="#d97706" roughness={0.42} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.38, 1.12]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 2.72, 10]} />
            <meshStandardMaterial color="#78350f" roughness={0.76} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear below Reels top 13% mask and logo */}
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

      {/* Right corner plinth: stacked meeting binders + red village teapot */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#0f172a" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.65, 0]} receiveShadow>
          <boxGeometry args={[0.59, 0.03, 0.47]} />
          <meshStandardMaterial color="#d97706" roughness={0.42} />
        </mesh>
        {[0, 0.045, 0.09].map((dy, bi) => (
          <mesh key={bi} position={[-0.1, 0.69 + dy, 0.01]} rotation={[0, bi * 0.1, 0]} castShadow>
            <boxGeometry args={[0.2, 0.038, 0.16]} />
            <meshStandardMaterial color={bi === 1 ? "#b91c1c" : "#0284c7"} roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0.14, 0.74, 0.03]} castShadow>
          <cylinderGeometry args={[0.075, 0.09, 0.16, 12]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.44} />
        </mesh>
      </group>

      {/* Flanking planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#166534" roughness={0.74} />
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
