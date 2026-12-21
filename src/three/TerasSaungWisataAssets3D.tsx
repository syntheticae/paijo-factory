import React from "react";
import * as THREE from "three";
import {
  getDesaMiddaySkyTexture,
  getDesaWelcomeSignTexture,
  getSlowLivingPosterTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Crisp bright midday sky & sunlight rig for Ep 58 Saung "Slow Living". */
export const MiddaySaungWisataRig3D: React.FC = () => {
  const skyTex = getDesaMiddaySkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.48} color="#fffbeb" />
      <hemisphereLight args={["#bae6fd", "#3f6212", 0.92]} />
      <directionalLight
        position={[4.2, 6.8, 4.8]}
        intensity={3.0}
        color="#fffbeb"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.4, 3.8, 2.8]} intensity={0.96} color="#bae6fd" />
    </group>
  );
};

/** Right-hand green resort tote bag (Seated-Prop Rule v4.2: x >= 0.054, clear above benchTopY=0.446). */
export const ResortToteProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#f59e0b" roughness={0.35} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.034, -0.03, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.054, 6]} />
        <meshStandardMaterial color="#92400e" roughness={0.55} />
      </mesh>
    ))}
    <group position={[0.056, -0.088, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.142, 0.138, 0.084]} />
        <meshStandardMaterial color="#14532d" roughness={0.62} />
      </mesh>
      <mesh position={[0, -0.004, 0.044]}>
        <planeGeometry args={[0.112, 0.086]} />
        <meshStandardMaterial color="#fefce8" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.014, 0.046]}>
        <planeGeometry args={[0.092, 0.024]} />
        <meshStandardMaterial color="#166534" roughness={0.48} />
      </mesh>
      <mesh position={[0, -0.018, 0.046]}>
        <planeGeometry args={[0.072, 0.016]} />
        <meshStandardMaterial color="#d97706" roughness={0.45} />
      </mesh>
      <mesh position={[-0.022, 0.074, 0]} rotation={[0, 0.1, 0.12]} castShadow>
        <cylinderGeometry args={[0.014, 0.012, 0.048, 8]} />
        <meshStandardMaterial color="#facc15" roughness={0.4} />
      </mesh>
      <mesh position={[0.024, 0.072, -0.004]} rotation={[0, -0.1, -0.1]} castShadow>
        <boxGeometry args={[0.044, 0.048, 0.008]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.45} />
      </mesh>
    </group>
  </group>
);

/** Single-location bamboo-wood saung terrace for Ep 58 (lincak bench top strictly y = 0.446). */
export const TerasSaungWisataEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fefce8", "saung_wisata_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getDesaWelcomeSignTexture();
  const posterTex = getSlowLivingPosterTexture();

  return (
    <group>
      {/* Packed dirt yard & raised warm timber terrace deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#78716c" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#b08968" roughness={0.86} />
      </mesh>

      {/* Main saung facade */}
      <group position={[0.38, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        {/* Warm bamboo lower wainscot */}
        <mesh position={[0, 0.26, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.52, 0.06]} />
          <meshStandardMaterial color="#14532d" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.53, 0.14]} receiveShadow>
          <boxGeometry args={[5.6, 0.045, 0.07]} />
          <meshStandardMaterial color="#d97706" roughness={0.48} />
        </mesh>

        {/* Left window + TARIF "SLOW LIVING" KOTA poster strictly inside Reels safe zone */}
        <group position={[-0.78, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.18, 1.32, 0.03]} />
            <meshStandardMaterial color="#713f12" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.02, 1.16]} />
            <meshStandardMaterial color="#dcfce7" roughness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.30, 0.028]}>
            <planeGeometry args={[0.84, 0.52]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.1, 0.04, 0.03]} />
            <meshStandardMaterial color="#78350f" roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.16, 0.06, 0.15]} />
            <meshStandardMaterial color="#a16207" roughness={0.64} />
          </mesh>
        </group>

        {/* Wooden saung door */}
        <group position={[1.08, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.1, 2.16, 0.05]} />
            <meshStandardMaterial color="#451a03" roughness={0.74} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.9, 2.0, 0.04]} />
            <meshStandardMaterial color="#78350f" roughness={0.62} />
          </mesh>
          <mesh position={[-0.3, 0, 0.05]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.22, 8]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.35} metalness={0.45} />
          </mesh>
        </group>

        {/* Terracotta & timber awning */}
        <mesh position={[0, 2.74, 0.68]} rotation={[0.24, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.48]} />
          <meshStandardMaterial map={tileTex} color="#9a3412" roughness={0.72} />
        </mesh>
        <mesh position={[0, 2.56, 1.38]} castShadow>
          <boxGeometry args={[5.76, 0.08, 0.045]} />
          <meshStandardMaterial color="#713f12" roughness={0.64} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.38, 1.12]} castShadow>
            <cylinderGeometry args={[0.062, 0.072, 2.72, 10]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
        ))}
      </group>

      {/* Wooden saung lincak bench — seat top strictly y = 0.446 */}
      <group position={[-0.12, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
          <meshStandardMaterial color="#854d0e" roughness={0.78} />
        </mesh>
        {[
          [-0.68, 0.21, -0.18],
          [0.68, 0.21, -0.18],
          [-0.68, 0.21, 0.18],
          [0.68, 0.21, 0.18],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <boxGeometry args={[0.075, 0.42, 0.075]} />
            <meshStandardMaterial color="#451a03" roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear below Reels top 13% mask and logo */}
      <group position={[-0.02, 0, -2.04]}>
        <mesh position={[0.78, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.042, 2.48, 8]} />
          <meshStandardMaterial color="#14532d" roughness={0.68} />
        </mesh>
        <mesh position={[0.1, 2.48, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.4, 8]} />
          <meshStandardMaterial color="#14532d" roughness={0.68} />
        </mesh>
        {[-0.38, 0.38].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.42, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.14, 6]} />
            <meshStandardMaterial color="#d97706" roughness={0.4} metalness={0.45} />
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

      {/* Right corner plinth: bamboo stand with woven creel basket & clay liwet pot */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#14532d" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.65, 0]} receiveShadow>
          <boxGeometry args={[0.59, 0.03, 0.47]} />
          <meshStandardMaterial color="#a16207" roughness={0.62} />
        </mesh>
        <mesh position={[-0.1, 0.78, 0.02]} castShadow>
          <cylinderGeometry args={[0.11, 0.09, 0.24, 12]} />
          <meshStandardMaterial color="#9a3412" roughness={0.74} />
        </mesh>
        <mesh position={[-0.1, 0.91, 0.02]} castShadow>
          <cylinderGeometry args={[0.09, 0.115, 0.04, 12]} />
          <meshStandardMaterial color="#78350f" roughness={0.76} />
        </mesh>
        <mesh position={[0.14, 0.76, -0.02]} castShadow>
          <cylinderGeometry args={[0.08, 0.065, 0.2, 10]} />
          <meshStandardMaterial color="#d97706" roughness={0.78} />
        </mesh>
      </group>

      {/* Flanking planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.76} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <dodecahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#15803d" roughness={0.84} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
