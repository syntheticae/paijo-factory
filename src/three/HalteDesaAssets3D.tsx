import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getHalteRouteBoardTexture,
  getHalteSignTexture,
  getOvercastAfternoonSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Breezy 15:15 partly-cloudy afternoon lighting rig for Episode 10 Halte Desa scenes:
 * cool overcast pastel sky dome, diffused afternoon directional sun & sky fill.
 */
export const OvercastAfternoonRig3D: React.FC = () => {
  const skyTex = useMemo(() => getOvercastAfternoonSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#b4c9db"]} />
      <fog attach="fog" args={["#cedbe6", 15, 42]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#deebf7", "#7c776b", 1.15]} />

      <directionalLight
        position={[-4.5, 6.4, 4.0]}
        intensity={2.05}
        color="#fff4e0"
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

      <directionalLight position={[4.2, 3.0, 3.5]} intensity={0.72} color="#d3e6f7" />
      <directionalLight position={[1.0, 3.0, -5.0]} intensity={1.05} color="#f7eedc" />
    </>
  );
};

/**
 * Reusable glossy slate-blue half-face scooter helmet held by its chinstrap/rim at palm origin (0,0,0).
 * Shell is offset by [0.036, -0.115, 0] to hang cleanly outside hip/culottes with zero clipping.
 */
export const HelmetProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Short Nylon Strap Loop Bridging Palm Origin [0,0,0] Down to Shell Rim */}
      <mesh position={[0.012, -0.026, 0]} rotation={[0, 0, 0.28]}>
        <boxGeometry args={[0.012, 0.056, 0.022]} />
        <meshStandardMaterial color="#1e293b" roughness={0.84} />
      </mesh>

      {/* Main Half-Face Scooter Helmet Shell Offset Outside Right Thigh */}
      <group position={[0.036, -0.115, 0]} rotation={[0.12, 0.28, -0.18]}>
        {/* Outer Glossy Slate Dome */}
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.108, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
          <meshPhysicalMaterial
            color="#2563eb"
            roughness={0.22}
            clearcoat={0.85}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Cream Center Racing Stripe Over Crown */}
        <mesh scale={[0.26, 1.015, 1.015]}>
          <sphereGeometry args={[0.108, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.60]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.32} />
        </mesh>

        {/* Rubber Rim Trim Around Opening */}
        <mesh position={[0, -0.038, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.100, 0.009, 8, 20]} />
          <meshStandardMaterial color="#0f172a" roughness={0.75} />
        </mesh>

        {/* Tinted Half-Visor Shield */}
        <mesh position={[0, -0.022, 0.058]} rotation={[0.18, 0, 0]} castShadow>
          <cylinderGeometry args={[0.104, 0.106, 0.068, 16, 1, true, -Math.PI * 0.34, Math.PI * 0.68]} />
          <meshPhysicalMaterial
            color="#1e293b"
            roughness={0.14}
            metalness={0.1}
            clearcoat={0.9}
            transparent
            opacity={0.76}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
};

