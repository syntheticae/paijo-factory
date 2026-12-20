import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getBalaiRembugSignTexture,
  getDirtRoadTexture,
  getGoldenEveningRapatSkyTexture,
  getKantorRapatSignTexture,
  getPendopoDesaSignTexture,
  getRapatPosterTexture,
  getTerracottaTileTexture,
  getWhiteboardRapatTexture,
} from "./paijoTextures";
import {
  OfficeSedanCar3D,
  VillagePickupTruck3D,
  WargaFiguran3D,
} from "./VillageWorldExtras3D";

/**
 * Bright, flattering GoldenEvening (17:10) Indonesian dusk lighting rig for Ep 61 Rapat vs Rembug Kampung.
 * Smooth 2048x1024 honey-apricot-to-rose-to-cerulean sky dome with warm golden key + cool rim so faces pop.
 */
export const GoldenEveningRapatRig3D: React.FC = () => {
  const skyTex = useMemo(() => getGoldenEveningRapatSkyTexture(), []);
  return (
    <group>
      <color attach="background" args={["#f59e0b"]} />
      <fog attach="fog" args={["#d97706", 26, 58]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 18]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <ambientLight intensity={0.56} color="#fff7ed" />
      <hemisphereLight args={["#fef3c7", "#7c2d12", 0.9]} />
      <directionalLight
        position={[4.4, 4.8, 4.2]}
        intensity={2.75}
        color="#fed7aa"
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
      <directionalLight position={[-4.0, 4.0, 2.8]} intensity={0.85} color="#c7d2fe" />
    </group>
  );
};

/** Shared village tree grounded strictly on y = 0. */
const VillageTree: React.FC<{
  position: [number, number, number];
  scale?: number;
  tint?: string;
}> = ({ position, scale = 1, tint = "#166534" }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.85, 0]} castShadow>
      <cylinderGeometry args={[0.1, 0.16, 1.7, 8]} />
      <meshStandardMaterial color="#5c3217" roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.0, 0]} scale={[1.15, 0.88, 1.05]} castShadow>
      <sphereGeometry args={[0.85, 12, 10]} />
      <meshStandardMaterial color={tint} roughness={0.86} />
    </mesh>
    <mesh position={[0.48, 1.72, 0.18]} scale={[0.9, 0.72, 0.85]} castShadow>
      <sphereGeometry args={[0.58, 10, 8]} />
      <meshStandardMaterial color="#15803d" roughness={0.88} />
    </mesh>
    <mesh position={[-0.45, 1.78, -0.14]} scale={[0.85, 0.75, 0.85]} castShadow>
      <sphereGeometry args={[0.52, 10, 8]} />
      <meshStandardMaterial color="#3f6212" roughness={0.88} />
    </mesh>
  </group>
);

/** Warm glowing kampung lamp post grounded strictly on y = 0. */
const KampungLampPost: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.12, 0.15, 0.16, 8]} />
      <meshStandardMaterial color="#475569" roughness={0.86} />
    </mesh>
    <mesh position={[0, 1.32, 0]} castShadow>
      <cylinderGeometry args={[0.042, 0.058, 2.5, 8]} />
      <meshStandardMaterial color="#334155" roughness={0.78} />
    </mesh>
    <mesh position={[0, 2.6, 0]}>
      <sphereGeometry args={[0.15, 12, 10]} />
      <meshStandardMaterial color="#fef9c3" emissive="#fbbf24" emissiveIntensity={1.5} roughness={0.2} />
    </mesh>
    <mesh position={[0, 2.75, 0]} castShadow>
      <coneGeometry args={[0.23, 0.11, 8]} />
      <meshStandardMaterial color="#1e293b" roughness={0.7} />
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

