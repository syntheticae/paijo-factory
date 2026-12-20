import React from "react";
import * as THREE from "three";
import {
  getTerracottaTileTexture,
  getWarungMagerPosterTexture,
  getWarungMagerSignTexture,
  getWarungMagerSkyTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright midday with cool drizzle hint for Ep 55 Warung "Pesan Mager".
 */
export const BrightMiddayMagerRig3D: React.FC = () => {
  const skyTex = getWarungMagerSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.5} color="#f0fdf4" />
      <hemisphereLight args={["#e0f2fe", "#1e293b", 0.94]} />
      <directionalLight
        position={[3.8, 6.8, 5.2]}
        intensity={3.02}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 4.2, 2.5]} intensity={1.06} color="#bae6fd" />
    </group>
  );
};

/**
 * Right-hand food delivery thermal tote prop for Ep 55 (strict Seated-Prop Rule v4.2).
 */
export const MagerDeliveryBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#15803d" roughness={0.48} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.68} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Leaf green insulated food delivery tote */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.144, 0.142, 0.088]} />
        <meshStandardMaterial color="#15803d" roughness={0.54} />
      </mesh>
      {/* White app receipt label + chili orange stripe */}
      <mesh position={[0, -0.004, 0.046]}>
        <planeGeometry args={[0.114, 0.092]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.44} />
      </mesh>
      <mesh position={[0, 0.02, 0.048]}>
        <planeGeometry args={[0.096, 0.024]} />
        <meshStandardMaterial color="#ea580c" roughness={0.4} />
      </mesh>
      {/* Chicken rice paper box & iced tea cup lid peeking out */}
      <mesh position={[-0.018, 0.068, 0]} rotation={[0, 0.1, 0.06]} castShadow>
        <boxGeometry args={[0.068, 0.044, 0.054]} />
        <meshStandardMaterial color="#fed7aa" roughness={0.62} />
      </mesh>
      <mesh position={[0.03, 0.072, 0.004]} rotation={[0, 0, -0.1]} castShadow>
        <cylinderGeometry args={[0.018, 0.015, 0.05, 10]} />
        <meshStandardMaterial color="#d97706" roughness={0.36} />
      </mesh>
    </group>
  </group>
);

/**
 * Nearby Ayam Geprek & Delivery Pickup Terrace for Ep 55: Warung "Pesan Mager".
 */
export const TerasWarungMagerEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#f0fdf4", "warung_mager_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getWarungMagerSignTexture();
  const posterTex = getWarungMagerPosterTexture();

  return (
    <group>
      {/* Wet drizzle asphalt & light concrete terrace */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#475569" roughness={0.52} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#dcfce7" roughness={0.82} />
      </mesh>

      {/* Main Warung facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#15803d" roughness={0.76} />
        </mesh>

        {/* Left window + Tarif Mager Antar Dekat poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#1e293b" roughness={0.66} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.1, 1.2]} />
            <meshStandardMaterial color="#dcfce7" roughness={0.18} metalness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.29, 0.028]}>
            <planeGeometry args={[0.86, 0.5]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#15803d" roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#ea580c" roughness={0.65} />
          </mesh>
        </group>

        {/* Warung pickup door */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#1e293b" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#15803d" roughness={0.44} metalness={0.16} />
          </mesh>
        </group>

        {/* Chili orange & green awning */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#ea580c" roughness={0.66} />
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
          <meshStandardMaterial color="#1e293b" roughness={0.65} />
        </mesh>
        <mesh position={[0.1, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.48, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.65} />
        </mesh>
        {[-0.4, 0.4].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#f0fdf4" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.1, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: courier insulated thermal cube + umbrella + distance marker */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#15803d" roughness={0.72} />
        </mesh>
        {/* Thermal delivery courier cube */}
        <mesh position={[-0.08, 0.79, 0.01]} castShadow>
          <boxGeometry args={[0.3, 0.3, 0.28]} />
          <meshStandardMaterial color="#ea580c" roughness={0.54} />
        </mesh>
        <mesh position={[-0.08, 0.81, 0.155]}>
          <planeGeometry args={[0.2, 0.12]} />
          <meshStandardMaterial color="#fef08a" roughness={0.4} />
        </mesh>
        {/* Compact folded umbrella beside thermal cube */}
        <mesh position={[0.16, 0.78, 0.04]} rotation={[0.1, 0, -0.22]} castShadow>
          <cylinderGeometry args={[0.024, 0.02, 0.32, 8]} />
          <meshStandardMaterial color="#0284c7" roughness={0.5} />
        </mesh>
      </group>

      {/* Flanking planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#334155" roughness={0.78} />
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
