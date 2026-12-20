import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getKosanEstetikPosterTexture,
  getKosanEstetikSignTexture,
  getKosanEstetikSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Bright 13:30 terracotta-cream & sage midday lighting rig for Ep 38 Agen Kosan Estetik. */
export const SunlitKosanMiddayRig3D: React.FC = () => {
  const skyTex = useMemo(() => getKosanEstetikSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#fefce8"]} />
      <fog attach="fog" args={["#f5f5f4", 17, 45]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <hemisphereLight args={["#fffbeb", "#5f7a4b", 1.22]} />
      <directionalLight
        position={[-4.2, 7.6, 4.2]}
        intensity={2.50}
        color="#fffbeb"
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
      <directionalLight position={[4.2, 3.2, 3.8]} intensity={0.72} color="#d9f99d" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.08} color="#fde68a" />
    </>
  );
};

/** Reusable kraft-sage kosan move-in bag with rolled rug, mini succulent & brass key tag (Ep 38). */
export const KosanMoveInBoxProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <group scale={scale}>
    <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.025, 0.0045, 8, 16, Math.PI]} />
      <meshStandardMaterial color="#365314" roughness={0.48} />
    </mesh>
    {[-0.016, 0.016].map((sz, idx) => (
      <mesh key={idx} position={[0.033, -0.031, sz]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.004, 0.004, 0.068, 8]} />
        <meshStandardMaterial color="#365314" roughness={0.48} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow>
        <boxGeometry args={[0.100, 0.088, 0.058]} />
        <meshStandardMaterial color="#d6b287" roughness={0.68} />
      </mesh>
      <mesh position={[0, -0.018, 0]}>
        <boxGeometry args={[0.103, 0.024, 0.060]} />
        <meshStandardMaterial color="#3f6212" roughness={0.56} />
      </mesh>
      {/* Brass room key tag hanging at front */}
      <mesh position={[0, 0.010, 0.032]} castShadow>
        <boxGeometry args={[0.024, 0.034, 0.004]} />
        <meshStandardMaterial color="#eab308" roughness={0.30} metalness={0.65} />
      </mesh>
      {/* Rolled beige aesthetic mat peeking left */}
      <mesh position={[-0.024, 0.066, 0.002]} rotation={[0, 0, 0.16]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.052, 12]} />
        <meshStandardMaterial color="#f5ebe0" roughness={0.82} />
      </mesh>
      {/* Mini terracotta succulent pot peeking right */}
      <mesh position={[0.024, 0.058, 0.002]} castShadow>
        <cylinderGeometry args={[0.015, 0.011, 0.026, 12]} />
        <meshStandardMaterial color="#c2410c" roughness={0.66} />
      </mesh>
      <mesh position={[0.024, 0.078, 0.002]} castShadow>
        <sphereGeometry args={[0.016, 10, 8]} />
        <meshStandardMaterial color="#22c55e" roughness={0.70} />
      </mesh>
    </group>
  </group>
);