/** Steaming kampung tea pitcher ("teko tanah/enamel") + 2 sweet tea glasses + woven plate of pisang goreng. */
const TehPisangTableSet: React.FC<{
  frame: number;
  position: [number, number, number];
  includeSnacks?: boolean;
}> = ({ frame, position, includeSnacks = false }) => {
  const clayMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#9a3412", roughness: 0.55 }), []);
  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7c2d12", roughness: 0.6 }), []);

  return (
    <group position={position}>
      {/* Clay tea pitcher flush on table surface (y = 0) */}
      <mesh position={[0, 0.088, 0]} material={clayMat} castShadow>
        <cylinderGeometry args={[0.064, 0.084, 0.176, 14]} />
      </mesh>
      <mesh position={[0, 0.18, 0]} material={rimMat}>
        <cylinderGeometry args={[0.056, 0.064, 0.02, 14]} />
      </mesh>
      <mesh position={[0, 0.204, 0]} material={rimMat}>
        <sphereGeometry args={[0.015, 8, 6]} />
      </mesh>
      <mesh position={[0.084, 0.105, 0]} rotation={[0, 0, -0.82]} material={clayMat} castShadow>
        <cylinderGeometry args={[0.012, 0.021, 0.095, 8]} />
      </mesh>
      <mesh position={[-0.082, 0.1, 0]} rotation={[0, 0, Math.PI / 2]} material={rimMat}>
        <torusGeometry args={[0.042, 0.008, 6, 12, Math.PI]} />
      </mesh>
      {[0, 1].map((si) => {
        const p = (frame * 0.025 + si * 0.5) % 1;
        return (
          <mesh
            key={si}
            position={[0.11 + Math.sin(frame * 0.08 + si) * 0.014, 0.17 + p * 0.18, 0]}
            scale={0.7 + p * 0.8}
          >
            <sphereGeometry args={[0.018, 7, 6]} />
            <meshBasicMaterial color="#fef9c3" transparent opacity={(1 - p) * 0.44} />
          </mesh>
        );
      })}
      {/* 2 warm sweet tea glasses */}
      {[-0.14, 0.14].map((cx, idx) => (
        <group key={idx} position={[cx, 0, 0.09]}>
          <mesh position={[0, 0.036, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.027, 0.072, 12]} />
            <meshPhysicalMaterial color="#fef3c7" transparent opacity={0.48} roughness={0.14} />
          </mesh>
          <mesh position={[0, 0.026, 0]}>
            <cylinderGeometry args={[0.027, 0.024, 0.048, 12]} />
            <meshStandardMaterial color="#b45309" roughness={0.22} />
          </mesh>
        </group>
      ))}
      {/* Woven plate of golden fried bananas ("pisang goreng") */}
      {includeSnacks && (
        <group position={[-0.02, 0, -0.14]}>
          <mesh position={[0, 0.012, 0]} receiveShadow>
            <cylinderGeometry args={[0.108, 0.088, 0.024, 14]} />
            <meshStandardMaterial color="#b48454" roughness={0.86} />
          </mesh>
          {[
            [-0.038, 0.032, 0.01, 0.2],
            [0.035, 0.032, 0.014, -0.22],
            [0, 0.054, -0.01, 0.06],
          ].map(([fx, fy, fz, rz], idx) => (
            <mesh key={idx} position={[fx, fy, fz]} rotation={[0, idx * 0.85, rz]} castShadow>
              <boxGeometry args={[0.088, 0.024, 0.036]} />
              <meshStandardMaterial color="#eab308" roughness={0.72} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/**
 * Location 1: Teras Kantor Rapat ("GEDUNG RAPAT TERUS") — 100% solid slate office plaza,
 * asphalt street, curb, modern glass lobby w/ unobstructed interior whiteboard Easter egg,
 * raised signboard clear of Tole's hair, parked metallic executive sedan (B 124P AT), and 2 figuran.
 */
export const TerasKantorRapatEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getKantorRapatSignTexture(), []);
  const whiteboardTex = useMemo(() => getWhiteboardRapatTexture(), []);
  const steelMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.55, metalness: 0.42 }), []);

  return (
    <group>
      {/* Distant golden-evening horizon lawn */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#4d7c0f" roughness={0.96} />
      </mesh>
      {/* Distant office tower silhouettes with glowing warm dusk windows */}
      {[
        [-3.4, 2.5, -16.5, 1.9, 5.0, 1.2],
        [-1.0, 3.3, -17.5, 2.2, 6.6, 1.3],
        [1.9, 2.8, -17.0, 1.9, 5.6, 1.3],
        [4.2, 2.1, -16.0, 1.8, 4.2, 1.2],
      ].map(([x, y, z, w, h, d], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color="#334155" roughness={0.82} />
          </mesh>
          {[-0.45, 0, 0.45].map((wx, wi) =>
            [-0.8, 0, 0.8].map((wy, hi) => (
              <mesh key={`${wi}-${hi}`} position={[wx * (w * 0.55), wy * (h * 0.25), d * 0.52]}>
                <planeGeometry args={[0.18, 0.22]} />
                <meshBasicMaterial color={(wi + hi + idx) % 2 === 0 ? "#fde68a" : "#e0f2fe"} />
              </mesh>
            ))
          )}
        </group>
      ))}

      {/* Main asphalt street (top strictly y = 0, z = +2.6..-1.85) */}
      <mesh position={[0, -0.02, 0.375]} receiveShadow>
        <boxGeometry args={[22, 0.04, 4.45]} />
        <meshStandardMaterial color="#475569" roughness={0.9} />
      </mesh>
      {[-3.2, -1.6, 0, 1.6, 3.2].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.76, 0.08]} />
          <meshBasicMaterial color="#fde047" transparent opacity={0.75} />
        </mesh>
      ))}
      {/* Concrete sidewalk curb */}
      <mesh position={[0, 0.015, -1.88]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.04, 0.14]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Slate office plaza walkway (top strictly y = 0, z = -1.88..-6.50) */}
      <mesh position={[0, -0.024, -4.19]} receiveShadow>
        <boxGeometry args={[24, 0.048, 4.62]} />
        <meshStandardMaterial map={dirtTex} color="#94a3b8" roughness={0.86} />
      </mesh>

      <VillageTree position={[-4.2, 0, -5.9]} scale={1.15} tint="#15803d" />
      <VillageTree position={[4.2, 0, -5.8]} scale={1.18} tint="#166534" />
      <KampungLampPost position={[-3.35, 0, -3.55]} />

      {/* Modern concrete-and-glass office lobby facade (z = -4.35) */}
      <group position={[-0.35, 0, -4.35]}>
        <mesh position={[0, 1.3, -0.62]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 2.6, 0.14]} />
          <meshStandardMaterial color="#1e293b" roughness={0.58} />
        </mesh>
        {/* Warm glass windows */}
        <mesh position={[0, 1.34, -0.53]}>
          <boxGeometry args={[3.7, 1.6, 0.04]} />
          <meshStandardMaterial color="#7dd3fc" transparent opacity={0.28} roughness={0.18} />
        </mesh>
        {/* Unobstructed Interior Whiteboard Easter Egg ("AGENDA RAPAT HARI INI") shifted right of cantilever post */}
        <mesh position={[0.16, 1.48, -0.49]}>
          <boxGeometry args={[1.48, 0.74, 0.03]} />
          <meshStandardMaterial map={whiteboardTex} roughness={0.44} />
        </mesh>
        {/* Sleek overhang canopy + warm recessed LED strip */}
        <mesh position={[0, 2.6, 0.16]} castShadow>
          <boxGeometry args={[4.4, 0.16, 1.95]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.5, 0.28]}>
          <boxGeometry args={[3.3, 0.04, 0.2]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fbbf24" emissiveIntensity={1.4} />
        </mesh>
        {[
          [-1.92, 0.74],
          [1.92, 0.74],
          [-1.92, -0.58],
          [1.92, -0.58],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 1.29, pz]} material={steelMat} castShadow>
            <boxGeometry args={[0.1, 2.58, 0.1]} />
          </mesh>
        ))}
      </group>

      {/* Roadside 4-legged wooden bench (seat top strictly y = 0.446!) */}
      <WoodenBench3D position={[-0.18, 0, -0.62]} seatColor="#6b4226" legColor="#422916" />

      {/* Raised Cantilever Signboard ("GEDUNG RAPAT TERUS") clear above Tole's hair & logo */}
      <group position={[0.06, 0, -2.35]}>
        <mesh position={[-0.98, 1.42, 0]} material={steelMat} castShadow>
          <boxGeometry args={[0.11, 2.84, 0.11]} />
        </mesh>
        <mesh position={[0.08, 2.74, 0]} material={steelMat} castShadow>
          <boxGeometry args={[2.16, 0.09, 0.09]} />
        </mesh>
        <mesh position={[0.16, 2.38, 0.04]} castShadow>
          <boxGeometry args={[1.48, 0.72, 0.05]} />
          <meshStandardMaterial map={signTex} roughness={0.5} />
        </mesh>
      </group>

      {/* Parked Metallic Executive Sedan ("B 124P AT") strictly flush on plaza + contact shadow */}
      <mesh position={[1.36, 0.004, -3.14]} rotation={[-Math.PI / 2, 0, -0.68]}>
        <planeGeometry args={[1.18, 2.22]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.4} />
      </mesh>
      <OfficeSedanCar3D position={[1.36, 0, -3.14]} rotationY={-0.68} scale={0.68} />

      {/* 2 Grounded Non-Speaking Figuran clear of frame edges, shelter front & cantilever post */}
      <WargaFiguran3D
        frame={frame}
        position={[-1.36, 0, -2.72]}
        rotationY={0.56}
        variant="warga_ibu"
        headTurn={0.2}
        scale={0.92}
      />
      <WargaFiguran3D
        frame={frame}
        position={[2.22, 0, -2.42]}
        rotationY={-0.58}
        variant="pemancing_pemuda"
        headTurn={-0.14}
        scale={0.92}
      />
    </group>
  );
};

