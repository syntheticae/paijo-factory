import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getLoketPaketSignTexture,
  getMorningParcelSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright, crisp 10:30 morning sun lighting rig for Episode 13 (Loket Paket Desa):
 * sunlit cerulean sky dome, sharp morning sun + crisp sky bounce light.
 */
export const BrightParcelMorningRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMorningParcelSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#95d1f7"]} />
      <fog attach="fog" args={["#c7e7fa", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#eef8ff", "#7fa478", 1.15]} />

      <directionalLight
        position={[-5.2, 6.8, 4.4]}
        intensity={2.45}
        color="#fff6e0"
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

      <directionalLight position={[4.4, 3.0, 3.6]} intensity={0.62} color="#dbeafe" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.12} color="#fef3c7" />
    </>
  );
};

/**
 * Reusable comically tiny bar-of-soap sized express parcel box ("9 cm x 7 cm" gag).
 * Orange courier strap sits at (0,0,0) inside fist while box hangs at [0.032, -0.095, 0.008].
 */
export const ParcelBoxProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const boxGeo = useMemo(
    () => new RoundedBoxGeometry(0.125, 0.088, 0.115, 2, 0.005),
    []
  );

  return (
    <group scale={scale}>
      {/* Orange Plastic Courier Carry Strap Held at Origin */}
      <mesh position={[0.010, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.028, 0.0055, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#f97316" roughness={0.48} />
      </mesh>

      {/* Mini Kraft Cardboard Box Hanging Outside Hip */}
      <group position={[0.032, -0.095, 0.008]} rotation={[0.05, 0.18, -0.06]}>
        <mesh geometry={boxGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#c28e5c" roughness={0.82} />
        </mesh>

        {/* Packing Tape Seam on Top & Sides */}
        <mesh position={[0, 0.045, 0]}>
          <boxGeometry args={[0.126, 0.004, 0.026]} />
          <meshStandardMaterial color="#e2b47c" roughness={0.45} />
        </mesh>
        <mesh position={[0.063, 0.024, 0]}>
          <boxGeometry args={[0.003, 0.042, 0.026]} />
          <meshStandardMaterial color="#e2b47c" roughness={0.45} />
        </mesh>

        {/* White Shipping Barcode Label + Red "99% OFF / FRAGILE" Ribbon */}
        <mesh position={[0.064, -0.006, -0.012]}>
          <boxGeometry args={[0.003, 0.048, 0.064]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.62} />
        </mesh>
        <mesh position={[0.066, 0.004, -0.012]}>
          <boxGeometry args={[0.002, 0.006, 0.052]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
        <mesh position={[0.066, -0.010, -0.012]}>
          <boxGeometry args={[0.002, 0.010, 0.044]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
        <mesh position={[0.064, -0.012, 0.036]}>
          <boxGeometry args={[0.004, 0.036, 0.026]} />
          <meshStandardMaterial color="#dc2626" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};
/** Teras Loket Paket Desa Pagi Cerah (10:30) with courier bench, glass window, parcel crates & sign. */
export const LoketPaketEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#f9f4eb", "loket_wall"),
    []
  );
  const signTex = useMemo(() => getLoketPaketSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#b07642", roughness: 0.72 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.48, metalness: 0.45 }),
    []
  );

  return (
    <group>
      {/* Clean Grass Lawn Verge & Morning Asphalt Strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#6ca346" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#586170" roughness={0.90} />
      </mesh>

      {/* Flush Cream Courier Terrace Platform (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#ede4d5" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#ea580c" : "#f8fafc"} roughness={0.82} />
        </mesh>
      ))}

      {/* Loket Paket Kiosk Building (Open Top Sky on Left; Parcel Counter Right) */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#ea580c" roughness={0.66} />
        </mesh>

        {/* Courier Pickup Counter Glass Window (frameDepth = 0.03, glassZ = 0.020!) */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.66, 1.32, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.50, 1.16]} />
            <meshStandardMaterial color="#fff7ed" roughness={0.20} metalness={0.10} />
          </mesh>
          <mesh position={[0, -0.44, 0.028]}>
            <boxGeometry args={[1.56, 0.05, 0.08]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {[
            [-0.42, -0.32, 0.22, 0.18, "#c28e5c"],
            [-0.10, -0.29, 0.26, 0.24, "#d97706"],
            [0.28, -0.33, 0.22, 0.16, "#b45309"],
            [0.52, -0.30, 0.18, 0.22, "#f97316"],
          ].map(([bx, by, bw, bh, col], idx) => (
            <mesh key={idx} position={[bx as number, by as number, 0.034]}>
              <boxGeometry args={[bw as number, bh as number, 0.02]} />
              <meshStandardMaterial color={col as string} roughness={0.64} />
            </mesh>
          ))}
        </group>

        {/* Sliding Courier Glass Door */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.14, 1.88]} />
            <meshStandardMaterial color="#e0f2fe" roughness={0.18} metalness={0.12} />
          </mesh>
          <mesh position={[-0.36, -0.02, 0.032]}>
            <boxGeometry args={[0.04, 0.36, 0.02]} />
            <meshStandardMaterial color="#ea580c" roughness={0.35} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#c2410c" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      </group>
      {/* Courier Waiting Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Stacked Pickup Parcel Boxes on Far Right Terrace Platform (z = -1.35) */}
      <group position={[1.76, 0, -1.35]}>
        <mesh position={[0, 0.20, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.40, 0.48]} />
          <meshStandardMaterial color="#b07d4f" roughness={0.84} />
        </mesh>
        <mesh position={[-0.04, 0.54, 0.02]} rotation={[0, 0.16, 0]} castShadow>
          <boxGeometry args={[0.42, 0.28, 0.36]} />
          <meshStandardMaterial color="#c89563" roughness={0.82} />
        </mesh>
        <mesh position={[0.05, 0.78, -0.02]} rotation={[0, -0.22, 0]} castShadow>
          <boxGeometry args={[0.28, 0.20, 0.26]} />
          <meshStandardMaterial color="#d97706" roughness={0.76} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("LOKET PAKET • DESA KILAT") — Centered [-0.14, 0, -2.04] */}
      <group position={[-0.14, 0, -2.04]}>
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