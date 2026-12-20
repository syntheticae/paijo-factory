import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getAngkringanSignTexture,
  getLanternNightSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Cozy warm 19:30 village night angkringan lighting rig for Episode 11:
 * vibrant evening tungsten stall glow + bright key/fill so Pixar faces read crisply (never murky).
 */
export const WarmLanternNightRig3D: React.FC = () => {
  const skyTex = useMemo(() => getLanternNightSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#182542"]} />
      <fog attach="fog" args={["#22304f", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#7da0cf", "#91663b", 1.22]} />

      {/* Warm tungsten key light from angkringan stall side */}
      <directionalLight
        position={[-4.8, 6.2, 4.4]}
        intensity={2.25}
        color="#ffe2b0"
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

      {/* Overhead warm tungsten bulb highlight on characters */}
      <pointLight position={[0.35, 2.35, 0.85]} intensity={1.9} distance={10} color="#ffd07b" />

      {/* Cool night sky rim light for crisp silhouette separation */}
      <directionalLight position={[1.2, 3.2, -5.0]} intensity={1.18} color="#93c5fd" />
    </>
  );
};

/**
 * Reusable tourist souvenir gift box with gold-red satin ribbon & finger carry loop at (0,0,0).
 * Box body offset to [0.036, -0.108, 0.008] so it hangs cleanly outside right hip with zero clipping.
 */
export const SouvenirBoxProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const boxGeo = useMemo(
    () => new RoundedBoxGeometry(0.155, 0.115, 0.115, 2, 0.008),
    []
  );

  return (
    <group scale={scale}>
      {/* Ribbon Carry Loop Inside Closed Right Fist at Origin */}
      <mesh position={[0.014, -0.024, 0.004]} rotation={[0, 0, 0.34]}>
        <boxGeometry args={[0.010, 0.056, 0.016]} />
        <meshStandardMaterial color="#dc2626" roughness={0.46} />
      </mesh>

      {/* Main Souvenir Gift Box Offset Clear Outside Hip/Culottes */}
      <group position={[0.036, -0.108, 0.008]} rotation={[0.08, 0.24, -0.12]}>
        {/* Cream Coated Pastry/Souvenir Box Base */}
        <mesh geometry={boxGeo} castShadow receiveShadow>
          <meshPhysicalMaterial color="#fef3c7" roughness={0.42} clearcoat={0.25} />
        </mesh>

        {/* Gold Brand Belly Band */}
        <mesh>
          <boxGeometry args={[0.158, 0.044, 0.118]} />
          <meshStandardMaterial color="#d97706" roughness={0.38} />
        </mesh>

        {/* Festive Red Cross Ribbon Stripes */}
        <mesh>
          <boxGeometry args={[0.022, 0.119, 0.120]} />
          <meshStandardMaterial color="#dc2626" roughness={0.42} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.160, 0.119, 0.022]} />
          <meshStandardMaterial color="#dc2626" roughness={0.42} />
        </mesh>

        {/* Decorative Top Bow Loops */}
        {[-0.016, 0.016].map((bx, idx) => (
          <mesh
            key={idx}
            position={[bx, 0.064, 0]}
            rotation={[0, 0, idx === 0 ? 0.38 : -0.38]}
            castShadow
          >
            <torusGeometry args={[0.015, 0.0045, 8, 14]} />
            <meshStandardMaterial color="#dc2626" roughness={0.40} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/** Evening Angkringan Desa (19:30) set with timber bench, cart glass showcase & lantern bulbs. */
export const AngkringanMalamEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const signTex = useMemo(() => getAngkringanSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const plasterTex = useMemo(
    () => getWeatheredPlasterTexture("#f1e4cc", "angkringan_house"),
    []
  );

  const pavingMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4b5263", roughness: 0.88 }),
    []
  );
  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8c5832", roughness: 0.72 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#273040", roughness: 0.48, metalness: 0.45 }),
    []
  );

  return (
    <group>
      {/* Nighttime Village Grass Verge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#2f5228" roughness={0.95} />
      </mesh>

      {/* Flush Dark Cobble-Gray Roadside Forecourt (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} material={pavingMat} receiveShadow>
        <boxGeometry args={[10.5, 0.04, 3.6]} />
      </mesh>
      {[-3.0, -1.8, -0.6, 0.6, 1.8, 3.0].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.008, 1.22]} receiveShadow>
          <boxGeometry args={[1.16, 0.055, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#334155" : "#cbd5e1"} roughness={0.82} />
        </mesh>
      ))}

      {/* Wooden Angkringan Seating Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Traditional Wooden Gerobak Angkringan Cart (Right-Rear Background, Clear of Top-Left Logo) */}
      <group position={[1.48, 0, -2.65]} rotation={[0, -0.36, 0]}>
        {/* Wooden Cart Base & Spoked Wheels */}
        <mesh position={[0, 0.52, 0]} material={benchWoodMat} castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.58, 0.68]} />
        </mesh>
        {[-0.52, 0.52].map((wx, idx) => (
          <mesh key={idx} position={[wx, 0.24, 0.34]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.05, 16]} />
            <meshStandardMaterial color="#452714" roughness={0.85} />
          </mesh>
        ))}

        {/* Glass Sate & Gorengan Display Case (frameDepth = 0.03, glassZ = 0.020!) */}
        <group position={[-0.22, 1.06, 0.16]}>
          <mesh material={benchWoodMat}>
            <boxGeometry args={[0.68, 0.48, 0.03]} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[0.60, 0.40]} />
            <meshPhysicalMaterial
              color="#fef9c3"
              emissive="#fbbf24"
              emissiveIntensity={0.28}
              roughness={0.18}
              clearcoat={0.7}
            />
          </mesh>
          {/* Warm Skewers/Platter Silhouettes */}
          {[-0.14, 0.0, 0.14].map((sx, idx) => (
            <mesh key={idx} position={[sx, -0.06, 0.025]}>
              <boxGeometry args={[0.10, 0.08, 0.012]} />
              <meshStandardMaterial color={idx === 1 ? "#b45309" : "#d97706"} roughness={0.65} />
            </mesh>
          ))}
        </group>

        {/* Stainless Charcoal Kettle (Ceret Kopi Jos) */}
        <mesh position={[0.38, 0.94, 0.05]} castShadow>
          <cylinderGeometry args={[0.10, 0.13, 0.28, 14]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.72} roughness={0.26} />
        </mesh>

        {/* Gabled Canvas Canopy Over Cart + Hanging Warm Edison Bulb */}
        {[-0.64, 0.64].map((px, idx) => (
          <mesh key={idx} position={[px, 1.44, 0]} material={benchWoodMat} castShadow>
            <boxGeometry args={[0.06, 1.30, 0.06]} />
          </mesh>
        ))}
        <mesh position={[0, 2.08, 0]} castShadow>
          <boxGeometry args={[1.52, 0.10, 0.86]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.76} />
        </mesh>
        {/* Warm Glowing Hanging Bulb Under Cart Canopy */}
        <mesh position={[0, 1.88, 0.24]}>
          <sphereGeometry args={[0.065, 12, 10]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#f59e0b"
            emissiveIntensity={1.6 + Math.sin(frame * 0.12) * 0.12}
          />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("ANGKRINGAN DESA • KOPI HANGAT & SATE") — NO Diagonal Braces */}
      <group position={[-0.14, 0, -2.14]}>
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

      {/* Distant Warmly-Lit Village Houses (No Poles Near Top-Left Logo!) */}
      {[-3.4, 3.0].map((hx, idx) => (
        <group key={idx} position={[hx, 0, -11.4 - idx * 0.6]}>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[2.5, 2.2, 2.1]} />
            <meshStandardMaterial map={plasterTex} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.43, 1.07]}>
            <boxGeometry args={[0.44, 0.86, 0.05]} />
            <meshStandardMaterial color="#5c3820" roughness={0.85} />
          </mesh>
          {[-0.68, 0.68].map((wx, wIdx) => (
            <mesh key={wIdx} position={[wx, 1.28, 1.07]}>
              <boxGeometry args={[0.38, 0.38, 0.05]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#fbbf24"
                emissiveIntensity={0.65}
                roughness={0.4}
              />
            </mesh>
          ))}
          <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[2.05, 1.0, 4]} />
            <meshStandardMaterial map={roofTex} roughness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Silhouette Coconut Palms Strictly Outside Close-Up Head Margins */}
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
            <meshStandardMaterial color="#4a3322" roughness={0.9} />
          </mesh>
          {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
            <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, -0.18]} scale={[1.1, 0.2, 0.7]}>
                <sphereGeometry args={[0.48, 8, 6]} />
                <meshStandardMaterial color="#274714" roughness={0.82} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};
