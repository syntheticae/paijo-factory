import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getTerracottaTileTexture,
  getTokoGadgetPosterTexture,
  getTokoGadgetSignTexture,
  getTokoGadgetSkyTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Crisp 17:05 early-evening lighting rig for Episode 35 Toko Upgrade Terus. */
export const CrispGadgetEveningRig3D: React.FC = () => {
  const skyTex = useMemo(() => getTokoGadgetSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#93c5fd"]} />
      <fog attach="fog" args={["#ffedd5", 17, 45]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <hemisphereLight args={["#eff6ff", "#5c7a52", 1.15]} />
      <directionalLight
        position={[-5.0, 5.6, 4.0]}
        intensity={2.42}
        color="#ffe8c2"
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
      <directionalLight position={[4.2, 3.0, 3.8]} intensity={0.72} color="#93c5fd" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.14} color="#fdba74" />
    </>
  );
};

/** Reusable white-cobalt flagship smartphone retail bag + box with diagonal straps (Ep 35). */
export const GadgetBoxBagProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <group scale={scale}>
    <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.025, 0.0045, 8, 16, Math.PI]} />
      <meshStandardMaterial color="#1d4ed8" roughness={0.42} />
    </mesh>
    {[-0.016, 0.016].map((sz, idx) => (
      <mesh key={idx} position={[0.033, -0.031, sz]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.004, 0.004, 0.068, 8]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.42} />
      </mesh>
    ))}
    <group position={[0.054, -0.094, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow>
        <boxGeometry args={[0.092, 0.096, 0.050]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.40} />
      </mesh>
      <mesh position={[0, -0.012, 0]}>
        <boxGeometry args={[0.095, 0.026, 0.052]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.056, 0.002]} castShadow>
        <boxGeometry args={[0.072, 0.038, 0.030]} />
        <meshStandardMaterial color="#334155" roughness={0.34} metalness={0.35} />
      </mesh>
      {[[-0.014, 0.062], [0.002, 0.062], [-0.006, 0.048]].map(([cx, cy], idx) => (
        <mesh key={idx} position={[cx, cy, 0.018]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.006, 0.006, 0.005, 10]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.22} metalness={0.65} />
        </mesh>
      ))}
    </group>
  </group>
);

