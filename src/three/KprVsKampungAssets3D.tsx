import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getDirtRoadTexture,
  getKlasterSignTexture,
  getKlasterSpecsBoardTexture,
  getKprPosterTexture,
  getMorningKlasterSkyTexture,
  getRumahKampungSignTexture,
  getTerasKebunSignTexture,
  getTerracottaTileTexture,
} from "./paijoTextures";
import {
  MovingBoxVan3D,
  VillageBicycle3D,
  VillageMangoTree3D,
  VillagePickupTruck3D,
  WargaFiguran3D,
} from "./VillageWorldExtras3D";

/**
 * Crisp, bright Morning (08:00) Indonesian lighting rig for Ep 62 Cicilan KPR vs Rumah Kampung.
 * Smooth 2048x1024 cerulean-to-gold sky dome with silky radial-gradient white clouds.
 */
export const MorningKlasterRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMorningKlasterSkyTexture(), []);
  return (
    <group>
      <color attach="background" args={["#38bdf8"]} />
      <fog attach="fog" args={["#bae6fd", 28, 60]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 18]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <ambientLight intensity={0.6} color="#f0f9ff" />
      <hemisphereLight args={["#e0f2fe", "#78716c", 0.92]} />
      <directionalLight
        position={[4.6, 5.2, 4.0]}
        intensity={2.65}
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
      <directionalLight position={[-4.2, 3.8, 2.6]} intensity={0.82} color="#bae6fd" />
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

/** Crisp modern cluster bollard/garden lamp post grounded strictly on y = 0. */
const KampungLampPost: React.FC<{ position: [number, number, number]; warm?: boolean }> = ({
  position,
  warm = true,
}) => (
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
      <sphereGeometry args={[0.14, 12, 10]} />
      <meshStandardMaterial
        color={warm ? "#fef9c3" : "#e0f2fe"}
        emissive={warm ? "#fbbf24" : "#38bdf8"}
        emissiveIntensity={warm ? 0.95 : 0.45}
        roughness={0.2}
      />
    </mesh>
    <mesh position={[0, 2.75, 0]} castShadow>
      <coneGeometry args={[0.22, 0.11, 8]} />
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

/** Steaming kampung tea pitcher + 2 sweet tea glasses + woven plate of fresh ripe mangoes. */
const TehManggaTableSet: React.FC<{
  frame: number;
  position: [number, number, number];
  includeMangoes?: boolean;
}> = ({ frame, position, includeMangoes = false }) => {
  const clayMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#9a3412", roughness: 0.55 }), []);
  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7c2d12", roughness: 0.6 }), []);
  const mangoMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.34 }), []);

  return (
    <group position={position}>
      {/* Clay tea pitcher shifted back-left so mangoes stay prominently visible */}
      <group position={[-0.09, 0, -0.07]}>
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
              <meshBasicMaterial color="#ffffff" transparent opacity={(1 - p) * 0.36} />
            </mesh>
          );
        })}
      </group>
      {/* 2 warm sweet tea glasses */}
      {[
        [-0.14, 0.11],
        [0.04, 0.12],
      ].map(([cx, cz], idx) => (
        <group key={idx} position={[cx, 0, cz]}>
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
      {/* Woven plate of freshly picked golden mangoes prominently forward-right */}
      {includeMangoes && (
        <group position={[0.12, 0, -0.02]}>
          <mesh position={[0, 0.012, 0]} receiveShadow>
            <cylinderGeometry args={[0.11, 0.088, 0.024, 14]} />
            <meshStandardMaterial color="#b48454" roughness={0.86} />
          </mesh>
          {[
            [-0.038, 0.046, 0.014, 0.28],
            [0.036, 0.046, 0.018, -0.26],
            [0.0, 0.064, -0.022, 0.1],
          ].map(([fx, fy, fz, rz], idx) => (
            <mesh
              key={idx}
              position={[fx, fy, fz]}
              rotation={[0.25, idx * 0.85, rz]}
              scale={[0.88, 1.18, 0.82]}
              material={mangoMat}
              castShadow
            >
              <sphereGeometry args={[0.034, 10, 8]} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/**
 * Location 1: Gerbang Klaster Kota ("KLASTER CICIL 25 TAHUN") — crisp Morning 08:00 asphalt street,
 * paved walkway, uniform cramped Tipe 30 cluster rowhouses in background, marketing gallery booth w/
 * unobstructed SPEK RUMAH KLASTER wall board, raised cantilever sign, parked MovingBoxVan3D (B 257H KP),
 * and 2 grounded non-speaking figuran.
 */
export const GerbangKlasterKotaEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getKlasterSignTexture(), []);
  const boardTex = useMemo(() => getKlasterSpecsBoardTexture(), []);
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.55, metalness: 0.4 }),
    []
  );

  return (
    <group>
      {/* Distant crisp green horizon lawn */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#65a30d" roughness={0.96} />
      </mesh>
      {/* Uniform cramped Tipe 30 minimalist cluster rowhouses in distant background */}
      {[-5.2, -2.8, -0.4, 2.0, 4.4].map((rx, idx) => (
        <group key={idx} position={[rx, 0, -14.2]}>
          <mesh position={[0, 1.55, 0]}>
            <boxGeometry args={[2.15, 3.1, 1.8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#e2e8f0" : "#f1f5f9"} roughness={0.8} />
          </mesh>
          <mesh position={[0, 2.85, 0.94]}>
            <boxGeometry args={[2.22, 0.4, 0.25]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#ea580c" : "#0c4a6e"} roughness={0.7} />
          </mesh>
          <mesh position={[0.42, 1.85, 0.92]}>
            <planeGeometry args={[0.56, 0.62]} />
            <meshBasicMaterial color="#7dd3fc" />
          </mesh>
          <mesh position={[-0.45, 0.9, 0.92]}>
            <planeGeometry args={[0.52, 1.2]} />
            <meshBasicMaterial color="#475569" />
          </mesh>
        </group>
      ))}

      {/* Main morning asphalt road (top strictly y = 0, z = +2.6..-1.85) */}
      <mesh position={[0, -0.02, 0.375]} receiveShadow>
        <boxGeometry args={[22, 0.04, 4.45]} />
        <meshStandardMaterial color="#525a66" roughness={0.9} />
      </mesh>
      {[-3.2, -1.6, 0, 1.6, 3.2].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.76, 0.08]} />
          <meshBasicMaterial color="#f8fafc" transparent opacity={0.82} />
        </mesh>
      ))}
      {/* Concrete sidewalk curb */}
      <mesh position={[0, 0.015, -1.88]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.04, 0.14]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Paved cluster plaza walkway (top strictly y = 0, z = -1.88..-6.50) */}
      <mesh position={[0, -0.024, -4.19]} receiveShadow>
        <boxGeometry args={[24, 0.048, 4.62]} />
        <meshStandardMaterial map={dirtTex} color="#cbd5e1" roughness={0.88} />
      </mesh>

      <VillageTree position={[-4.2, 0, -5.9]} scale={1.15} tint="#15803d" />
      <VillageTree position={[4.2, 0, -5.8]} scale={1.18} tint="#166534" />
      <KampungLampPost position={[-3.35, 0, -3.55]} warm={false} />

      {/* Minimalist Marketing Gallery Booth (z = -4.35) */}
      <group position={[-0.35, 0, -4.35]}>
        <mesh position={[0, 1.3, -0.62]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 2.6, 0.14]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.62} />
        </mesh>
        <mesh position={[-1.82, 1.3, -0.53]}>
          <boxGeometry args={[0.42, 2.6, 0.06]} />
          <meshStandardMaterial color="#ea580c" roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.34, -0.53]}>
          <boxGeometry args={[3.5, 1.6, 0.04]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.28} roughness={0.18} />
        </mesh>
        {/* Unobstructed Specs Board Easter Egg ("SPEK RUMAH KLASTER") shifted right of post */}
        <mesh position={[0.16, 1.48, -0.49]}>
          <boxGeometry args={[1.48, 0.74, 0.03]} />
          <meshStandardMaterial map={boardTex} roughness={0.44} />
        </mesh>
        <mesh position={[0, 2.6, 0.16]} castShadow>
          <boxGeometry args={[4.4, 0.16, 1.95]} />
          <meshStandardMaterial color="#0c4a6e" roughness={0.52} />
        </mesh>
        <mesh position={[0, 2.52, 1.1]} castShadow>
          <boxGeometry args={[4.4, 0.06, 0.08]} />
          <meshStandardMaterial color="#ea580c" roughness={0.48} />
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

      {/* Raised Cantilever Signboard ("KLASTER CICIL 25 TAHUN") clear above Tole's hair & logo */}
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

      {/* Hero Moving Box Van angled flatter & inward so ANGKUT PINDAHAN decal reads inside s0 & s2 */}
      <mesh position={[1.08, 0.004, -3.35]} rotation={[-Math.PI / 2, 0, -0.98]}>
        <planeGeometry args={[1.08, 2.15]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.36} />
      </mesh>
      <MovingBoxVan3D position={[1.08, 0, -3.35]} rotationY={-0.98} scale={0.52} />

      {/* 2 Grounded Non-Speaking Figuran clear of frame edges, booth & cantilever post */}
      <WargaFiguran3D
        frame={frame}
        position={[-1.4, 0, -2.72]}
        rotationY={0.56}
        variant="warga_ibu"
        headTurn={0.2}
        scale={0.92}
      />
      <WargaFiguran3D
        frame={frame}
        position={[2.32, 0, -2.42]}
        rotationY={-0.58}
        variant="pemancing_pemuda"
        headTurn={-0.14}
        scale={0.92}
      />
    </group>
  );
};

