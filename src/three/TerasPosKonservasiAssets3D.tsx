import React from "react";
import * as THREE from "three";
import {
  getPosKonservasiPosterTexture,
  getPosKonservasiSignTexture,
  getPosKonservasiSkyTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Golden 16:45 warm-emerald forest-edge lighting rig for Ep 44 Pos "JAGA HUTAN".
 */
export const GoldenForestPorchRig3D: React.FC = () => {
  const skyTex = getPosKonservasiSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.44} color="#f7fee7" />
      <hemisphereLight args={["#bbf7d0", "#fde68a", 1.12]} />
      <directionalLight
        position={[4.6, 6.2, 5.4]}
        intensity={3.10}
        color="#fef3c7"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 4.0, 2.5]} intensity={1.06} color="#86efac" />
    </group>
  );
};

/**
 * Right-hand conservation canvas field tote for Ep 44 with a miniature
 * one-horned Javan Rhino wood mascot & rolled field map peeking cleanly at top.
 */
export const RhinoGuideBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.010, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#a16207" roughness={0.48} metalness={0.2} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#3f6212" roughness={0.78} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Olive-khaki conservation canvas tote */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.145, 0.140, 0.088]} />
        <meshStandardMaterial color="#4d7c0f" roughness={0.78} />
      </mesh>
      {/* Tan forest emblem pocket */}
      <mesh position={[0, -0.006, 0.045]}>
        <planeGeometry args={[0.114, 0.094]} />
        <meshStandardMaterial color="#fef08a" roughness={0.68} />
      </mesh>
      {/* Rolled forest map tube peeking left (y <= 0.092) */}
      <mesh position={[-0.030, 0.068, -0.004]} rotation={[0, 0, 0.10]} castShadow>
        <cylinderGeometry args={[0.016, 0.016, 0.054, 12]} />
        <meshStandardMaterial color="#fde68a" roughness={0.66} />
      </mesh>
      {/* Miniature wooden Javan Rhino figurine peeking right (strictly one horn) */}
      <group position={[0.028, 0.072, 0.004]} rotation={[0, 0.3, -0.05]}>
        <mesh castShadow>
          <boxGeometry args={[0.048, 0.030, 0.026]} />
          <meshStandardMaterial color="#78716c" roughness={0.64} />
        </mesh>
        <mesh position={[0.026, 0.008, 0]} castShadow>
          <boxGeometry args={[0.020, 0.020, 0.020]} />
          <meshStandardMaterial color="#57534e" roughness={0.64} />
        </mesh>
        {/* Single nasal horn curving slightly upward */}
        <mesh position={[0.036, 0.022, 0]} rotation={[0, 0, -0.3]}>
          <coneGeometry args={[0.005, 0.016, 8]} />
          <meshStandardMaterial color="#e7e5e4" roughness={0.45} />
        </mesh>
      </group>
    </group>
  </group>
);

/**
 * Village conservation ranger porch for Ep 44: Pos "JAGA HUTAN".
 */
export const TerasPosKonservasiEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#f7fee7", "pos_konservasi_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getPosKonservasiSignTexture();
  const posterTex = getPosKonservasiPosterTexture();

  return (
    <group>
      {/* Forest soil track & teak porch floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#57534e" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#d9f99d" roughness={0.86} />
      </mesh>

      {/* Main timber & limewashed conservation post facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#14532d" roughness={0.82} />
        </mesh>

        {/* Left window + high-contrast Javan Rhino poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#365314" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.020]}>
            <planeGeometry args={[1.10, 1.20]} />
            <meshStandardMaterial color="#ecfccb" roughness={0.18} metalness={0.22} />
          </mesh>
          <mesh position={[0.02, 0.22, 0.028]}>
            <planeGeometry args={[0.86, 0.50]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#14532d" roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#14532d" roughness={0.68} />
          </mesh>
        </group>

        {/* Teak conservation office door */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#365314" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#78350f" roughness={0.76} />
          </mesh>
        </group>

        {/* Moss-green porch roof canopy */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#15803d" roughness={0.72} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.36, 1.12]} castShadow>
            <cylinderGeometry args={[0.058, 0.068, 2.62, 10]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
        ))}
      </group>

      {/* Teak wood rest bench — seat top strictly y = 0.446 */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
          <meshStandardMaterial color="#92400e" roughness={0.78} />
        </mesh>
        {[
          [-0.68, 0.21, -0.18],
          [0.68, 0.21, -0.18],
          [-0.68, 0.21, 0.18],
          [0.68, 0.21, 0.18],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <boxGeometry args={[0.075, 0.42, 0.075]} />
            <meshStandardMaterial color="#365314" roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* Cantilever ranger post signboard — clear of poster, character heads, and top-left logo */}
      <group position={[0.24, 0, -2.06]}>
        <mesh position={[0.82, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.044, 2.48, 8]} />
          <meshStandardMaterial color="#14532d" roughness={0.68} />
        </mesh>
        <mesh position={[0.10, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.030, 0.030, 1.48, 8]} />
          <meshStandardMaterial color="#14532d" roughness={0.68} />
        </mesh>
        {[-0.40, 0.40].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#14532d" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#f7fee7" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.10, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner wood plinth with sculpted One-Horned Javan Rhino exhibit */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.40, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#78350f" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.65, 0]}>
          <boxGeometry args={[0.60, 0.04, 0.48]} />
          <meshStandardMaterial color="#14532d" roughness={0.56} />
        </mesh>
        {/* Sculpted Javan Rhino wooden statue (stocky armored folds + single horn) */}
        <group position={[0, 0.80, 0.02]}>
          <mesh castShadow>
            <boxGeometry args={[0.32, 0.16, 0.16]} />
            <meshStandardMaterial color="#57534e" roughness={0.66} />
          </mesh>
          <mesh position={[-0.14, 0.04, 0]} castShadow>
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshStandardMaterial color="#44403c" roughness={0.66} />
          </mesh>
          {/* Single iconic Javan Rhino nasal horn */}
          <mesh position={[-0.19, 0.12, 0]} rotation={[0, 0, 0.25]} castShadow>
            <coneGeometry args={[0.024, 0.075, 10]} />
            <meshStandardMaterial color="#d6d3d1" roughness={0.44} />
          </mesh>
          {[
            [-0.10, -0.10, -0.05],
            [-0.10, -0.10, 0.05],
            [0.10, -0.10, -0.05],
            [0.10, -0.10, 0.05],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <cylinderGeometry args={[0.028, 0.026, 0.08, 8]} />
              <meshStandardMaterial color="#44403c" roughness={0.7} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Lush rainforest fern planters flanking terrace */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#15803d" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
