import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getDirtRoadTexture,
  getHalteKomuterSignTexture,
  getHalteRouteMapTexture,
  getJalurSepedaSignTexture,
  getKomuterPosterTexture,
  getTerasSenjaSignTexture,
  getTerracottaTileTexture,
  getTwilightKomuterSkyTexture,
} from "./paijoTextures";
import {
  AngkotKomuterVan3D,
  VillageBicycle3D,
  WargaFiguran3D,
} from "./VillageWorldExtras3D";

/**
 * Bright, flattering Twilight (17:50) Indonesian dusk lighting rig for Ep 60 Pejuang Komuter vs Sepeda Kampung.
 * Keeps sky moody indigo-to-amber while warm sunset key + cool rim keep faces crisp & expressive.
 */
export const TwilightKomuterRig3D: React.FC = () => {
  const skyTex = useMemo(() => getTwilightKomuterSkyTexture(), []);
  return (
    <group>
      <color attach="background" args={["#4338ca"]} />
      <fog attach="fog" args={["#7e6889", 24, 56]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 18]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <ambientLight intensity={0.52} color="#fff7ed" />
      <hemisphereLight args={["#fed7aa", "#4338ca", 0.92]} />
      <directionalLight
        position={[4.2, 5.0, 4.4]}
        intensity={2.85}
        color="#fdba74"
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
      <directionalLight position={[-4.0, 4.2, 2.8]} intensity={1.0} color="#c7d2fe" />
    </group>
  );
};

/** Shared twilight village tree grounded strictly on y = 0. */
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

