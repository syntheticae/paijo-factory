import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getAfternoonBarberSkyTexture,
  getBarberSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Warm-cool 16:00 late afternoon village barbershop lighting rig for Episode 18.
 */
export const AfternoonBarberRig3D: React.FC = () => {
  const skyTex = useMemo(() => getAfternoonBarberSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#fde68a"]} />
      <fog attach="fog" args={["#fef3c7", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#fffbeb", "#6e9c63", 1.15]} />

      <directionalLight
        position={[-5.0, 5.8, 4.4]}
        intensity={2.42}
        color="#ffedd5"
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

      <directionalLight position={[4.2, 3.0, 3.6]} intensity={0.64} color="#dbeafe" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.15} color="#fde68a" />
    </>
  );
};

/**
 * Reusable glossy crimson-gold cylindrical savings tin for Episode 18.
 * Blue carry cord loop sits at (0,0,0) inside fist while tin hangs cleanly at [0.032, -0.102, 0.008].
 */
export const PiggyBankProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Blue Carry Cord Loop Held at Origin */}
      <mesh position={[0.012, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.026, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#2563eb" roughness={0.48} />
      </mesh>

      {/* Crimson-Gold Savings Tin Body Hung Outside Hip */}
      <group position={[0.032, -0.102, 0.008]} rotation={[0.04, 0.16, -0.05]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.064, 0.064, 0.150, 20]} />
          <meshPhysicalMaterial
            color="#dc2626"
            roughness={0.20}
            clearcoat={0.90}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Gold Top Lid & Rim */}
        <mesh position={[0, 0.072, 0]} castShadow>
          <cylinderGeometry args={[0.067, 0.067, 0.016, 20]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.28} metalness={0.45} />
        </mesh>
        {/* Dark Coin Slot on Lid */}
        <mesh position={[0, 0.081, 0]}>
          <boxGeometry args={[0.044, 0.004, 0.008]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* Cream Label Band Around Midsection */}
        <mesh position={[0, 0.006, 0]}>
          <cylinderGeometry args={[0.0655, 0.0655, 0.056, 20]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.40} />
        </mesh>

        {/* Gold Bottom Ring */}
        <mesh position={[0, -0.072, 0]}>
          <cylinderGeometry args={[0.067, 0.067, 0.014, 20]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.28} metalness={0.45} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Teras Pangkas Rambut Desa Sore (16:00) with wooden waiting bench (y = 0.446),
 * animated rotating red-white-blue barber pole, tonic bottles & grounded sign.
 */
export const TerasBarbershopEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#f7f4ec", "barber_wall"),
    []
  );
  const signTex = useMemo(() => getBarberSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8c5730", roughness: 0.70 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.46, metalness: 0.42 }),
    []
  );

  return (
    <group>
      {/* Late-Afternoon Lawn & Pathway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#61943e" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#586170" roughness={0.90} />
      </mesh>

      {/* Flush Pale Stone Barbershop Terrace (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#ebe5dc" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial
            color={idx % 3 === 0 ? "#dc2626" : idx % 3 === 1 ? "#f8fafc" : "#1d4ed8"}
            roughness={0.82}
          />
        </mesh>
      ))}

      {/* Barbershop Kiosk Wall */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.66} />
        </mesh>

        {/* Glass Window With Mirror Frame & Colorful Hair Tonic Bottles (glassZ=0.020!) */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#1f2937" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#fef9ec" roughness={0.22} metalness={0.08} />
          </mesh>
          {/* Mirror Rectangle Inside */}
          <mesh position={[0, 0.18, 0.025]}>
            <boxGeometry args={[1.05, 0.56, 0.010]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.14} metalness={0.45} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#78350f" roughness={0.62} />
          </mesh>
          {[
            [-0.46, -0.30, "#16a34a"],
            [-0.22, -0.28, "#f59e0b"],
            [0.02, -0.31, "#0284c7"],
            [0.26, -0.29, "#dc2626"],
            [0.48, -0.30, "#7c3aed"],
          ].map(([bx, by, col], idx) => (
            <mesh key={idx} position={[bx as number, by as number, 0.034]}>
              <cylinderGeometry args={[0.045, 0.055, 0.22, 10]} />
              <meshStandardMaterial color={col as string} roughness={0.42} />
            </mesh>
          ))}
        </group>

        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#fef2f2" roughness={0.18} metalness={0.10} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#991b1b" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.55} />
        </mesh>
      </group>

      {/* Barbershop Waiting Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Animated Rotating Red-White-Blue Barber Pole Pedestal Back-Right [1.16, 0, -1.72] */}
      <group position={[1.16, 0, -1.72]} rotation={[0, -0.45, 0]}>
        <mesh position={[0, 0.34, 0]} material={benchWoodMat} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.68, 0.42]} />
        </mesh>
        <mesh position={[0, 0.72, 0]} material={steelMat}>
          <cylinderGeometry args={[0.14, 0.16, 0.08, 14]} />
        </mesh>
        <group position={[0, 1.12, 0]} rotation={[0, frame * 0.07, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.105, 0.105, 0.72, 16]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.28} />
          </mesh>
          {[0, 1, 2, 3, 4, 5].map((sIdx) => (
            <mesh
              key={sIdx}
              position={[0, -0.25 + sIdx * 0.10, 0]}
              rotation={[0.28, sIdx * 0.62, 0]}
            >
              <torusGeometry args={[0.104, 0.018, 6, 16]} />
              <meshStandardMaterial color={sIdx % 2 === 0 ? "#dc2626" : "#1d4ed8"} roughness={0.30} />
            </mesh>
          ))}
        </group>
        <mesh position={[0, 1.52, 0]} material={steelMat}>
          <sphereGeometry args={[0.125, 14, 12]} />
        </mesh>
      </group>

      {/* Side Table + Green Hair Tonic Bottle & Comb Left of Bench */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[-0.06, 0.56, -0.02]} castShadow>
          <cylinderGeometry args={[0.036, 0.046, 0.20, 12]} />
          <meshStandardMaterial color="#16a34a" roughness={0.34} />
        </mesh>
        <mesh position={[-0.06, 0.67, -0.02]}>
          <cylinderGeometry args={[0.018, 0.018, 0.03, 10]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
        <mesh position={[0.09, 0.47, 0.05]} rotation={[0, 0.4, 0]} castShadow>
          <boxGeometry args={[0.14, 0.012, 0.036]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("PANGKAS RAMBUT / RAPI & SEGAR") */}
      <group position={[-0.14, 0, -2.06]}>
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

      {/* Distant Kampung House & Far Swaying Palms */}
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
