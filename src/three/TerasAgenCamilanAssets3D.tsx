import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getAgenCamilanPosterTexture,
  getAgenCamilanSignTexture,
  getAgenCamilanSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/** Bright 11:30 sunny midday lighting rig for Ep 40 Agen Jajan Kembung. */
export const MiddayCamilanRig3D: React.FC = () => {
  const skyTex = useMemo(() => getAgenCamilanSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#faf5ff"]} />
      <fog attach="fog" args={["#f3e8ff", 17, 45]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <hemisphereLight args={["#ffffff", "#5f7a4b", 1.24]} />
      <directionalLight
        position={[-4.0, 7.8, 4.2]}
        intensity={2.52}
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
      <directionalLight position={[4.2, 3.2, 3.8]} intensity={0.72} color="#e9d5ff" />
      <directionalLight position={[1.0, 3.2, -5.0]} intensity={1.08} color="#fef08a" />
    </>
  );
};

/** Reusable snack agency tote with oversized puffed foil chip bag & slim-waisted bottle (Ep 40). */
export const PuffedSnackBagProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <group scale={scale}>
    <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.025, 0.0045, 8, 16, Math.PI]} />
      <meshStandardMaterial color="#581c87" roughness={0.46} />
    </mesh>
    {[-0.016, 0.016].map((sz, idx) => (
      <mesh key={idx} position={[0.033, -0.031, sz]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.004, 0.004, 0.068, 8]} />
        <meshStandardMaterial color="#581c87" roughness={0.46} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      <mesh castShadow>
        <boxGeometry args={[0.102, 0.088, 0.058]} />
        <meshStandardMaterial color="#6b21a8" roughness={0.48} />
      </mesh>
      <mesh position={[0, -0.018, 0]}>
        <boxGeometry args={[0.105, 0.024, 0.060]} />
        <meshStandardMaterial color="#fde047" roughness={0.42} />
      </mesh>
      {/* Oversized puffed air-filled foil chip pillow peeking left */}
      <mesh position={[-0.016, 0.062, 0.002]} scale={[1.15, 1.32, 0.85]} castShadow>
        <sphereGeometry args={[0.026, 14, 12]} />
        <meshStandardMaterial color="#facc15" roughness={0.28} metalness={0.18} />
      </mesh>
      <mesh position={[-0.016, 0.062, 0.021]}>
        <boxGeometry args={[0.030, 0.016, 0.004]} />
        <meshStandardMaterial color="#dc2626" roughness={0.36} />
      </mesh>
      <mesh position={[-0.016, 0.093, 0.002]}>
        <boxGeometry args={[0.040, 0.006, 0.010]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.30} metalness={0.55} />
      </mesh>
      {/* Slim-waisted drink bottle peeking right */}
      <mesh position={[0.032, 0.056, 0.004]} castShadow>
        <cylinderGeometry args={[0.007, 0.012, 0.024, 12]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.26} />
      </mesh>
      <mesh position={[0.032, 0.074, 0.004]} castShadow>
        <cylinderGeometry args={[0.011, 0.007, 0.018, 12]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.26} />
      </mesh>
      <mesh position={[0.032, 0.086, 0.004]}>
        <cylinderGeometry args={[0.006, 0.006, 0.008, 10]} />
        <meshStandardMaterial color="#ef4444" roughness={0.40} />
      </mesh>
    </group>
  </group>
);

/** Teras Agen Camilan "Jajan Kembung — Harga Tetap, Beratnya Diet!" (11:30) set. */
export const TerasAgenCamilanEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#faf5ff", "agen_camilan_wall"), []);
  const signTex = useMemo(() => getAgenCamilanSignTexture(), []);
  const posterTex = useMemo(() => getAgenCamilanPosterTexture(), []);
  const roofTex = useMemo(() => getTerracottaTileTexture(), []);
  const benchWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#a16207", roughness: 0.68 }), []);
  const frameMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3b0764", roughness: 0.48, metalness: 0.36 }), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -4]} receiveShadow>
        <planeGeometry args={[58, 58]} /><meshStandardMaterial color="#5d943c" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.025, 1.90]} receiveShadow>
        <boxGeometry args={[20, 0.04, 2.2]} /><meshStandardMaterial color="#57534e" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.02, -0.55]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.2]} /><meshStandardMaterial color="#f5f3ff" roughness={0.80} />
      </mesh>
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.012, 1.02]} receiveShadow>
          <boxGeometry args={[1.18, 0.06, 0.14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#7e22ce" : "#facc15"} roughness={0.72} />
        </mesh>
      ))}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.42, 0]} receiveShadow><boxGeometry args={[5.8, 2.84, 0.28]} /><meshStandardMaterial map={wallTex} roughness={0.84} /></mesh>
        <mesh position={[0, 0.42, 0.15]} receiveShadow><boxGeometry args={[5.76, 0.84, 0.04]} /><meshStandardMaterial color="#581c87" roughness={0.60} /></mesh>
        <group position={[-0.95, 1.24, 0.16]}>
          <mesh><boxGeometry args={[1.56, 1.28, 0.03]} /><meshStandardMaterial color="#581c87" roughness={0.54} /></mesh>
          <mesh position={[0, 0, 0.020]}><planeGeometry args={[1.40, 1.12]} /><meshStandardMaterial color="#faf5ff" roughness={0.32} /></mesh>
          <mesh position={[0.04, 0.27, 0.028]}><planeGeometry args={[0.86, 0.53]} /><meshStandardMaterial map={posterTex} roughness={0.48} /></mesh>
          <mesh position={[0, -0.14, 0.024]}><boxGeometry args={[1.40, 0.04, 0.012]} /><meshStandardMaterial color="#7e22ce" roughness={0.54} /></mesh>
          <mesh position={[0, -0.44, 0.026]}><boxGeometry args={[1.46, 0.05, 0.07]} /><meshStandardMaterial color="#6b21a8" roughness={0.52} /></mesh>
          {/* Colorful puffed snack jars & packs on window shelf */}
          {[[-0.42, "#facc15", 0.17], [-0.14, "#9333ea", 0.15], [0.14, "#ef4444", 0.16], [0.42, "#f97316", 0.15]].map(([sx, col, sh], idx) => (
            <group key={idx} position={[sx as number, -0.41 + (sh as number) / 2, 0.04]}>
              <mesh><cylinderGeometry args={[0.046, 0.046, sh as number, 12]} /><meshStandardMaterial color={col as string} roughness={0.34} /></mesh>
              <mesh position={[0, (sh as number) / 2 + 0.012, 0]}><cylinderGeometry args={[0.048, 0.048, 0.024, 12]} /><meshStandardMaterial color="#f8fafc" roughness={0.38} /></mesh>
            </group>
          ))}
        </group>
        <group position={[0.92, 1.04, 0.16]}>
          <mesh><boxGeometry args={[1.28, 2.02, 0.03]} /><meshStandardMaterial color="#581c87" roughness={0.54} /></mesh>
          <mesh position={[0, 0.04, 0.020]}><planeGeometry args={[1.12, 1.76]} /><meshStandardMaterial color="#f3e8ff" roughness={0.34} /></mesh>
          <mesh position={[-0.42, -0.02, 0.04]}><cylinderGeometry args={[0.016, 0.016, 0.28, 10]} /><meshStandardMaterial color="#facc15" roughness={0.30} metalness={0.58} /></mesh>
        </group>
        {/* Corner Stacked Kerupuk & Snack Tin Tower Clear of Hair (x = 1.72) */}
        <group position={[1.72, 0, 0.34]}>
          <mesh position={[0, 0.26, 0]} castShadow><boxGeometry args={[0.30, 0.52, 0.26]} /><meshStandardMaterial color="#3b0764" roughness={0.56} /></mesh>
          {[
            [0.64, "#facc15"],
            [0.92, "#f97316"],
            [1.20, "#e11d48"],
          ].map(([ty, col], idx) => (
            <group key={idx} position={[0, ty as number, 0]}>
              <mesh castShadow><boxGeometry args={[0.24, 0.24, 0.22]} /><meshStandardMaterial color={col as string} roughness={0.38} /></mesh>
              <mesh position={[0, 0, 0.114]}><cylinderGeometry args={[0.072, 0.072, 0.012, 14]} /><meshStandardMaterial color="#f8fafc" roughness={0.34} /></mesh>
            </group>
          ))}
        </group>
        <mesh position={[0, 2.86, 0.28]} castShadow><boxGeometry args={[5.90, 0.14, 0.56]} /><meshStandardMaterial color="#7e22ce" roughness={0.52} /></mesh>
        <mesh position={[0, 2.79, 0.56]}><boxGeometry args={[5.92, 0.08, 0.04]} /><meshStandardMaterial color="#facc15" roughness={0.46} /></mesh>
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
      {/* Left Terrace Planter Crate */}
      <group position={[-1.36, 0, -0.66]}>
        <mesh position={[0, 0.22, 0]} castShadow><boxGeometry args={[0.36, 0.44, 0.48]} /><meshStandardMaterial color="#6b21a8" roughness={0.68} /></mesh>
        <mesh position={[0, 0.46, 0]}><boxGeometry args={[0.38, 0.05, 0.50]} /><meshStandardMaterial color="#facc15" roughness={0.54} /></mesh>
        {[[-0.06, 0.66, -0.08], [0.06, 0.72, 0.06], [0, 0.62, 0.10]].map(([px, py, pz], idx) => (
          <mesh key={idx} position={[px, py, pz]} castShadow><sphereGeometry args={[0.16, 12, 10]} /><meshStandardMaterial color={idx === 1 ? "#15803d" : "#22c55e"} roughness={0.76} /></mesh>
        ))}
      </group>
      <group position={[1.28, 0, -1.68]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow><cylinderGeometry args={[0.21, 0.17, 0.64, 16]} /><meshStandardMaterial color="#7e22ce" roughness={0.58} /></mesh>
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
