import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getBambooTexture,
  getBanknote50kTexture,
  getNightSkyDomeTexture,
  getTerracottaFloorTexture,
  getTerracottaTileTexture,
  getWeatheredPlasterTexture,
} from "./paijoTextures";

function seededVal(idx: number, salt: number): number {
  const s = Math.sin((idx + 1) * 23.17 + salt * 61.73) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Cozy nighttime Indonesian village lighting rig (20:15):
 * starry indigo dome, crescent moon, warm porch hanging bulb key + cool moonlight rim
 * so characters remain vibrant, expressive & Pixar-readable without dark mush.
 */
export const NightPorchRig3D: React.FC = () => {
  const skyTex = useMemo(() => getNightSkyDomeTexture(), []);

  return (
    <>
      <color attach="background" args={["#0e172c"]} />
      <fog attach="fog" args={["#121d38", 12, 34]} />

      {/* Starry Midnight Village Sky Dome */}
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      {/* Crescent Moon shifted into upper-right night yard opening */}
      <group position={[2.25, 4.95, -14.5]} rotation={[0.06, -0.18, -0.38]}>
        <mesh>
          <sphereGeometry args={[0.62, 18, 16]} />
          <meshBasicMaterial color="#fef08a" fog={false} />
        </mesh>
        <mesh position={[0.24, 0.14, 0.28]}>
          <sphereGeometry args={[0.55, 16, 14]} />
          <meshBasicMaterial color="#0e172c" fog={false} />
        </mesh>
      </group>

      {/* Night Sky Cool Ambient + Warm Porch Floor Bounce */}
      <hemisphereLight args={["#5a7ec2", "#8c5732", 0.92]} />

      {/* Warm Tungsten Porch Key Light from upper front-left casting crisp readable shadows */}
      <directionalLight
        position={[-4.2, 5.4, 4.4]}
        intensity={1.95}
        color="#ffd79c"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.018}
      />

      {/* Overhead Porch Lamp Warm Local Pool */}
      <pointLight position={[-0.1, 2.30, -0.35]} intensity={3.8} distance={7.5} color="#ffcf87" />

      {/* Soft Moonlight Fill + Cool Rim Backlight Carving Night Silhouettes */}
      <directionalLight position={[4.0, 2.6, 3.6]} intensity={0.62} color="#9dbef5" />
      <directionalLight position={[-1.4, 3.5, -5.2]} intensity={1.35} color="#7bb0ff" />
    </>
  );
};

/** Indonesian traditional Sapu Ijuk (black palm-fiber broom with origin at right-hand grip y=0). */
export const BroomProp3D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const bristleAngles = [-0.28, -0.17, -0.06, 0.06, 0.17, 0.28];
  return (
    <group scale={scale}>
      {/* Tapered Bamboo/Wood Handle (compact upper extension y=+0.26 so it never pokes chin) */}
      <mesh position={[0, -0.17, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.013, 0.016, 0.84, 10]} />
        <meshStandardMaterial color="#a6723c" roughness={0.68} />
      </mesh>
      {/* Top Hanging Loop Cap */}
      <mesh position={[0, 0.26, 0]} castShadow>
        <cylinderGeometry args={[0.017, 0.015, 0.032, 10]} />
        <meshStandardMaterial color="#dc2626" roughness={0.52} />
      </mesh>
      {/* Crimson & Woven Rattan Neck Collar */}
      <mesh position={[0, -0.585, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.036, 0.075, 12]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.52} />
      </mesh>
      <mesh position={[0, -0.555, 0]}>
        <torusGeometry args={[0.023, 0.004, 6, 14]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.45} />
      </mesh>
      {/* Fanned Dark Palm-Fiber (Ijuk) Bristle Tufts reaching y = -0.79 */}
      {bristleAngles.map((ang, idx) => (
        <mesh
          key={idx}
          position={[Math.sin(ang) * 0.075, -0.695, 0]}
          rotation={[0, 0, ang]}
          castShadow
        >
          <coneGeometry args={[0.036, 0.20, 7]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#1f2026" : "#2b2d34"} roughness={0.90} />
        </mesh>
      ))}
    </group>
  );
};

