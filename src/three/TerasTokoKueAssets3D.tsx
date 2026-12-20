import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getTerracottaTileTexture,
  getTokoKueMorningSkyTexture,
  getTokoKuePosterTexture,
  getTokoKueSignTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright 09:30 sunny bakery morning lighting rig for Episode 29.
 */
export const WarmBakeryMorningRig3D: React.FC = () => {
  const skyTex = useMemo(() => getTokoKueMorningSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#bfe3fb"]} />
      <fog attach="fog" args={["#f5ecd7", 17, 45]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#fff8e6", "#718d58", 1.16]} />

      <directionalLight
        position={[-4.8, 6.0, 4.4]}
        intensity={2.40}
        color="#ffeed1"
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

      <directionalLight position={[4.2, 2.9, 3.8]} intensity={0.65} color="#bae6fd" />
      <directionalLight position={[1.0, 3.0, -5.0]} intensity={1.12} color="#fde68a" />
    </>
  );
};

/**
 * Reusable butter-cream & rose ribbon cake box prop for Episode 29.
 * Box shifted outward (x = 0.054) to clear seated palm and benchTopY = 0.446.
 */
export const CakeBoxProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const boxGeo = useMemo(
    () => new RoundedBoxGeometry(0.118, 0.088, 0.112, 2, 0.010),
    []
  );

  return (
    <group scale={scale}>
      {/* Ribbon Cord Loop Held at Fist Origin */}
      <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.026, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#be185d" roughness={0.42} />
      </mesh>

      {/* Cake Box Shifted Outward x = 0.054 */}
      <group position={[0.054, -0.098, 0.008]} rotation={[0.04, 0.16, -0.05]}>
        <mesh geometry={boxGeo} castShadow>
          <meshStandardMaterial color="#fef3c7" roughness={0.48} />
        </mesh>
        {/* Rose Bakery Lid */}
        <mesh position={[0, 0.036, 0]} castShadow>
          <boxGeometry args={[0.122, 0.024, 0.116]} />
          <meshStandardMaterial color="#be185d" roughness={0.42} />
        </mesh>
        {/* Vertical Pink Satin Ribbon */}
        <mesh position={[0, 0, 0.057]}>
          <boxGeometry args={[0.020, 0.090, 0.004]} />
          <meshStandardMaterial color="#f43f5e" roughness={0.36} />
        </mesh>
        {/* Clear Front Window Showing Chocolate Cake Inside */}
        <mesh position={[0, -0.004, 0.0565]}>
          <boxGeometry args={[0.068, 0.044, 0.002]} />
          <meshStandardMaterial color="#5c3317" roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Teras Toko Kue "Manis Janji — Harga Temen? Tetep Bayar!" (09:30) set.
 */
export const TerasTokoKueEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#fffbeb", "tokokue_wall"), []);
  const signTex = useMemo(() => getTokoKueSignTexture(), []);
  const posterTex = useMemo(() => getTokoKuePosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const benchWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#9a6338", roughness: 0.72 }), []);
  const steelMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.48, metalness: 0.48 }), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#5d943c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#525a66" roughness={0.92} />
      </mesh>
      {/* Flush Terrace Floor (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.84} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#be185d" : "#fde68a"} roughness={0.76} />
        </mesh>
      ))}
      {/* Bakery Storefront Facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.84, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.84, 0.04]} />
          <meshStandardMaterial color="#be185d" roughness={0.66} />
        </mesh>
        {/* Left Window With ATURAN HARGA TEMEN Poster + Pastry Display */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh><boxGeometry args={[1.56, 1.28, 0.03]} /><meshStandardMaterial color="#831843" roughness={0.58} /></mesh>
          <mesh position={[0, 0, 0.020]}><planeGeometry args={[1.40, 1.12]} /><meshStandardMaterial color="#fff1f2" roughness={0.34} /></mesh>
          <mesh position={[0.04, 0.27, 0.028]}><planeGeometry args={[0.86, 0.53]} /><meshStandardMaterial map={posterTex} roughness={0.48} /></mesh>
          <mesh position={[0, -0.14, 0.024]}><boxGeometry args={[1.40, 0.04, 0.012]} /><meshStandardMaterial color="#9f1239" roughness={0.56} /></mesh>
          <mesh position={[0, -0.44, 0.026]}><boxGeometry args={[1.46, 0.05, 0.07]} /><meshStandardMaterial color="#be185d" roughness={0.54} /></mesh>
          {[[-0.38, "#fde68a", "#5c3317"], [0.0, "#fbcfe8", "#be185d"], [0.38, "#fed7aa", "#92400e"]].map(([bx, baseCol, topCol], idx) => (
            <group key={idx} position={[bx as number, -0.34, 0.04]}>
              <mesh><cylinderGeometry args={[0.09, 0.09, 0.09, 14]} /><meshStandardMaterial color={baseCol as string} roughness={0.52} /></mesh>
              <mesh position={[0, 0.055, 0]}><cylinderGeometry args={[0.095, 0.095, 0.025, 14]} /><meshStandardMaterial color={topCol as string} roughness={0.44} /></mesh>
            </group>
          ))}
        </group>
        {/* Glass Bakery Door */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh><boxGeometry args={[1.28, 2.02, 0.03]} /><meshStandardMaterial color="#831843" roughness={0.58} /></mesh>
          <mesh position={[0, 0.04, 0.020]}><planeGeometry args={[1.12, 1.76]} /><meshStandardMaterial color="#ffe4e6" roughness={0.35} /></mesh>
        </group>
        {/* Corner Vertical Cake Box Display Stand Clear of Hair (x = 1.72) */}
        <group position={[1.72, 0, 0.34]}>
          <mesh position={[0, 0.52, 0]} castShadow><boxGeometry args={[0.32, 1.04, 0.26]} /><meshStandardMaterial color="#fef3c7" roughness={0.54} /></mesh>
          <mesh position={[0, 1.12, 0]} castShadow><cylinderGeometry args={[0.12, 0.12, 0.14, 14]} /><meshStandardMaterial color="#f43f5e" roughness={0.44} /></mesh>
        </group>
        <mesh position={[0, 2.86, 0.28]} castShadow><boxGeometry args={[5.90, 0.14, 0.56]} /><meshStandardMaterial color="#be185d" roughness={0.56} /></mesh>
        <mesh position={[0, 2.79, 0.56]}><boxGeometry args={[5.92, 0.08, 0.04]} /><meshStandardMaterial color="#fde68a" roughness={0.48} /></mesh>
      </group>
      {/* Waiting Bench (Top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={benchWoodMat} castShadow receiveShadow><boxGeometry args={[1.66, 0.06, 0.56]} /></mesh>
        {[[-0.68, -0.20], [0.68, -0.20], [-0.68, 0.20], [0.68, 0.20]].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={steelMat} castShadow><boxGeometry args={[0.07, 0.40, 0.07]} /></mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow><boxGeometry args={[1.64, 0.10, 0.045]} /></mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={steelMat} castShadow><boxGeometry args={[0.06, 0.34, 0.05]} /></mesh>
        ))}
      </group>
      {/* Left Terrace Stacked Flour & Bakery Crates */}
      <group position={[-1.36, 0, -0.66]}>
        <mesh position={[0, 0.15, 0]} castShadow><boxGeometry args={[0.36, 0.30, 0.28]} /><meshStandardMaterial color="#be185d" roughness={0.56} /></mesh>
        <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[0.32, 0.24, 0.24]} /><meshStandardMaterial color="#fde68a" roughness={0.52} /></mesh>
      </group>
      {/* Back-Right Rose Bakery Planter Pot */}
      <mesh position={[1.28, 0.34, -1.68]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.18, 0.68, 16]} />
        <meshStandardMaterial color="#f43f5e" roughness={0.54} />
      </mesh>
      {/* Cantilever Signboard */}
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.98, 1.30, 0]} material={steelMat} castShadow><cylinderGeometry args={[0.042, 0.046, 2.60, 12]} /></mesh>
        <mesh position={[0.50, 2.52, 0]} material={steelMat} castShadow><boxGeometry args={[1.02, 0.055, 0.055]} /></mesh>
        {[-0.26, 0.26].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.41, 0]} material={steelMat}><boxGeometry args={[0.028, 0.16, 0.028]} /></mesh>
        ))}
        <mesh position={[0.46, 2.22, 0.01]} castShadow><boxGeometry args={[0.92, 0.38, 0.04]} /><meshStandardMaterial map={signTex} roughness={0.44} /></mesh>
      </group>
      {/* Distant Kampung House & Swaying Palms */}
      <group position={[-3.8, 0, -11.4]}>
        <mesh position={[0, 1.1, 0]}><boxGeometry args={[2.5, 2.2, 2.1]} /><meshStandardMaterial color="#efe3cd" roughness={0.88} /></mesh>
        <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[2.05, 1.0, 4]} /><meshStandardMaterial map={roofTex} roughness={0.86} /></mesh>
      </group>
      {[[-10.6, 0, -11.0], [10.8, 0, -11.2]].map(([px, py, pz], idx) => (
        <group key={idx} position={[px, py, pz]} rotation={[0, idx * 1.1, Math.sin(frame * 0.04 + idx) * 0.03]}>
          <mesh position={[0, 2.4, 0]}><cylinderGeometry args={[0.10, 0.16, 4.8, 10]} /><meshStandardMaterial color="#6e4b30" roughness={0.9} /></mesh>
          {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
            <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, -0.18]} scale={[1.1, 0.2, 0.7]}>
                <sphereGeometry args={[0.48, 8, 6]} /><meshStandardMaterial color="#497512" roughness={0.78} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};