/** Vintage Indonesian dark-green enamel kettle ("teko blirik") + steam wisps + optional fried cassava. */
const EnamelKopiTableSet: React.FC<{
  frame: number;
  position: [number, number, number];
  includeSnacks?: boolean;
}> = ({ frame, position, includeSnacks = false }) => {
  const enamelMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#166534", roughness: 0.34, metalness: 0.18 }), []);
  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1f2937", roughness: 0.4 }), []);

  return (
    <group position={position}>
      {/* Kettle body flush on y = 0 */}
      <mesh position={[0, 0.095, 0]} material={enamelMat} castShadow>
        <cylinderGeometry args={[0.068, 0.088, 0.19, 14]} />
      </mesh>
      <mesh position={[0, 0.19, 0]} material={rimMat}>
        <cylinderGeometry args={[0.062, 0.068, 0.022, 14]} />
      </mesh>
      <mesh position={[0, 0.214, 0]} material={rimMat}>
        <sphereGeometry args={[0.015, 8, 6]} />
      </mesh>
      <mesh position={[0.088, 0.11, 0]} rotation={[0, 0, -0.82]} material={enamelMat} castShadow>
        <cylinderGeometry args={[0.013, 0.022, 0.1, 8]} />
      </mesh>
      <mesh position={[-0.086, 0.105, 0]} rotation={[0, 0, Math.PI / 2]} material={rimMat}>
        <torusGeometry args={[0.044, 0.008, 6, 12, Math.PI]} />
      </mesh>
      {/* 2 gentle animated steam wisps */}
      {[0, 1].map((si) => {
        const p = (frame * 0.025 + si * 0.5) % 1;
        return (
          <mesh
            key={si}
            position={[0.12 + Math.sin(frame * 0.08 + si) * 0.014, 0.18 + p * 0.18, 0]}
            scale={0.7 + p * 0.8}
          >
            <sphereGeometry args={[0.018, 7, 6]} />
            <meshBasicMaterial color="#fef9c3" transparent opacity={(1 - p) * 0.44} />
          </mesh>
        );
      })}
      {/* 2 enamel coffee mugs */}
      {[-0.14, 0.14].map((cx, idx) => (
        <mesh key={idx} position={[cx, 0.036, 0.09]} material={enamelMat} castShadow>
          <cylinderGeometry args={[0.032, 0.028, 0.072, 10]} />
        </mesh>
      ))}
      {includeSnacks && (
        <group position={[-0.02, 0, -0.14]}>
          <mesh position={[0, 0.012, 0]} receiveShadow>
            <cylinderGeometry args={[0.105, 0.085, 0.024, 14]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
          {[
            [-0.035, 0.032, 0.01, 0.22],
            [0.034, 0.032, 0.015, -0.24],
            [0, 0.052, -0.012, 0.06],
          ].map(([fx, fy, fz, rz], idx) => (
            <mesh key={idx} position={[fx, fy, fz]} rotation={[0, idx * 0.9, rz]} castShadow>
              <boxGeometry args={[0.082, 0.026, 0.042]} />
              <meshStandardMaterial color="#ca8a04" roughness={0.74} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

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
      <meshStandardMaterial color="#fef9c3" emissive="#fbbf24" emissiveIntensity={1.6} roughness={0.2} />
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

/**
 * Location 1: Halte Komuter Senja ("HALTE TUA DI JALAN") — 100% solid twilight asphalt road,
 * stone curb, brick sidewalk, glowing bus shelter, parked AngkotKomuterVan3D ("B 741N KJ"),
 * raised signboard clear of Tole's hair, and 2 figuran strictly clear of shelter walls.
 */
export const HalteKomuterSenjaEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getHalteKomuterSignTexture(), []);
  const routeMapTex = useMemo(() => getHalteRouteMapTexture(), []);
  const steelMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.62, metalness: 0.35 }), []);

  return (
    <group>
      {/* Distant twilight hillside horizon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#365314" roughness={0.96} />
      </mesh>
      {/* Distant city tower silhouettes with warm tiny windows behind the highway (contrast!) */}
      {[
        [-3.4, 2.2, -16.5, 1.8, 4.4, 1.2],
        [-1.1, 3.0, -17.5, 2.1, 6.0, 1.3],
        [1.8, 2.6, -17.0, 1.9, 5.2, 1.3],
        [4.1, 1.9, -16.0, 1.7, 3.8, 1.2],
      ].map(([x, y, z, w, h, d], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color="#1e293b" roughness={0.85} />
          </mesh>
          {[-0.45, 0, 0.45].map((wx, wi) =>
            [-0.8, 0, 0.8].map((wy, hi) => (
              <mesh key={`${wi}-${hi}`} position={[wx * (w * 0.55), wy * (h * 0.25), d * 0.52]}>
                <planeGeometry args={[0.18, 0.22]} />
                <meshBasicMaterial color={(wi + hi + idx) % 2 === 0 ? "#fde68a" : "#bae6fd"} />
              </mesh>
            ))
          )}
        </group>
      ))}

      {/* Main twilight asphalt road (top strictly y = 0, z = +2.6..-1.85) */}
      <mesh position={[0, -0.02, 0.375]} receiveShadow>
        <boxGeometry args={[22, 0.04, 4.45]} />
        <meshStandardMaterial color="#475569" roughness={0.9} />
      </mesh>
      {[-3.2, -1.6, 0, 1.6, 3.2].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.76, 0.08]} />
          <meshBasicMaterial color="#fde047" transparent opacity={0.72} />
        </mesh>
      ))}
      {/* Stone sidewalk curb */}
      <mesh position={[0, 0.015, -1.88]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.04, 0.14]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Interlocking warm brick sidewalk (top strictly y = 0, z = -1.88..-6.50) */}
      <mesh position={[0, -0.024, -4.19]} receiveShadow>
        <boxGeometry args={[24, 0.048, 4.62]} />
        <meshStandardMaterial map={dirtTex} color="#b8aea0" roughness={0.92} />
      </mesh>

      <VillageTree position={[-4.2, 0, -5.9]} scale={1.15} tint="#14532d" />
      <VillageTree position={[4.2, 0, -5.8]} scale={1.18} tint="#166534" />
      <KampungLampPost position={[-3.35, 0, -3.55]} />

      {/* Modern-simple Indonesian glowing commuter shelter ("halte", z = -4.35) */}
      <group position={[-0.35, 0, -4.35]}>
        {/* Back glass-and-slate windbreak */}
        <mesh position={[0, 1.25, -0.62]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 2.5, 0.12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.32, -0.54]}>
          <boxGeometry args={[3.5, 1.45, 0.04]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.28} roughness={0.18} />
        </mesh>
        {/* Painted comedic commuter transit route map ("RUMAH -> STASIUN -> MACET 2 JAM -> KANTOR") */}
        <mesh position={[0.14, 1.48, -0.50]}>
          <boxGeometry args={[1.44, 0.54, 0.03]} />
          <meshStandardMaterial map={routeMapTex} roughness={0.48} />
        </mesh>
        {/* Shelter roof overhang + warm LED ceiling bar */}
        <mesh position={[0, 2.52, 0.15]} castShadow>
          <boxGeometry args={[4.2, 0.14, 1.9]} />
          <meshStandardMaterial color="#0369a1" roughness={0.55} />
        </mesh>
        <mesh position={[0, 2.43, 0.25]}>
          <boxGeometry args={[3.2, 0.04, 0.22]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.6} />
        </mesh>
        {/* 4 grounded shelter posts */}
        {[
          [-1.85, 0.72],
          [1.85, 0.72],
          [-1.85, -0.58],
          [1.85, -0.58],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 1.25, pz]} material={steelMat} castShadow>
            <boxGeometry args={[0.1, 2.5, 0.1]} />
          </mesh>
        ))}
      </group>

      {/* Roadside 4-legged wooden bench (seat top strictly y = 0.446!) */}
      <WoodenBench3D position={[-0.18, 0, -0.62]} />

      {/* Raised Cantilever Signboard ("HALTE TUA DI JALAN") clear above Tole's hair & logo */}
      <group position={[0.06, 0, -2.35]}>
        <mesh position={[-0.98, 1.42, 0]} material={steelMat} castShadow>
          <boxGeometry args={[0.11, 2.84, 0.11]} />
        </mesh>
        <mesh position={[0.08, 2.74, 0]} material={steelMat} castShadow>
          <boxGeometry args={[2.16, 0.09, 0.09]} />
        </mesh>
        <mesh position={[0.16, 2.38, 0.04]} castShadow>
          <boxGeometry args={[1.48, 0.72, 0.05]} />
          <meshStandardMaterial map={signTex} roughness={0.52} />
        </mesh>
      </group>

      {/* Parked Turquoise Indonesian Angkot ("B 741N KJ") squarely on shoulder + contact shadow */}
      <mesh position={[1.45, 0.004, -2.95]} rotation={[-Math.PI / 2, 0, -0.62]}>
        <planeGeometry args={[1.18, 2.25]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.42} />
      </mesh>
      <AngkotKomuterVan3D position={[1.45, 0, -2.95]} rotationY={-0.62} scale={0.72} />

      {/* 2 Grounded Non-Speaking Figuran clear of shelter front (z = -3.63) & cantilever post (x = -0.92) */}
      <WargaFiguran3D
        frame={frame}
        position={[-1.62, 0, -2.68]}
        rotationY={0.48}
        variant="warga_ibu"
        headTurn={0.18}
        scale={0.94}
      />
      <WargaFiguran3D
        frame={frame}
        position={[2.18, 0, -2.42]}
        rotationY={-0.58}
        variant="pemancing_pemuda"
        headTurn={-0.14}
        scale={0.92}
      />
    </group>
  );
};