/** Authentic nighttime Javanese wooden kampung house terrace, porch bench, lamp & fireflies. */
export const TerasMalamEnvironment3D: React.FC<{
  frame: number;
  showStandingBroom?: boolean;
}> = ({ frame, showStandingBroom = false }) => {
  const floorTex = useMemo(() => {
    const t = getTerracottaFloorTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4.5, 2.5);
    return t;
  }, []);
  const bambooTex = useMemo(() => getBambooTexture(), []);
  const wallTex = useMemo(() => getWeatheredPlasterTexture("#cbbba0", "night_porch"), []);
  const roofTex = useMemo(() => {
    const t = getTerracottaTileTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(5, 3);
    return t;
  }, []);

  const woodDarkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4e331f", roughness: 0.78 }),
    []
  );
  const woodWarmMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#7c4e2d", map: bambooTex, roughness: 0.74 }),
    [bambooTex]
  );

  const fireflies = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        x0: -3.2 + seededVal(i, 1) * 6.6,
        y0: 0.65 + seededVal(i, 2) * 2.1,
        z0: -4.4 + seededVal(i, 3) * 2.5,
        spd: 0.03 + seededVal(i, 4) * 0.04,
        ph: seededVal(i, 5) * 6.28,
      })),
    []
  );

  return (
    <group>
      {/* Night Kampung Grass & Dirt Yard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -5]} receiveShadow>
        <planeGeometry args={[52, 52]} />
        <meshStandardMaterial color="#18271e" roughness={0.96} />
      </mesh>

      {/* Raised Terracotta Tiled House Terrace (Flush y = 0 for character standing!) */}
      <mesh position={[0, -0.02, -0.64]} receiveShadow>
        <boxGeometry args={[6.4, 0.04, 2.75]} />
        <meshStandardMaterial map={floorTex} roughness={0.82} />
      </mesh>
      <mesh position={[0, -0.035, 0.76]} receiveShadow>
        <boxGeometry args={[6.5, 0.03, 0.14]} />
        <meshStandardMaterial color="#57534e" roughness={0.88} />
      </mesh>

      {/* Classic Javanese Porch House Wall (left-shifted so night sky & palms peek on right) */}
      <mesh position={[-0.75, 0.72, -1.78]} receiveShadow>
        <boxGeometry args={[4.9, 1.44, 0.18]} />
        <meshStandardMaterial map={wallTex} color="#cbbba0" roughness={0.9} />
      </mesh>
      <mesh position={[-0.75, 2.02, -1.78]} material={woodDarkMat} receiveShadow>
        <boxGeometry args={[4.9, 1.18, 0.16]} />
      </mesh>

      {/* Double Wooden Door & Warm Glowing Curtained Windows (glass clearly in front of frame!) */}
      <mesh position={[-1.48, 0.98, -1.68]} material={woodDarkMat}>
        <boxGeometry args={[0.88, 1.88, 0.08]} />
      </mesh>
      {[-0.22, 0.86].map((wx, idx) => (
        <group key={idx} position={[wx, 1.24, -1.68]}>
          <mesh material={woodDarkMat}>
            <boxGeometry args={[0.76, 0.86, 0.08]} />
          </mesh>
          <mesh position={[0, 0, 0.044]}>
            <planeGeometry args={[0.60, 0.70]} />
            <meshBasicMaterial color="#f5b851" />
          </mesh>
          <mesh position={[0, 0, 0.048]} material={woodDarkMat}>
            <boxGeometry args={[0.04, 0.70, 0.015]} />
          </mesh>
          <mesh position={[0, 0, 0.048]} material={woodDarkMat}>
            <boxGeometry args={[0.60, 0.04, 0.015]} />
          </mesh>
        </group>
      ))}

      {/* Porch Roof, Timber Columns & Classic Enamel Hanging Bulb Lamp */}
      {[-2.3, 1.55].map((px, idx) => (
        <mesh key={idx} position={[px, 1.46, -0.35]} material={woodDarkMat} castShadow>
          <boxGeometry args={[0.14, 2.92, 0.14]} />
        </mesh>
      ))}
      <mesh position={[-0.55, 3.04, -1.22]} rotation={[0.14, 0, 0]} castShadow>
        <boxGeometry args={[5.4, 0.14, 1.48]} />
        <meshStandardMaterial map={roofTex} roughness={0.84} />
      </mesh>
      <group position={[-0.1, 2.06, -0.42]}>
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.010, 0.010, 0.86, 8]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
        <mesh position={[0, -0.02, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.15, 0.075, 16, 1, true]} />
          <meshStandardMaterial color="#14532d" roughness={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <sphereGeometry args={[0.052, 12, 10]} />
          <meshBasicMaterial color="#fde68a" />
        </mesh>
      </group>

      {/* Teak Wooden Porch Bench (Exact Seat Top y = 0.446 matching Lincak invariant!) */}
      <group position={[-0.22, 0, -0.58]}>
        <mesh position={[0, 0.416, 0]} material={woodWarmMat} castShadow receiveShadow>
          <boxGeometry args={[1.76, 0.06, 0.60]} />
        </mesh>
        {[
          [-0.76, -0.22],
          [0.76, -0.22],
          [-0.76, 0.22],
          [0.76, 0.22],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={woodDarkMat} castShadow>
            <boxGeometry args={[0.08, 0.40, 0.08]} />
          </mesh>
        ))}
        {/* Backrest Rail */}
        <mesh position={[0, 0.68, -0.25]} material={woodWarmMat} castShadow>
          <boxGeometry args={[1.72, 0.09, 0.05]} />
        </mesh>
        {[-0.72, 0, 0.72].map((rx, idx) => (
          <mesh key={idx} position={[rx, 0.56, -0.25]} material={woodDarkMat}>
            <boxGeometry args={[0.06, 0.26, 0.05]} />
          </mesh>
        ))}
      </group>

      {/* Woven Bamboo Trash Basket + Ceramic Teapot Stool + Potted Snake Plant */}
      <mesh position={[1.18, 0.16, -0.95]} castShadow>
        <cylinderGeometry args={[0.14, 0.10, 0.32, 12]} />
        <meshStandardMaterial color="#8c6239" map={bambooTex} roughness={0.86} />
      </mesh>
      <group position={[-1.22, 0, -0.78]}>
        <mesh position={[0, 0.19, 0]} material={woodDarkMat} castShadow>
          <cylinderGeometry args={[0.18, 0.16, 0.38, 12]} />
        </mesh>
        <mesh position={[0, 0.43, 0]} castShadow>
          <cylinderGeometry args={[0.048, 0.040, 0.09, 12]} />
          <meshStandardMaterial color="#f5f0e6" roughness={0.45} />
        </mesh>
      </group>
      <group position={[1.48, 0, -0.42]}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.11, 0.30, 12]} />
          <meshStandardMaterial color="#9a3412" roughness={0.78} />
        </mesh>
        {[-0.04, 0.0, 0.05].map((sx, idx) => (
          <mesh key={idx} position={[sx, 0.44, (idx - 1) * 0.03]} rotation={[0, 0, (idx - 1) * 0.14]} castShadow>
            <boxGeometry args={[0.04, 0.36, 0.015]} />
            <meshStandardMaterial color="#15803d" roughness={0.68} />
          </mesh>
        ))}
      </group>

      {showStandingBroom && (
        <group position={[1.64, 0.72, -1.52]} rotation={[0.16, 0.25, -0.12]}>
          <BroomProp3D />
        </group>
      )}

      {/* Distant Silhouetted Night Village Trees & Fence Silhouettes */}
      {[-4.4, -2.5, 3.2, 5.1].map((tx, idx) => (
        <group key={idx} position={[tx, 0, -10.5 - (idx % 2) * 2.5]}>
          <mesh position={[0, 1.8, 0]}>
            <cylinderGeometry args={[0.12, 0.18, 3.6, 8]} />
            <meshStandardMaterial color="#18120e" roughness={0.95} />
          </mesh>
          <mesh position={[0, 3.6, 0]}>
            <sphereGeometry args={[1.45, 10, 8]} />
            <meshStandardMaterial color="#132a1d" roughness={0.94} />
          </mesh>
        </group>
      ))}

      {/* Gentle Animated Night Fireflies ("Kunang-kunang") */}
      {fireflies.map((f, idx) => {
        const fx = f.x0 + Math.sin(frame * f.spd + f.ph) * 0.28;
        const fy = f.y0 + Math.cos(frame * f.spd * 1.3 + f.ph) * 0.16;
        const glow = 0.55 + 0.45 * Math.sin(frame * 0.14 + f.ph);
        return (
          <mesh key={idx} position={[fx, fy, f.z0]}>
            <sphereGeometry args={[0.014 * glow, 6, 6]} />
            <meshBasicMaterial color="#bef264" fog={false} />
          </mesh>
        );
      })}
    </group>
  );
};

