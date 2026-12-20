import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getApotekSignTexture,
  getMorningClinicSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright, clean 09:00 sunny morning village pharmacy lighting rig for Episode 12:
 * fresh cerulean sky dome, crisp morning sun + mint-clinic bounce light.
 */
export const CrispMorningClinicRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMorningClinicSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#a7daf7"]} />
      <fog attach="fog" args={["#d5eefb", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#eaf7ff", "#7fa878", 1.16]} />

      <directionalLight
        position={[-5.0, 6.6, 4.4]}
        intensity={2.40}
        color="#fff5df"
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

      <directionalLight position={[4.2, 3.0, 3.6]} intensity={0.65} color="#d1fae5" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.15} color="#fff0d4" />
    </>
  );
};

/**
 * Reusable crisp white paper apotek pharmacy bag with bold emerald cross & vitamin bottles.
 * Twisted handle sits at (0,0,0) inside fist while bag body hangs at [0.030, -0.125, 0.006].
 */
export const MedicineBagProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const bagGeo = useMemo(
    () => new RoundedBoxGeometry(0.118, 0.168, 0.145, 2, 0.006),
    []
  );

  return (
    <group scale={scale}>
      {/* Twisted Paper Bag Handle Held at Origin */}
      <mesh position={[0.012, -0.014, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.030, 0.0055, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.78} />
      </mesh>

      {/* Main White Pharmacy Bag Offset Outside Hip */}
      <group position={[0.030, -0.125, 0.006]} rotation={[0.04, 0.16, -0.06]}>
        <mesh geometry={bagGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.76} />
        </mesh>

        {/* Emerald Green Header Strip & Bold Medical Cross */}
        <mesh position={[0.060, -0.058, 0]}>
          <boxGeometry args={[0.004, 0.036, 0.140]} />
          <meshStandardMaterial color="#059669" roughness={0.55} />
        </mesh>
        <mesh position={[0.060, 0.010, 0]}>
          <boxGeometry args={[0.005, 0.056, 0.018]} />
          <meshStandardMaterial color="#059669" roughness={0.48} />
        </mesh>
        <mesh position={[0.060, 0.010, 0]}>
          <boxGeometry args={[0.005, 0.018, 0.056]} />
          <meshStandardMaterial color="#059669" roughness={0.48} />
        </mesh>

        {/* Protruding Amber Vitamin Syrup Bottle + Orange Supplement Box */}
        <mesh position={[0.008, 0.105, -0.028]} castShadow>
          <cylinderGeometry args={[0.018, 0.020, 0.055, 12]} />
          <meshStandardMaterial color="#b45309" roughness={0.35} />
        </mesh>
        <mesh position={[0.008, 0.136, -0.028]} castShadow>
          <cylinderGeometry args={[0.014, 0.014, 0.016, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.42} />
        </mesh>
        <mesh position={[-0.010, 0.102, 0.030]} rotation={[0.08, 0.18, -0.10]} castShadow>
          <boxGeometry args={[0.038, 0.062, 0.048]} />
          <meshStandardMaterial color="#f97316" roughness={0.52} />
        </mesh>
      </group>
    </group>
  );
};

/** Teras Apotek Desa Pagi Cerah (09:00) set with clinic terrace bench, glass display & cantilever sign. */
export const ApotekDesaEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#f4f9f7", "apotek_wall"),
    []
  );
  const signTex = useMemo(() => getApotekSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#a47143", roughness: 0.72 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.48, metalness: 0.45 }),
    []
  );

  return (
    <group>
      {/* Clean Grass Lawn Verge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#67a144" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#586170" roughness={0.90} />
      </mesh>

      {/* Flush Cream Ceramic Clinic Terrace Platform (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#e5ece8" roughness={0.82} />
      </mesh>
      {/* Emerald & White Forecourt Curb Blocks */}
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#059669" : "#f8fafc"} roughness={0.82} />
        </mesh>
      ))}

      {/* Apotek Desa Storefront Building (Open Top Sky on Left; Glass Showcase Right) */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        {/* Mint-Emerald Lower Ceramic Wainscoting */}
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#059669" roughness={0.66} />
        </mesh>

        {/* Glass Entrance Door (Left-Center) */}
        <group position={[-1.08, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.14, 1.88]} />
            <meshStandardMaterial color="#d8f3ee" roughness={0.18} metalness={0.12} />
          </mesh>
          {/* Bright Green Medical Cross Emblem on Clinic Door */}
          <mesh position={[0, 0.24, 0.026]}>
            <boxGeometry args={[0.24, 0.075, 0.008]} />
            <meshStandardMaterial color="#059669" roughness={0.42} />
          </mesh>
          <mesh position={[0, 0.24, 0.026]}>
            <boxGeometry args={[0.075, 0.24, 0.008]} />
            <meshStandardMaterial color="#059669" roughness={0.42} />
          </mesh>
        </group>

        {/* Large Glass Apotek Display Window With Vitamin Shelves (frameDepth = 0.03, glassZ = 0.020!) */}
        <group position={[0.78, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.92, 1.32, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.76, 1.16]} />
            <meshStandardMaterial color="#e6f9f5" roughness={0.20} metalness={0.10} />
          </mesh>
          <mesh position={[0, 0.06, 0.028]}>
            <boxGeometry args={[1.70, 0.035, 0.014]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.38, 0.028]}>
            <boxGeometry args={[1.70, 0.035, 0.014]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
          {/* Medicine Syrup Bottles & Supplement Boxes Visible Inside Window */}
          {[
            [-0.56, 0.24, "#10b981"],
            [-0.20, 0.24, "#f97316"],
            [0.16, 0.24, "#3b82f6"],
            [0.52, 0.24, "#10b981"],
            [-0.44, -0.22, "#eab308"],
            [0.02, -0.22, "#ef4444"],
            [0.48, -0.22, "#0ea5e9"],
          ].map(([bx, by, col], idx) => (
            <mesh key={idx} position={[bx as number, by as number, 0.034]}>
              <boxGeometry args={[0.20, 0.26, 0.02]} />
              <meshStandardMaterial color={col as string} roughness={0.56} />
            </mesh>
          ))}
        </group>

        {/* Clean High Emerald-White Roof Trim (y = 2.90, shallow overhang clear of top-left logo!) */}
        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#059669" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      </group>

      {/* Clinic Waiting Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Grounded Right Cantilever Signpost ("APOTEK DESA • SEHAT SELALU") — NO Diagonal Braces */}
      <group position={[0, 0, -2.02]}>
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
          <meshStandardMaterial map={signTex} roughness={0.48} />
        </mesh>
      </group>

      {/* Terracotta Potted Clinic Shrub on Far Left Platform Edge */}
      <group position={[-1.82, 0, -1.25]}>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.13, 0.36, 12]} />
          <meshStandardMaterial color="#b45309" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.44, 0]} scale={[1.1, 0.85, 1.1]} castShadow>
          <sphereGeometry args={[0.24, 10, 8]} />
          <meshStandardMaterial color="#15803d" roughness={0.84} />
        </mesh>
      </group>

      {/* Distant Kampung House & Far Palms Outside Close-Up Silhouettes */}
      <group position={[-3.8, 0, -11.4]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.5, 2.2, 2.1]} />
          <meshStandardMaterial color="#efe3cd" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.43, 1.07]}>
          <boxGeometry args={[0.44, 0.86, 0.05]} />
          <meshStandardMaterial color="#6e4427" roughness={0.85} />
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
