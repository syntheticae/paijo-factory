import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getBambooTexture,
  getDesaMiddaySkyTexture,
  getDesaWelcomeSignTexture,
  getDirtRoadTexture,
  getKolamMancingSignTexture,
  getSawahTerraceTexture,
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
      <meshStandardMaterial color="#22c55e" roughness={0.88} />
    </mesh>
  </group>
);

/** Shared lush planted green Indonesian rice terraces receding into the horizon (zero bright cyan water). */
const SteppedSawahBackdrop: React.FC<{ zStart?: number; baseY?: number }> = ({
  zStart = -5.4,
  baseY = -0.22,
}) => {
  const sawahTex = useMemo(() => getSawahTerraceTexture(), []);
  const moundGeo = useMemo(() => new THREE.SphereGeometry(0.28, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), []);
  const matA = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3d7e24", roughness: 0.94 }), []);
  const matB = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4e942b", roughness: 0.93 }), []);
  const matC = useMemo(() => new THREE.MeshStandardMaterial({ color: "#61a632", roughness: 0.92 }), []);
  const soilMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#6e4d2a", roughness: 0.95 }), []);
  const capMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4e8120", roughness: 0.94 }), []);

  const mounds = useMemo(() => {
    const out: Array<{ x: number; y: number; z: number; variant: number; sx: number; sy: number; sz: number }> = [];
    for (let row = 0; row < 4; row++) {
      const zCenter = zStart - row * 2.08;
      const bedTopY = baseY - row * 0.08 + 0.04;
      for (const dz of [-0.54, 0.0, 0.54]) {
        const offset = (row % 2) * 0.42 + (dz === 0 ? 0.28 : 0);
        for (let i = -7; i <= 7; i++) {
          const idx = Math.abs(i * 19 + row * 29 + Math.round(dz * 10));
          out.push({
            x: i * 1.1 + offset,
            y: bedTopY + 0.02,
            z: zCenter + dz,
            variant: idx % 3,
            sx: 2.35 + (idx % 3) * 0.28,
            sy: 0.48 + (idx % 2) * 0.14,
            sz: 1.18 + (idx % 2) * 0.18,
          });
        }
      }
    }
    return out;
  }, [zStart, baseY]);

  const mats = [matA, matB, matC];

  return (
    <group>
      {/* Expansive dark-green rice-valley floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, baseY - 0.34, zStart - 8]} receiveShadow>
        <planeGeometry args={[64, 48]} />
        <meshStandardMaterial color="#315a21" roughness={0.96} />
      </mesh>

      {/* 4 stepped planted green rice-terrace beds separated by earthen-and-grass pematang bunds */}
      {[0, 1, 2, 3].map((idx) => {
        const tz = zStart - idx * 2.08;
        const ty = baseY - idx * 0.08;
        return (
          <group key={idx}>
            <mesh position={[0, ty, tz]} receiveShadow>
              <boxGeometry args={[30, 0.08, 1.92]} />
              <meshStandardMaterial
                map={sawahTex}
                color={idx % 2 === 0 ? "#6fb13b" : "#5e9e32"}
                roughness={0.94}
                metalness={0}
              />
            </mesh>

            {/* Continuous lush green crop hedges covering the paddy bed */}
            {[-0.54, 0, 0.54].map((dz, ri) => (
              <mesh
                key={ri}
                position={[0, ty + 0.08, tz + dz]}
                material={mats[(idx + ri) % 3]}
                receiveShadow
              >
                <boxGeometry args={[28, 0.1, 0.44]} />
              </mesh>
            ))}

            {/* Raised earthy-brown pematang wall + lush grass cap */}
            <mesh position={[0, ty + 0.04, tz - 1.02]} material={soilMat} receiveShadow>
              <boxGeometry args={[30, 0.16, 0.36]} />
            </mesh>
            <mesh position={[0, ty + 0.13, tz - 1.02]} material={capMat} receiveShadow>
              <boxGeometry args={[30, 0.06, 0.4]} />
            </mesh>
          </group>
        );
      })}

      {/* Soft continuous undulating leafy rice-foliage mounds along every terrace row */}
      {mounds.map((m, idx) => (
        <mesh
          key={idx}
          geometry={moundGeo}
          material={mats[m.variant]}
          position={[m.x, m.y, m.z]}
          scale={[m.sx, m.sy, m.sz]}
        />
      ))}

      {/* Distant low green hills framing horizon */}
      {[
        [-8, -0.6, -20, 9, 3.6, 5, "#4d8b5b"],
        [1, -0.5, -22, 12, 4.4, 6, "#3f7b4f"],
        [10, -0.6, -19, 8.5, 3.4, 5, "#559464"],
      ].map(([x, y, z, sx, sy, sz, col], idx) => (
        <mesh
          key={idx}
          position={[x as number, y as number, z as number]}
          scale={[sx as number, sy as number, sz as number]}
        >
          <sphereGeometry args={[1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={col as string} roughness={0.96} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Reusable physically grounded wooden stilt-pier ("dermaga pemancingan").
 * Deck plank top strictly y = 0; real 4-legged bench top strictly y = 0.446.
 */
const WoodenFishingDock3D: React.FC<{
  position: [number, number, number];
  width: number;
  depth: number;
  benchZ: number;
  waterY?: number;
  children?: React.ReactNode;
}> = ({ position, width, depth, benchZ, waterY = -0.34, children }) => {
  const timberDarkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5c3c24", roughness: 0.86 }),
    []
  );
  const deckWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8c613b", roughness: 0.8 }),
    []
  );

  const plankCount = Math.max(4, Math.round(width / 0.28));
  const plankStep = width / plankCount;
  const pxOff = width / 2 - 0.12;
  const pzOff = depth / 2 - 0.12;

  return (
    <group position={position}>
      {/* Soft dark contact shadow on pond water directly under the pier */}
      <mesh position={[0, waterY + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width + 0.18, depth + 0.18]} />
        <meshBasicMaterial color="#064e3b" transparent opacity={0.44} />
      </mesh>

      {/* Dark timber structural sub-frame (below planks, zero z-fighting) */}
      <mesh position={[0, -0.08, 0]} material={timberDarkMat} castShadow receiveShadow>
        <boxGeometry args={[width - 0.04, 0.1, depth - 0.04]} />
      </mesh>

      {/* Perimeter outer fascia beams */}
      {[-depth / 2 + 0.03, depth / 2 - 0.03].map((fz, idx) => (
        <mesh key={idx} position={[0, -0.065, fz]} material={timberDarkMat} castShadow>
          <boxGeometry args={[width + 0.04, 0.13, 0.06]} />
        </mesh>
      ))}
      {[-width / 2 + 0.03, width / 2 - 0.03].map((fx, idx) => (
        <mesh key={idx} position={[fx, -0.065, 0]} material={timberDarkMat} castShadow>
          <boxGeometry args={[0.06, 0.13, depth]} />
        </mesh>
      ))}

      {/* Individual weathered wooden deck planks (top strictly y = 0) */}
      {Array.from({ length: plankCount }).map((_, idx) => {
        const px = -width / 2 + (idx + 0.5) * plankStep;
        return (
          <mesh key={idx} position={[px, -0.015, 0]} material={deckWoodMat} receiveShadow>
            <boxGeometry args={[plankStep - 0.025, 0.03, depth - 0.08]} />
          </mesh>
        );
      })}

      {/* 4 sturdy vertical corner pilings plunging deep into the pond water */}
      {[
        [-pxOff, -pzOff],
        [pxOff, -pzOff],
        [-pxOff, pzOff],
        [pxOff, pzOff],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, -0.27, pz]} material={timberDarkMat} castShadow>
          <cylinderGeometry args={[0.065, 0.075, 0.58, 8]} />
        </mesh>
      ))}

      {/* Horizontal timber cross-braces connecting pilings just above waterline */}
      {[-pzOff, pzOff].map((bz, idx) => (
        <mesh key={idx} position={[0, -0.22, bz]} material={timberDarkMat} castShadow>
          <boxGeometry args={[width - 0.2, 0.06, 0.06]} />
        </mesh>
      ))}
      {[-pxOff, pxOff].map((bx, idx) => (
        <mesh key={idx} position={[bx, -0.22, 0]} material={timberDarkMat} castShadow>
          <boxGeometry args={[0.06, 0.06, depth - 0.2]} />
        </mesh>
      ))}

      {/* Real 4-legged wooden fishing bench (seat top strictly y = 0.446!) */}
      <group position={[0, 0, benchZ]}>
        <mesh position={[0, 0.416, 0]} material={deckWoodMat} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.06, 0.42]} />
        </mesh>
        {[
          [-0.28, -0.14],
          [0.28, -0.14],
          [-0.28, 0.14],
          [0.28, 0.14],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.2, lz]} material={timberDarkMat} castShadow>
            <boxGeometry args={[0.07, 0.4, 0.07]} />
          </mesh>
        ))}
      </group>

      {children}
    </group>
  );
};

