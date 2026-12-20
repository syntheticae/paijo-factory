import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getAlunAlunSignTexture,
  getDirtRoadTexture,
  getGerobakTehPociSignTexture,
  getGoldenAfternoonSkyTexture,
  getKedaiMatchaSignTexture,
  getMatchaPosterTexture,
  getTerracottaTileTexture,
} from "./paijoTextures";
import {
  GerobakTehPoci3D,
  VillageScooter3D,
  WargaFiguran3D,
} from "./VillageWorldExtras3D";

/**
 * Warm golden late-afternoon (16:15) Indonesian lighting rig for Ep 59 Matcha Kalcer vs Teh Poci.
 */
export const GoldenAfternoonSunRig3D: React.FC = () => {
  const skyTex = useMemo(() => getGoldenAfternoonSkyTexture(), []);
  return (
    <group>
      <color attach="background" args={["#fed7aa"]} />
      <fog attach="fog" args={["#fde68a", 20, 52]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 18]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <ambientLight intensity={0.46} color="#fff7ed" />
      <hemisphereLight args={["#fed7aa", "#65a30d", 0.94]} />
      <directionalLight
        position={[4.4, 5.4, 4.2]}
        intensity={3.15}
        color="#fde68a"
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
      <directionalLight position={[-4.2, 4.0, 2.6]} intensity={0.85} color="#bae6fd" />
    </group>
  );
};

/** Shared lush tropical village tree grounded strictly on y = 0. */
const VillageTree: React.FC<{
  position: [number, number, number];
  scale?: number;
  tint?: string;
}> = ({ position, scale = 1, tint = "#15803d" }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.85, 0]} castShadow>
      <cylinderGeometry args={[0.1, 0.16, 1.7, 8]} />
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
      <meshStandardMaterial color="#4d912a" roughness={0.88} />
    </mesh>
  </group>
);

