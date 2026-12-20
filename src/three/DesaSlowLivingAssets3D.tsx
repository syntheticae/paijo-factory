import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getBambooTexture,
  getDesaMiddaySkyTexture,
  getDesaWelcomeSignTexture,
  getDirtRoadTexture,
  getKolamMancingSignTexture,
  getSlowLivingPosterTexture,
  getTerracottaTileTexture,
} from "./paijoTextures";
import {
  CitySuvCar3D,
  FishBucketProp3D,
  FishingRodProp3D,
  WargaFiguran3D,
} from "./VillageWorldExtras3D";

/**
 * Sunny Indonesian midday (11:45) lighting rig for Ep 58 Wisata "Slow Living".
 */
export const MiddayDesaSunRig3D: React.FC = () => {
  const skyTex = useMemo(() => getDesaMiddaySkyTexture(), []);
  return (
    <group>
      <color attach="background" args={["#7dd3fc"]} />
      <fog attach="fog" args={["#d8f3ff", 18, 48]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 18]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <ambientLight intensity={0.44} color="#fffbeb" />
      <hemisphereLight args={["#e0f2fe", "#4d7c0f", 0.96]} />
      <directionalLight
        position={[3.8, 7.6, 4.6]}
        intensity={3.0}
        color="#fffbeb"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.00035}
        shadow-normalBias={0.018}
      />
      <directionalLight position={[-4.5, 4.2, 2.8]} intensity={0.95} color="#bae6fd" />
    </group>
  );
};

/** Shared tropical tree cluster for lush sawah backdrop continuity across all 3 locations. */
const TropicalTree: React.FC<{
  position: [number, number, number];
  scale?: number;
  tint?: string;
}> = ({ position, scale = 1, tint = "#15803d" }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.85, 0]} castShadow>
      <cylinderGeometry args={[0.10, 0.16, 1.7, 8]} />
      <meshStandardMaterial color="#78350f" roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.0, 0]} scale={[1.15, 0.88, 1.05]} castShadow>
      <sphereGeometry args={[0.85, 12, 10]} />
      <meshStandardMaterial color={tint} roughness={0.86} />
    </mesh>
    <mesh position={[0.48, 1.72, 0.18]} scale={[0.9, 0.72, 0.85]} castShadow>
      <sphereGeometry args={[0.58, 10, 8]} />
      <meshStandardMaterial color="#16a34a" roughness={0.88} />
    </mesh>
    <mesh position={[-0.45, 1.78, -0.14]} scale={[0.85, 0.75, 0.85]} castShadow>
      <sphereGeometry args={[0.52, 10, 8]} />
      <meshStandardMaterial color="#22c55e" roughness={0.88} />
    </mesh>
  </group>
);

