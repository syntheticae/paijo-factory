import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getBengkelAfternoonSkyTexture,
  getBengkelPosterTexture,
  getBengkelSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Warm 15:30 neighborhood repair shop afternoon lighting rig for Episode 25.
 */
export const WarmBengkelAfternoonRig3D: React.FC = () => {
  const skyTex = useMemo(() => getBengkelAfternoonSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#f7cf92"]} />
      <fog attach="fog" args={["#fae0b3", 17, 45]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#ffeed4", "#6e8f58", 1.15]} />

      <directionalLight
        position={[-5.0, 5.6, 4.5]}
        intensity={2.40}
        color="#ffe6b5"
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

      <directionalLight position={[4.2, 2.8, 3.6]} intensity={0.64} color="#bae6fd" />
      <directionalLight position={[1.0, 3.0, -5.0]} intensity={1.14} color="#fdba74" />
    </>
  );
};

/**
 * Reusable red-yellow motor oil bottle + mini wrench prop for Episode 25.
 * Bottle body shifted outward (x = 0.050) to clear seated palm and benchTopY = 0.446.
 */
export const OliBottleProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const bottleGeo = useMemo(
    () => new RoundedBoxGeometry(0.088, 0.146, 0.056, 2, 0.012),
    []
  );

  return (
    <group scale={scale}>
      {/* Neck Grip Held at Origin */}
      <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.026, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#facc15" roughness={0.42} />
      </mesh>

      {/* Oil Bottle Body Shifted Outward x = 0.050 */}
      <group position={[0.050, -0.106, 0.008]} rotation={[0.04, 0.14, -0.05]}>
        <mesh geometry={bottleGeo} castShadow>
          <meshStandardMaterial color="#dc2626" roughness={0.38} />
        </mesh>
        {/* Golden Oil Label Band */}
        <mesh position={[0, -0.005, 0.029]}>
          <boxGeometry args={[0.072, 0.074, 0.004]} />
          <meshStandardMaterial color="#facc15" roughness={0.44} />
        </mesh>
        {/* Oil Spout & Cap */}
        <mesh position={[-0.016, 0.086, 0]}>
          <cylinderGeometry args={[0.014, 0.018, 0.032, 12]} />
          <meshStandardMaterial color="#facc15" roughness={0.40} />
        </mesh>
        {/* Mini Silver Wrench Tucked Beside Bottle */}
        <mesh position={[0.048, 0.015, 0]} rotation={[0, 0, -0.14]} castShadow>
          <boxGeometry args={[0.014, 0.125, 0.008]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.78} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Teras Bengkel "Sabar Motor — Mogok? Dorong Aja Dulu!" (15:30) with stacked tires,
 * red mechanic toolbox, oil drum, bench (top STRICTLY y = 0.446), signboard & TARIF RESMI poster.
 */
export const TerasBengkelEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#f5f0e1", "bengkel_wall"),
    []
  );
  const signTex = useMemo(() => getBengkelSignTexture(), []);
  const posterTex = useMemo(() => getBengkelPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8c572e", roughness: 0.74 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.48, metalness: 0.52 }),
    []
  );

  return (
    <group>
      {/* Grass Verge & Oil-Dappled Asphalt Strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#5d943c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#525a66" roughness={0.92} />
      </mesh>

      {/* Flush Concrete Workshop Terrace Floor (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#eab308" : "#1e293b"} roughness={0.80} />
        </mesh>
      ))}

      {/* Bengkel Storefront Building */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.84, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.84, 0.04]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.68} />
        </mesh>

        {/* Left Service Window With Clean Upper TARIF RESMI BENGKEL Poster */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#0f172a" roughness={0.60} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.34} />
          </mesh>
          {/* High-Contrast TARIF RESMI BENGKEL Satirical Poster (Clear of Peci) */}
          <mesh position={[0.04, 0.27, 0.028]}>
            <planeGeometry args={[0.86, 0.53]} />
            <meshStandardMaterial map={posterTex} roughness={0.48} />
          </mesh>
          {/* Lower Shelf With Red & Yellow Spare Oil Bottles */}
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.012]} />
            <meshStandardMaterial color="#334155" roughness={0.58} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#475569" roughness={0.58} />
          </mesh>
          {[
            [-0.42, -0.32, "#dc2626"],
            [-0.14, -0.32, "#facc15"],
            [0.14, -0.32, "#2563eb"],
            [0.42, -0.32, "#16a34a"],
          ].map(([bx, by, col], idx) => (
            <mesh key={idx} position={[bx as number, by as number, 0.036]}>
              <boxGeometry args={[0.08, 0.16, 0.05]} />
              <meshStandardMaterial color={col as string} roughness={0.40} />
            </mesh>
          ))}
        </group>

        {/* Workshop Rolling Door Frame */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#0f172a" roughness={0.60} />
          </mesh>
          <mesh position={[0, 0.04, 0.020]}>
            <planeGeometry args={[1.12, 1.76]} />
            <meshStandardMaterial color="#64748b" roughness={0.52} metalness={0.38} />
          </mesh>
        </group>

        {/* Corrugated Garage Awning Trim */}
        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.58} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#facc15" roughness={0.52} />
        </mesh>
      </group>

      {/* Wooden Customer Waiting Bench (Top STRICTLY y = 0.446!) */}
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
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.10, 0.045]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={steelMat} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Stacked Motorcycle Tires & Red Toolbox Left Side */}
      <group position={[-1.36, 0, -0.66]}>
        {[0.08, 0.24, 0.40].map((ty, idx) => (
          <mesh key={idx} position={[0, ty, 0]} rotation={[Math.PI / 2, 0, idx * 0.2]} castShadow>
            <torusGeometry args={[0.17, 0.068, 10, 20]} />
            <meshStandardMaterial color="#1f2937" roughness={0.86} />
          </mesh>
        ))}
        <mesh position={[0, 0.56, 0]} castShadow>
          <boxGeometry args={[0.32, 0.16, 0.20]} />
          <meshStandardMaterial color="#dc2626" roughness={0.44} metalness={0.35} />
        </mesh>
      </group>

      {/* Blue Oil Drum Back-Right */}
      <group position={[1.28, 0, -1.68]}>
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.76, 18]} />
          <meshStandardMaterial color="#0284c7" roughness={0.52} metalness={0.32} />
        </mesh>
      </group>

      {/* Cantilever Garage Signboard ("BENGKEL SABAR MOTOR / MOGOK? DORONG AJA DULU!") */}
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.98, 1.30, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.60, 12]} />
        </mesh>
        <mesh position={[0.50, 2.52, 0]} material={steelMat} castShadow>
          <boxGeometry args={[1.02, 0.055, 0.055]} />
        </mesh>
        {[-0.26, 0.26].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.41, 0]} material={steelMat}>
            <boxGeometry args={[0.028, 0.16, 0.028]} />
          </mesh>
        ))}
        <mesh position={[0.46, 2.22, 0.01]} castShadow>
          <boxGeometry args={[0.92, 0.38, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.44} />
        </mesh>
      </group>

      {/* Distant Kampung House & Swaying Palms */}
      <group position={[-3.8, 0, -11.4]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.5, 2.2, 2.1]} />
          <meshStandardMaterial color="#efe3cd" roughness={0.88} />
        </mesh>
        <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[2.05, 1.0, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.86} />
        </mesh>
      </group>
      {[
        [-10.6, 0, -11.0],
        [10.8, 0, -11.2],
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