/**
 * Location 2: Halaman Rumah Kampung ("RUMAH KAMPUNG • LUNAS!") — lush morning brick/earth yard,
 * low brick garden planter wall, detailed traditional kampung house, hero VillageMangoTree3D w/ 10
 * swaying mangoes, full VillageBicycle3D inside s1, side-table w/ tea & ripe mangoes, cantilever
 * signboard strictly behind tree/bike, and 2 clean non-overlapping figuran.
 */
export const HalamanRumahKampungEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getRumahKampungSignTexture(), []);
  const roofTex = useMemo(() => {
    const t = getTerracottaTileTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 2);
    return t;
  }, []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#451a03", roughness: 0.86 }), []);

  return (
    <group>
      {/* Distant lush morning hills */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#65a30d" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.6, 5, "#4d7c0f"],
        [1, -0.4, -22, 12, 4.4, 6, "#3f6212"],
        [10, -0.5, -19, 9, 3.5, 5, "#65a30d"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Continuous warm brick/earth village courtyard (top strictly y = 0) */}
      <mesh position={[0, -0.025, -1.6]} receiveShadow>
        <boxGeometry args={[24, 0.05, 8.4]} />
        <meshStandardMaterial map={dirtTex} color="#c4a482" roughness={0.92} />
      </mesh>

      {/* Low brick garden planter wall + shrubs flanking the kampung house door */}
      <group position={[0, 0, -4.8]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[18, 0.56, 0.42]} />
          <meshStandardMaterial color="#9a3412" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.58, 0]} receiveShadow>
          <boxGeometry args={[18.2, 0.08, 0.5]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.86} />
        </mesh>
        {[-5.5, -3.5, -1.8, 2.2, 3.8, 5.5].map((sx, idx) => (
          <mesh key={idx} position={[sx, 0.88, -0.45]} scale={[1.4, 0.72, 0.95]} castShadow>
            <sphereGeometry args={[0.48, 10, 8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#166534" : "#4d7c0f"} roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Traditional cream-plaster Indonesian Kampung House with framed door, awning & window mullions */}
      <group position={[1.15, 0, -7.2]}>
        <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.8, 2.3, 2.6]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.84} />
        </mesh>
        <mesh position={[0, 2.55, -0.48]} rotation={[-0.36, 0, 0]} castShadow>
          <boxGeometry args={[5.4, 0.14, 2.0]} />
          <meshStandardMaterial map={roofTex} roughness={0.78} />
        </mesh>
        <mesh position={[0, 2.55, 0.48]} rotation={[0.36, 0, 0]} castShadow>
          <boxGeometry args={[5.4, 0.14, 2.0]} />
          <meshStandardMaterial map={roofTex} roughness={0.78} />
        </mesh>
        {/* Framed wooden door + brass doorknob + terracotta porch awning */}
        <mesh position={[-1.05, 0.88, 1.31]} material={darkWoodMat}>
          <boxGeometry args={[0.98, 1.76, 0.06]} />
        </mesh>
        <mesh position={[-1.05, 0.86, 1.34]}>
          <planeGeometry args={[0.8, 1.6]} />
          <meshBasicMaterial color="#78350f" />
        </mesh>
        <mesh position={[-0.78, 0.86, 1.36]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[-1.05, 1.88, 1.56]} rotation={[0.32, 0, 0]} castShadow>
          <boxGeometry args={[1.42, 0.08, 0.56]} />
          <meshStandardMaterial map={roofTex} roughness={0.78} />
        </mesh>
        {/* Blue window with crisp white frame & cross mullions */}
        <mesh position={[0.95, 1.25, 1.31]}>
          <boxGeometry args={[1.24, 1.04, 0.05]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.7} />
        </mesh>
        <mesh position={[0.95, 1.25, 1.34]}>
          <planeGeometry args={[1.08, 0.88]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        <mesh position={[0.95, 1.25, 1.355]}>
          <boxGeometry args={[1.1, 0.055, 0.02]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.6} />
        </mesh>
        <mesh position={[0.95, 1.25, 1.355]}>
          <boxGeometry args={[0.055, 0.9, 0.02]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.6} />
        </mesh>
      </group>

      {/* Hero Village Mango Tree shifted inward so mangoes pop in s1 & top-left logo sits on clear sky */}
      <VillageMangoTree3D position={[-2.05, 0, -4.55]} frame={frame} scale={0.95} />
      <VillageTree position={[-4.5, 0, -6.2]} scale={1.15} tint="#15803d" />
      <VillageTree position={[4.4, 0, -5.8]} scale={1.18} tint="#166534" />

      <KampungLampPost position={[-3.65, 0, -4.25]} />
      <KampungLampPost position={[2.95, 0, -4.25]} />

      {/* Main 4-legged wooden plaza bench for Paijo (seat top strictly y = 0.446!, 9cm clear of side-table) */}
      <WoodenBench3D position={[-0.36, 0, -0.62]} width={1.04} seatColor="#8c613b" legColor="#5c3c24" />

      {/* Grounded Wooden Side-Table beside Paijo's bench w/ steaming tea & fresh ripe mangoes */}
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
        <TehManggaTableSet frame={frame} position={[0, 0.48, 0.02]} includeMangoes />
      </group>

      {/* Full classic Village Bicycle tucked cleanly inside s1 frame */}
      <mesh position={[1.14, 0.004, -3.12]} rotation={[-Math.PI / 2, 0, -0.88]}>
        <planeGeometry args={[0.38, 1.24]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.32} />
      </mesh>
      <VillageBicycle3D position={[1.14, 0, -3.12]} rotationY={-0.88} scale={0.96} frameColor="#15803d" />

      {/* Raised Overhead Cantilever Signboard ("RUMAH KAMPUNG • LUNAS!") strictly behind tree/bike */}
      <group position={[0.36, 0, -4.08]}>
        <mesh position={[0.82, 1.52, 0]} material={darkWoodMat} castShadow>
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

      {/* Single seated figuran on left bench (zero overlap behind Paijo's ear in s3!) */}
      <group position={[-1.56, 0, -3.48]} rotation={[0, 0.34, 0]}>
        <WoodenBench3D position={[0, 0, -0.08]} width={0.86} depth={0.44} seatColor="#8c613b" legColor="#5c3c24" />
        <WargaFiguran3D
          frame={frame}
          position={[0, 0, -0.02]}
          rotationY={0.16}
          variant="pemancing_bapak"
          sit
          holdingRod={false}
          scale={0.9}
        />
      </group>
      {/* Second figuran standing cleanly in open center-right courtyard (alive in s1, clear of Paijo in s3) */}
      <WargaFiguran3D
        frame={frame}
        position={[0.32, 0, -3.82]}
        rotationY={-0.36}
        variant="warga_ibu"
        headTurn={0.15}
        scale={0.86}
      />
    </group>
  );
};

/**
 * Location 3: Teras Kebun Kampung Finale ("TERAS KEBUN • HIDUP TENANG") — morning brick plaza,
 * curbed lawn, rear lane, open timber pendopo w/ terracotta roof & ONLY 3 centered brass bulbs,
 * poster decoupled off wooden posts (backing z=0.06, front plane z=0.082 -> zero post seam!),
 * VillageMangoTree3D forward-left, VillagePickupTruck3D left, MovingBoxVan3D right, foreground
 * stool w/ tea & ripe mangoes, and 2 grounded figuran clear of s5 poster post.
 */
export const TerasKebunKampungFinaleEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getTerasKebunSignTexture(), []);
  const posterTex = useMemo(() => getKprPosterTexture(), []);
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
      {/* Distant lush morning hills */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#65a30d" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.8, 5, "#4d7c0f"],
        [1, -0.4, -22, 12, 4.5, 6, "#3f6212"],
        [10, -0.5, -19, 9, 3.5, 5, "#65a30d"],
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
      {/* Village garden lawn (top strictly y = 0, z = -2.18..-3.55) */}
      <mesh position={[0, -0.024, -2.865]} receiveShadow>
        <boxGeometry args={[22, 0.048, 1.37]} />
        <meshStandardMaterial color="#65a30d" roughness={0.92} />
      </mesh>
      {/* Rear stone park curb */}
      <mesh position={[0, 0.014, -3.58]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.036, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Rear asphalt lane (top strictly y = 0, z = -3.58..-6.40) */}
      <mesh position={[0, -0.025, -4.99]} receiveShadow>
        <boxGeometry args={[24, 0.05, 2.82]} />
        <meshStandardMaterial color="#525a66" roughness={0.9} />
      </mesh>
      {[-3.4, -1.6, 0.2, 2.0, 3.8].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, -4.95]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.7, 0.07]} />
          <meshBasicMaterial color="#f8fafc" transparent opacity={0.72} />
        </mesh>
      ))}

      {/* VillageMangoTree3D forward-left so golden mangoes peek cleanly in s6/s6_end */}
      <VillageMangoTree3D position={[-2.52, 0, -5.45]} frame={frame} scale={1.08} />
      <VillageTree position={[4.2, 0, -6.5]} scale={1.16} tint="#166534" />
      <KampungLampPost position={[3.25, 0, -3.35]} />

      {/* Open-Sided Timber Pendopo (ONLY 3 centered brass pendant bulbs clear of top-left logo!) */}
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
        {/* Strictly 3 centered pendant bulbs ([-0.38, 0, +0.38]) so nothing touches the brand logo! */}
        {[-0.38, 0, 0.38].map((bx, idx) => (
          <mesh key={idx} position={[bx, 2.82, 0.46]}>
            <sphereGeometry args={[0.046, 8, 8]} />
            <meshStandardMaterial color="#fef9c3" emissive="#fbbf24" emissiveIntensity={1.1} />
          </mesh>
        ))}
        <mesh position={[0.14, 2.44, 0.48]} castShadow>
          <boxGeometry args={[1.22, 0.5, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.52} />
        </mesh>
      </group>

      {/* Freestanding Poster Frame decoupled cleanly forward of wooden posts (zero intersection seam!) */}
      <group position={[-0.62, 0, -2.06]} rotation={[0, 0.14, 0]}>
        <mesh position={[-0.48, 1.14, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.07, 2.28, 0.07]} />
        </mesh>
        <mesh position={[0.48, 1.14, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.07, 2.28, 0.07]} />
        </mesh>
        {/* Solid backing box: back z = 0.04 > post front z = 0.035 */}
        <mesh position={[0, 1.84, 0.06]} castShadow>
          <boxGeometry args={[1.14, 0.72, 0.04]} />
          <meshStandardMaterial color="#1e293b" roughness={0.72} />
        </mesh>
        {/* Dedicated crisp front plane clear of backing & post */}
        <mesh position={[0, 1.84, 0.082]}>
          <planeGeometry args={[1.14, 0.72]} />
          <meshStandardMaterial map={posterTex} roughness={0.54} />
        </mesh>
      </group>

      {/* Foreground 4-legged wooden stool beside Paijo w/ steaming tea & ripe mangoes */}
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
        <TehManggaTableSet frame={frame} position={[0, 0.36, 0]} includeMangoes />
      </group>

      {/* Grounded Background Storytelling Continuity (vehicles strictly flush on rear asphalt lane!) */}
      <mesh position={[2.28, 0.004, -4.35]} rotation={[-Math.PI / 2, 0, -0.78]}>
        <planeGeometry args={[1.22, 2.42]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.36} />
      </mesh>
      <MovingBoxVan3D position={[2.28, 0, -4.35]} rotationY={-0.78} scale={0.58} />

      <mesh position={[-1.96, 0.004, -4.35]} rotation={[-Math.PI / 2, 0, 0.84]}>
        <planeGeometry args={[1.12, 2.28]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.36} />
      </mesh>
      <VillagePickupTruck3D position={[-1.96, 0, -4.35]} rotationY={0.84} scale={0.62} />

      {/* Shifted left to -1.78 so warga_ibu clears s5 poster post while framing s6/s6_end */}
      <WargaFiguran3D
        frame={frame}
        position={[-1.78, 0, -2.78]}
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
