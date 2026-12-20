import React from "react";
import * as THREE from "three";
import {
  getTerracottaTileTexture,
  getTokoAgendaBaruPosterTexture,
  getTokoAgendaBaruSignTexture,
  getTokoAgendaBaruSkyTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

/**
 * Bright fresh morning bookshop sunlight rig for Ep 47 Toko "AGENDA BARU".
 */
export const CrispBookshopMorningRig3D: React.FC = () => {
  const skyTex = getTokoAgendaBaruSkyTexture();
  return (
    <group>
      <mesh>
        <sphereGeometry args={[38, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.44} color="#ecfeff" />
      <hemisphereLight args={["#a5f3fc", "#fde68a", 1.12]} />
      <directionalLight
        position={[4.6, 6.8, 5.4]}
        intensity={3.0}
        color="#fef3c7"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-4.5, 4.0, 2.5]} intensity={1.04} color="#6ee7b7" />
    </group>
  );
};

/**
 * Right-hand stationery paper bag holding a hardcover New Year planner & highlighter for Ep 47.
 */
export const PlannerBundleBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0045, 8, 16]} />
      <meshStandardMaterial color="#d97706" roughness={0.46} />
    </mesh>
    {[-0.016, 0.016].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0038, 0.0038, 0.056, 6]} />
        <meshStandardMaterial color="#065f46" roughness={0.72} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Emerald stationery paper bag */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.142, 0.14, 0.084]} />
        <meshStandardMaterial color="#065f46" roughness={0.62} />
      </mesh>
      {/* Cream & gold stationery band */}
      <mesh position={[0, -0.006, 0.044]}>
        <planeGeometry args={[0.114, 0.092]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.48} />
      </mesh>
      <mesh position={[0, -0.006, 0.046]}>
        <planeGeometry args={[0.088, 0.022]} />
        <meshStandardMaterial color="#d97706" roughness={0.44} />
      </mesh>
      {/* Thick cream hardcover planner peeking neatly out top */}
      <mesh position={[-0.022, 0.068, 0]} rotation={[0, 0, 0.08]} castShadow>
        <boxGeometry args={[0.072, 0.054, 0.026]} />
        <meshStandardMaterial color="#fde047" roughness={0.45} />
      </mesh>
      {/* Neon coral marker pen */}
      <mesh position={[0.034, 0.068, 0.004]} rotation={[0, 0, -0.14]} castShadow>
        <cylinderGeometry args={[0.009, 0.009, 0.058, 10]} />
        <meshStandardMaterial color="#f97316" roughness={0.38} />
      </mesh>
    </group>
  </group>
);

/**
 * Stationery shop terrace for Ep 47: Toko "AGENDA BARU".
 */
