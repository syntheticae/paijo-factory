import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getMiddayBrightSkyTexture,
  getMinimarketSignTexture,
  getPromoBannerTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright 12:30 tropical midday lighting rig for Episode 7 minimarket terrace scenes:
 * vivid midday sky dome, strong crisp sun directional light + terrazzo ground bounce.
 */
export const MiddayBrightRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMiddayBrightSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#9cd4f7"]} />
      <fog attach="fog" args={["#cfe9fb", 14, 40]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#dff2ff", "#d8cfbe", 1.12]} />

      <directionalLight
        position={[4.6, 8.2, 4.8]}
        intensity={2.45}
        color="#fff6e2"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-5.0}
        shadow-camera-right={5.0}
        shadow-camera-top={5.0}
        shadow-camera-bottom={-5.0}
        shadow-bias={-0.0004}
        shadow-normalBias={0.018}
      />

      <directionalLight position={[-4.2, 3.4, 3.8]} intensity={0.68} color="#d6e9ff" />
      <directionalLight position={[-1.0, 3.6, -5.0]} intensity={1.08} color="#fff7df" />
    </>
  );
};

/**
 * Reusable bulging promo shopping tote bag prop (handle top centered at [0,0,0],
 * broad side facing Z, offset slightly outward along +X so it clears Tole's right hip & culottes).
 */
export const ShoppingBagProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const bagBodyGeo = useMemo(
    () => new RoundedBoxGeometry(0.115, 0.21, 0.22, 3, 0.018),
    []
  );
  const handleGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.022, -0.068, -0.058),
      new THREE.Vector3(-0.014, -0.010, -0.032),
      new THREE.Vector3(0.0, 0.006, 0.0),
      new THREE.Vector3(0.014, -0.010, 0.032),
      new THREE.Vector3(0.022, -0.068, 0.058),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.0072, 8, false);
  }, []);

  return (
    <group scale={scale}>
      {/* Two Curved Cream Tote Straps meeting cleanly in Tole's hand at origin */}
      <mesh geometry={handleGeo} position={[0.014, 0, 0]} castShadow>
        <meshStandardMaterial color="#f5e6c8" roughness={0.65} />
      </mesh>
      <mesh geometry={handleGeo} position={[0.042, 0, 0]} rotation={[0, Math.PI, 0]} castShadow>
        <meshStandardMaterial color="#f5e6c8" roughness={0.65} />
      </mesh>

      {/* Main Bulging Red Promo Tote Body */}
      <group position={[0.028, -0.172, 0]}>
        <mesh geometry={bagBodyGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#dc2626" roughness={0.72} />
        </mesh>
        {/* Cream Stripe + Golden Yellow "50%" Diskon Badge on Front-Right */}
        <mesh position={[0.059, 0.018, 0.015]}>
          <boxGeometry args={[0.004, 0.088, 0.145]} />
          <meshStandardMaterial color="#fef08a" roughness={0.55} />
        </mesh>
        <mesh position={[0.060, 0.018, 0.015]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.036, 0.036, 0.005, 16]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.52} />
        </mesh>

        {/* Protruding Bargain Loot Tops (Tumbler, Snack Pouch, Lid Rim) */}
        <mesh position={[-0.01, 0.125, -0.048]} castShadow>
          <cylinderGeometry args={[0.030, 0.026, 0.075, 14]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.36} />
        </mesh>
        <mesh position={[0.012, 0.128, 0.045]} rotation={[0.14, 0.2, -0.1]} castShadow>
          <boxGeometry args={[0.042, 0.072, 0.058]} />
          <meshStandardMaterial color="#facc15" roughness={0.58} />
        </mesh>
        <mesh position={[-0.018, 0.120, 0.002]} rotation={[0.08, 0, 0.22]} castShadow>
          <cylinderGeometry args={[0.046, 0.046, 0.014, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.55} roughness={0.32} />
        </mesh>
      </group>
    </group>
  );
};

