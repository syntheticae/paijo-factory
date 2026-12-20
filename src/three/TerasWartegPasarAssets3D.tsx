import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getTerracottaTileTexture,
  getWartegNoonSkyTexture,
  getWartegPosterTexture,
  getWartegSignTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright sunny 12:15 midday lighting rig for Episode 26 Warteg terrace.
 */
export const BrightWartegNoonRig3D: React.FC = () => {
  const skyTex = useMemo(() => getWartegNoonSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#93d7f8"]} />
      <fog attach="fog" args={["#cbeafb", 17, 45]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#ffffff", "#669e4a", 1.28]} />

      <directionalLight
        position={[-4.2, 7.0, 4.6]}
        intensity={2.38}
        color="#fff9eb"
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

      <directionalLight position={[4.5, 3.0, 3.8]} intensity={0.68} color="#dbeafe" />
      <directionalLight position={[0.5, 3.2, -5.0]} intensity={1.06} color="#fef08a" />
    </>
  );
};

/**
 * Reusable takeaway nasi bungkus / meal box prop tied with red rubber band (Ep 26).
 * Box shifted outward (x = 0.048) to stay clear of seated palm & benchTopY = 0.446.
 */
export const FoodBoxProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const boxGeo = useMemo(
    () => new RoundedBoxGeometry(0.142, 0.068, 0.118, 2, 0.010),
    []
  );

  return (
    <group scale={scale}>
      {/* Red Plastic Bag Handle Loop Held at Fist Origin */}
      <mesh position={[0.014, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.028, 0.0045, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#dc2626" roughness={0.46} />
      </mesh>

      {/* Meal Box Body Shifted Outward x = 0.048 */}
      <group position={[0.048, -0.104, 0.008]} rotation={[0.03, 0.16, -0.04]}>
        <mesh geometry={boxGeo} castShadow>
          <meshStandardMaterial color="#fde68a" roughness={0.68} />
        </mesh>
        {/* Red Rubber Band Cross Strap */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.146, 0.072, 0.014]} />
          <meshStandardMaterial color="#dc2626" roughness={0.48} />
        </mesh>
        {/* Crispy Kerupuk Packet Tucked on Side */}
        <mesh position={[0.048, 0.046, 0.012]} rotation={[0.15, 0.2, -0.25]} castShadow>
          <cylinderGeometry args={[0.032, 0.034, 0.014, 12]} />
          <meshStandardMaterial color="#fef08a" roughness={0.66} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Teras Warteg "Makan Dulu — Dietnya Besok Aja!" (12:15) with glass food showcase,
 * cracker jar, wooden bench (top STRICTLY y = 0.446), signboard & INFO KASIR poster.
 */
export const TerasWartegPasarEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#fefce8", "warteg_wall"),
    []
  );
  const signTex = useMemo(() => getWartegSignTexture(), []);
  const posterTex = useMemo(() => getWartegPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9c6334", roughness: 0.72 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.48, metalness: 0.46 }),
    []
  );

  return (
    <group>
      {/* Green Lawn & Noon Asphalt Street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#65a33e" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#64748b" roughness={0.88} />
      </mesh>

      {/* Flush Ceramic Warteg Terrace Floor (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#ecfdf5" roughness={0.78} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#15803d" : "#fef3c7"} roughness={0.78} />
        </mesh>
      ))}

      {/* Classic Green-and-Cream Warteg Storefront */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.84, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.84, 0.04]} />
          <meshStandardMaterial color="#15803d" roughness={0.64} />
        </mesh>

        {/* Left Service Window With Clean Upper INFO KASIR WARTEG Poster */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#14532d" roughness={0.60} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#dcfce7" roughness={0.28} />
          </mesh>
          {/* High-Contrast INFO KASIR WARTEG Satirical Poster (Clear of Peci) */}
          <mesh position={[0.04, 0.27, 0.028]}>
            <planeGeometry args={[0.86, 0.53]} />
            <meshStandardMaterial map={posterTex} roughness={0.46} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.012]} />
            <meshStandardMaterial color="#166534" roughness={0.60} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {/* Plastic Cracker Jar (Toples Kerupuk) on Window Sill */}
          <group position={[-0.36, -0.28, 0.045]}>
            <mesh>
              <cylinderGeometry args={[0.078, 0.074, 0.22, 14]} />
              <meshStandardMaterial color="#fef9c3" transparent opacity={0.55} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.12, 0]}>
              <cylinderGeometry args={[0.082, 0.082, 0.026, 14]} />
              <meshStandardMaterial color="#2563eb" roughness={0.40} />
            </mesh>
          </group>
        </group>

        {/* Warteg Wooden Door */}
        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#14532d" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#f0fdf4" roughness={0.22} />
          </mesh>
        </group>

        {/* Canopy Roof Trim */}
        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#15803d" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#fef08a" roughness={0.52} />
        </mesh>
      </group>

      {/* Warteg Wooden Customer Bench (Top STRICTLY y = 0.446!) */}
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

      {/* Authentic Glass Warteg Food Showcase (Etalase Lauk) Back-Right */}
      <group position={[1.18, 0, -1.70]} rotation={[0, -0.40, 0]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.86, 0.54]} />
          <meshStandardMaterial color="#16a34a" roughness={0.60} />
        </mesh>
        {/* Solid Tray Shelf Backing Inside Etalase */}
        <mesh position={[0, 1.00, 0]} castShadow>
          <boxGeometry args={[0.84, 0.04, 0.46]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.55} />
        </mesh>
        {/* Colored Warteg Trays (Rendang Brown, Balado Red, Sayur Green) */}
        {[
          [-0.24, 1.05, "#92400e"],
          [0.0, 1.05, "#dc2626"],
          [0.24, 1.05, "#16a34a"],
        ].map(([tx, ty, col], idx) => (
          <mesh key={idx} position={[tx as number, ty as number, 0]} castShadow>
            <boxGeometry args={[0.20, 0.06, 0.34]} />
            <meshStandardMaterial color={col as string} roughness={0.55} />
          </mesh>
        ))}
        {/* Clear Glass Etalase Hood */}
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[0.88, 0.46, 0.50]} />
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.34} roughness={0.16} />
        </mesh>
      </group>

      {/* Blue Drinking Pitcher & Teal Table Left of Bench */}
      <group position={[-1.24, 0, -0.48]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.085, 0.19, 14]} />
          <meshStandardMaterial color="#2563eb" roughness={0.38} />
        </mesh>
      </group>

      {/* Cantilever Warteg Signboard ("WARTEG MAKAN DULU / DIETNYA BESOK AJA!") */}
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