export const TerasTokoAgendaBaruEnvironment3D: React.FC = () => {
  const plasterTex = getWeatheredPlasterTexture("#fffef5", "toko_agendabaru_wall");
  const tileTex = getTerracottaTileTexture();
  const signTex = getTokoAgendaBaruSignTexture();
  const posterTex = getTokoAgendaBaruPosterTexture();

  return (
    <group>
      {/* Village street & mint porch apron */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.008, 2.2]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#64748b" roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.04, -1.25]} receiveShadow>
        <boxGeometry args={[6.6, 0.08, 3.0]} />
        <meshStandardMaterial color="#d1fae5" roughness={0.84} />
      </mesh>

      {/* Bookshop facade */}
      <group position={[0.42, 0, -2.35]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 3.1, 0.24]} />
          <meshStandardMaterial map={plasterTex} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.24, 0.13]} receiveShadow>
          <boxGeometry args={[5.6, 0.48, 0.06]} />
          <meshStandardMaterial color="#064e3b" roughness={0.78} />
        </mesh>

        {/* Left window + Resolution lifecycle poster */}
        <group position={[-1.08, 1.24, 0.16]}>
          <mesh>
            <boxGeometry args={[1.28, 1.38, 0.03]} />
            <meshStandardMaterial color="#064e3b" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.1, 1.2]} />
            <meshStandardMaterial color="#ecfeff" roughness={0.18} metalness={0.2} />
          </mesh>
          <mesh position={[0.02, 0.29, 0.028]}>
            <planeGeometry args={[0.86, 0.5]} />
            <meshStandardMaterial map={posterTex} roughness={0.34} />
          </mesh>
          <mesh position={[0, -0.14, 0.024]}>
            <boxGeometry args={[1.18, 0.04, 0.03]} />
            <meshStandardMaterial color="#047857" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.44, 0.06]}>
            <boxGeometry args={[1.26, 0.06, 0.16]} />
            <meshStandardMaterial color="#047857" roughness={0.65} />
          </mesh>
        </group>

        {/* Green bookshop door */}
        <group position={[1.12, 1.08, 0.15]}>
          <mesh>
            <boxGeometry args={[1.12, 2.18, 0.05]} />
            <meshStandardMaterial color="#064e3b" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.92, 2.02, 0.04]} />
            <meshStandardMaterial color="#047857" roughness={0.66} />
          </mesh>
        </group>

        {/* Emerald canopy */}
        <mesh position={[0, 2.66, 0.68]} rotation={[0.25, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.75, 0.09, 1.45]} />
          <meshStandardMaterial map={tileTex} color="#059669" roughness={0.68} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={idx} position={[x, 1.36, 1.12]} castShadow>
            <cylinderGeometry args={[0.058, 0.068, 2.62, 10]} />
            <meshStandardMaterial color="#064e3b" roughness={0.74} />
          </mesh>
        ))}
      </group>

      {/* Wooden bookshop bench — seat top strictly y = 0.446 */}
      <group position={[-0.18, 0, -0.62]}>
        <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.66, 0.06, 0.56]} />
          <meshStandardMaterial color="#a16207" roughness={0.78} />
        </mesh>
        {[
          [-0.68, 0.21, -0.18],
          [0.68, 0.21, -0.18],
          [-0.68, 0.21, 0.18],
          [0.68, 0.21, 0.18],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <boxGeometry args={[0.075, 0.42, 0.075]} />
            <meshStandardMaterial color="#064e3b" roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* Cantilever signboard — clear of poster, character heads, and top-left logo */}
      <group position={[0.24, 0, -2.06]}>
        <mesh position={[0.82, 1.24, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.044, 2.48, 8]} />
          <meshStandardMaterial color="#064e3b" roughness={0.65} />
        </mesh>
        <mesh position={[0.1, 2.46, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.48, 8]} />
          <meshStandardMaterial color="#064e3b" roughness={0.65} />
        </mesh>
        {[-0.4, 0.4].map((rx, idx) => (
          <mesh key={idx} position={[rx, 2.39, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshStandardMaterial color="#064e3b" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 2.11, 0]} castShadow>
          <boxGeometry args={[1.14, 0.48, 0.06]} />
          <meshStandardMaterial color="#fffef5" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.11, 0.032]}>
          <planeGeometry args={[1.1, 0.44]} />
          <meshStandardMaterial map={signTex} roughness={0.34} />
        </mesh>
      </group>

      {/* Right corner plinth: stack of unread annual planners + marker cup */}
      <group position={[1.72, 0, 0.34]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.64, 0.44]} />
          <meshStandardMaterial color="#064e3b" roughness={0.74} />
        </mesh>
        {/* Stacked planner books */}
        <mesh position={[-0.08, 0.7, 0.02]} castShadow>
          <boxGeometry args={[0.28, 0.12, 0.2]} />
          <meshStandardMaterial color="#d97706" roughness={0.5} />
        </mesh>
        <mesh position={[-0.08, 0.82, 0.02]} rotation={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.26, 0.12, 0.18]} />
          <meshStandardMaterial color="#059669" roughness={0.48} />
        </mesh>
        <mesh position={[-0.08, 0.94, 0.02]} rotation={[0, -0.14, 0]} castShadow>
          <boxGeometry args={[0.24, 0.12, 0.16]} />
          <meshStandardMaterial color="#fde047" roughness={0.44} />
        </mesh>
        {/* Marker holder cup */}
        <mesh position={[0.16, 0.74, 0.02]} castShadow>
          <cylinderGeometry args={[0.055, 0.048, 0.2, 12]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.52} />
        </mesh>
        {[-0.018, 0, 0.018].map((mx, i) => (
          <mesh key={i} position={[0.16 + mx, 0.88, 0.02]} rotation={[0.08 * (i - 1), 0, -0.06 * i]} castShadow>
            <cylinderGeometry args={[0.01, 0.01, 0.14, 8]} />
            <meshStandardMaterial color={i === 0 ? "#ef4444" : i === 1 ? "#38bdf8" : "#22c55e"} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Flanking stationery planters */}
      {[-1.48, 1.48].map((px, i) => (
        <group key={i} position={[px, 0, -1.78]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.32, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#16a34a" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