/** Shared stepped green Indonesian rice paddies receding into the horizon. */
const SteppedSawahBackdrop: React.FC<{ zStart?: number; baseY?: number }> = ({
  zStart = -4.2,
  baseY = -0.18,
}) => {
  const clusters = useMemo(() => {
    const out: Array<[number, number, number, string]> = [];
    for (let row = 0; row < 4; row++) {
      const z = zStart - row * 2.1;
      const y = baseY - row * 0.08;
      for (let i = -5; i <= 5; i++) {
        out.push([
          i * 1.15 + (row % 2 === 0 ? 0.25 : -0.25),
          y,
          z,
          (i + row) % 2 === 0 ? "#4d9e32" : "#65b33d",
        ]);
      }
    }
    return out;
  }, [zStart, baseY]);

  return (
    <group>
      {/* Expansive green rice-valley floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, baseY - 0.26, zStart - 8]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#3f7c2d" roughness={0.94} />
      </mesh>
      {[0, 1, 2, 3].map((idx) => (
        <group key={idx}>
          <mesh position={[0, baseY - idx * 0.08, zStart - idx * 2.1]} receiveShadow>
            <boxGeometry args={[28, 0.06, 1.9]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#5ca6b8" : "#559cae"} roughness={0.25} metalness={0.08} />
          </mesh>
          <mesh position={[0, baseY - idx * 0.08 + 0.05, zStart - idx * 2.1 - 0.98]} receiveShadow>
            <boxGeometry args={[28, 0.1, 0.28]} />
            <meshStandardMaterial color="#65a30d" roughness={0.92} />
          </mesh>
        </group>
      ))}
      {clusters.map(([x, y, z, col], idx) => (
        <group key={idx} position={[x, y + 0.06, z]}>
          <mesh scale={[1.8, 0.46, 1.2]}>
            <sphereGeometry args={[0.24, 8, 6]} />
            <meshStandardMaterial color={col} roughness={0.9} />
          </mesh>
          <mesh position={[0.38, -0.02, 0.18]} scale={[1.4, 0.42, 1.1]}>
            <sphereGeometry args={[0.2, 7, 5]} />
            <meshStandardMaterial color={col} roughness={0.9} />
          </mesh>
        </group>
      ))}
      {/* Distant low green hills framing horizon */}
      {[
        [-8, -0.6, -20, 9, 3.6, 5, "#4d8b5b"],
        [1, -0.5, -22, 12, 4.4, 6, "#3f7b4f"],
        [10, -0.6, -19, 8.5, 3.4, 5, "#559464"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Location 1: Jalan Sawah & Parked City SUV ("B 510W LV") with welcome signboard and walking/standing figuran.
 * Ground top strictly y = 0; roadside wooden bench top strictly y = 0.446.
 */
export const JalanDesaMobilEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getDesaWelcomeSignTexture(), []);
  const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7c4a26", roughness: 0.84 }), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#52321b", roughness: 0.86 }), []);

  // Petani walks leisurely across the left-center rear berm (unobstructed in s0 & s2)
  const petaniX = -1.65 + ((frame * 0.0022) % 2.4);

  return (
    <group>
      {/* Main village road strip (top strictly y = 0) */}
      <mesh position={[0, -0.02, 0.25]} receiveShadow>
        <boxGeometry args={[18, 0.04, 4.6]} />
        <meshStandardMaterial color="#6b7280" roughness={0.9} />
      </mesh>
      {/* Warm sandy shoulder edging between road and sawah */}
      <mesh position={[0, -0.024, -2.55]} receiveShadow>
        <boxGeometry args={[18, 0.048, 1.3]} />
        <meshStandardMaterial map={dirtTex} roughness={0.92} />
      </mesh>
      {/* Subtle asphalt dashed village lane mark */}
      {[-3.2, -1.6, 0, 1.6, 3.2].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.76, 0.08]} />
          <meshBasicMaterial color="#e5e7eb" transparent opacity={0.62} />
        </mesh>
      ))}
      {/* Green grass berm strip behind sandy shoulder */}
      <mesh position={[0, -0.02, -3.5]} receiveShadow>
        <boxGeometry args={[20, 0.08, 1.1]} />
        <meshStandardMaterial color="#65a30d" roughness={0.9} />
      </mesh>

      {/* Stepped Sawah Valley Backdrop */}
      <SteppedSawahBackdrop zStart={-5.2} baseY={-0.18} />

      {/* Lush trees framing the valley edges */}
      <TropicalTree position={[-4.2, -0.08, -5.0]} scale={1.15} tint="#15803d" />
      <TropicalTree position={[4.1, -0.10, -5.4]} scale={1.2} tint="#166534" />
      <TropicalTree position={[-2.1, -0.16, -7.8]} scale={1.0} tint="#15803d" />
      <TropicalTree position={[2.6, -0.18, -8.5]} scale={1.08} tint="#16a34a" />

      {/* Roadside Bamboo/Wooden Bench (top strictly y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={woodMat} castShadow receiveShadow>
          <boxGeometry args={[1.64, 0.06, 0.54]} />
        </mesh>
        {[
          [-0.68, -0.2],
          [0.68, -0.2],
          [-0.68, 0.2],
          [0.68, 0.2],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={darkWoodMat} castShadow>
            <boxGeometry args={[0.08, 0.4, 0.08]} />
          </mesh>
        ))}
      </group>

      {/* Welcome Cantilever Signboard ("DESA HIJAU • JALAN SAWAH / WISATA KAMPUNG ASLI") */}
      <group position={[0.06, 0, -2.35]}>
        <mesh position={[-0.98, 1.24, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.11, 2.48, 0.11]} />
        </mesh>
        <mesh position={[0.08, 2.38, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[2.16, 0.09, 0.09]} />
        </mesh>
        <mesh position={[0.16, 2.02, 0.04]} castShadow>
          <boxGeometry args={[1.48, 0.72, 0.05]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* Parked Pearl-White City SUV ("B 510W LV" + "WISATA SLOW LIVING") fully framed */}
      <CitySuvCar3D frame={frame} position={[0.98, 0, -3.52]} rotationY={-0.86} scale={0.76} />

      {/* Background Non-Speaking Figuran: Petani Caping strolling + Warga Ibu fully framed */}
      <WargaFiguran3D
        frame={frame}
        position={[petaniX, 0.02, -3.92]}
        rotationY={Math.PI * 0.42}
        variant="petani_caping"
        walkPhase={frame * 0.16}
        scale={0.88}
      />
      <WargaFiguran3D
        frame={frame}
        position={[-1.08, 0, -2.02]}
        rotationY={0.48}
        variant="warga_ibu"
        headTurn={0.18}
        scale={0.94}
      />
    </group>
  );
};