/**
 * Location 2: Jalur Sepeda Kampung ("JALUR SEPEDA KAMPUNG") — warm brick lane at twilight,
 * glowing kampung lamp posts (left post clear of logo), hero VillageBicycle3D, steaming enamel
 * kettle & fried cassava on side table, and 2 seated figuran with seamless joints.
 */
export const JalanSepedaKampungEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getJalurSepedaSignTexture(), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#451a03", roughness: 0.86 }), []);

  return (
    <group>
      {/* Distant twilight hills */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#365314" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.6, 5, "#2d5234"],
        [1, -0.4, -22, 12, 4.4, 6, "#264730"],
        [10, -0.5, -19, 9, 3.5, 5, "#365f38"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Continuous warm brick/earth village lane (top strictly y = 0) */}
      <mesh position={[0, -0.025, -1.6]} receiveShadow>
        <boxGeometry args={[24, 0.05, 8.4]} />
        <meshStandardMaterial map={dirtTex} color="#b99c7c" roughness={0.92} />
      </mesh>

      {/* Low brick garden planter wall + shrubs */}
      <group position={[0, 0, -4.8]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[18, 0.56, 0.42]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.58, 0]} receiveShadow>
          <boxGeometry args={[18.2, 0.08, 0.5]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
        </mesh>
        {[-5.5, -3.5, -1.8, 0, 1.8, 3.5, 5.5].map((sx, idx) => (
          <mesh key={idx} position={[sx, 0.88, -0.45]} scale={[1.4, 0.72, 0.95]} castShadow>
            <sphereGeometry args={[0.48, 10, 8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#14532d" : "#3f6212"} roughness={0.9} />
          </mesh>
        ))}
      </group>
      <VillageTree position={[-4.2, 0, -5.8]} scale={1.15} tint="#14532d" />
      <VillageTree position={[4.2, 0, -5.6]} scale={1.18} tint="#166534" />

      {/* Warm Kampung Lamp Posts (left post at -3.65 strictly clear of brand logo!) */}
      <KampungLampPost position={[-3.65, 0, -4.25]} />
      <KampungLampPost position={[2.95, 0, -4.25]} />

      {/* Main 4-legged wooden plaza bench for Paijo (seat top strictly y = 0.446!) */}
      <WoodenBench3D position={[-0.18, 0, -0.62]} width={1.66} seatColor="#8c613b" legColor="#5c3c24" />

      {/* Grounded Wooden Side-Table beside Paijo w/ steaming enamel kettle & singkong goreng */}
      <group position={[0.22, 0, -0.14]}>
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
        <EnamelKopiTableSet frame={frame} position={[0, 0.4, 0.02]} includeSnacks />
      </group>

      {/* Hero Village Bicycle ("Sepeda Onthel/Jengki") flush on y = 0, framed cleanly in s1 */}
      <mesh position={[0.88, 0.004, -2.18]} rotation={[-Math.PI / 2, 0, -0.45]}>
        <planeGeometry args={[0.55, 1.55]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.34} />
      </mesh>
      <VillageBicycle3D position={[0.88, 0, -2.18]} rotationY={-0.45} scale={0.96} />

      {/* Overhead Cantilever Signboard ("JALUR SEPEDA KAMPUNG") in upper-right sky */}
      <group position={[-0.12, 0, -2.28]}>
        <mesh position={[0.66, 1.15, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.09, 2.3, 0.09]} />
        </mesh>
        <mesh position={[0.12, 2.22, 0]} material={darkWoodMat} castShadow>
          <boxGeometry args={[1.18, 0.075, 0.075]} />
        </mesh>
        <mesh position={[0.02, 1.92, 0.04]} castShadow>
          <boxGeometry args={[1.08, 0.52, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.52} />
        </mesh>
      </group>

      {/* 2 Grounded Seated Figuran relaxing on a 4-legged bench clear of Paijo */}
      <group position={[-2.12, 0, -2.55]} rotation={[0, 0.36, 0]}>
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
 * Location 3: Teras Pos Senja Finale ("RUMAH KAMPUNG • JAM 5 SANTAI") — brick plaza, curbed lawn,
 * twilight asphalt lane behind, glowing gazebo + string bulbs, poster "HITUNGAN TUA DI JALAN",
 * foreground enamel kettle stool, AngkotKomuterVan3D, VillageBicycle3D, and 2 grounded figuran.
 */
export const TerasPosSenjaFinaleEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getTerasSenjaSignTexture(), []);
  const posterTex = useMemo(() => getKomuterPosterTexture(), []);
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
      {/* Distant twilight hills */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -12]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#365314" roughness={0.96} />
      </mesh>
      {[
        [-8, -0.5, -20, 10, 3.8, 5, "#2d5234"],
        [1, -0.4, -22, 12, 4.5, 6, "#264730"],
        [10, -0.5, -19, 9, 3.5, 5, "#365f38"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]} scale={[sx as number, sy as number, sz as number]}>
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}

      {/* Foreground warm brick plaza (top strictly y = 0, z = +2.6..-2.15) */}
      <mesh position={[0, -0.02, 0.225]} receiveShadow>
        <boxGeometry args={[20, 0.04, 4.75]} />
        <meshStandardMaterial map={dirtTex} color="#b99c7c" roughness={0.92} />
      </mesh>
      {/* Front stone park curb */}
      <mesh position={[0, 0.014, -2.18]} castShadow receiveShadow>
        <boxGeometry args={[20, 0.036, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Village park lawn (top strictly y = 0, z = -2.18..-3.55) */}
      <mesh position={[0, -0.024, -2.865]} receiveShadow>
        <boxGeometry args={[22, 0.048, 1.37]} />
        <meshStandardMaterial color="#3f6212" roughness={0.92} />
      </mesh>
      {/* Rear stone park curb */}
      <mesh position={[0, 0.014, -3.58]} castShadow receiveShadow>
        <boxGeometry args={[22, 0.036, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {/* Rear twilight asphalt lane (top strictly y = 0, z = -3.58..-6.40) */}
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

      <VillageTree position={[-4.2, 0, -6.5]} scale={1.2} tint="#14532d" />
      <VillageTree position={[4.2, 0, -6.5]} scale={1.16} tint="#166534" />
      <KampungLampPost position={[3.25, 0, -3.35]} />

      {/* Open-Sided Timber Village Gazebo (wide posts clear of camera rays!) */}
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
        <mesh position={[0.32, 2.52, 0.48]} castShadow>
          <boxGeometry args={[1.22, 0.5, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.52} />
        </mesh>
      </group>

      {/* Freestanding Poster Frame grounded on y = 0 ("HITUNGAN TUA DI JALAN") */}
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

      {/* Foreground 4-legged wooden stool beside Paijo w/ steaming enamel kettle */}
      <group position={[-1.0, 0, 0.14]}>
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
        <EnamelKopiTableSet frame={frame} position={[0, 0.36, 0]} />
      </group>

      {/* Grounded Background Storytelling Continuity (clean silhouettes on y = 0!) */}
      <mesh position={[2.28, 0.004, -4.35]} rotation={[-Math.PI / 2, 0, -0.78]}>
        <planeGeometry args={[1.1, 2.15]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.42} />
      </mesh>
      <AngkotKomuterVan3D position={[2.28, 0, -4.35]} rotationY={-0.78} scale={0.68} />

      <mesh position={[-2.62, 0.004, -4.25]} rotation={[-Math.PI / 2, 0, 0.58]}>
        <planeGeometry args={[0.52, 1.45]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.34} />
      </mesh>
      <VillageBicycle3D position={[-2.62, 0, -4.25]} rotationY={0.58} scale={0.9} />

      <WargaFiguran3D
        frame={frame}
        position={[-1.92, 0, -2.85]}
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
