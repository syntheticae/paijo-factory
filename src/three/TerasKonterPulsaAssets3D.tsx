import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getKonterSignTexture,
  getNoonKonterSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright sunny 13:30 village midday lighting rig for Episode 21:
 * crisp noon sky dome, bright key sun + cool skylight bounce.
 */
export const BrightKonterNoonRig3D: React.FC = () => {
  const skyTex = useMemo(() => getNoonKonterSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#7cc2f5"]} />
      <fog attach="fog" args={["#dbeafe", 18, 46]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#e0f2fe", "#9a7b56", 1.08]} />

      <directionalLight
        position={[-5.2, 7.6, 5.4]}
        intensity={2.52}
        color="#fff6df"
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

      <directionalLight position={[4.8, 3.2, 4.0]} intensity={0.62} color="#cbd5e1" />
      <directionalLight position={[0.8, 3.6, -5.0]} intensity={1.06} color="#fef3c7" />
    </>
  );
};

/**
 * Reusable matte-navy portable powerbank with braided orange lanyard loop for Episode 21.
 * Orange lanyard loop sits at (0,0,0) inside Tole's fist while powerbank hangs cleanly outside hip.
 */
export const PowerBankProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Orange Braided Lanyard Loop Inside Fist */}
      <mesh position={[0.010, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.022, 0.0044, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#f97316" roughness={0.62} />
      </mesh>

      {/* Matte Navy Powerbank Body Hanging Outside Hip */}
      <group position={[0.036, -0.078, 0.008]} rotation={[0.05, 0.22, -0.08]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.068, 0.112, 0.026]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.42} metalness={0.18} />
        </mesh>
        {/* Amber Rubber Grip Band */}
        <mesh position={[0, -0.028, 0]} castShadow>
          <boxGeometry args={[0.071, 0.022, 0.029]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.68} />
        </mesh>
        {/* Silver Top Port Collar & Glowing Cyan Battery Dots */}
        <mesh position={[0, 0.056, 0]}>
          <boxGeometry args={[0.064, 0.010, 0.022]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.72} />
        </mesh>
        {[-0.014, -0.004, 0.006, 0.016].map((lx, idx) => (
          <mesh key={idx} position={[lx, 0.024, 0.014]}>
            <sphereGeometry args={[0.0032, 8, 6]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * Complete Episode 21 Teras Konter Pulsa & Servis HP Desa environment (`13:30` midday).
 */
export const TerasKonterPulsaEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#f5f7fb", "konter_wall"), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const signTex = useMemo(() => getKonterSignTexture(), []);

  const benchWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#78492a", roughness: 0.70 }),
    []
  );
  const darkSteelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.52, metalness: 0.32 }),
    []
  );

  return (
    <group>
      {/* Midday Green Yard & Asphalt Street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#5c9338" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} />
        <meshStandardMaterial color="#475569" roughness={0.90} />
      </mesh>

      {/* Flush Warm Terrazzo Konter Terrace (Top STRICTLY y = 0.000!) */}
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} />
        <meshStandardMaterial color="#e5ebf3" roughness={0.78} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#1d4ed8" : "#f59e0b"}
            roughness={0.76}
          />
        </mesh>
      ))}

      {/* Konter Pulsa Facade, Display Glass Window (glassZ=0.020!) & Overhang */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.40, 0]} receiveShadow>
          <boxGeometry args={[5.8, 2.80, 0.28]} />
          <meshStandardMaterial map={wallTex} roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.40, 0.15]} receiveShadow>
          <boxGeometry args={[5.76, 0.80, 0.04]} />
          <meshStandardMaterial color="#1e40af" roughness={0.62} />
        </mesh>

        {/* Display Window with Colorful Smartphone Boxes & Cables Behind Crisp Glass */}
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.56, 1.28, 0.03]} />
            <meshStandardMaterial color="#1e293b" roughness={0.52} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.40, 1.12]} />
            <meshStandardMaterial color="#eff6ff" roughness={0.20} metalness={0.10} />
          </mesh>
          <mesh position={[0, -0.44, 0.026]}>
            <boxGeometry args={[1.46, 0.05, 0.07]} />
            <meshStandardMaterial color="#475569" roughness={0.58} />
          </mesh>
          {[
            [-0.40, "#ef4444"],
            [-0.14, "#2563eb"],
            [0.14, "#16a34a"],
            [0.40, "#f59e0b"],
          ].map(([bx, col], idx) => (
            <mesh key={idx} position={[bx as number, -0.32, 0.036]}>
              <boxGeometry args={[0.14, 0.20, 0.04]} />
              <meshStandardMaterial color={col as string} roughness={0.36} />
            </mesh>
          ))}
        </group>

        <group position={[0.92, 1.04, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 2.02, 0.03]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.22, 0.020]}>
            <planeGeometry args={[1.10, 1.32]} />
            <meshStandardMaterial color="#dbeafe" roughness={0.18} metalness={0.12} />
          </mesh>
        </group>

        <mesh position={[0, 2.86, 0.28]} castShadow>
          <boxGeometry args={[5.90, 0.14, 0.56]} />
          <meshStandardMaterial color="#1e40af" roughness={0.58} />
        </mesh>
        <mesh position={[0, 2.79, 0.56]}>
          <boxGeometry args={[5.92, 0.08, 0.04]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.50} />
        </mesh>
      </group>


      {/* Konter Waiting Bench (bench top STRICTLY y = 0.446!) */}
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
          <mesh key={idx} position={[lx, 0.20, lz]} material={darkSteelMat} castShadow>
            <boxGeometry args={[0.07, 0.40, 0.07]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.10, 0.045]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={darkSteelMat} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Glass Accessory Etalase & SIM Display Back-Right [1.18, 0, -1.72] */}
      <group position={[1.18, 0, -1.72]} rotation={[0, -0.44, 0]}>
        <mesh position={[0, 0.42, 0]} material={darkSteelMat} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.84, 0.50]} />
        </mesh>
        <mesh position={[0, 1.06, 0]} castShadow>
          <boxGeometry args={[0.84, 0.44, 0.46]} />
          <meshStandardMaterial color="#e0f2fe" roughness={0.22} metalness={0.14} />
        </mesh>
        {/* Top Etalase SIM Starter Rack & Glowing Power Indicator */}
        <mesh position={[-0.18, 1.38, 0.02]} castShadow>
          <boxGeometry args={[0.26, 0.20, 0.14]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.44} />
        </mesh>
        <mesh position={[0.20, 1.38, 0.04]} castShadow>
          <boxGeometry args={[0.20, 0.20, 0.14]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.44} />
        </mesh>
      </group>

      {/* Left Side Table + Orange Cable Spool & Cold Drink */}
      <group position={[-1.24, 0, -0.45]}>
        <mesh position={[0, 0.44, 0]} material={benchWoodMat} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.04, 14]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={darkSteelMat} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.44, 10]} />
        </mesh>
        <mesh position={[-0.06, 0.50, -0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.052, 0.012, 8, 16]} />
          <meshStandardMaterial color="#ea580c" roughness={0.50} />
        </mesh>
        <mesh position={[0.08, 0.52, 0.04]} castShadow>
          <cylinderGeometry args={[0.042, 0.036, 0.12, 12]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.22} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("KONTER PULSA / SERVIS HP DESA") */}
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.94, 1.24, 0]} material={darkSteelMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.48, 12]} />
        </mesh>
        <mesh position={[0.50, 2.42, 0]} material={darkSteelMat} castShadow>
          <boxGeometry args={[0.94, 0.055, 0.055]} />
        </mesh>
        {[-0.24, 0.24].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.31, 0]} material={darkSteelMat}>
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