/**
 * Location 2: Tepi Kali & Spot Mancing ("KOLAM SANTAI DESA").
 * Timber deck top strictly y = 0; fishing bench top strictly y = 0.446.
 */
export const SpotMancingKaliEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const signTex = useMemo(() => getKolamMancingSignTexture(), []);
  const timberDarkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5c3c24", roughness: 0.84 }), []);
  const deckWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8c613b", roughness: 0.8 }), []);

  return (
    <group>
      {/* Shimmering Turquoise River/Pond Water (y = -0.22 — lush & clearly visible behind deck!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.22, -3.5]} receiveShadow>
        <planeGeometry args={[42, 34]} />
        <meshPhysicalMaterial
          color="#0891b2"
          roughness={0.16}
          metalness={0.14}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* Animated Specular Water Ripples across visible pond band */}
      {[-2.4, -1.0, 0.15, 1.3, 2.5].map((rx, idx) => {
        const flowZ = -1.2 - ((frame * 0.032 + idx * 1.05) % 4.0);
        return (
          <mesh
            key={idx}
            position={[rx + Math.sin(frame * 0.045 + idx) * 0.14, -0.205, flowZ]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.82, 0.1]} />
            <meshBasicMaterial color="#cffafe" transparent opacity={0.56} />
          </mesh>
        );
      })}

      {/* Floating Lotus Pads & Pink Blossoms across visible pond */}
      {[
        [-0.78, -1.75, 0.24, true],
        [0.42, -1.55, 0.22, true],
        [1.15, -2.15, 0.20, false],
        [-1.35, -2.85, 0.26, true],
        [0.05, -2.95, 0.22, false],
      ].map(([lx, lz, r, hasFlower], idx) => (
        <group key={idx} position={[lx as number, -0.202, lz as number]}>
          <mesh rotation={[-Math.PI / 2, 0, idx * 0.7]}>
            <circleGeometry args={[r as number, 16, 0.25, Math.PI * 1.85]} />
            <meshStandardMaterial color="#16a34a" roughness={0.62} />
          </mesh>
          {hasFlower && (
            <mesh position={[0, 0.032, 0]}>
              <sphereGeometry args={[0.058, 8, 6]} />
              <meshStandardMaterial color="#f472b6" roughness={0.48} />
            </mesh>
          )}
        </group>
      ))}

      {/* Far grassy riverbank pushed further back so wide shimmering river fills mid-ground */}
      <mesh position={[0, -0.18, -5.8]} receiveShadow>
        <boxGeometry args={[28, 0.34, 1.8]} />
        <meshStandardMaterial color="#65a30d" roughness={0.92} />
      </mesh>
      <SteppedSawahBackdrop zStart={-7.8} baseY={-0.14} />
      <TropicalTree position={[-3.8, -0.04, -6.6]} scale={1.12} tint="#15803d" />
      <TropicalTree position={[3.9, -0.08, -6.8]} scale={1.18} tint="#166534" />

      {/* Main Wooden Fishing Deck (compact depth so water gleams right behind bench!) */}
      <group>
        <mesh position={[0, -0.04, 0.22]} material={timberDarkMat} receiveShadow>
          <boxGeometry args={[4.0, 0.08, 2.38]} />
        </mesh>
        {Array.from({ length: 10 }).map((_, idx) => (
          <mesh key={idx} position={[-1.8 + idx * 0.4, -0.015, 0.22]} material={deckWoodMat} receiveShadow>
            <boxGeometry args={[0.36, 0.03, 2.32]} />
          </mesh>
        ))}
        {/* Deck timber support pilings into water */}
        {[-1.75, -0.58, 0.58, 1.75].map((px, idx) => (
          <mesh key={idx} position={[px, -0.18, -0.92]} material={timberDarkMat} castShadow>
            <cylinderGeometry args={[0.075, 0.085, 0.38, 8]} />
          </mesh>
        ))}
      </group>

      {/* Deck Fishing Bench (top strictly y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={deckWoodMat} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.54]} />
        </mesh>
        {[
          [-0.68, -0.19],
          [0.68, -0.19],
          [-0.68, 0.19],
          [0.68, 0.19],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.2, lz]} material={timberDarkMat} castShadow>
            <boxGeometry args={[0.08, 0.4, 0.08]} />
          </mesh>
        ))}
      </group>

      {/* Spot Mancing Signboard ("KOLAM SANTAI DESA") framed clearly in upper-right sky */}
      <group position={[-0.22, 0, -1.92]}>
        <mesh position={[0.66, 1.15, 0]} material={timberDarkMat} castShadow>
          <boxGeometry args={[0.085, 2.3, 0.085]} />
        </mesh>
        <mesh position={[0.12, 2.22, 0]} material={timberDarkMat} castShadow>
          <boxGeometry args={[1.18, 0.075, 0.075]} />
        </mesh>
        <mesh position={[0.02, 1.92, 0.04]} castShadow>
          <boxGeometry args={[1.08, 0.52, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* Paijo's Foreground Teal Fish Bucket right beside him */}
      <FishBucketProp3D frame={frame} position={[0.08, 0, -0.22]} rotationY={-0.35} />

      {/* Left Mini Jetty + Non-Speaking Figuran: Pemancing Bapak + Bucket */}
      <group position={[-1.34, -0.02, -1.68]}>
        <mesh position={[0, -0.04, 0]} material={timberDarkMat} receiveShadow>
          <boxGeometry args={[1.25, 0.08, 1.0]} />
        </mesh>
        <mesh position={[0, 0.416, -0.14]} material={deckWoodMat} castShadow>
          <boxGeometry args={[0.68, 0.06, 0.42]} />
        </mesh>
        <WargaFiguran3D
          frame={frame}
          position={[-0.08, 0, -0.05]}
          rotationY={0.48}
          variant="pemancing_bapak"
          sit
          holdingRod
          scale={0.92}
        />
        <FishBucketProp3D frame={frame} position={[0.36, 0, 0.14]} scale={0.9} />
      </group>

      {/* Right Mini Jetty + Non-Speaking Figuran: Pemancing Pemuda + Bucket */}
      <group position={[0.98, -0.04, -2.55]}>
        <mesh position={[0, -0.04, 0]} material={timberDarkMat} receiveShadow>
          <boxGeometry args={[1.18, 0.08, 0.94]} />
        </mesh>
        <mesh position={[0, 0.416, -0.12]} material={deckWoodMat} castShadow>
          <boxGeometry args={[0.62, 0.06, 0.4]} />
        </mesh>
        <WargaFiguran3D
          frame={frame}
          position={[0.04, 0, -0.02]}
          rotationY={-0.55}
          variant="pemancing_pemuda"
          sit
          holdingRod
          scale={0.9}
        />
        <FishBucketProp3D frame={frame} position={[-0.34, 0, 0.16]} scale={0.88} />
      </group>
    </group>
  );
};

