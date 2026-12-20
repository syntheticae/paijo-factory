import React, { useMemo } from "react";
import * as THREE from "three";
import { getCafeSignTexture, getMorningSkyDomeTexture, getWeatheredPlasterTexture } from "./paijoTextures";

/**
 * Fresh 10:00 morning cafe lighting rig: crisp cerulean morning sky,
 * clean sunlight casting soft patio shadows & vibrant outdoor cafe bounce.
 */
export const MorningCafeSunRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMorningSkyDomeTexture(), []);

  return (
    <>
      <color attach="background" args={["#d8eef8"]} />
      <fog attach="fog" args={["#def1fa", 14, 38]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#d6efff", "#dfd1bc", 1.0]} />

      <directionalLight
        position={[-4.8, 7.2, 4.6]}
        intensity={2.45}
        color="#fff2da"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-4.8}
        shadow-camera-right={4.8}
        shadow-camera-top={4.8}
        shadow-camera-bottom={-4.8}
        shadow-bias={-0.0004}
        shadow-normalBias={0.018}
      />

      <directionalLight position={[4.2, 3.0, 3.8]} intensity={0.62} color="#d6e8ff" />
      <directionalLight position={[1.2, 3.4, -5.2]} intensity={1.15} color="#fff5d6" />
    </>
  );
};

/** Trendy aesthetic iced oat-latte plastic cup with domed lid, ice, kraft sleeve & straw (origin y=0 at grip). */
export const IcedCoffeeProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Milk Base Layer */}
      <mesh position={[0, -0.028, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.025, 0.068, 18]} />
        <meshStandardMaterial color="#e8d4b4" roughness={0.42} />
      </mesh>
      {/* Espresso Swirl Top Layer */}
      <mesh position={[0, 0.022, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.032, 0.034, 18]} />
        <meshStandardMaterial color="#854d27" roughness={0.35} />
      </mesh>
      {/* Translucent Clear Plastic Cup Shell */}
      <mesh position={[0, -0.004, 0]}>
        <cylinderGeometry args={[0.037, 0.027, 0.116, 18]} />
        <meshPhysicalMaterial
          color="#f8fafc"
          transparent
          opacity={0.32}
          roughness={0.12}
          clearcoat={0.9}
        />
      </mesh>
      {/* Kraft Paper Cup Sleeve */}
      <mesh position={[0, -0.012, 0]} castShadow>
        <cylinderGeometry args={[0.0365, 0.0315, 0.052, 18]} />
        <meshStandardMaterial color="#b07d4b" roughness={0.78} />
      </mesh>
      {/* Dome Lid */}
      <mesh position={[0, 0.056, 0]}>
        <sphereGeometry args={[0.037, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.45} roughness={0.1} clearcoat={0.85} />
      </mesh>
      {/* Sage Green Boba/Cafe Straw */}
      <mesh position={[0.006, 0.072, 0]} rotation={[0.04, 0, -0.14]} castShadow>
        <cylinderGeometry args={[0.0036, 0.0036, 0.105, 8]} />
        <meshStandardMaterial color="#34d399" roughness={0.32} />
      </mesh>
    </group>
  );
};