/** Teras Agen "Kosan Estetik — Kamar Sempit, Foto Harus Luas!" (13:30) set. */
export const TerasKosanEstetikEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#faf5eb", "kosan_estetik_wall"), []);
  const signTex = useMemo(() => getKosanEstetikSignTexture(), []);
  const posterTex = useMemo(() => getKosanEstetikPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const benchWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#a97142", roughness: 0.68 }), []);
  const frameMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#365314", roughness: 0.48, metalness: 0.36 }), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} /><meshStandardMaterial color="#5d943c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} /><meshStandardMaterial color="#57534e" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} /><meshStandardMaterial color="#f5f0e6" roughness={0.78} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#4d7c0f" : "#c2410c"} roughness={0.72} />
        </mesh>
      ))}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow><boxGeometry args={[5.8, 2.84, 0.28]} /><meshStandardMaterial map={wallTex} roughness={0.84} /></mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow><boxGeometry args={[5.76, 0.84, 0.04]} /><meshStandardMaterial color="#365314" roughness={0.58} /></mesh>
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh><boxGeometry args={[1.56, 1.28, 0.03]} /><meshStandardMaterial color="#365314" roughness={0.54} /></mesh>
          <mesh position={[0, 0, 0.020]}><planeGeometry args={[1.40, 1.12]} /><meshStandardMaterial color="#fefce8" roughness={0.32} /></mesh>
          <mesh position={[0.04, 0.27, 0.028]}><planeGeometry args={[0.86, 0.53]} /><meshStandardMaterial map={posterTex} roughness={0.48} /></mesh>
          <mesh position={[0, -0.14, 0.024]}><boxGeometry args={[1.40, 0.04, 0.012]} /><meshStandardMaterial color="#4d7c0f" roughness={0.54} /></mesh>
          <mesh position={[0, -0.44, 0.026]}><boxGeometry args={[1.46, 0.05, 0.07]} /><meshStandardMaterial color="#c2410c" roughness={0.52} /></mesh>
          {/* Mini architectural room box + brass key rack + mini potted cactus */}
          <mesh position={[-0.36, -0.34, 0.04]}><boxGeometry args={[0.18, 0.15, 0.06]} /><meshStandardMaterial color="#f5ebe0" roughness={0.62} /></mesh>
          <mesh position={[-0.36, -0.24, 0.04]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.14, 0.08, 4]} /><meshStandardMaterial color="#c2410c" roughness={0.62} /></mesh>
          <mesh position={[0.04, -0.33, 0.04]}><boxGeometry args={[0.24, 0.14, 0.03]} /><meshStandardMaterial color="#eab308" roughness={0.34} metalness={0.58} /></mesh>
          <mesh position={[0.40, -0.36, 0.04]}><cylinderGeometry args={[0.048, 0.038, 0.09, 12]} /><meshStandardMaterial color="#c2410c" roughness={0.64} /></mesh>
          <mesh position={[0.40, -0.27, 0.04]}><sphereGeometry args={[0.052, 10, 8]} /><meshStandardMaterial color="#22c55e" roughness={0.72} /></mesh>
        </group>
        <group position={[0.92, 1.04, 0.16]}>
          <mesh><boxGeometry args={[1.28, 2.02, 0.03]} /><meshStandardMaterial color="#365314" roughness={0.54} /></mesh>
          <mesh position={[0, 0.04, 0.020]}><planeGeometry args={[1.12, 1.76]} /><meshStandardMaterial color="#fef9c3" roughness={0.34} /></mesh>
          <mesh position={[-0.42, -0.02, 0.04]}><cylinderGeometry args={[0.016, 0.016, 0.28, 10]} /><meshStandardMaterial color="#eab308" roughness={0.28} metalness={0.64} /></mesh>
        </group>
        {/* Corner Wooden "TERIMA KOS" Key Totem Clear of Hair (x = 1.72) */}
        <group position={[1.72, 0, 0.34]}>
          <mesh position={[0, 0.46, 0]} castShadow><boxGeometry args={[0.28, 0.92, 0.24]} /><meshStandardMaterial color="#a97142" roughness={0.68} /></mesh>
          <mesh position={[0, 1.02, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[0.24, 0.20, 4]} /><meshStandardMaterial color="#c2410c" roughness={0.62} /></mesh>
          <mesh position={[0, 1.24, 0]} castShadow><torusGeometry args={[0.082, 0.020, 10, 20]} /><meshStandardMaterial color="#eab308" roughness={0.28} metalness={0.68} /></mesh>
          <mesh position={[0, 1.12, 0]}><cylinderGeometry args={[0.018, 0.018, 0.14, 10]} /><meshStandardMaterial color="#eab308" roughness={0.28} metalness={0.68} /></mesh>
        </group>
        <mesh position={[0, 2.86, 0.28]} castShadow><boxGeometry args={[5.90, 0.14, 0.56]} /><meshStandardMaterial color="#365314" roughness={0.54} /></mesh>
        <mesh position={[0, 2.79, 0.56]}><boxGeometry args={[5.92, 0.08, 0.04]} /><meshStandardMaterial color="#c2410c" roughness={0.56} /></mesh>
      </group>
      {/* Waiting Bench (Top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={benchWoodMat} castShadow receiveShadow><boxGeometry args={[1.66, 0.06, 0.56]} /></mesh>
        {[[-0.68, -0.20], [0.68, -0.20], [-0.68, 0.20], [0.68, 0.20]].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={frameMat} castShadow><boxGeometry args={[0.07, 0.40, 0.07]} /></mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow><boxGeometry args={[1.64, 0.10, 0.045]} /></mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={frameMat} castShadow><boxGeometry args={[0.06, 0.34, 0.05]} /></mesh>
        ))}
      </group>
      {/* Left Terrace Terracotta Planter Box */}
      <group position={[-1.36, 0, -0.66]}>
        <mesh position={[0, 0.22, 0]} castShadow><boxGeometry args={[0.36, 0.44, 0.48]} /><meshStandardMaterial color="#c2410c" roughness={0.66} /></mesh>
        <mesh position={[0, 0.46, 0]}><boxGeometry args={[0.38, 0.05, 0.50]} /><meshStandardMaterial color="#365314" roughness={0.54} /></mesh>
        {[[-0.06, 0.66, -0.08], [0.06, 0.72, 0.06], [0, 0.62, 0.10]].map(([px, py, pz], idx) => (
          <mesh key={idx} position={[px, py, pz]} castShadow><sphereGeometry args={[0.16, 12, 10]} /><meshStandardMaterial color={idx === 1 ? "#15803d" : "#22c55e"} roughness={0.76} /></mesh>
        ))}
      </group>
      <group position={[1.28, 0, -1.68]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow><cylinderGeometry args={[0.21, 0.17, 0.64, 16]} /><meshStandardMaterial color="#a97142" roughness={0.62} /></mesh>
        <mesh position={[0, 0.74, 0]} castShadow><sphereGeometry args={[0.24, 12, 10]} /><meshStandardMaterial color="#16a34a" roughness={0.78} /></mesh>
      </group>
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.98, 1.30, 0]} material={frameMat} castShadow><cylinderGeometry args={[0.042, 0.046, 2.60, 12]} /></mesh>
        <mesh position={[0.50, 2.52, 0]} material={frameMat} castShadow><boxGeometry args={[1.02, 0.055, 0.055]} /></mesh>
        {[-0.26, 0.26].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.41, 0]} material={frameMat}><boxGeometry args={[0.028, 0.16, 0.028]} /></mesh>
        ))}
        <mesh position={[0.46, 2.22, 0.01]} castShadow><boxGeometry args={[0.92, 0.38, 0.04]} /><meshStandardMaterial map={signTex} roughness={0.44} /></mesh>
      </group>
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