/**
 * Location 1: Jalan Sawah & Parked City SUV ("B 510W LV") on a wide solid gravel/dirt parking bay,
 * backed by a guardrail, raised earthen pematang path, and lush green terraced sawah.
 * Ground top strictly y = 0; roadside wooden bench top strictly y = 0.446.
 */
export const JalanDesaMobilEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const signTex = useMemo(() => getDesaWelcomeSignTexture(), []);
  const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7c4a26", roughness: 0.84 }), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#52321b", roughness: 0.86 }), []);

  // Petani walks leisurely along the solid grassy pematang path strictly left of the SUV
  const petaniX = -1.78 + ((frame * 0.0018) % 1.05);

  return (
    <group>
      {/* Main village asphalt road strip (top strictly y = 0, z = +2.55..-2.05) */}
      <mesh position={[0, -0.02, 0.25]} receiveShadow>
        <boxGeometry args={[20, 0.04, 4.6]} />
        <meshStandardMaterial color="#6b7280" roughness={0.9} />
      </mesh>
      {/* Subtle asphalt dashed village lane mark */}
      {[-3.2, -1.6, 0, 1.6, 3.2].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.76, 0.08]} />
          <meshBasicMaterial color="#e5e7eb" transparent opacity={0.62} />
        </mesh>
      ))}
      {/* Low concrete/stone roadside curb separating road from dirt parking shoulder */}
      <mesh position={[0, 0.012, -2.06]} receiveShadow castShadow>
        <boxGeometry args={[20, 0.036, 0.12]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.88} />
      </mesh>

      {/* Wide solid warm gravel/dirt roadside parking bay (top strictly y = 0, z = -2.02..-4.62) */}
      <mesh position={[0, -0.024, -3.32]} receiveShadow>
        <boxGeometry args={[22, 0.048, 2.6]} />
        <meshStandardMaterial map={dirtTex} roughness={0.92} />
      </mesh>

      {/* Low rustic wooden roadside guardrail posts + rail separating parking bay from sawah */}
      <group position={[0, 0, -4.64]}>
        {[-6.0, -4.8, -3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6, 4.8, 6.0].map((gx, idx) => (
          <mesh key={idx} position={[gx, 0.24, 0]} material={darkWoodMat} castShadow>
            <boxGeometry args={[0.09, 0.48, 0.09]} />
          </mesh>
        ))}
        <mesh position={[0, 0.36, 0.03]} material={woodMat} castShadow>
          <boxGeometry args={[12.4, 0.06, 0.05]} />
        </mesh>
      </group>

      {/* Solid raised grassy pematang embankment directly behind guardrail (top strictly y = 0) */}
      <mesh position={[0, -0.08, -5.15]} receiveShadow>
        <boxGeometry args={[24, 0.16, 1.1]} />
        <meshStandardMaterial color="#5a8f22" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.14, -5.7]} receiveShadow>
        <boxGeometry args={[24, 0.24, 0.22]} />
        <meshStandardMaterial color="#785430" roughness={0.95} />
      </mesh>

      {/* Lush Planted Green Stepped Sawah Valley Backdrop */}
      <SteppedSawahBackdrop zStart={-6.7} baseY={-0.24} />

      {/* Lush trees framing the valley edges */}
      <TropicalTree position={[-4.2, -0.08, -5.6]} scale={1.15} tint="#15803d" />
      <TropicalTree position={[4.1, -0.1, -5.8]} scale={1.2} tint="#166534" />
      <TropicalTree position={[-2.1, -0.16, -8.4]} scale={1.0} tint="#15803d" />
      <TropicalTree position={[2.6, -0.18, -9.0]} scale={1.08} tint="#16a34a" />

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
          <mesh key={idx} position={[lx, 0.2, lz]} material={darkWoodMat} castShadow>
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

      {/* Grounded Pearl-White City SUV ("B 510W LV") squarely on solid gravel/dirt bay + contact shadow */}
      <mesh position={[1.02, 0.004, -3.4]} rotation={[-Math.PI / 2, 0, -0.86]}>
        <planeGeometry args={[1.38, 2.72]} />
        <meshBasicMaterial color="#1c1917" transparent opacity={0.34} />
      </mesh>
      <CitySuvCar3D frame={frame} position={[1.02, 0, -3.4]} rotationY={-0.86} scale={0.76} />

      {/* Background Non-Speaking Figuran: Petani Caping on solid grassy pematang + Warga Ibu on shoulder */}
      <WargaFiguran3D
        frame={frame}
        position={[petaniX, 0, -5.02]}
        rotationY={Math.PI * 0.42}
        variant="petani_caping"
        walkPhase={frame * 0.16}
        scale={0.88}
      />
      <WargaFiguran3D
        frame={frame}
        position={[-1.08, 0, -2.28]}
        rotationY={0.48}
        variant="warga_ibu"
        headTurn={0.18}
        scale={0.94}
      />
    </group>
  );
};