/**
 * Location 2: Balai Gotong Royong ("BALAI REMBUG KILAT") — warm brick community yard,
 * low brick planter wall, warm kampung lamps (left at -3.65 clear of logo), hero forest-green
 * VillagePickupTruck3D (D 9070 GR) loaded with harvest sacks, steaming tea pitcher & pisang goreng,
 * and 2 seated figuran on a 4-legged bench.
 */
export const BalaiGotongRoyongEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getBalaiRembugSignTexture(), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#451a03", roughness: 0.86 }), []);

  return (
    <group>
      {/* Distant golden-evening hills */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#4d7c0f" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.6, 5, "#3f6212"],
        [1, -0.4, -22, 12, 4.4, 6, "#365314"],
        [10, -0.5, -19, 9, 3.5, 5, "#4d7c0f"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Continuous warm brick/earth village yard (top strictly y = 0) */}
      <mesh position={[0, -0.025, -1.6]} receiveShadow>
        <boxGeometry args={[24, 0.05, 8.4]} />
        <meshStandardMaterial map={dirtTex} color="#c4a482" roughness={0.92} />
      </mesh>

      {/* Low brick garden planter wall + shrubs */}
      <group position={[0, 0, -4.8]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[18, 0.56, 0.42]} />
          <meshStandardMaterial color="#9a3412" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.58, 0]} receiveShadow>
          <boxGeometry args={[18.2, 0.08, 0.5]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.86} />
        </mesh>
        {[-5.5, -3.5, -1.8, 0, 1.8, 3.5, 5.5].map((sx, idx) => (
          <mesh key={idx} position={[sx, 0.88, -0.45]} scale={[1.4, 0.72, 0.95]} castShadow>
            <sphereGeometry args={[0.48, 10, 8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#166534" : "#4d7c0f"} roughness={0.9} />
          </mesh>
        ))}
      </group>
      <VillageTree position={[-4.2, 0, -5.8]} scale={1.15} tint="#15803d" />
      <VillageTree position={[4.2, 0, -5.6]} scale={1.18} tint="#166534" />

      {/* Warm Kampung Lamp Posts (left post at -3.65 strictly clear of brand logo!) */}
      <KampungLampPost position={[-3.65, 0, -4.25]} />
      <KampungLampPost position={[2.95, 0, -4.25]} />

      {/* Main 4-legged wooden plaza bench for Paijo (seat top strictly y = 0.446!, clear of side-table) */}
      <WoodenBench3D position={[-0.36, 0, -0.62]} width={1.04} seatColor="#8c613b" legColor="#5c3c24" />

      {/* Grounded Wooden Side-Table beside Paijo's bench w/ steaming tea pitcher & pisang goreng (clear of bench & subtitles!) */}
      <group position={[0.52, 0, -0.58]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.54, 0.04, 0.42]} />
          <meshStandardMaterial color="#7c4a26" roughness={0.8} />
        </mesh>
        {[
          [-0.21, -0.15],
          [0.21, -0.15],
          [-0.21, 0.15],
          [0.21, 0.15],
        ].map(([tx, tz], idx) => (
          <mesh key={idx} position={[tx, 0.22, tz]} castShadow>
            <boxGeometry args={[0.05, 0.44, 0.05]} />
            <meshStandardMaterial color="#52321b" roughness={0.86} />
          </mesh>
        ))}
        <TehPisangTableSet frame={frame} position={[0, 0.48, 0.02]} includeSnacks />
      </group>

      {/* Hero Village Pickup Truck ("Pikap Kampung" D 9070 GR) angled flush on y = 0 clear above bench */}
      <mesh position={[1.18, 0.004, -2.92]} rotation={[-Math.PI / 2, 0, -0.78]}>
        <planeGeometry args={[1.14, 2.38]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.38} />
      </mesh>
      <VillagePickupTruck3D position={[1.18, 0, -2.92]} rotationY={-0.78} scale={0.62} />

      {/* Raised Overhead Cantilever Signboard ("BALAI REMBUG KILAT") strictly behind pickup cab & clear of s3 */}
      <group position={[0.34, 0, -3.95]}>
        <mesh position={[0.8, 1.52, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.1, 3.04, 0.1]} />
        </mesh>
        <mesh position={[0.12, 2.95, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[1.48, 0.085, 0.085]} />
        </mesh>
        <mesh position={[0, 2.58, 0.04]} castShadow>
          <boxGeometry args={[1.38, 0.66, 0.05]} />
          <meshStandardMaterial map={signTex} roughness={0.52} />
        </mesh>
      </group>

      {/* 2 Grounded Seated Figuran relaxing on a 4-legged bench pulled inward/back clear of left frame edge */}
      <group position={[-1.48, 0, -3.45]} rotation={[0, 0.34, 0]}>
        <WoodenBench3D position={[0, 0, -0.08]} width={1.18} depth={0.44} seatColor="#8c613b" legColor="#5c3c24" />
        <WargaFiguran3D
          frame={frame}
          position={[-0.29, 0, -0.02]}
          rotationY={0.16}
          variant="pemancing_bapak"
          sit
          holdingRod={false}
          scale={0.9}
        />
        <WargaFiguran3D
          frame={frame}
          position={[0.29, 0, -0.02]}
          rotationY={-0.14}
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
 * Location 3: Pendopo Desa Sore Finale ("PENDOPO DESA • KERJA NYATA") — brick plaza, curbed lawn,
 * rear asphalt lane, open timber pendopo w/ terracotta roof & 4 centered string bulbs, poster
 * "REKAP RAPAT TERUS", foreground stool w/ tea pitcher & pisang goreng, VillagePickupTruck3D left,
 * OfficeSedanCar3D right, and 2 grounded figuran.
 */
export const PendopoDesaSoreFinaleEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getPendopoDesaSignTexture(), []);
  const posterTex = useMemo(() => getRapatPosterTexture(), []);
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
      {/* Distant golden-evening hills */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#4d7c0f" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.8, 5, "#3f6212"],
        [1, -0.4, -22, 12, 4.5, 6, "#365314"],
        [10, -0.5, -19, 9, 3.5, 5, "#4d7c0f"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Foreground warm brick plaza (top strictly y = 0, z = +2.6..-2.15) */}
      <mesh position={[0, -0.02, 0.225]} receiveShadow>
        <boxGeometry args={[20, 0.04, 4.75]} />
        <meshStandardMaterial map={dirtTex} color="#c4a482" roughness={0.92} />
      </mesh>
      {/* Front stone park curb */}
      <mesh position={[0, 0.014, -2.18]} castShadow receiveShadow>
        <boxGeometry args={[20, 0.036, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Village park lawn (top strictly y = 0, z = -2.18..-3.55) */}
      <mesh position={[0, -0.024, -2.865]} receiveShadow>
        <boxGeometry args={[22, 0.048, 1.37]} />
        <meshStandardMaterial color="#4d7c0f" roughness={0.92} />
      </mesh>
      {/* Rear stone park curb */}
      <mesh position={[0, 0.014, -3.58]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.036, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Rear asphalt lane (top strictly y = 0, z = -3.58..-6.40) */}
      <mesh position={[0, -0.025, -4.99]} receiveShadow>
        <boxGeometry args={[24, 0.05, 2.82]} />
        <meshStandardMaterial color="#475569" roughness={0.9} />
      </mesh>
      {[-3.4, -1.6, 0.2, 2.0, 3.8].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, -4.95]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.7, 0.07]} />
          <meshBasicMaterial color="#fde047" transparent opacity={0.62} />
        </mesh>
      ))}

      <VillageTree position={[-4.2, 0, -6.5]} scale={1.2} tint="#15803d" />
      <VillageTree position={[4.2, 0, -6.5]} scale={1.16} tint="#166534" />
      <KampungLampPost position={[3.25, 0, -3.35]} />

      {/* Open-Sided Timber Pendopo (wide posts clear of camera rays!) */}
      <group position={[-0.18, 0, -0.62]}>
        {/* Bench Seat Platform — TOP STRICTLY y = 0.446! */}
        <WoodenBench3D position={[0, 0, 0]} width={1.82} depth={0.62} seatColor="#9c6a3e" legColor="#4e3018" />
        <mesh position={[0, 0.72, -0.26]} material={woodMat} castShadow>
          <boxGeometry args={[1.76, 0.075, 0.05]} />
        </mesh>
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
        {[-0.72, -0.24, 0.24, 0.72].map((bx, idx) => (
          <mesh key={idx} position={[bx, 2.82, 0.46]}>
            <sphereGeometry args={[0.048, 8, 8]} />
            <meshStandardMaterial color="#fef9c3" emissive="#fbbf24" emissiveIntensity={1.6} />
          </mesh>
        ))}
        <mesh position={[0.14, 2.44, 0.48]} castShadow>
          <boxGeometry args={[1.22, 0.5, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.52} />
        </mesh>
      </group>

      {/* Freestanding Poster Frame grounded on y = 0 ("REKAP RAPAT TERUS") */}
      <group position={[-0.78, 0, -2.02]} rotation={[0, 0.18, 0]}>
        <mesh position={[-0.48, 1.14, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.07, 2.28, 0.07]} />
        </mesh>
        <mesh position={[0.48, 1.14, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.07, 2.28, 0.07]} />
        </mesh>
        <mesh position={[0, 1.84, 0.04]} castShadow>
          <boxGeometry args={[1.14, 0.72, 0.04]} />
          <meshStandardMaterial map={posterTex} roughness={0.54} />
        </mesh>
      </group>

      {/* Foreground 4-legged wooden stool beside Paijo w/ steaming tea pitcher & pisang goreng (fully inside s6 frame!) */}
      <group position={[-0.86, 0, 0.16]}>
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
        <TehPisangTableSet frame={frame} position={[0, 0.36, 0]} includeSnacks />
      </group>

      {/* Grounded Background Storytelling Continuity (vehicles strictly flush on rear asphalt lane!) */}
      <mesh position={[2.28, 0.004, -4.35]} rotation={[-Math.PI / 2, 0, -0.78]}>
        <planeGeometry args={[1.12, 2.15]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.4} />
      </mesh>
      <OfficeSedanCar3D position={[2.28, 0, -4.35]} rotationY={-0.78} scale={0.66} />

      <mesh position={[-1.96, 0.004, -4.35]} rotation={[-Math.PI / 2, 0, 0.84]}>
        <planeGeometry args={[1.12, 2.28]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.4} />
      </mesh>
      <VillagePickupTruck3D position={[-1.96, 0, -4.35]} rotationY={0.84} scale={0.62} />

      <WargaFiguran3D
        frame={frame}
        position={[-1.48, 0, -2.78]}
        rotationY={0.62}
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