/** Teras Toko "Upgrade Terus — Hape Baru, Saldo Lama!" (17:05) set. */
export const TerasTokoGadgetEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#f1f5f9", "tokogadget_wall"), []);
  const signTex = useMemo(() => getTokoGadgetSignTexture(), []);
  const posterTex = useMemo(() => getTokoGadgetPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const benchMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#475569", roughness: 0.58 }), []);
  const metalMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1e3a8a", roughness: 0.40, metalness: 0.52 }), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} /><meshStandardMaterial color="#5d943c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} /><meshStandardMaterial color="#525a66" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} /><meshStandardMaterial color="#e2e8f0" roughness={0.78} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#1e3a8a" : "#38bdf8"} roughness={0.70} />
        </mesh>
      ))}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow><boxGeometry args={[5.8, 2.84, 0.28]} /><meshStandardMaterial map={wallTex} roughness={0.82} /></mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow><boxGeometry args={[5.76, 0.84, 0.04]} /><meshStandardMaterial color="#1e3a8a" roughness={0.54} /></mesh>
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh><boxGeometry args={[1.56, 1.28, 0.03]} /><meshStandardMaterial color="#1e3a8a" roughness={0.48} /></mesh>
          <mesh position={[0, 0, 0.020]}><planeGeometry args={[1.40, 1.12]} /><meshStandardMaterial color="#eff6ff" roughness={0.28} /></mesh>
          <mesh position={[0.04, 0.27, 0.028]}><planeGeometry args={[0.86, 0.53]} /><meshStandardMaterial map={posterTex} roughness={0.48} /></mesh>
          <mesh position={[0, -0.14, 0.024]}><boxGeometry args={[1.40, 0.04, 0.012]} /><meshStandardMaterial color="#1d4ed8" roughness={0.48} /></mesh>
          <mesh position={[0, -0.44, 0.026]}><boxGeometry args={[1.46, 0.05, 0.07]} /><meshStandardMaterial color="#1e3a8a" roughness={0.48} /></mesh>
          {[[-0.38, "#0f172a"], [0.0, "#1d4ed8"], [0.38, "#334155"]].map(([bx, col], idx) => (
            <group key={idx} position={[bx as number, -0.32, 0.04]}>
              <mesh><boxGeometry args={[0.10, 0.17, 0.025]} /><meshStandardMaterial color={col as string} roughness={0.30} metalness={0.45} /></mesh>
              <mesh position={[0, 0, 0.015]}><planeGeometry args={[0.082, 0.14]} /><meshStandardMaterial color="#38bdf8" roughness={0.24} /></mesh>
            </group>
          ))}
        </group>
        <group position={[0.92, 1.04, 0.16]}>
          <mesh><boxGeometry args={[1.28, 2.02, 0.03]} /><meshStandardMaterial color="#1e3a8a" roughness={0.48} /></mesh>
          <mesh position={[0, 0.04, 0.020]}><planeGeometry args={[1.12, 1.76]} /><meshStandardMaterial color="#dbeafe" roughness={0.28} /></mesh>
          <mesh position={[-0.42, -0.02, 0.04]}><cylinderGeometry args={[0.016, 0.016, 0.34, 10]} /><meshStandardMaterial color="#cbd5e1" roughness={0.26} metalness={0.7} /></mesh>
        </group>
        {/* Corner Flagship Phone Display Pillar Clear of Hair (x = 1.72) */}
        <group position={[1.72, 0, 0.34]}>
          <mesh position={[0, 0.48, 0]} castShadow><boxGeometry args={[0.30, 0.96, 0.24]} /><meshStandardMaterial color="#1e3a8a" roughness={0.46} /></mesh>
          <mesh position={[0, 1.12, 0]} castShadow><boxGeometry args={[0.16, 0.28, 0.04]} /><meshStandardMaterial color="#0f172a" roughness={0.32} metalness={0.48} /></mesh>
          <mesh position={[0, 1.12, 0.024]}><planeGeometry args={[0.13, 0.23]} /><meshStandardMaterial color="#38bdf8" roughness={0.25} /></mesh>
        </group>
        <mesh position={[0, 2.86, 0.28]} castShadow><boxGeometry args={[5.90, 0.14, 0.56]} /><meshStandardMaterial color="#1e3a8a" roughness={0.48} /></mesh>
        <mesh position={[0, 2.79, 0.56]}><boxGeometry args={[5.92, 0.08, 0.04]} /><meshStandardMaterial color="#38bdf8" roughness={0.42} /></mesh>
      </group>
      {/* Waiting Bench (Top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} material={benchMat} castShadow receiveShadow><boxGeometry args={[1.66, 0.06, 0.56]} /></mesh>
        {[[-0.68, -0.20], [0.68, -0.20], [-0.68, 0.20], [0.68, 0.20]].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={metalMat} castShadow><boxGeometry args={[0.07, 0.40, 0.07]} /></mesh>
        ))}
        <mesh position={[0, 0.72, -0.25]} material={benchMat} castShadow><boxGeometry args={[1.64, 0.10, 0.045]} /></mesh>
        {[-0.68, 0.68].map((px, idx) => (
          <mesh key={idx} position={[px, 0.58, -0.25]} material={metalMat} castShadow><boxGeometry args={[0.06, 0.34, 0.05]} /></mesh>
        ))}
      </group>
      {/* Left Terrace Fast-Charge Kiosk Pedestal */}
      <group position={[-1.36, 0, -0.66]}>
        <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[0.30, 0.84, 0.26]} /><meshStandardMaterial color="#f8fafc" roughness={0.42} /></mesh>
        <mesh position={[0, 0.64, 0.135]}><planeGeometry args={[0.20, 0.24]} /><meshStandardMaterial color="#1d4ed8" roughness={0.32} /></mesh>
        <mesh position={[0, 0.86, 0]}><boxGeometry args={[0.32, 0.05, 0.28]} /><meshStandardMaterial color="#38bdf8" roughness={0.34} /></mesh>
      </group>
      <mesh position={[1.28, 0.34, -1.68]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.18, 0.68, 16]} /><meshStandardMaterial color="#2563eb" roughness={0.46} />
      </mesh>
      <group position={[-0.14, 0, -2.06]}>
        <mesh position={[0.98, 1.30, 0]} material={metalMat} castShadow><cylinderGeometry args={[0.042, 0.046, 2.60, 12]} /></mesh>
        <mesh position={[0.50, 2.52, 0]} material={metalMat} castShadow><boxGeometry args={[1.02, 0.055, 0.055]} /></mesh>
        {[-0.26, 0.26].map((sx, idx) => (
          <mesh key={idx} position={[0.46 + sx, 2.41, 0]} material={metalMat}><boxGeometry args={[0.028, 0.16, 0.028]} /></mesh>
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
