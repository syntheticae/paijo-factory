import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getMorningParkSkyTexture,
  getTamanSignTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Crisp 06:30 early-morning village park lighting rig for Episode 9 Taman Jogging scenes:
 * pastel morning gradient sky dome, warm golden sun + fresh meadow hemisphere bounce.
 */
export const EarlyMorningParkRig3D: React.FC = () => {
  const skyTex = useMemo(() => getMorningParkSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#a8dcf2"]} />
      <fog attach="fog" args={["#d2ebf5", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#e6f5ff", "#65944a", 1.12]} />

      <directionalLight
        position={[-5.2, 6.2, 4.4]}
        intensity={2.45}
        color="#fff0d1"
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

      <directionalLight position={[4.2, 3.0, 3.6]} intensity={0.62} color="#d2eeff" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.20} color="#ffe7bc" />
    </>
  );
};

/**
 * Reusable insulated matte-teal gym shaker/tumbler bottle with brushed metal lid & flip spout.
 * Grip center sits cleanly at y = 0 so fist hand poses wrap comfortably around the rubber band.
 */
export const TumblerGymProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <group scale={scale}>
      {/* Main Matte-Teal Insulated Bottle Body */}
      <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.035, 0.031, 0.190, 18]} />
        <meshPhysicalMaterial color="#0f766e" roughness={0.44} clearcoat={0.22} />
      </mesh>

      {/* Dark Textured Silicone Grip Collar Centered at Palm Origin */}
      <mesh position={[0, 0.0, 0]}>
        <cylinderGeometry args={[0.0365, 0.0355, 0.062, 18]} />
        <meshStandardMaterial color="#1e293b" roughness={0.78} />
      </mesh>

      {/* Cyan Measurement Accent Ring */}
      <mesh position={[0, 0.048, 0]}>
        <cylinderGeometry args={[0.0358, 0.0358, 0.010, 18]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.38} />
      </mesh>

      {/* Brushed Steel Neck Collar & Flip-Cap Dome */}
      <mesh position={[0, 0.114, 0]} castShadow>
        <cylinderGeometry args={[0.034, 0.035, 0.022, 18]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.62} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.132, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.033, 0.018, 16]} />
        <meshStandardMaterial color="#334155" roughness={0.46} />
      </mesh>

      {/* Protruding Angled Drinking Spout + Top Carry Loop */}
      <mesh position={[0.012, 0.149, 0]} rotation={[0, 0, -0.32]} castShadow>
        <cylinderGeometry args={[0.007, 0.009, 0.024, 10]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.35} />
      </mesh>
      <mesh position={[-0.016, 0.144, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.014, 0.0038, 8, 16]} />
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </mesh>
    </group>
  );
};