/** Minimalist cream-sage aesthetic coffee shop patio (10:00 morning) for Episode 4. */
export const KafeEstetikEnvironment3D: React.FC<{
  frame: number;
  showTableCoffee?: boolean;
}> = ({ frame, showTableCoffee = false }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#efe6d5", "cafe_cream"), []);
  const signTex = useMemo(() => getCafeSignTexture(), []);
  const roadColor = "#68707c";

  const woodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9c6b3f", roughness: 0.72 }),
    []
  );
  const sageMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#688e74", roughness: 0.76 }),
    []
  );

  return (
    <group>
      {/* Sunlit Urban-Village Cafe Patio Tiles (Flush y = 0) & Street Asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, -4]} receiveShadow>
        <planeGeometry args={[52, 52]} />
        <meshStandardMaterial color="#b7c68c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.02, -0.70]} receiveShadow>
        <boxGeometry args={[6.4, 0.04, 2.95]} />
        <meshStandardMaterial color="#d6d3cb" roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.025, 1.35]} receiveShadow>
        <boxGeometry args={[18, 0.04, 1.4]} />
        <meshStandardMaterial color={roadColor} roughness={0.92} />
      </mesh>

      {/* Cream & Sage Minimalist Coffee Shop Storefront (z = -1.86) */}
      <mesh position={[0, 1.38, -1.86]} receiveShadow>
        <boxGeometry args={[6.2, 2.76, 0.22]} />
        <meshStandardMaterial map={wallTex} color="#f1eae0" roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.56, -1.73]} material={sageMat} receiveShadow>
        <boxGeometry args={[6.1, 1.12, 0.06]} />
      </mesh>

      {/* Cafe Order Glass Window + Wood Bar Ledge */}
      <mesh position={[-0.78, 1.56, -1.72]}>
        <boxGeometry args={[1.65, 1.05, 0.06]} />
        <meshStandardMaterial color="#1f2937" roughness={0.45} />
      </mesh>
      <mesh position={[-0.78, 1.56, -1.68]}>
        <planeGeometry args={[1.48, 0.88]} />
        <meshStandardMaterial color="#93c5fd" roughness={0.2} metalness={0.15} />
      </mesh>
      <mesh position={[-0.78, 1.06, -1.56]} material={woodMat} castShadow>
        <boxGeometry args={[1.76, 0.08, 0.34]} />
      </mesh>

      {/* Prominent Chalkboard Menu Board ("KOPI SENJA • OAT LATTE 48K • PAYLATER READY!") */}
      <mesh position={[0.56, 1.72, -1.71]} rotation={[0, -0.06, 0]} castShadow>
        <boxGeometry args={[1.08, 0.62, 0.04]} />
        <meshStandardMaterial map={signTex} roughness={0.58} />
      </mesh>

      {/* Awning & Patio Cafe String Lights */}
      <mesh position={[0, 2.56, -1.24]} rotation={[0.26, 0, 0]} castShadow>
        <boxGeometry args={[5.8, 0.08, 1.12]} />
        <meshStandardMaterial color="#4b6b57" roughness={0.75} />
      </mesh>

      {/* Large Cream Canvas Patio Umbrella Behind Bench (Clear of Head Silhouettes) */}
      <group position={[-0.86, 0, -1.16]}>
        <mesh position={[0, 1.18, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.038, 2.36, 10]} />
          <meshStandardMaterial color="#57534e" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.38, 0]} castShadow>
          <coneGeometry args={[1.18, 0.44, 8]} />
          <meshStandardMaterial color="#efe6d5" roughness={0.86} />
        </mesh>
      </group>

      {/* Minimalist Cafe Wood Bench (Exact Seat Top y = 0.446 matching Sit Pose Invariant!) */}
      <group position={[-0.22, 0, -0.58]}>
        <mesh position={[0, 0.416, 0]} material={woodMat} castShadow receiveShadow>
          <boxGeometry args={[1.72, 0.06, 0.58]} />
        </mesh>
        {[
          [-0.72, 0.21, -0.20],
          [0.72, 0.21, -0.20],
          [-0.72, 0.21, 0.20],
          [0.72, 0.21, 0.20],
        ].map(([lx, ly, lz], idx) => (
          <mesh key={idx} position={[lx, ly, lz]} castShadow>
            <boxGeometry args={[0.055, 0.42, 0.055]} />
            <meshStandardMaterial color="#27272a" roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* Round Cafe Side Table (right side of bench) with Optional Seated Iced Coffee */}
      <group position={[0.66, 0, -0.48]}>
        <mesh position={[0, 0.48, 0]} material={woodMat} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 18]} />
        </mesh>
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.038, 0.48, 10]} />
          <meshStandardMaterial color="#27272a" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.015, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.03, 14]} />
          <meshStandardMaterial color="#27272a" roughness={0.6} />
        </mesh>
        {showTableCoffee && (
          <group position={[0, 0.558, 0]}>
            <IcedCoffeeProp3D />
          </group>
        )}
      </group>

      {/* Terracotta Potted Monstera Plants Flanking Storefront */}
      {[
        [-1.62, -1.25],
        [1.48, -1.28],
      ].map(([mx, mz], idx) => (
        <group key={idx} position={[mx, 0, mz]}>
          <mesh position={[0, 0.18, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.13, 0.36, 14]} />
            <meshStandardMaterial color="#c2633a" roughness={0.78} />
          </mesh>
          {[0, 1.3, 2.6, 4.0, 5.2].map((ang, lIdx) => (
            <mesh
              key={lIdx}
              position={[Math.cos(ang) * 0.14, 0.48 + (lIdx % 2) * 0.08, Math.sin(ang) * 0.14]}
              rotation={[0.45 * Math.sin(ang), ang, 0.35]}
              scale={[1.0, 0.22, 0.85]}
              castShadow
            >
              <sphereGeometry args={[0.18, 8, 6]} />
              <meshStandardMaterial color={lIdx % 2 === 0 ? "#2e7d32" : "#388e3c"} roughness={0.72} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Background Shophouses, Morning Trees & Gentle Clouds */}
      <group position={[3.6, 0, -9.5]}>
        <mesh position={[0, 1.9, 0]}>
          <boxGeometry args={[3.4, 3.8, 2.8]} />
          <meshStandardMaterial color="#e5e7eb" roughness={0.88} />
        </mesh>
        <mesh position={[0, 2.8, 1.42]}>
          <boxGeometry args={[2.2, 0.85, 0.06]} />
          <meshStandardMaterial color="#93c5fd" roughness={0.35} />
        </mesh>
      </group>
      {[
        [-2.2 + (frame * 0.002) % 3, 5.4, -14.5],
        [2.5 + (frame * 0.0015) % 3, 5.9, -16.5],
      ].map(([cx, cy, cz], idx) => (
        <group key={idx} position={[cx, cy, cz]}>
          <mesh>
            <sphereGeometry args={[0.82, 12, 10]} />
            <meshStandardMaterial color="#ffffff" roughness={0.95} />
          </mesh>
          <mesh position={[0.7, -0.1, 0]}>
            <sphereGeometry args={[0.58, 10, 8]} />
            <meshStandardMaterial color="#ffffff" roughness={0.95} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
