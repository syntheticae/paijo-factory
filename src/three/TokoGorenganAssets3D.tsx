import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getAfternoonSnackSkyTexture,
  getGorenganSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Warm 15:45 afternoon street snack stall lighting rig for Episode 15:
 * sunlit amber-blue sky dome, warm afternoon key sun + crisp azure fill.
 */
export const WarmSnackStallRig3D: React.FC = () => {
  const skyTex = useMemo(() => getAfternoonSnackSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#f7d69e"]} />
      <fog attach="fog" args={["#fae4bd", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#fff2dc", "#6d9454", 1.14]} />

      <directionalLight
        position={[-5.0, 5.8, 4.4]}
        intensity={2.44}
        color="#ffebc2"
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

      <directionalLight position={[4.2, 3.0, 3.6]} intensity={0.62} color="#dbeafe" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.15} color="#fde68a" />
    </>
  );
};

/**
 * Reusable warm kraft paper bag overflowing with crispy golden gorengan & bright green cabai rawit.
 * Orange plastic carry handle sits at (0,0,0) inside fist while pouch hangs at [0.032, -0.108, 0.008].
 */
export const GorenganBagProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const bagGeo = useMemo(
    () => new RoundedBoxGeometry(0.126, 0.155, 0.138, 2, 0.014),
    []
  );

  return (
    <group scale={scale}>
      {/* Red-Orange Carry Handle Loop Held at Origin */}
      <mesh position={[0.012, -0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.028, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#f97316" roughness={0.46} />
      </mesh>

      {/* Main Warm Brown Paper & Transparent Bag Offset Outside Hip */}
      <group position={[0.032, -0.108, 0.008]} rotation={[0.04, 0.16, -0.06]}>
        <mesh geometry={bagGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#d49b63" roughness={0.82} />
        </mesh>

        {/* Crisp Folded Rim Band */}
        <mesh position={[0, 0.066, 0]}>
          <boxGeometry args={[0.130, 0.026, 0.142]} />
          <meshStandardMaterial color="#b47840" roughness={0.85} />
        </mesh>

        {/* Golden Crispy Bakwan, Tofu & Banana Fritters Peeking Above Paper Bag */}
        {[
          [-0.022, 0.092, -0.016, 0.042, "#eab308"],
          [0.024, 0.098, 0.014, 0.038, "#f59e0b"],
          [0.002, 0.104, -0.024, 0.036, "#fbbf24"],
          [-0.014, 0.088, 0.026, 0.034, "#d97706"],
        ].map(([gx, gy, gz, gr, col], idx) => (
          <mesh
            key={idx}
            position={[gx as number, gy as number, gz as number]}
            scale={[1.1, 0.72, 1.0]}
            castShadow
          >
            <sphereGeometry args={[gr as number, 10, 8]} />
            <meshStandardMaterial color={col as string} roughness={0.74} />
          </mesh>
        ))}

        {/* Two Bright Green Cabai Rawit Peppers Tucked Inside Bag Top */}
        {[
          [0.032, 0.108, -0.018, 0.25],
          [-0.030, 0.104, 0.020, -0.22],
        ].map(([cx, cy, cz, cr], idx) => (
          <mesh
            key={idx}
            position={[cx as number, cy as number, cz as number]}
            rotation={[cr as number, 0, cr as number]}
          >
            <coneGeometry args={[0.009, 0.042, 8]} />
            <meshStandardMaterial color="#16a34a" roughness={0.44} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
/** Teras Lapak Gorengan & Es Boba Desa (15:45) with bench, glass etalase, jumbo boba & sign. */
export const TokoGorenganEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(
    () => getWeatheredPlasterTexture("#fbf2e3", "gorengan_wall"),
    []
  );
  const signTex = useMemo(() => getGorenganSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9e6535", roughness: 0.72 }),
    []
  );
  const steelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.48, metalness: 0.45 }),
    []
  );

  return (
    <group>
      {/* Grass Verge & Sunlit Afternoon Village Street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#61993e" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#586170" roughness={0.90} />
      </mesh>

      {/* Flush Warm Terracotta Terrace Floor (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#e8d8c5" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#d97706" : "#7c3aed"} roughness={0.82} />
        </mesh>
      ))}

      {/* Snack Stall Storefront Building (Open Sky Top-Left; Wooden Mullion Window & Door Right) */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#b45309" roughness={0.68} />
        </mesh>

        {/* Window With Wooden Mullions & Boba Syrup Pump Bottles (frameDepth=0.03, glassZ=0.020!) */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#451a03" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#fef9c3" roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.12, 0.024]}>
            <boxGeometry args={[1.40, 0.04, 0.012]} />
            <meshStandardMaterial color="#78350f" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#9a5c2e" roughness={0.62} />
          </mesh>
          {[
            [-0.44, -0.32, "#7c3aed"],
            [-0.18, -0.32, "#db2777"],
            [0.08, -0.32, "#65a30d"],
            [0.36, -0.32, "#92400e"],
          ].map(([bx, by, col], idx) => (
            <group key={idx} position={[bx as number, by as number, 0.034]}>
              <mesh>
                <cylinderGeometry args={[0.045, 0.050, 0.18, 12]} />
                <meshStandardMaterial color={col as string} roughness={0.34} />
              </mesh>
              <mesh position={[0, 0.11, 0]}>
                <cylinderGeometry args={[0.018, 0.030, 0.05, 10]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.4} />
              </mesh>
            </group>
          ))}
        </group>

        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#451a03" roughness={0.60} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.20} metalness={0.08} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#d97706" roughness={0.62} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#7c3aed" roughness={0.55} />
        </mesh>
      </group>
      {/* Snack Stall Wooden Bench (bench top STRICTLY y = 0.446!) */}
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

      {/* Glass Gorengan Showcase & Boba Counter Framed Back-Right [1.16, 0, -1.72] */}
      <group position={[1.16, 0, -1.72]} rotation={[0, -0.45, 0]}>
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.88, 0.52]} />
          <meshStandardMaterial color="#b45309" roughness={0.68} />
        </mesh>
        <mesh position={[0, 1.14, 0]} castShadow>
          <boxGeometry args={[0.84, 0.52, 0.46]} />
          <meshStandardMaterial color="#fef3c7" transparent opacity={0.34} roughness={0.18} />
        </mesh>
        {/* Crispy Fried Snacks Tray Inside Showcase */}
        <mesh position={[0, 0.94, 0]}>
          <boxGeometry args={[0.74, 0.04, 0.38]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.35} />
        </mesh>
        {[-0.22, 0, 0.22].map((fx, idx) => (
          <mesh key={idx} position={[fx, 1.01, 0]} castShadow>
            <sphereGeometry args={[0.08, 10, 8]} />
            <meshStandardMaterial color="#eab308" roughness={0.72} />
          </mesh>
        ))}
      </group>

      {/* Side Table + Jumbo Iced Boba Cup w/ Thick Cheese Foam & Straw Left of Bench */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        {/* Boba Cup + Brown Sugar Pearls + Cream Foam + Straw */}
        <mesh position={[0, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.072, 0.056, 0.20, 14]} />
          <meshStandardMaterial color="#c084fc" roughness={0.30} />
        </mesh>
        <mesh position={[0, 0.49, 0]}>
          <cylinderGeometry args={[0.060, 0.056, 0.05, 14]} />
          <meshStandardMaterial color="#3b2113" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.66, 0]}>
          <cylinderGeometry args={[0.074, 0.072, 0.032, 14]} />
          <meshStandardMaterial color="#fefce8" roughness={0.35} />
        </mesh>
        <mesh position={[0.015, 0.72, 0]} rotation={[0, 0, -0.14]}>
          <cylinderGeometry args={[0.008, 0.008, 0.14, 8]} />
          <meshStandardMaterial color="#6d28d9" roughness={0.32} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("GORENGAN PANAS & ES BOBA DESA") */}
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