/** Reusable grounded terracotta village teapot ("teko poci") + gentle animated steam wisps. */
const TerracottaTeapotTableSet: React.FC<{
  frame: number;
  position: [number, number, number];
  includeSnacks?: boolean;
}> = ({ frame, position, includeSnacks = false }) => {
  const clayMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b45309", roughness: 0.56 }), []);
  const clayDarkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7c2d12", roughness: 0.62 }), []);

  return (
    <group position={position}>
      {/* Clay teapot body (bottom flush at y = 0) */}
      <mesh position={[0, 0.085, 0]} scale={[1.05, 0.9, 1.05]} material={clayMat} castShadow>
        <sphereGeometry args={[0.09, 14, 10]} />
      </mesh>
      <mesh position={[0, 0.16, 0]} material={clayDarkMat} castShadow>
        <cylinderGeometry args={[0.044, 0.056, 0.025, 12]} />
      </mesh>
      <mesh position={[0, 0.182, 0]} material={clayDarkMat}>
        <sphereGeometry args={[0.016, 8, 6]} />
      </mesh>
      {/* Spout */}
      <mesh position={[0.09, 0.11, 0]} rotation={[0, 0, -0.95]} material={clayMat} castShadow>
        <cylinderGeometry args={[0.012, 0.022, 0.095, 8]} />
      </mesh>
      {/* Curved handle */}
      <mesh position={[-0.088, 0.095, 0]} rotation={[0, 0, Math.PI / 2]} material={clayDarkMat}>
        <torusGeometry args={[0.042, 0.009, 6, 12, Math.PI]} />
      </mesh>
      {/* 2 gentle animated steam puffs */}
      {[0, 1].map((si) => {
        const p = ((frame * 0.025 + si * 0.5) % 1);
        return (
          <mesh
            key={si}
            position={[0.125 + Math.sin(frame * 0.08 + si) * 0.015, 0.17 + p * 0.18, 0]}
            scale={0.7 + p * 0.8}
          >
            <sphereGeometry args={[0.018, 7, 6]} />
            <meshBasicMaterial color="#fffbeb" transparent opacity={(1 - p) * 0.45} />
          </mesh>
        );
      })}
      {/* 2 terracotta cups */}
      {[-0.14, 0.14].map((cx, idx) => (
        <mesh key={idx} position={[cx, 0.036, 0.09]} material={clayMat} castShadow>
          <cylinderGeometry args={[0.032, 0.026, 0.072, 10]} />
        </mesh>
      ))}
      {/* Optional plate of golden fried snacks ("pisang goreng") */}
      {includeSnacks && (
        <group position={[-0.02, 0, -0.14]}>
          <mesh position={[0, 0.012, 0]} receiveShadow>
            <cylinderGeometry args={[0.105, 0.085, 0.024, 14]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
          {[
            [-0.035, 0.032, 0.01, 0.2],
            [0.032, 0.032, 0.015, -0.25],
            [0, 0.052, -0.012, 0.08],
          ].map(([fx, fy, fz, rz], idx) => (
            <mesh key={idx} position={[fx, fy, fz]} rotation={[0, idx * 0.9, rz]} castShadow>
              <boxGeometry args={[0.085, 0.024, 0.04]} />
              <meshStandardMaterial color="#d97706" roughness={0.72} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/** Warm wooden kampung lamp post grounded strictly on y = 0. */
const KampungLampPost: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.12, 0.15, 0.16, 8]} />
      <meshStandardMaterial color="#57534e" roughness={0.9} />
    </mesh>
    <mesh position={[0, 1.32, 0]} castShadow>
      <cylinderGeometry args={[0.042, 0.058, 2.5, 8]} />
      <meshStandardMaterial color="#451a03" roughness={0.84} />
    </mesh>
    <mesh position={[0, 2.6, 0]}>
      <sphereGeometry args={[0.14, 12, 10]} />
      <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.25} roughness={0.22} />
    </mesh>
    <mesh position={[0, 2.75, 0]} castShadow>
      <coneGeometry args={[0.22, 0.11, 8]} />
      <meshStandardMaterial color="#292524" roughness={0.72} />
    </mesh>
  </group>
);

/** Reusable 4-legged wooden bench strictly flush on y = 0 with seat top at y = 0.446. */
const WoodenBench3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  depth?: number;
  seatColor?: string;
  legColor?: string;
}> = ({
  position,
  rotationY = 0,
  width = 1.64,
  depth = 0.54,
  seatColor = "#7c4a26",
  legColor = "#52321b",
}) => {
  const lx = width / 2 - 0.14;
  const lz = depth / 2 - 0.07;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.06, depth]} />
        <meshStandardMaterial color={seatColor} roughness={0.82} />
      </mesh>
      {[
        [-lx, -lz],
        [lx, -lz],
        [-lx, lz],
        [lx, lz],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.2, z]} castShadow>
          <boxGeometry args={[0.08, 0.4, 0.08]} />
          <meshStandardMaterial color={legColor} roughness={0.86} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Location 1: Jalan Kafe Matcha ("KEDAI HIJAU KALCER") — 100% solid paved road, stone curb,
 * brick sidewalk, pop-up city matcha kiosk, parked VillageScooter3D ("B 470H MC"), and 2 figuran.
 * Ground top strictly y = 0; roadside bench seat top strictly y = 0.446.
 */
export const JalanKafeMatchaEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getKedaiMatchaSignTexture(), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#451a03", roughness: 0.86 }), []);

  return (
    <group>
      {/* Distant golden horizon hills & ground base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -10]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#4e8120" roughness={0.95} />
      </mesh>
      {[
        [-9, -0.5, -20, 10, 3.8, 5, "#4d7c49"],
        [2, -0.4, -22, 13, 4.5, 6, "#3f6e40"],
        [11, -0.5, -19, 9, 3.5, 5, "#5c8c50"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Main paved village asphalt boulevard (top strictly y = 0, z = +2.6..-1.85) */}
      <mesh position={[0, -0.02, 0.375]} receiveShadow>
        <boxGeometry args={[22, 0.04, 4.45]} />
        <meshStandardMaterial color="#6b7280" roughness={0.9} />
      </mesh>
      {[-3.2, -1.6, 0, 1.6, 3.2].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.76, 0.08]} />
          <meshBasicMaterial color="#f3f4f6" transparent opacity={0.62} />
        </mesh>
      ))}
      {/* Stone sidewalk curb */}
      <mesh position={[0, 0.015, -1.88]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.04, 0.14]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Warm interlocking brick/stone sidewalk (top strictly y = 0, z = -1.88..-6.50) */}
      <mesh position={[0, -0.024, -4.19]} receiveShadow>
        <boxGeometry args={[24, 0.048, 4.62]} />
        <meshStandardMaterial map={dirtTex} color="#d6cfc2" roughness={0.92} />
      </mesh>

      {/* Lush green hedge & tropical trees framing rear sidewalk */}
      <mesh position={[0, 0.42, -5.85]} castShadow receiveShadow>
        <boxGeometry args={[20, 0.84, 0.72]} />
        <meshStandardMaterial color="#3f7e24" roughness={0.92} />
      </mesh>
      <VillageTree position={[-4.0, 0, -6.2]} scale={1.18} tint="#15803d" />
      <VillageTree position={[4.1, 0, -6.0]} scale={1.2} tint="#166534" />
      <VillageTree position={[-1.4, 0, -7.8]} scale={1.06} tint="#4d912a" />

      {/* Stylish city pop-up kiosk ("KEDAI HIJAU KALCER") grounded flush on y = 0 */}
      <group position={[0.45, 0, -4.35]}>
        {/* Cream stucco base body */}
        <mesh position={[0, 1.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 2.64, 1.6]} />
          <meshStandardMaterial color="#fefce8" roughness={0.84} />
        </mesh>
        {/* Sage-green lower counter facade */}
        <mesh position={[0, 0.48, 0.82]} castShadow receiveShadow>
          <boxGeometry args={[3.86, 0.96, 0.08]} />
          <meshStandardMaterial color="#14532d" roughness={0.68} />
        </mesh>
        {/* Serving counter ledge */}
        <mesh position={[0, 0.98, 0.92]} castShadow>
          <boxGeometry args={[3.96, 0.08, 0.34]} />
          <meshStandardMaterial color="#d6b48a" roughness={0.64} />
        </mesh>
        {/* Serving window recess with warm espresso interior + wooden shelf */}
        <mesh position={[0, 1.56, 0.81]}>
          <boxGeometry args={[3.2, 1.02, 0.06]} />
          <meshStandardMaterial color="#2c241e" roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.48, 0.845]}>
          <boxGeometry args={[2.8, 0.05, 0.08]} />
          <meshStandardMaterial color="#b48454" roughness={0.7} />
        </mesh>
        {/* 3 bright green matcha cup silhouettes displayed on counter */}
        {[-0.85, 0, 0.85].map((cx, idx) => (
          <group key={idx} position={[cx, 1.02, 0.94]}>
            <mesh position={[0, 0.09, 0]} castShadow>
              <cylinderGeometry args={[0.062, 0.048, 0.18, 10]} />
              <meshStandardMaterial color="#84cc16" roughness={0.34} />
            </mesh>
            <mesh position={[0, 0.19, 0]}>
              <cylinderGeometry args={[0.066, 0.064, 0.035, 10]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.42} />
            </mesh>
          </group>
        ))}
        {/* Striped emerald-and-cream canvas awning */}
        {Array.from({ length: 8 }).map((_, idx) => (
          <mesh
            key={idx}
            position={[-1.75 + idx * 0.5, 2.38, 1.15]}
            rotation={[0.38, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.49, 0.06, 0.92]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#166534" : "#fefce8"} roughness={0.78} />
          </mesh>
        ))}
        {/* Two potted ficus plants flanking kiosk on y = 0 */}
        {[-2.25, 2.25].map((px, idx) => (
          <group key={idx} position={[px, 0, 0.65]}>
            <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.2, 0.15, 0.44, 10]} />
              <meshStandardMaterial color="#b45309" roughness={0.76} />
            </mesh>
            <mesh position={[0, 0.72, 0]} scale={[1.0, 1.15, 1.0]} castShadow>
              <sphereGeometry args={[0.28, 10, 8]} />
              <meshStandardMaterial color="#15803d" roughness={0.86} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Roadside 4-legged wooden bench (seat top strictly y = 0.446!) */}
      <WoodenBench3D position={[-0.18, 0, -0.62]} />

      {/* Welcome Cantilever Signboard ("KEDAI HIJAU KALCER") raised clear above Tole hair & logo */}
      <group position={[0.06, 0, -2.35]}>
        <mesh position={[-0.98, 1.42, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.11, 2.84, 0.11]} />
        </mesh>
        <mesh position={[0.08, 2.74, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[2.16, 0.09, 0.09]} />
        </mesh>
        <mesh position={[0.16, 2.38, 0.04]} castShadow>
          <boxGeometry args={[1.48, 0.72, 0.05]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* Parked Mint-Green Retro Scooter ("B 470H MC") squarely on paved shoulder + contact shadow */}
      <mesh position={[1.06, 0.004, -2.95]} rotation={[-Math.PI / 2, 0, -0.82]}>
        <planeGeometry args={[0.8, 1.75]} />
        <meshBasicMaterial color="#1c1917" transparent opacity={0.34} />
      </mesh>
      <VillageScooter3D position={[1.06, 0, -2.95]} rotationY={-0.82} scale={0.92} />

      {/* 2 Grounded Non-Speaking Figuran on solid brick sidewalk (clear of kiosk counter z=-3.43!) */}
      <WargaFiguran3D
        frame={frame}
        position={[-1.12, 0, -2.25]}
        rotationY={0.48}
        variant="warga_ibu"
        headTurn={0.18}
        scale={0.94}
      />
      <WargaFiguran3D
        frame={frame}
        position={[1.95, 0, -2.62]}
        rotationY={-0.55}
        variant="pemancing_pemuda"
        headTurn={-0.14}
        scale={0.92}
      />
    </group>
  );
};