/** Authentic Indonesian minimarket storefront & bright midday terrace set (12:30) for Episode 7. */
export const MinimarketEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#f4f6f8", "minimarket_wall"), []);
  const signTex = useMemo(() => getMinimarketSignTexture(), []);
  const bannerTex = useMemo(() => getPromoBannerTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.48, metalness: 0.45 }),
    []
  );
  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#a47143", roughness: 0.72 }),
    []
  );

  return (
    <group>
      {/* Surrounding Warm Asphalt Village Street & Green Verge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshStandardMaterial color="#679b42" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.85]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#57606f" roughness={0.90} />
      </mesh>

      {/* Flush Light-Gray Terrazzo Minimarket Forecourt (top strictly y = 0!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.2, 0.04, 3.2]} />
        <meshStandardMaterial color="#dbd8d0" roughness={0.82} />
      </mesh>
      {/* Red-White Forecourt Parking Curb */}
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#dc2626" : "#f8fafc"} roughness={0.82} />
        </mesh>
      ))}

      {/* Storefront Building (z = -2.28) */}
      <group position={[0, 0, -2.28]}>
        <mesh position={[0, 1.48, 0]} receiveShadow>
          <boxGeometry args={[6.8, 2.96, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        {/* Lower Ceramic Wainscoting */}
        <mesh position={[0, 0.42, 0.15]} receiveShadow>
          <boxGeometry args={[6.76, 0.84, 0.04]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.68} />
        </mesh>

        {/* Glass Entrance Double Door (Left-Center) */}
        <group position={[-1.08, 1.06, 0.16]}>
          <mesh>
            <boxGeometry args={[1.38, 2.08, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} />
          </mesh>
          {[-0.31, 0.31].map((dx, idx) => (
            <group key={idx} position={[dx, 0, 0.022]}>
              <mesh>
                <planeGeometry args={[0.56, 1.92]} />
                <meshStandardMaterial color="#cde9fc" roughness={0.18} metalness={0.15} />
              </mesh>
              <mesh position={[idx === 0 ? 0.20 : -0.20, -0.04, 0.020]}>
                <cylinderGeometry args={[0.015, 0.015, 0.42, 8]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.25} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Large Glass Display Window with Colorful Interior Snack Shelves (Center-Right) */}
        <group position={[0.78, 1.26, 0.16]}>
          <mesh>
            <boxGeometry args={[1.98, 1.38, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.82, 1.22]} />
            <meshStandardMaterial color="#e6f4fd" roughness={0.22} metalness={0.12} />
          </mesh>
          {/* Two Crisp White Horizontal Shelf Bars */}
          <mesh position={[0, 0.06, 0.028]}>
            <boxGeometry args={[1.76, 0.035, 0.015]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.40, 0.028]}>
            <boxGeometry args={[1.76, 0.035, 0.015]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
          {/* Interior Snack Boxes Visible Through Window */}
          {[
            [-0.55, 0.24, "#ef4444"],
            [-0.22, 0.24, "#f59e0b"],
            [0.12, 0.24, "#22c55e"],
            [0.48, 0.24, "#3b82f6"],
            [-0.45, -0.24, "#ec4899"],
            [0.02, -0.24, "#eab308"],
            [0.46, -0.24, "#ef4444"],
          ].map(([sx, sy, col], idx) => (
            <mesh key={idx} position={[sx as number, sy as number, 0.034]}>
              <boxGeometry args={[0.24, 0.28, 0.02]} />
              <meshStandardMaterial color={col as string} roughness={0.62} />
            </mesh>
          ))}
        </group>

        {/* Classic Indonesian Minimarket Tricolor Canopy Awning */}
        <group position={[0, 2.52, 0.56]} rotation={[0.18, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[6.4, 0.14, 1.05]} />
            <meshStandardMaterial color="#1d4ed8" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.01, 0.52]}>
            <boxGeometry args={[6.42, 0.12, 0.05]} />
            <meshStandardMaterial color="#dc2626" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.07, 0.52]}>
            <boxGeometry args={[6.42, 0.08, 0.05]} />
            <meshStandardMaterial color="#eab308" roughness={0.62} />
          </mesh>
        </group>

        {/* Right-Shifted Store Fascia Signboard (x = +0.34, y = 2.08 — 100% clear of top-left logo!) */}
        <mesh position={[0.34, 2.08, 0.24]} castShadow>
          <boxGeometry args={[1.04, 0.38, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* Steel-and-Wood Minimarket Terrace Bench (bench top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={benchWoodMat} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
        </mesh>
        {[
          [-0.68, -0.20],
          [0.68, -0.20],
          [-0.68, 0.20],
          [0.68, 0.20],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={steelMat} castShadow>
            <boxGeometry args={[0.07, 0.40, 0.07]} />
          </mesh>
        ))}
        {/* Steel Backrest Slats */}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.10, 0.045]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={steelMat} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Eye-Catching Red & Yellow A-Frame Promo Standee ("DISKON 50% • BELI 2 GRATIS 1") */}
      <group position={[1.12, 0, -1.08]} rotation={[0, -0.28, 0]}>
        <mesh position={[0, 0.58, -0.14]} rotation={[0.16, 0, 0]} castShadow>
          <boxGeometry args={[0.62, 1.12, 0.04]} />
          <meshStandardMaterial color="#991b1b" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.58, 0.08]} rotation={[-0.14, 0, 0]} castShadow>
          <boxGeometry args={[0.62, 1.12, 0.04]} />
          <meshStandardMaterial map={bannerTex} roughness={0.52} />
        </mesh>
      </group>

      {/* Outdoor Dual Red-Yellow Minimarket Trash Bin & Potted Shrub */}
      <group position={[-1.78, 0, -1.25]}>
        <mesh position={[0, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.14, 0.68, 12]} />
          <meshStandardMaterial color="#dc2626" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.70, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.17, 0.10, 12]} />
          <meshStandardMaterial color="#eab308" roughness={0.50} />
        </mesh>
      </group>

      {/* Side Village Houses & Palms placed strictly far outside close-up head silhouettes */}
      <group position={[4.8, 0, -4.4]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.8, 2.2, 2.6]} />
          <meshStandardMaterial color="#eadbc3" roughness={0.88} />
        </mesh>
        <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[2.3, 1.1, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.86} />
        </mesh>
      </group>
      {[
        [-10.8, 0, -11.0],
        [10.5, 0, -11.4],
      ].map(([px, py, pz], idx) => (
        <group
          key={idx}
          position={[px, py, pz]}
          rotation={[0, idx * 1.1, Math.sin(frame * 0.04 + idx) * 0.03]}
        >
          <mesh position={[0, 2.4, 0]}>
            <cylinderGeometry args={[0.10, 0.16, 4.8, 10]} />
            <meshStandardMaterial color="#6e4b30" roughness={0.9} />
          </mesh>
          {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
            <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, -0.18]} scale={[1.1, 0.2, 0.7]}>
                <sphereGeometry args={[0.48, 8, 6]} />
                <meshStandardMaterial color="#497512" roughness={0.78} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};