/**
 * Isolated Episode 3 Macro Stage showing broom bristles sweeping dark terracotta floor
 * right past a folded 50 RB banknote & gold coin that light up bright at `tingOffset`.
 */
export const FloorCoinMacroStage3D: React.FC<{
  localFrame: number;
  tingOffset: number;
}> = ({ localFrame, tingOffset }) => {
  const floorTex = useMemo(() => {
    const t = getTerracottaFloorTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2.5, 2.5);
    return t;
  }, []);
  const noteTex = useMemo(() => getBanknote50kTexture(), []);
  const litOn = localFrame >= tingOffset;
  const sweepX = -0.14 + Math.sin(localFrame * 0.18) * 0.08;
  const shinePulse = litOn ? 0.8 + 0.25 * Math.sin((localFrame - tingOffset) * 0.28) : 0;

  return (
    <group position={[0, 10, 0]}>
      {/* Deep Indigo Backdrop */}
      <mesh position={[0, 0, -2.5]}>
        <planeGeometry args={[5.5, 8.5]} />
        <meshBasicMaterial color="#0b1326" fog={false} />
      </mesh>
      <pointLight
        position={[0.05, 0.32, 0.48]}
        intensity={litOn ? 5.6 : 0.75}
        distance={2.8}
        color={litOn ? "#ffdf9a" : "#4f6d9e"}
      />

      {/* Tilted Porch Floor Slab Facing Camera (+Y rotated toward +Z) */}
      <group position={[0, -0.02, -0.04]} rotation={[0.94, 0, 0]} scale={1.12}>
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <boxGeometry args={[0.96, 0.04, 1.15]} />
          <meshStandardMaterial map={floorTex} roughness={0.78} />
        </mesh>

        {/* Stylized Blue 50 RB Banknote Centered Cleanly */}
        <mesh
          position={[0.045, 0.004, 0.04]}
          rotation={[-Math.PI / 2, 0, 0.18]}
          receiveShadow
        >
          <planeGeometry args={[0.155, 0.080]} />
          <meshStandardMaterial
            map={noteTex}
            roughness={0.55}
            emissive={litOn ? "#1d4ed8" : "#000000"}
            emissiveIntensity={litOn ? 0.18 : 0}
          />
        </mesh>

        {/* Golden 1000 Coin with Milled Inner Rim */}
        <group position={[-0.085, 0.006, 0.08]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.032, 0.032, 0.009, 24]} />
            <meshStandardMaterial
              color="#f59e0b"
              metalness={0.62}
              roughness={0.28}
              emissive={litOn ? "#d97706" : "#000000"}
              emissiveIntensity={litOn ? 0.22 : 0}
            />
          </mesh>
          <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.021, 0.026, 24]} />
            <meshStandardMaterial color="#b45309" roughness={0.42} />
          </mesh>
        </group>

        {/* Sapu Ijuk Broom Bristles Sweeping Clearly Above Floor Toward Note & Coin */}
        <group
          position={[sweepX * 0.55 - 0.02, 0.065, -0.34]}
          rotation={[-1.44, 0.06, Math.sin(localFrame * 0.18) * 0.16]}
          scale={0.56}
        >
          <BroomProp3D />
        </group>

        {/* Bright Sparkle Stars After Lamp Snap */}
        {litOn && (
          <group position={[-0.02, 0.045, 0.08]}>
            {[
              [-0.06, 0.02, 0.05],
              [0.10, 0.03, -0.02],
              [0.02, 0.04, 0.09],
            ].map(([sx, sy, sz], idx) => (
              <mesh
                key={idx}
                position={[sx, sy, sz]}
                rotation={[0, localFrame * 0.08 + idx, Math.PI / 4]}
                scale={shinePulse * 0.8}
              >
                <octahedronGeometry args={[0.012, 0]} />
                <meshBasicMaterial color="#fef08a" fog={false} />
              </mesh>
            ))}
          </group>
        )}
      </group>
    </group>
  );
};