/**
 * Location 3: Open-Sided Bamboo Saung Sawah Finale with poster, foreground bucket/rod,
 * parked City SUV, and background figuran across the sunny midday sawah.
 * Ground top strictly y = 0; saung bench top strictly y = 0.446.
 */
export const SaungSawahFinaleEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const bambooTex = useMemo(() => getBambooTexture(), []);
  const signTex = useMemo(() => getDesaWelcomeSignTexture(), []);
  const posterTex = useMemo(() => getSlowLivingPosterTexture(), []);
  const roofTex = useMemo(() => {
    const t = getTerracottaTileTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 2);
    return t;
  }, []);

  const bambooMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: bambooTex, color: "#cfa158", roughness: 0.72 }),
    [bambooTex]
  );
  const darkWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5c3b20", roughness: 0.84 }),
    []
  );

  return (
    <group>
      {/* Flat sunny village terrace ground around saung (top strictly y = 0) */}
      <mesh position={[0, -0.02, 0.2]} receiveShadow>
        <boxGeometry args={[9.6, 0.04, 4.2]} />
        <meshStandardMaterial map={dirtTex} roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.024, -2.0]} receiveShadow>
        <boxGeometry args={[14, 0.048, 1.2]} />
        <meshStandardMaterial color="#65a30d" roughness={0.92} />
      </mesh>

      {/* Stepped Sawah Valley + Horizon */}
      <SteppedSawahBackdrop zStart={-4.6} baseY={-0.16} />
      <TropicalTree position={[-4.0, -0.08, -4.8]} scale={1.18} tint="#15803d" />
      <TropicalTree position={[4.2, -0.08, -5.2]} scale={1.14} tint="#166534" />

      {/* Open-Sided Bamboo Saung Gazebo (wide corner posts clear of camera rays!) */}
      <group position={[-0.18, 0, -0.62]}>
        {/* Bench Seat Platform — TOP STRICTLY y = 0.446! */}
        <mesh position={[0, 0.416, 0]} material={bambooMat} castShadow receiveShadow>
          <boxGeometry args={[1.82, 0.06, 0.62]} />
        </mesh>
        {[
          [-0.78, -0.22],
          [0.78, -0.22],
          [-0.78, 0.22],
          [0.78, 0.22],
        ].map(([sx, sz], idx) => (
          <mesh key={idx} position={[sx, 0.2, sz]} material={darkWoodMat} castShadow>
            <cylinderGeometry args={[0.036, 0.04, 0.4, 8]} />
          </mesh>
        ))}
        {/* Low back rail */}
        <mesh position={[0, 0.72, -0.26]} material={bambooMat} castShadow>
          <boxGeometry args={[1.76, 0.075, 0.05]} />
        </mesh>
        {/* 4 Wide Corner Posts */}
        {[
          [-1.26, 0.44],
          [1.28, 0.44],
          [-1.26, -0.58],
          [1.28, -0.58],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 1.43, pz]} material={bambooMat} castShadow>
            <cylinderGeometry args={[0.046, 0.054, 2.86, 10]} />
          </mesh>
        ))}
        {/* Pitched Terracotta/Bamboo Roof */}
        <group position={[0.02, 2.94, -0.06]}>
          <mesh position={[0, 0.22, -0.38]} rotation={[-0.36, 0, 0]} castShadow>
            <boxGeometry args={[3.12, 0.08, 1.15]} />
            <meshStandardMaterial map={roofTex} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.22, 0.38]} rotation={[0.36, 0, 0]} castShadow>
            <boxGeometry args={[3.12, 0.08, 1.15]} />
            <meshStandardMaterial map={roofTex} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.42, 0]} material={darkWoodMat}>
            <boxGeometry args={[3.16, 0.1, 0.12]} />
          </mesh>
        </group>
        {/* Overhead Saung Signboard raised clear of s5 logo & framed right of logo in s6 */}
        <mesh position={[0.32, 2.52, 0.48]} castShadow>
          <boxGeometry args={[1.22, 0.50, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* Freestanding Bamboo Poster Frame raised above Paijo's peci ("TARIF SLOW LIVING KOTA") */}
      <group position={[-0.78, 0, -2.02]} rotation={[0, 0.18, 0]}>
        <mesh position={[-0.48, 1.14, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.07, 2.28, 0.07]} />
        </mesh>
        <mesh position={[0.48, 1.14, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.07, 2.28, 0.07]} />
        </mesh>
        <mesh position={[0, 1.84, 0.04]} castShadow>
          <boxGeometry args={[1.14, 0.72, 0.04]} />
          <meshStandardMaterial map={posterTex} roughness={0.58} />
        </mesh>
      </group>

      {/* Foreground Teal Fish Bucket + Leaning Bamboo Rod angled away from Paijo's peci */}
      <FishBucketProp3D frame={frame} position={[-0.86, 0, 0.14]} rotationY={0.3} />
      <group position={[-0.96, 0.04, -0.02]} rotation={[-1.18, -0.24, 0.34]}>
        <FishingRodProp3D frame={frame} withLine={false} scale={0.76} />
      </group>

      {/* Scenic Background Continuity: SUV + Petani + Pemancing clearly visible inside frame */}
      <CitySuvCar3D frame={frame} position={[1.76, -0.02, -4.45]} rotationY={-0.88} scale={0.74} />
      <WargaFiguran3D
        frame={frame}
        position={[-1.78, -0.08, -3.55]}
        rotationY={0.78}
        variant="petani_caping"
        walkPhase={frame * 0.14}
        scale={0.86}
      />
      <group position={[0.96, -0.06, -2.55]}>
        <mesh position={[0, 0.416, -0.1]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.62, 0.06, 0.38]} />
        </mesh>
        <WargaFiguran3D
          frame={frame}
          position={[0, 0, 0]}
          rotationY={-0.62}
          variant="pemancing_bapak"
          sit
          holdingRod
          scale={0.88}
        />
      </group>
    </group>
  );
};