/**
 * Location 2: Plaza Gerobak Teh Poci ("GEROBAK TEH POCI ASLI") — 100% solid warm brick plaza,
 * garden planter wall, kampung lamp posts, hero GerobakTehPoci3D, side-table teapot & snacks,
 * and 2 seated figuran on a real 4-legged bench. ZERO water hazards!
 */
export const GerobakTehPociEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getGerobakTehPociSignTexture(), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#451a03", roughness: 0.86 }), []);

  return (
    <group>
      {/* Distant golden hillside horizon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#4e8120" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.6, 5, "#4d7c49"],
        [1, -0.4, -22, 12, 4.4, 6, "#3f6e40"],
        [10, -0.5, -19, 9, 3.5, 5, "#5c8c50"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Continuous warm brick/earth village plaza (top strictly y = 0, z = +2.6..-5.8) */}
      <mesh position={[0, -0.025, -1.6]} receiveShadow>
        <boxGeometry args={[24, 0.05, 8.4]} />
        <meshStandardMaterial map={dirtTex} color="#cbb69d" roughness={0.92} />
      </mesh>

      {/* Low brick-and-stone garden planter wall at rear plaza + lush green shrubs */}
      <group position={[0, 0, -4.8]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[18, 0.56, 0.42]} />
          <meshStandardMaterial color="#9a3412" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.58, 0]} receiveShadow>
          <boxGeometry args={[18.2, 0.08, 0.5]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
        </mesh>
        {[-5.5, -3.5, -1.8, 0, 1.8, 3.5, 5.5].map((sx, idx) => (
          <mesh key={idx} position={[sx, 0.88, -0.45]} scale={[1.4, 0.72, 0.95]} castShadow>
            <sphereGeometry args={[0.48, 10, 8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#15803d" : "#4d912a"} roughness={0.9} />
          </mesh>
        ))}
      </group>
      <VillageTree position={[-4.2, 0, -5.8]} scale={1.15} tint="#15803d" />
      <VillageTree position={[4.2, 0, -5.6]} scale={1.18} tint="#166534" />

      {/* Warm Kampung Lamp Posts glowing softly clear of brand logo */}
      <KampungLampPost position={[-3.55, 0, -4.25]} />
      <KampungLampPost position={[2.95, 0, -4.25]} />

      {/* Main 4-legged wooden plaza bench for Paijo (seat top strictly y = 0.446!) */}
      <WoodenBench3D position={[-0.18, 0, -0.62]} width={1.66} seatColor="#8c613b" legColor="#5c3c24" />

      {/* Grounded Wooden Side-Table beside Paijo w/ steaming terracotta teapot & pisang goreng */}
      <group position={[0.2, 0, -0.14]}>
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.04, 0.42]} />
          <meshStandardMaterial color="#7c4a26" roughness={0.8} />
        </mesh>
        {[
          [-0.22, -0.15],
          [0.22, -0.15],
          [-0.22, 0.15],
          [0.22, 0.15],
        ].map(([tx, tz], idx) => (
          <mesh key={idx} position={[tx, 0.18, tz]} castShadow>
            <boxGeometry args={[0.05, 0.36, 0.05]} />
            <meshStandardMaterial color="#52321b" roughness={0.86} />
          </mesh>
        ))}
        <TerracottaTeapotTableSet frame={frame} position={[0, 0.4, 0.02]} includeSnacks />
      </group>

      {/* Hero Authentic Wooden Gerobak Teh Poci Cart (wheels & legs strictly on y = 0, framed cleanly in s1) */}
      <mesh position={[0.78, 0.004, -2.28]} rotation={[-Math.PI / 2, 0, -0.42]}>
        <planeGeometry args={[1.55, 0.96]} />
        <meshBasicMaterial color="#1c1917" transparent opacity={0.34} />
      </mesh>
      <GerobakTehPoci3D frame={frame} position={[0.78, 0, -2.28]} rotationY={-0.42} scale={0.86} />

      {/* Grounded Overhead Cantilever Signboard ("GEROBAK TEH POCI ASLI") in upper-right sky */}
      <group position={[-0.22, 0, -1.92]}>
        <mesh position={[0.66, 1.15, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.09, 2.3, 0.09]} />
        </mesh>
        <mesh position={[0.12, 2.22, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[1.18, 0.075, 0.075]} />
        </mesh>
        <mesh position={[0.02, 1.92, 0.04]} castShadow>
          <boxGeometry args={[1.08, 0.52, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* 2 Grounded Non-Speaking Figuran enjoying afternoon tea on a REAL 4-legged bench (clear of Paijo!) */}
      <group position={[-1.88, 0, -2.42]} rotation={[0, 0.36, 0]}>
        <WoodenBench3D position={[0, 0, -0.08]} width={1.36} depth={0.44} seatColor="#8c613b" legColor="#5c3c24" />
        <WargaFiguran3D
          frame={frame}
          position={[-0.34, 0, -0.02]}
          rotationY={0.14}
          variant="pemancing_bapak"
          sit
          holdingRod={false}
          scale={0.9}
        />
        <WargaFiguran3D
          frame={frame}
          position={[0.34, 0, -0.02]}
          rotationY={-0.16}
          variant="petani_caping"
          sit
          holdingRod={false}
          scale={0.9}
        />
      </group>
    </group>
  );
};

/**
 * Location 3: Alun-Alun Sore Kampung Finale — solid brick plaza, curbed park lawn, dry asphalt
 * lane behind, open timber gazebo ("KAMPUNG ASRI • SORE SANTAI"), freestanding tariff poster,
 * foreground stool w/ teapot, VillageScooter3D, GerobakTehPoci3D glow, and 2 grounded figuran.
 */
export const AlunAlunSoreFinaleEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getAlunAlunSignTexture(), []);
  const posterTex = useMemo(() => getMatchaPosterTexture(), []);
  const roofTex = useMemo(() => {
    const t = getTerracottaTileTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 2);
    return t;
  }, []);
  const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8b5a2b", roughness: 0.78 }), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4e3018", roughness: 0.86 }), []);

  return (
    <group>
      {/* Distant golden hillside horizon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#4e8120" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.8, 5, "#4d7c49"],
        [1, -0.4, -22, 12, 4.5, 6, "#3f6e40"],
        [10, -0.5, -19, 9, 3.5, 5, "#5c8c50"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Foreground warm brick-paved plaza (top strictly y = 0, z = +2.6..-2.15) */}
      <mesh position={[0, -0.02, 0.225]} receiveShadow>
        <boxGeometry args={[20, 0.04, 4.75]} />
        <meshStandardMaterial map={dirtTex} color="#cbb69d" roughness={0.92} />
      </mesh>
      {/* Front stone park curb */}
      <mesh position={[0, 0.014, -2.18]} castShadow receiveShadow>
        <boxGeometry args={[20, 0.036, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Lush green village park lawn (top strictly y = 0, z = -2.18..-3.55) */}
      <mesh position={[0, -0.024, -2.865]} receiveShadow>
        <boxGeometry args={[22, 0.048, 1.37]} />
        <meshStandardMaterial color="#5a8f22" roughness={0.92} />
      </mesh>
      {/* Rear stone park curb */}
      <mesh position={[0, 0.014, -3.58]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.036, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Dry rear asphalt village lane (top strictly y = 0, z = -3.58..-6.40) */}
      <mesh position={[0, -0.025, -4.99]} receiveShadow>
        <boxGeometry args={[24, 0.05, 2.82]} />
        <meshStandardMaterial color="#6b7280" roughness={0.9} />
      </mesh>
      {[-3.4, -1.6, 0.2, 2.0, 3.8].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, -4.95]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.7, 0.07]} />
          <meshBasicMaterial color="#e5e7eb" transparent opacity={0.5} />
        </mesh>
      ))}

      <VillageTree position={[-4.2, 0, -6.5]} scale={1.2} tint="#15803d" />
      <VillageTree position={[4.2, 0, -6.5]} scale={1.16} tint="#166534" />
      <KampungLampPost position={[3.15, 0, -3.35]} />

      {/* Open-Sided Timber Village Gazebo (wide corner posts clear of camera rays!) */}
      <group position={[-0.18, 0, -0.62]}>
        {/* Bench Seat Platform — TOP STRICTLY y = 0.446! */}
        <WoodenBench3D position={[0, 0, 0]} width={1.82} depth={0.62} seatColor="#9c6a3e" legColor="#4e3018" />
        {/* Low back rail */}
        <mesh position={[0, 0.72, -0.26]} material={woodMat} castShadow>
          <boxGeometry args={[1.76, 0.075, 0.05]} />
        </mesh>
        {/* 4 Wide Corner Posts */}
        {[
          [-1.26, 0.44],
          [1.28, 0.44],
          [-1.26, -0.58],
          [1.28, -0.58],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 1.43, pz]} material={woodMat} castShadow>
            <cylinderGeometry args={[0.048, 0.056, 2.86, 10]} />
          </mesh>
        ))}
        {/* Pitched Terracotta Roof + warm glowing string bulbs under front eave */}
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
        {[-0.95, -0.32, 0.32, 0.95].map((bx, idx) => (
          <mesh key={idx} position={[bx, 2.82, 0.46]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.2} />
          </mesh>
        ))}
        {/* Overhead Gazebo Signboard clear of s5 logo & framed right of logo in s6 */}
        <mesh position={[0.32, 2.52, 0.48]} castShadow>
          <boxGeometry args={[1.22, 0.5, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* Freestanding Poster Frame grounded on y = 0 ("TARIF TEH HIJAU KOTA") */}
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

      {/* Foreground 4-legged wooden stool beside Paijo w/ steaming terracotta teapot */}
      <group position={[-0.98, 0, 0.14]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.44, 0.04, 0.4]} />
          <meshStandardMaterial color="#7c4a26" roughness={0.8} />
        </mesh>
        {[
          [-0.16, -0.14],
          [0.16, -0.14],
          [-0.16, 0.14],
          [0.16, 0.14],
        ].map(([sx, sz], idx) => (
          <mesh key={idx} position={[sx, 0.16, sz]} castShadow>
            <boxGeometry args={[0.048, 0.32, 0.048]} />
            <meshStandardMaterial color="#52321b" roughness={0.86} />
          </mesh>
        ))}
        <TerracottaTeapotTableSet frame={frame} position={[0, 0.36, 0]} />
      </group>

      {/* Grounded Background Storytelling Continuity (ALL y = 0, clean silhouettes!) */}
      <mesh position={[2.18, 0.004, -4.22]} rotation={[-Math.PI / 2, 0, -0.82]}>
        <planeGeometry args={[0.78, 1.72]} />
        <meshBasicMaterial color="#1c1917" transparent opacity={0.34} />
      </mesh>
      <VillageScooter3D position={[2.18, 0, -4.22]} rotationY={-0.82} scale={0.9} />

      <mesh position={[-2.42, 0.004, -4.45]} rotation={[-Math.PI / 2, 0, 0.56]}>
        <planeGeometry args={[1.4, 0.9]} />
        <meshBasicMaterial color="#1c1917" transparent opacity={0.3} />
      </mesh>
      <GerobakTehPoci3D frame={frame} position={[-2.42, 0, -4.45]} rotationY={0.56} scale={0.82} />

      <WargaFiguran3D
        frame={frame}
        position={[-1.88, 0, -2.85]}
        rotationY={0.78}
        variant="warga_ibu"
        headTurn={0.22}
        scale={0.88}
      />

      <group position={[1.04, 0, -2.62]}>
        <WoodenBench3D position={[0, 0, -0.1]} width={0.72} depth={0.4} seatColor="#5c3b20" legColor="#451a03" />
        <WargaFiguran3D
          frame={frame}
          position={[0, 0, 0]}
          rotationY={-0.62}
          variant="pemancing_bapak"
          sit
          holdingRod={false}
          scale={0.88}
        />
      </group>
    </group>
  );
};
