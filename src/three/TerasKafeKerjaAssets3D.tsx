import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getKafeKerjaPosterTexture,
  getKafeKerjaSignTexture,
  getKafeKerjaSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Warm 15:10 sunny afternoon lighting rig for Episode 34 Kafe Kerja Santai. */
export const WarmKafeKerjaRig3D: React.FC = () => {
  const skyTex = useMemo(() => getKafeKerjaSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#7dd3fc"]} />
      <fog attach="fog" args={["#fef3c7", 17, 45]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <hemisphereLight args={["#fffbeb", "#6e7c44", 1.16]} />
      <directionalLight
        position={[-4.8, 6.2, 4.0]}
        intensity={2.44}
        color="#ffefc7"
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
      <directionalLight position={[4.2, 3.0, 3.8]} intensity={0.66} color="#bae6fd" />
      <directionalLight position={[1.0, 3.1, -5.0]} intensity={1.15} color="#fcd34d" />
    </>
  );
};

/** Reusable navy-mustard laptop sleeve with diagonal straps & charger coil (Ep 34). */
export const LaptopSleeveProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <group scale={scale}>
    <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.025, 0.0045, 8, 16, Math.PI]} />
      <meshStandardMaterial color="#d97706" roughness={0.46} />
    </mesh>
    {[-0.016, 0.016].map((sz, idx) => (
      <mesh key={idx} position={[0.033, -0.031, sz]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.004, 0.004, 0.068, 8]} />
        <meshStandardMaterial color="#d97706" roughness={0.46} />
      </mesh>
    ))}
    <group position={[0.054, -0.094, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow>
        <boxGeometry args={[0.118, 0.088, 0.032]} />
        <meshStandardMaterial color="#1e293b" roughness={0.58} />
      </mesh>
      <mesh position={[0, -0.014, 0.017]}>
        <boxGeometry args={[0.106, 0.034, 0.006]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.52} />
      </mesh>
      <mesh position={[0, 0.046, 0]}>
        <boxGeometry args={[0.110, 0.007, 0.014]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.34} metalness={0.6} />
      </mesh>
      <mesh position={[0.028, 0.056, 0.006]} rotation={[0.2, 0.4, 0]}>
        <torusGeometry args={[0.014, 0.0035, 8, 14]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.40} />
      </mesh>
    </group>
  </group>
);

/** Teras Kafe "Kerja Santai — Beli Satu Kopi, Duduk Seharian!" (15:10) set. */
export const TerasKafeKerjaEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#fffbeb", "kafekerja_wall"), []);
  const signTex = useMemo(() => getKafeKerjaSignTexture(), []);
  const posterTex = useMemo(() => getKafeKerjaPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const benchWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7c4a26", roughness: 0.70 }), []);
  const ironMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#27272a", roughness: 0.48, metalness: 0.50 }), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} /><meshStandardMaterial color="#5d943c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} /><meshStandardMaterial color="#525a66" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} /><meshStandardMaterial color="#fef3c7" roughness={0.82} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#78350f" : "#f59e0b"} roughness={0.76} />
        </mesh>
      ))}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow><boxGeometry args={[5.8, 2.84, 0.28]} /><meshStandardMaterial map={wallTex} roughness={0.86} /></mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow><boxGeometry args={[5.76, 0.84, 0.04]} /><meshStandardMaterial color="#451a03" roughness={0.68} /></mesh>
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh><boxGeometry args={[1.56, 1.28, 0.03]} /><meshStandardMaterial color="#451a03" roughness={0.60} /></mesh>
          <mesh position={[0, 0, 0.020]}><planeGeometry args={[1.40, 1.12]} /><meshStandardMaterial color="#fef3c7" roughness={0.34} /></mesh>
          <mesh position={[0.04, 0.27, 0.028]}><planeGeometry args={[0.86, 0.53]} /><meshStandardMaterial map={posterTex} roughness={0.48} /></mesh>
          <mesh position={[0, -0.14, 0.024]}><boxGeometry args={[1.40, 0.04, 0.012]} /><meshStandardMaterial color="#78350f" roughness={0.58} /></mesh>
          <mesh position={[0, -0.44, 0.026]}><boxGeometry args={[1.46, 0.05, 0.07]} /><meshStandardMaterial color="#78350f" roughness={0.56} /></mesh>
          {[[-0.36, "#92400e"], [0.0, "#f59e0b"], [0.36, "#451a03"]].map(([bx, col], idx) => (
            <group key={idx} position={[bx as number, -0.34, 0.04]}>
              <mesh><cylinderGeometry args={[0.052, 0.042, 0.12, 12]} /><meshStandardMaterial color={col as string} roughness={0.42} /></mesh>
              <mesh position={[0, 0.07, 0]}><cylinderGeometry args={[0.055, 0.055, 0.02, 12]} /><meshStandardMaterial color="#fffbeb" roughness={0.36} /></mesh>
            </group>
          ))}
        </group>
        <group position={[0.92, 1.04, 0.16]}>
          <mesh><boxGeometry args={[1.28, 2.02, 0.03]} /><meshStandardMaterial color="#451a03" roughness={0.62} /></mesh>
          <mesh position={[0, 0.04, 0.020]}><planeGeometry args={[1.12, 1.76]} /><meshStandardMaterial color="#fde68a" roughness={0.36} /></mesh>
          <mesh position={[-0.42, -0.02, 0.04]}><cylinderGeometry args={[0.018, 0.018, 0.30, 10]} /><meshStandardMaterial color="#f59e0b" roughness={0.36} metalness={0.48} /></mesh>
        </group>
        {/* Corner Coffee Barrel Menu Stand Clear of Hair (x = 1.72) */}
        <group position={[1.72, 0, 0.34]}>
          <mesh position={[0, 0.46, 0]} castShadow><cylinderGeometry args={[0.16, 0.18, 0.92, 14]} /><meshStandardMaterial color="#78350f" roughness={0.68} /></mesh>
          <mesh position={[0, 1.04, 0]} castShadow><cylinderGeometry args={[0.09, 0.07, 0.18, 14]} /><meshStandardMaterial color="#f59e0b" roughness={0.42} /></mesh>
        </group>
        <mesh position={[0, 2.86, 0.28]} castShadow><boxGeometry args={[5.90, 0.14, 0.56]} /><meshStandardMaterial color="#451a03" roughness={0.58} /></mesh>
        <mesh position={[0, 2.79, 0.56]}><boxGeometry args={[5.92, 0.08, 0.04]} /><meshStandardMaterial color="#f59e0b" roughness={0.48} /></mesh>
      </group>
      {/* Waiting Bench (Top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={benchWoodMat} castShadow receiveShadow><boxGeometry args={[1.66, 0.06, 0.56]} /></mesh>
        {[[-0.68, -0.20], [0.68, -0.20], [-0.68, 0.20], [0.68, 0.20]].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={ironMat} castShadow><boxGeometry args={[0.07, 0.40, 0.07]} /></mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchWoodMat} castShadow><boxGeometry args={[1.64, 0.10, 0.045]} /></mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={ironMat} castShadow><boxGeometry args={[0.06, 0.34, 0.05]} /></mesh>
        ))}
      </group>
      {/* Left Terrace Mini Bistro Coffee Table with Melted Iced Coffee */}
      <group position={[-1.36, 0, -0.66]}>
        <mesh position={[0, 0.03, 0]} material={ironMat} castShadow><cylinderGeometry args={[0.16, 0.18, 0.06, 14]} /></mesh>
        <mesh position={[0, 0.36, 0]} material={ironMat} castShadow><cylinderGeometry args={[0.03, 0.03, 0.64, 10]} /></mesh>
        <mesh position={[0, 0.68, 0]} material={benchWoodMat} castShadow><cylinderGeometry args={[0.24, 0.24, 0.04, 16]} /></mesh>
        <mesh position={[0.04, 0.78, 0.02]} castShadow><cylinderGeometry args={[0.042, 0.032, 0.14, 12]} /><meshStandardMaterial color="#d97706" roughness={0.34} /></mesh>
        <mesh position={[-0.08, 0.72, -0.05]}><boxGeometry args={[0.11, 0.035, 0.055]} /><meshStandardMaterial color="#f8fafc" roughness={0.44} /></mesh>
      </group>
      <mesh position={[1.28, 0.34, -1.68]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.18, 0.68, 16]} /><meshStandardMaterial color="#b45309" roughness={0.60} />
      </mesh>
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.98, 1.30, 0]} material={ironMat} castShadow><cylinderGeometry args={[0.042, 0.046, 2.60, 12]} /></mesh>
        <mesh position={[0.50, 2.52, 0]} material={ironMat} castShadow><boxGeometry args={[1.02, 0.055, 0.055]} /></mesh>
        {[-0.26, 0.26].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.41, 0]} material={ironMat}><boxGeometry args={[0.028, 0.16, 0.028]} /></mesh>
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