/** Taman Jogging Kampung Pagi (06:30) set with brick jogging track, steel-wood bench & calisthenics bars. */
export const TamanJoggingEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const signTex = useMemo(() => getTamanSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const plasterTex = useMemo(
    () => getWeatheredPlasterTexture("#f1e4cc", "taman_joglo"),
    []
  );

  const brickTrackMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#b66146", roughness: 0.86 }),
    []
  );
  const stoneCurbMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.80 }),
    []
  );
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
      {/* Lush Morning Park Meadow Turf */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} />
        <meshStandardMaterial color="#5c983c" roughness={0.94} />
      </mesh>

      {/* Flush Terracotta Brick Jogging Track (Top Strictly y = 0.000!) */}
      <mesh position={[0, -0.02, -0.45]} material={brickTrackMat} receiveShadow>
        <boxGeometry args={[12.5, 0.04, 3.4]} />
      </mesh>
      {/* Crisp White Jogging Lane Divider Stripes Flush Above Paving */}
      {[-3.2, -1.6, 0.0, 1.6, 3.2].map((dx, idx) => (
        <mesh key={idx} position={[dx, 0.002, 0.45]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.78, 0.055]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.8} />
        </mesh>
      ))}
      {/* Precast Light-Gray Concrete Track Edging Blocks */}
      {[-3.6, -2.4, -1.2, 0.0, 1.2, 2.4, 3.6].map((cx, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[cx, -0.008, 1.26]} material={stoneCurbMat} receiveShadow>
            <boxGeometry args={[1.16, 0.055, 0.14]} />
          </mesh>
          <mesh position={[cx, -0.008, -2.14]} material={stoneCurbMat} receiveShadow>
            <boxGeometry args={[1.16, 0.055, 0.14]} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Steel-and-Wood Park Jogging Bench (bench seat top STRICTLY y = 0.446!) */}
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

      {/* Outdoor Taman Calisthenics Pull-Up Bar & Fitness Pad (Right Background) */}
      <group position={[1.95, 0, -2.65]} rotation={[0, -0.26, 0]}>
        <mesh position={[0, 0.015, 0]} receiveShadow>
          <boxGeometry args={[1.55, 0.03, 0.85]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.84} />
        </mesh>
        {[-0.58, 0.58].map((bx, idx) => (
          <mesh key={idx} position={[bx, 1.12, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.038, 2.24, 12]} />
            <meshStandardMaterial color="#ea580c" roughness={0.44} metalness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, 2.18, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 1.24, 12]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.24} />
        </mesh>
        <mesh position={[0, 1.56, 0.22]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.020, 0.020, 1.18, 12]} />
          <meshStandardMaterial color="#facc15" roughness={0.42} metalness={0.25} />
        </mesh>
      </group>

      {/* Grounded Right Cantilever Signpost ("TAMAN DESA • JOGGING PAGI") — NO Diagonal Braces */}
      <group position={[0, 0, -2.18]}>
        <mesh position={[0.98, 1.24, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 2.48, 12]} />
        </mesh>
        <mesh position={[0.56, 2.42, 0]} material={steelMat} castShadow>
          <boxGeometry args={[0.94, 0.055, 0.055]} />
        </mesh>
        {[-0.24, 0.24].map((sx, idx) => (
          <mesh key={idx} position={[0.50 + sx, 2.31, 0]} material={steelMat}>
            <boxGeometry args={[0.028, 0.16, 0.028]} />
          </mesh>
        ))}
        <mesh position={[0.50, 2.12, 0.01]} castShadow>
          <boxGeometry args={[0.84, 0.34, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.50} />
        </mesh>
      </group>

      {/* Classic Cast-Iron Village Park Lamp Post (Left Background, Clear of Top-Left Logo) */}
      <group position={[-2.65, 0, -2.25]}>
        <mesh position={[0, 0.35, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.065, 0.09, 0.70, 12]} />
        </mesh>
        <mesh position={[0, 1.48, 0]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.036, 0.055, 1.72, 12]} />
        </mesh>
        <mesh position={[0, 2.44, 0]}>
          <sphereGeometry args={[0.14, 14, 10]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fde047"
            emissiveIntensity={0.35}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Low Trimmed Flowering Park Hedges Along Track Rear */}
      {[-2.8, -1.65, -0.45, 0.65].map((hx, idx) => (
        <group key={idx} position={[hx, 0.22, -2.52]}>
          <mesh scale={[1.4, 0.72, 0.75]} castShadow>
            <sphereGeometry args={[0.34, 10, 8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#3f7d20" : "#4d8f29"} roughness={0.88} />
          </mesh>
          <mesh position={[0.08, 0.18, 0.16]}>
            <sphereGeometry args={[0.06, 8, 6]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#fb7185" : "#facc15"} roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Distant Kampung Balai Joglo & Neighborhood Houses */}
      {[-3.4, 2.8].map((hx, idx) => (
        <group key={idx} position={[hx, 0, -11.4 - idx * 0.6]}>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[2.6, 2.2, 2.2]} />
            <meshStandardMaterial map={plasterTex} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.43, 1.12]}>
            <boxGeometry args={[0.44, 0.86, 0.05]} />
            <meshStandardMaterial color="#6e4427" roughness={0.85} />
          </mesh>
          <mesh position={[-0.68, 1.28, 1.12]}>
            <boxGeometry args={[0.38, 0.38, 0.05]} />
            <meshStandardMaterial color="#64748b" roughness={0.65} />
          </mesh>
          <mesh position={[0.68, 1.28, 1.12]}>
            <boxGeometry args={[0.38, 0.38, 0.05]} />
            <meshStandardMaterial color="#64748b" roughness={0.65} />
          </mesh>
          <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[2.1, 1.0, 4]} />
            <meshStandardMaterial map={roofTex} roughness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Palms Placed Strictly Outside Close-Up Head Silhouettes */}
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