/**
 * Location 2: Tepi Kali & Spot Mancing ("KOLAM SANTAI DESA") with elevated timber stilt-piers,
 * realistic earthen far riverbank, stone signboard footing, and lush green sawah backdrop.
 * Timber deck top strictly y = 0; fishing bench top strictly y = 0.446; pond water y = -0.34.
 */
export const SpotMancingKaliEnv3D: React.FC<{ frame: number }> = ({ frame }) => {
  const signTex = useMemo(() => getKolamMancingSignTexture(), []);
  const timberDarkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5c3c24", roughness: 0.86 }), []);
  const deckWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8c613b", roughness: 0.8 }), []);

  const waterY = -0.34;

  return (
    <group>
      {/* Natural village fish-pond teal-green water (clear 34cm drop below wooden piers!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, waterY, -3.5]} receiveShadow>
        <planeGeometry args={[42, 34]} />
        <meshPhysicalMaterial
          color="#0f766e"
          roughness={0.18}
          metalness={0.12}
          clearcoat={0.78}
          clearcoatRoughness={0.16}
        />
      </mesh>

      {/* Soft subtle specular water ripples */}
      {[-2.4, -1.0, 0.15, 1.3, 2.5].map((rx, idx) => {
        const flowZ = -1.35 - ((frame * 0.028 + idx * 0.95) % 3.1);
        return (
          <mesh
            key={idx}
            position={[rx + Math.sin(frame * 0.04 + idx) * 0.12, waterY + 0.012, flowZ]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.72, 0.085]} />
            <meshBasicMaterial color="#99f6e4" transparent opacity={0.36} />
          </mesh>
        );
      })}

      {/* Floating Lotus Pads & Pink Blossoms on pond surface */}
      {[
        [-0.58, -1.95, 0.22, true],
        [0.42, -1.65, 0.2, true],
        [1.15, -3.35, 0.22, false],
        [-1.35, -3.55, 0.25, true],
        [0.05, -3.25, 0.21, false],
      ].map(([lx, lz, r, hasFlower], idx) => (
        <group key={idx} position={[lx as number, waterY + 0.016, lz as number]}>
          <mesh rotation={[-Math.PI / 2, 0, idx * 0.7]}>
            <circleGeometry args={[r as number, 16, 0.25, Math.PI * 1.85]} />
            <meshStandardMaterial color="#16a34a" roughness={0.62} />
          </mesh>
          {hasFlower && (
            <mesh position={[0, 0.032, 0]}>
              <sphereGeometry args={[0.056, 8, 6]} />
              <meshStandardMaterial color="#f472b6" roughness={0.48} />
            </mesh>
          )}
        </group>
      ))}

      {/* Realistic Far Pond Riverbank: brown earthen wall + mossy waterline stones + lush green grass top */}
      <group>
        <mesh position={[0, -0.23, -4.74]} receiveShadow>
          <boxGeometry args={[28, 0.38, 0.32]} />
          <meshStandardMaterial color="#6b4b2a" roughness={0.95} />
        </mesh>
        <mesh position={[0, -0.08, -5.6]} receiveShadow>
          <boxGeometry args={[28, 0.16, 1.85]} />
          <meshStandardMaterial color="#5d8f24" roughness={0.92} />
        </mesh>
        {[
          [-3.2, -0.24, -4.56, 0.36, 0.2, 0.24, "#64748b"],
          [-2.05, -0.26, -4.58, 0.28, 0.18, 0.22, "#57534e"],
          [-0.85, -0.23, -4.55, 0.34, 0.22, 0.26, "#64748b"],
          [0.35, -0.25, -4.58, 0.3, 0.18, 0.22, "#57534e"],
          [1.65, -0.23, -4.56, 0.38, 0.2, 0.26, "#64748b"],
          [2.85, -0.26, -4.58, 0.32, 0.18, 0.22, "#57534e"],
        ].map(([sx, sy, sz, rx, ry, rz, col], idx) => (
          <mesh
            key={idx}
            position={[sx as number, sy as number, sz as number]}
            scale={[rx as number, ry as number, rz as number]}
            castShadow
            receiveShadow
          >
            <dodecahedronGeometry args={[0.85, 0]} />
            <meshStandardMaterial color={col as string} roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Lush Planted Green Stepped Sawah Valley behind the far riverbank */}
      <SteppedSawahBackdrop zStart={-7.2} baseY={-0.18} />
      <TropicalTree position={[-3.8, -0.04, -6.6]} scale={1.12} tint="#15803d" />
      <TropicalTree position={[3.9, -0.08, -6.8]} scale={1.18} tint="#166534" />

      {/* Main Elevated Wooden Fishing Deck (top strictly y = 0, z = +1.44..-1.12) */}
      <group>
        <mesh position={[0, -0.08, 0.16]} material={timberDarkMat} receiveShadow>
          <boxGeometry args={[4.6, 0.1, 2.56]} />
        </mesh>
        {/* Thick rear timber fascia edge beam clearly marking the drop to water */}
        <mesh position={[0, -0.05, -1.1]} material={timberDarkMat} castShadow>
          <boxGeometry args={[4.68, 0.14, 0.1]} />
        </mesh>
        {/* 11 individual weathered planks flush at y = 0 */}
        {Array.from({ length: 11 }).map((_, idx) => (
          <mesh
            key={idx}
            position={[-2.05 + idx * 0.41, -0.015, 0.16]}
            material={deckWoodMat}
            receiveShadow
          >
            <boxGeometry args={[0.38, 0.03, 2.46]} />
          </mesh>
        ))}
        {/* 4 sturdy rear timber pilings plunging down into water */}
        {[-2.05, -0.72, 0.72, 2.05].map((px, idx) => (
          <mesh key={idx} position={[px, -0.32, -1.06]} material={timberDarkMat} castShadow>
            <cylinderGeometry args={[0.08, 0.095, 0.58, 8]} />
          </mesh>
        ))}
        {/* 2 corner dock bollards rising cleanly above deck edge */}
        {[-1.85, 1.85].map((bx, idx) => (
          <mesh key={idx} position={[bx, 0.2, -1.08]} material={timberDarkMat} castShadow>
            <cylinderGeometry args={[0.06, 0.068, 0.48, 8]} />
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

      {/* Spot Mancing Signboard ("KOLAM SANTAI DESA") anchored in stone/concrete footing */}
      <group position={[-0.22, 0, -1.92]}>
        {/* Vertical post extending deep into pond water & stone footing */}
        <mesh position={[0.66, 0.925, 0]} material={timberDarkMat} castShadow>
          <boxGeometry args={[0.085, 2.75, 0.085]} />
        </mesh>
        <mesh position={[0.66, -0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.14, 0.17, 0.46, 10]} />
          <meshStandardMaterial color="#64748b" roughness={0.92} />
        </mesh>
        <mesh position={[0.66, 0.1, 0]} material={timberDarkMat} castShadow>
          <cylinderGeometry args={[0.105, 0.105, 0.06, 10]} />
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

      {/* Left Stilt Fishing Pier + Pemancing Bapak + Bucket */}
      <WoodenFishingDock3D position={[-1.46, 0, -2.1]} width={1.42} depth={1.16} benchZ={-0.16} waterY={waterY}>
        <WargaFiguran3D
          frame={frame}
          position={[-0.06, 0, -0.06]}
          rotationY={0.48}
          variant="pemancing_bapak"
          sit
          holdingRod
          scale={0.92}
        />
        <FishBucketProp3D frame={frame} position={[0.38, 0, 0.22]} scale={0.9} />
      </WoodenFishingDock3D>

      {/* Right Stilt Fishing Pier + Pemancing Pemuda + Bucket */}
      <WoodenFishingDock3D position={[1.12, 0, -2.42]} width={1.34} depth={1.1} benchZ={-0.14} waterY={waterY}>
        <WargaFiguran3D
          frame={frame}
          position={[0.04, 0, -0.04]}
          rotationY={-0.55}
          variant="pemancing_pemuda"
          sit
          holdingRod
          scale={0.9}
        />
        <FishBucketProp3D frame={frame} position={[-0.36, 0, 0.2]} scale={0.88} />
      </WoodenFishingDock3D>
    </group>
  );
};

/**
 * Location 3: Open-Sided Bamboo Saung Sawah Finale grounded on packed-earth terrace + solid grassy
 * village lawn + dry gravel roadside parking bay for the City SUV + raised pematang path.
 * Ground top strictly y = 0; saung & lawn bench top strictly y = 0.446.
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
      {/* Flat sunny packed-earth terrace around saung (top strictly y = 0, z = +2.60..-1.95) */}
      <mesh position={[0, -0.02, 0.325]} receiveShadow>
        <boxGeometry args={[12, 0.04, 4.55]} />
        <meshStandardMaterial map={dirtTex} roughness={0.92} />
      </mesh>
      {/* Continuous solid lush grassy village lawn behind saung (top strictly y = 0, z = -1.95..-3.28) */}
      <mesh position={[0, -0.024, -2.615]} receiveShadow>
        <boxGeometry args={[18, 0.048, 1.33]} />
        <meshStandardMaterial color="#65a30d" roughness={0.92} />
      </mesh>

      {/* Solid raised gravel/dirt roadside parking bay on the right (top strictly y = 0, x = +0.82..+7.0, z = -3.28..-5.80) */}
      <mesh position={[3.91, -0.04, -4.54]} receiveShadow>
        <boxGeometry args={[6.18, 0.08, 2.52]} />
        <meshStandardMaterial map={dirtTex} color="#d6cfc2" roughness={0.94} />
      </mesh>
      {/* Low stone curb clearly separating grassy village lawn from compacted gravel parking bay */}
      <mesh position={[3.91, 0.012, -3.28]} receiveShadow castShadow>
        <boxGeometry args={[6.18, 0.036, 0.1]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.88} />
      </mesh>
      {/* Brown earthen retaining wall along left drop edge of parking bay */}
      <mesh position={[0.8, -0.14, -5.05]} receiveShadow>
        <boxGeometry args={[0.2, 0.26, 1.5]} />
        <meshStandardMaterial color="#785430" roughness={0.95} />
      </mesh>
      {/* Low rustic wooden roadside posts along left shoulder of the parking bay */}
      {[-3.65, -4.4, -5.15].map((pz, idx) => (
        <mesh key={idx} position={[0.86, 0.2, pz]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.08, 0.4, 0.08]} />
        </mesh>
      ))}

      {/* Solid raised grassy/earthy pematang farmer path on the left (top strictly y = 0, x = -5.8..+0.82, z = -3.28..-4.30) */}
      <mesh position={[-2.49, -0.08, -3.79]} receiveShadow>
        <boxGeometry args={[6.62, 0.16, 1.02]} />
        <meshStandardMaterial color="#5a8f22" roughness={0.92} />
      </mesh>
      <mesh position={[-2.49, -0.14, -4.3]} receiveShadow>
        <boxGeometry args={[6.62, 0.24, 0.2]} />
        <meshStandardMaterial color="#785430" roughness={0.95} />
      </mesh>

      {/* Lush Planted Green Stepped Sawah Valley + Horizon (zero bright cyan water) */}
      <SteppedSawahBackdrop zStart={-5.4} baseY={-0.22} />
      <TropicalTree position={[-4.0, -0.08, -5.0]} scale={1.18} tint="#15803d" />
      <TropicalTree position={[4.2, -0.08, -5.6]} scale={1.14} tint="#166534" />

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
          <boxGeometry args={[1.22, 0.5, 0.045]} />
          <meshStandardMaterial map={signTex} roughness={0.55} />
        </mesh>
      </group>

      {/* Freestanding Bamboo Poster Frame grounded on solid village lawn ("TARIF SLOW LIVING KOTA") */}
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

      {/* Grounded SUV on dry gravel/dirt roadside parking bay + contact shadow */}
      <mesh position={[1.95, 0.004, -4.3]} rotation={[-Math.PI / 2, 0, -0.88]}>
        <planeGeometry args={[1.34, 2.66]} />
        <meshBasicMaterial color="#1c1917" transparent opacity={0.34} />
      </mesh>
      <CitySuvCar3D frame={frame} position={[1.95, 0, -4.3]} rotationY={-0.88} scale={0.74} />

      {/* Petani Caping firmly grounded on solid grassy pematang path */}
      <WargaFiguran3D
        frame={frame}
        position={[-1.72, 0, -3.58]}
        rotationY={0.78}
        variant="petani_caping"
        walkPhase={frame * 0.14}
        scale={0.86}
      />

      {/* Pemancing Bapak relaxing on a REAL 4-legged wooden bench on the solid grassy village lawn */}
      <group position={[1.04, 0, -2.58]}>
        <mesh position={[0, 0.416, -0.1]} material={darkWoodMat} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.06, 0.4]} />
        </mesh>
        {[
          [-0.28, -0.24],
          [0.28, -0.24],
          [-0.28, 0.04],
          [0.28, 0.04],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.2, lz]} material={darkWoodMat} castShadow>
            <boxGeometry args={[0.07, 0.4, 0.07]} />
          </mesh>
        ))}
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
      <FishBucketProp3D frame={frame} position={[0.66, 0, -2.44]} scale={0.86} />
    </group>
  );
};