/** Halte Desa Sore Berawan (15:15) bus shelter set with steel-wood bench, route panel & grounded sign. */
export const HalteDesaEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const signTex = useMemo(() => getHalteSignTexture(), []);
  const routeBoardTex = useMemo(() => getHalteRouteBoardTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const plasterTex = useMemo(
    () => getWeatheredPlasterTexture("#f0e3cb", "halte_house"),
    []
  );

  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.46, metalness: 0.48 }),
    []
  );
  const halteBlueMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1d4ed8", roughness: 0.56, metalness: 0.18 }),
    []
  );
  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#a47143", roughness: 0.72 }),
    []
  );

  return (
    <group>
      {/* Rural Grass Verge Behind Shelter */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#679745" roughness={0.94} />
      </mesh>

      {/* Village Asphalt Street & Dashed Center Line In Front */}
      <mesh position={[0, -0.028, 2.25]} receiveShadow>
        <boxGeometry args={[24, 0.04, 2.5]} />
        <meshStandardMaterial color="#4b5563" roughness={0.92} />
      </mesh>
      {[-3.6, -1.8, 0.0, 1.8, 3.6].map((dx, idx) => (
        <mesh key={idx} position={[dx, -0.006, 2.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.85, 0.07]} />
          <meshStandardMaterial color="#facc15" roughness={0.8} />
        </mesh>
      ))}

      {/* Flush Light-Gray Concrete Halte Platform (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.62]} receiveShadow>
        <boxGeometry args={[8.4, 0.04, 3.5]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.84} />
      </mesh>
      {/* Classic Black-White Indonesian Platform Curb Blocks */}
      {[-3.0, -1.8, -0.6, 0.6, 1.8, 3.0].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.008, 1.12]} receiveShadow>
          <boxGeometry args={[1.16, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#1e293b" : "#f8fafc"} roughness={0.82} />
        </mesh>
      ))}

      {/* Steel-and-Wood Bus Stop Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Open-Back Village Steel Halte Shelter Canopy & Route Windbreak Panel (z = -1.68) */}
      <group position={[0, 0, -1.68]}>
        {/* Outer Shelter Steel Posts (Widened & Raised Above Top-Left Logo Framing) */}
        {[-2.15, 1.78].map((px, idx) => (
          <mesh key={idx} position={[px, 1.48, 0]} material={halteBlueMat} castShadow>
            <cylinderGeometry args={[0.055, 0.062, 2.96, 12]} />
          </mesh>
        ))}
        {/* Sloped Cantilever Shelter Roof Raised Clear Above Top-Left Logo */}
        <mesh position={[-0.18, 2.98, 0.14]} rotation={[0.06, 0, 0]} castShadow>
          <boxGeometry args={[4.25, 0.08, 0.92]} />
          <meshStandardMaterial color="#1e40af" roughness={0.62} />
        </mesh>
        <mesh position={[-0.18, 2.94, 0.60]} rotation={[0.06, 0, 0]}>
          <boxGeometry args={[4.27, 0.09, 0.04]} />
          <meshStandardMaterial color="#facc15" roughness={0.55} />
        </mesh>

        {/* Right Bay Glass Windbreak & Halte Schedule Board (frameDepth = 0.03, glassZ = 0.020!) */}
        <group position={[1.28, 1.06, 0.04]}>
          <mesh material={steelMat}>
            <boxGeometry args={[0.72, 1.06, 0.03]} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[0.64, 0.98]} />
            <meshStandardMaterial map={routeBoardTex} roughness={0.32} />
          </mesh>
        </group>
      </group>

      {/* Blue Circular Bus Stop Marker Pole (Far Left Platform Edge) */}
      <group position={[-2.35, 0, -0.35]}>
        <mesh position={[0, 1.18, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.034, 0.040, 2.36, 12]} />
        </mesh>
        <mesh position={[0, 2.28, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.20, 0.20, 0.03, 20]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.48} />
        </mesh>
        <mesh position={[0, 2.28, 0.020]}>
          <boxGeometry args={[0.18, 0.14, 0.008]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("HALTE DESA • JALUR KOTA") — NO Diagonal Braces */}
      <group position={[0, 0, -2.14]}>
        <mesh position={[0.94, 1.24, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.48, 12]} />
        </mesh>
        <mesh position={[0.50, 2.42, 0]} material={steelMat} castShadow>
          <boxGeometry args={[0.94, 0.055, 0.055]} />
        </mesh>
        {[-0.24, 0.24].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.31, 0]} material={steelMat}>
            <boxGeometry args={[0.028, 0.16, 0.028]} />
          </mesh>
        ))}
        <mesh position={[0.46, 2.14, 0.01]} castShadow>
          <boxGeometry args={[0.84, 0.34, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.50} />
        </mesh>
      </group>

      {/* Distant Kampung Houses With Doors & Windows Across Roadside Verge */}
      {[-3.4, 3.2].map((hx, idx) => (
        <group key={idx} position={[hx, 0, -11.4 - idx * 0.7]}>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[2.5, 2.2, 2.1]} />
            <meshStandardMaterial map={plasterTex} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.43, 1.07]}>
            <boxGeometry args={[0.44, 0.86, 0.05]} />
            <meshStandardMaterial color="#6e4427" roughness={0.85} />
          </mesh>
          <mesh position={[-0.68, 1.28, 1.07]}>
            <boxGeometry args={[0.38, 0.38, 0.05]} />
            <meshStandardMaterial color="#64748b" roughness={0.65} />
          </mesh>
          <mesh position={[0.68, 1.28, 1.07]}>
            <boxGeometry args={[0.38, 0.38, 0.05]} />
            <meshStandardMaterial color="#64748b" roughness={0.65} />
          </mesh>
          <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[2.05, 1.0, 4]} />
            <meshStandardMaterial map={roofTex} roughness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Gentle Breeze-Swaying Coconut Palms Outside Close-Up Silhouettes */}
      {[
        [-10.6, 0, -11.0],
        [10.8, 0, -11.2],
      ].map(([px, py, pz], idx) => (
        <group
          key={idx}
          position={[px, py, pz]}
          rotation={[0, idx * 1.1, Math.sin(frame * 0.055 + idx) * 0.045]}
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
