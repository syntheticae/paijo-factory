import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getJembatanSignTexture,
  getRiverAfternoonSkyTexture,
  getTerracottaTileTexture,
} from "./paijoTextures";

/**
 * Breezy 14:45 afternoon riverside lighting rig for Episode 8 Jembatan Sungai scenes:
 * clear cerulean sky dome, warm afternoon sun directional light + cool water bounce fill.
 */
export const RiverAfternoonRig3D: React.FC = () => {
  const skyTex = useMemo(() => getRiverAfternoonSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#9ed3ee"]} />
      <fog attach="fog" args={["#cbe5ee", 15, 42]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#d7f0ff", "#6ba5a8", 1.08]} />

      <directionalLight
        position={[-4.8, 6.8, 4.2]}
        intensity={2.35}
        color="#ffefd4"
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

      <directionalLight position={[4.2, 3.0, 3.6]} intensity={0.62} color="#c7f0f5" />
      <directionalLight position={[1.2, 3.2, -5.2]} intensity={1.15} color="#fff1d0" />
    </>
  );
};

/**
 * Reusable hardcover teal planner notebook with cream pages & colorful sticky tabs (origin y=0 at palm grip).
 */
export const NotebookProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const coverGeo = useMemo(
    () => new RoundedBoxGeometry(0.022, 0.175, 0.130, 2, 0.004),
    []
  );

  return (
    <group scale={scale}>
      {/* Hardcover Shell */}
      <mesh geometry={coverGeo} position={[0.006, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#0f766e" roughness={0.62} />
      </mesh>
      {/* Cream Paper Block Inset */}
      <mesh position={[0.006, 0, 0.004]}>
        <boxGeometry args={[0.016, 0.167, 0.122]} />
        <meshStandardMaterial color="#f5eedc" roughness={0.85} />
      </mesh>
      {/* Vertical Elastic Closure Strap */}
      <mesh position={[0.006, 0, 0.044]}>
        <boxGeometry args={[0.025, 0.178, 0.010]} />
        <meshStandardMaterial color="#134e4a" roughness={0.7} />
      </mesh>
      {/* Three Protruding Sticky Index Tabs Along Outer Fore-Edge */}
      {[
        [0.046, "#fbbf24"],
        [0.008, "#fb7185"],
        [-0.030, "#38bdf8"],
      ].map(([ty, col], idx) => (
        <mesh key={idx} position={[0.006, ty as number, 0.068]}>
          <boxGeometry args={[0.006, 0.022, 0.016]} />
          <meshStandardMaterial color={col as string} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
};

/** Wooden village river bridge & shimmering Kali Bening riverbank set (14:45) for Episode 8. */
export const JembatanSungaiEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const signTex = useMemo(() => getJembatanSignTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);

  const timberDarkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5c3c24", roughness: 0.82 }),
    []
  );
  const deckWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8c613b", roughness: 0.80 }),
    []
  );

  return (
    <group>
      {/* Shimmering Blue-Teal Village River Water Below */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.82, -7]} receiveShadow>
        <planeGeometry args={[56, 44]} />
        <meshPhysicalMaterial
          color="#1e788a"
          roughness={0.22}
          metalness={0.12}
          clearcoat={0.75}
          clearcoatRoughness={0.16}
        />
      </mesh>

      {/* Animated Specular Sunlit River Ripples Gliding Past Bridge */}
      {[-3.2, -1.4, 0.4, 2.2, 3.8].map((rx, idx) => {
        const flowZ = -2.2 - ((frame * 0.045 + idx * 1.3) % 5.2);
        return (
          <mesh
            key={idx}
            position={[rx + Math.sin(frame * 0.05 + idx) * 0.14, -0.805, flowZ]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.72, 0.10]} />
            <meshBasicMaterial color="#99f6e4" transparent opacity={0.42} />
          </mesh>
        );
      })}

      {/* Flush Planked Wooden Bridge Deck (top strictly y = 0!) */}
      <group>
        <mesh position={[0, -0.04, 0.32]} material={timberDarkMat} receiveShadow>
          <boxGeometry args={[9.0, 0.08, 3.15]} />
        </mesh>
        {Array.from({ length: 18 }).map((_, idx) => {
          const px = -4.25 + idx * 0.50;
          return (
            <mesh key={idx} position={[px, -0.015, 0.32]} material={deckWoodMat} receiveShadow>
              <boxGeometry args={[0.46, 0.03, 3.06]} />
            </mesh>
          );
        })}
        {/* Side Timber Curbs */}
        <mesh position={[0, 0.04, -1.16]} material={timberDarkMat} castShadow>
          <boxGeometry args={[9.0, 0.08, 0.14]} />
        </mesh>
        <mesh position={[0, 0.04, 1.82]} material={timberDarkMat} castShadow>
          <boxGeometry args={[9.0, 0.08, 0.14]} />
        </mesh>
      </group>

      {/* Open Rear Timber Bridge Balustrade (wide 2.5m central bay for zero camera occlusion!) */}
      <group position={[0, 0, -1.20]}>
        {[-3.6, -2.4, -1.25, 1.25, 2.4, 3.6].map((px, idx) => (
          <mesh key={idx} position={[px, 0.45, 0]} material={timberDarkMat} castShadow>
            <boxGeometry args={[0.11, 0.90, 0.11]} />
          </mesh>
        ))}
        {/* Top & Mid Rails */}
        <mesh position={[0, 0.86, 0]} material={deckWoodMat} castShadow>
          <boxGeometry args={[8.8, 0.08, 0.13]} />
        </mesh>
        <mesh position={[0, 0.48, 0]} material={deckWoodMat} castShadow>
          <boxGeometry args={[8.8, 0.06, 0.08]} />
        </mesh>

        {/* Grounded Right-Side Wooden Cantilever Signpost ("JEMBATAN DESA • KALI BENING") */}
        <mesh position={[0.96, 1.28, 0]} material={timberDarkMat} castShadow>
          <boxGeometry args={[0.10, 2.56, 0.10]} />
        </mesh>
        <mesh position={[0.50, 2.38, 0]} material={timberDarkMat} castShadow>
          <boxGeometry args={[1.00, 0.08, 0.09]} />
        </mesh>
        {[-0.24, 0.24].map((hx, idx) => (
          <mesh key={idx} position={[0.50 + hx, 2.28, 0.01]} material={timberDarkMat} castShadow>
            <boxGeometry args={[0.045, 0.20, 0.045]} />
          </mesh>
        ))}
        <mesh position={[0.50, 2.12, 0.04]} castShadow>
          <boxGeometry args={[0.84, 0.34, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.62} />
        </mesh>
      </group>

      {/* Wooden Bridge Rest Bench (bench top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.64]}>
        <mesh position={[0, 0.416, 0]} material={deckWoodMat} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
        </mesh>
        {[
          [-0.68, -0.20],
          [0.68, -0.20],
          [-0.68, 0.20],
          [0.68, 0.20],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={timberDarkMat} castShadow>
            <boxGeometry args={[0.075, 0.40, 0.075]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={deckWoodMat} castShadow>
          <boxGeometry args={[1.64, 0.09, 0.05]} />
        </mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={timberDarkMat} castShadow>
            <boxGeometry args={[0.065, 0.34, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Moored Small Indonesian Wooden Sampan Boat Floating Gently on River */}
      <group
        position={[-2.4, -0.78 + Math.sin(frame * 0.06) * 0.018, -5.2]}
        rotation={[0, 0.45, Math.sin(frame * 0.05) * 0.035]}
      >
        <mesh scale={[1.8, 0.45, 0.75]} castShadow>
          <cylinderGeometry args={[0.32, 0.22, 0.45, 12]} />
          <meshStandardMaterial color="#78472a" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[0.14, 0.03, 0.36]} />
          <meshStandardMaterial color="#a47143" roughness={0.78} />
        </mesh>
      </group>

      {/* Lush Far Riverbank + Smooth River Boulders + Reed Tufts + Distant Kampung Houses */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, -12.5]} receiveShadow>
        <planeGeometry args={[48, 13]} />
        <meshStandardMaterial color="#598f35" roughness={0.94} />
      </mesh>
      {[
        [-3.4, -6.2, 0.42],
        [-1.8, -6.4, 0.32],
        [1.5, -6.3, 0.45],
        [3.1, -6.1, 0.36],
      ].map(([bx, bz, br], idx) => (
        <mesh key={idx} position={[bx, -0.58, bz]} scale={[1.3, 0.7, 1.1]}>
          <sphereGeometry args={[br, 10, 8]} />
          <meshStandardMaterial color="#78716c" roughness={0.88} />
        </mesh>
      ))}
      {[-3.2, 0.5, 4.2].map((hx, idx) => (
        <group key={idx} position={[hx, -0.45, -11.5 - idx * 0.5]}>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[2.5, 2.2, 2.1]} />
            <meshStandardMaterial color="#efe3cd" roughness={0.88} />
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

      {/* Palms placed strictly outside close-up head silhouettes */}
      {[
        [-10.6, -0.45, -10.8],
        [10.8, -0.45, -11.2],
      ].map(([px, py, pz], idx) => (
        <group
          key={idx}
          position={[px, py, pz]}
          rotation={[0, idx * 1.2, Math.sin(frame * 0.04 + idx) * 0.03]}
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
