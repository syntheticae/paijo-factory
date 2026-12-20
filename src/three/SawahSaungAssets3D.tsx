import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  getBambooTexture,
  getDirtRoadTexture,
  getPhoneHealingTexture,
  getSawahSignTexture,
  getSunriseSawahSkyTexture,
  getTerracottaTileTexture,
} from "./paijoTextures";

/**
 * Early morning 07:30 terraced rice-field sunrise lighting rig for Episode 5:
 * fresh cerulean-peach sunrise dome, soft warm morning sunlight & subtle mountain mist.
 */
export const EarlyMorningSawahRig3D: React.FC = () => {
  const skyTex = useMemo(() => getSunriseSawahSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#cfe8f6"]} />
      <fog attach="fog" args={["#d8ecee", 16, 44]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#cceaff", "#9db874", 1.0]} />

      <directionalLight
        position={[-4.8, 6.2, 4.8]}
        intensity={2.35}
        color="#ffefd2"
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

      <directionalLight position={[4.2, 3.0, 3.8]} intensity={0.62} color="#c8e4ff" />
      <directionalLight position={[-2.0, 3.6, -5.4]} intensity={1.25} color="#ffe3a8" />
    </>
  );
};

/**
 * Telescopic selfie stick ("Tongsis") prop with optional self-contained GramStory phone clamp.
 * Self-contained geometry prevents circular imports with ToleRig3D.
 * Origin y=0 sits cleanly inside Tole's right-hand grip.
 */
export const SelfieStickProp3D: React.FC<{
  scale?: number;
  withPhone?: boolean;
}> = ({ scale = 1, withPhone = true }) => {
  const screenTex = useMemo(() => getPhoneHealingTexture(true), []);
  const phoneGeo = useMemo(
    () => new RoundedBoxGeometry(0.092, 0.185, 0.012, 3, 0.010),
    []
  );

  return (
    <group scale={scale}>
      {/* Matte dark rubberized grip handle */}
      <mesh position={[0, -0.005, 0]} castShadow>
        <cylinderGeometry args={[0.013, 0.013, 0.08, 12]} />
        <meshStandardMaterial color="#1f2937" roughness={0.82} />
      </mesh>
      {/* Wrist strap ring */}
      <mesh position={[0, -0.046, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.008, 12]} />
        <meshStandardMaterial color="#dc2626" roughness={0.5} />
      </mesh>
      {/* Telescopic brushed steel rod */}
      <mesh position={[0, 0.148, 0]} castShadow>
        <cylinderGeometry args={[0.0055, 0.0062, 0.225, 10]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.78} />
      </mesh>
      {/* Clamp collar + side arms */}
      <mesh position={[0, 0.265, 0]} castShadow>
        <boxGeometry args={[0.032, 0.018, 0.024]} />
        <meshStandardMaterial color="#111827" roughness={0.58} />
      </mesh>
      <mesh position={[0, 0.30, 0.004]}>
        <boxGeometry args={[0.086, 0.022, 0.018]} />
        <meshStandardMaterial color="#111827" roughness={0.58} />
      </mesh>

      {withPhone && (
        <group
          position={[0, 0.30, 0.012]}
          rotation={[-0.12, 0.14, 0]}
          scale={0.78}
        >
          <mesh geometry={phoneGeo} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#232832"
              roughness={0.28}
              metalness={0.62}
              clearcoat={0.45}
            />
          </mesh>
          {/* Screen facing +Z when flipped toward user, or +Z for readability in wide shots */}
          <mesh position={[0, 0, 0.007]}>
            <planeGeometry args={[0.082, 0.172]} />
            <meshStandardMaterial
              map={screenTex}
              emissiveMap={screenTex}
              emissive="#ffffff"
              emissiveIntensity={0.58}
              roughness={0.78}
            />
          </mesh>
          {/* Triple camera island on back (-Z) */}
          <mesh position={[-0.020, 0.062, -0.008]}>
            <boxGeometry args={[0.036, 0.040, 0.004]} />
            <meshStandardMaterial color="#141820" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Authentic Indonesian morning rice terraces (sawah) + bamboo saung gazebo for Episode 5. */
export const SawahSaungEnvironment3D: React.FC<{
  frame: number;
  showSaungSelfieStick?: boolean;
}> = ({ frame, showSaungSelfieStick = false }) => {
  const dirtTex = useMemo(() => getDirtRoadTexture(), []);
  const bambooTex = useMemo(() => getBambooTexture(), []);
  const signTex = useMemo(() => getSawahSignTexture(), []);
  const roofTex = useMemo(() => {
    const t = getTerracottaTileTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 2);
    return t;
  }, []);

  const bambooMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: bambooTex, color: "#cfa158", roughness: 0.72 }),
    [bambooTex]
  );
  const darkWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5c3b20", roughness: 0.82 }),
    []
  );

  // Rice tuff positions across stepped paddies (kept gentle & organic)
  const riceRows = useMemo(() => {
    const rows: Array<[number, number, number, string]> = [];
    for (let i = 0; i < 11; i++) {
      const x = -3.4 + i * 0.68;
      rows.push([x, -0.11, -2.85, i % 2 === 0 ? "#4f9434" : "#62ad3c"]);
      rows.push([x + 0.30, -0.20, -4.45, i % 2 === 0 ? "#5aa238" : "#44852c"]);
      rows.push([x - 0.20, -0.26, -6.30, i % 2 === 0 ? "#6fb844" : "#4e8f30"]);
    }
    return rows;
  }, []);

  return (
    <group>
      {/* Lower paddy field soil/grass bed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, -8]} receiveShadow>
        <planeGeometry args={[60, 56]} />
        <meshStandardMaterial color="#4c7b2f" roughness={0.94} />
      </mesh>

      {/* Flush Sawah Dirt Footpath ("Pematang Sawah", top strictly y = 0 for character standing!) */}
      <mesh position={[0, -0.02, 0.25]} receiveShadow>
        <boxGeometry args={[7.4, 0.04, 3.0]} />
        <meshStandardMaterial map={dirtTex} roughness={0.92} />
      </mesh>
      {/* Grass edge strips bordering the dirt pematang */}
      <mesh position={[0, -0.028, -1.26]} receiveShadow>
        <boxGeometry args={[7.6, 0.036, 0.18]} />
        <meshStandardMaterial color="#588c34" roughness={0.90} />
      </mesh>

      {/* Stepped Rice Paddies & Water Irrigation Channels */}
      {[
        { z: -2.7, y: -0.10, waterCol: "#5ea6b8", bermCol: "#679c3c" },
        { z: -4.6, y: -0.20, waterCol: "#579cae", bermCol: "#5a8f34" },
        { z: -6.8, y: -0.26, waterCol: "#4f92a3", bermCol: "#4f812e" },
      ].map((t, idx) => (
        <group key={idx}>
          <mesh position={[0, t.y, t.z]} receiveShadow>
            <boxGeometry args={[20, 0.06, 1.85]} />
            <meshStandardMaterial color={t.waterCol} roughness={0.22} metalness={0.12} />
          </mesh>
          <mesh position={[0, t.y + 0.045, t.z - 0.94]} receiveShadow>
            <boxGeometry args={[20, 0.08, 0.22]} />
            <meshStandardMaterial color={t.bermCol} roughness={0.90} />
          </mesh>
        </group>
      ))}

      {/* Organic Lush Rice Paddy Clusters */}
      {riceRows.map(([rx, ry, rz, col], idx) => (
        <group key={idx} position={[rx, ry, rz]}>
          <mesh position={[0, 0.05, 0]} scale={[1.3, 0.65, 1.0]}>
            <sphereGeometry args={[0.13, 8, 6]} />
            <meshStandardMaterial color={col} roughness={0.88} />
          </mesh>
          <mesh position={[0.16, 0.04, 0.06]} scale={[1.1, 0.58, 0.9]}>
            <sphereGeometry args={[0.10, 7, 5]} />
            <meshStandardMaterial color={col} roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Authentic Bamboo Saung Gazebo (bench top STRICTLY y = 0.446!) */}
      <group position={[-0.22, 0, -0.62]}>
        {/* Bamboo Seat Platform */}
        <mesh position={[0, 0.416, 0.04]} material={bambooMat} castShadow receiveShadow>
          <boxGeometry args={[1.82, 0.06, 0.64]} />
        </mesh>
        {/* Inner bench supports & back bamboo rail */}
        {[
          [-0.78, -0.22],
          [0.78, -0.22],
          [-0.78, 0.24],
          [0.78, 0.24],
        ].map(([sx, sz], idx) => (
          <mesh key={idx} position={[sx, 0.20, sz + 0.04]} material={darkWoodMat} castShadow>
            <cylinderGeometry args={[0.036, 0.040, 0.40, 8]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -0.24]} material={bambooMat} castShadow>
          <boxGeometry args={[1.76, 0.075, 0.05]} />
        </mesh>

        {/* 4 Wide Corner Bamboo Posts (clear of close-up camera rays) */}
        {[
          [-0.96, 0.36],
          [1.10, 0.36],
          [-0.96, -0.42],
          [1.10, -0.42],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 1.24, pz]} material={bambooMat} castShadow>
            <cylinderGeometry args={[0.044, 0.052, 2.48, 10]} />
          </mesh>
        ))}

        {/* Upper Fascia Crossbeams + SAWAH DESA Front Fascia Signboard */}
        <mesh position={[0.07, 2.42, 0.36]} material={bambooMat} castShadow>
          <boxGeometry args={[2.18, 0.09, 0.09]} />
        </mesh>
        <mesh position={[0.07, 2.42, -0.42]} material={bambooMat}>
          <boxGeometry args={[2.18, 0.09, 0.09]} />
        </mesh>
        <mesh position={[0.26, 2.18, 0.40]} castShadow>
          <boxGeometry args={[0.92, 0.36, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.68} />
        </mesh>

        {/* Pitched Terracotta/Bamboo Gazebo Roof */}
        <mesh position={[0.07, 2.74, -0.03]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.82, 0.72, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.86} />
        </mesh>
      </group>

      {/* Resting Selfie Stick flat on Saung Bench during Tole's Panic & Punchline */}
      {showSaungSelfieStick && (
        <group position={[0.50, 0.460, -0.48]} rotation={[Math.PI / 2 - 0.04, 0.14, 1.28]}>
          <SelfieStickProp3D withPhone={false} scale={0.90} />
        </group>
      )}

      {/* Straw Scarecrow ("Orang-orangan Sawah" wearing Caping hat) out on left paddy */}
      <group position={[-2.35, -0.05, -4.2]} rotation={[0, 0.25, 0.06]}>
        <mesh position={[0, 0.62, 0]} material={darkWoodMat}>
          <cylinderGeometry args={[0.025, 0.032, 1.32, 8]} />
        </mesh>
        <mesh position={[0, 0.96, 0]} rotation={[0, 0, Math.PI / 2]} material={darkWoodMat}>
          <cylinderGeometry args={[0.022, 0.022, 0.85, 8]} />
        </mesh>
        <mesh position={[0, 0.86, 0]}>
          <boxGeometry args={[0.26, 0.42, 0.14]} />
          <meshStandardMaterial color="#dc2626" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.24, 0]}>
          <coneGeometry args={[0.26, 0.16, 12]} />
          <meshStandardMaterial color="#d4a359" roughness={0.88} />
        </mesh>
      </group>

      {/* Distant Layered Misty Sunrise Mountains (z = -24..-32) */}
      <mesh position={[-5.5, 2.2, -26]} scale={[1.8, 1.0, 0.7]}>
        <coneGeometry args={[4.5, 5.2, 16]} />
        <meshStandardMaterial color="#7da29b" roughness={0.94} />
      </mesh>
      <mesh position={[3.8, 2.6, -29]} scale={[2.1, 1.0, 0.75]}>
        <coneGeometry args={[5.2, 6.0, 16]} />
        <meshStandardMaterial color="#87aba5" roughness={0.94} />
      </mesh>

      {/* Coconut Palms strictly OUTSIDE character head silhouettes & close-up diagonal sightlines */}
      {[
        [-11.5, 0, -10.5],
        [10.5, 0, -11.4],
      ].map(([px, py, pz], idx) => (
        <group key={idx} position={[px, py, pz]} rotation={[0, idx * 1.1, Math.sin(frame * 0.04 + idx) * 0.03]}>
          <mesh position={[0, 2.4, 0]} castShadow>
            <cylinderGeometry args={[0.10, 0.17, 4.8, 10]} />
            <meshStandardMaterial color="#6e4b30" roughness={0.9} />
          </mesh>
          {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
            <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, -0.18]} scale={[1.1, 0.20, 0.7]}>
                <sphereGeometry args={[0.48, 8, 6]} />
                <meshStandardMaterial color="#4e8220" roughness={0.78} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Soft Morning Clouds & Gliding Morning Birds (separated in Z so zero overlap) */}
      {[
        [-2.2 + (frame * 0.002) % 3, 5.7, -18.5],
        [2.6 + (frame * 0.0015) % 3, 6.1, -20.5],
      ].map(([cx, cy, cz], idx) => (
        <group key={idx} position={[cx, cy, cz]}>
          <mesh>
            <sphereGeometry args={[0.82, 12, 10]} />
            <meshStandardMaterial color="#fff8ef" roughness={0.95} />
          </mesh>
          <mesh position={[0.72, -0.1, 0]}>
            <sphereGeometry args={[0.58, 10, 8]} />
            <meshStandardMaterial color="#fff8ef" roughness={0.95} />
          </mesh>
        </group>
      ))}

      {[0, 1, 2, 3].map((bIdx) => {
        const bx = -2.2 + ((frame * 0.012 + bIdx * 0.9) % 5.2);
        const by = 4.35 + bIdx * 0.24 + Math.sin(frame * 0.14 + bIdx) * 0.08;
        const flap = Math.sin(frame * 0.36 + bIdx * 1.3) * 0.35;
        return (
          <group key={bIdx} position={[bx, by, -12.5 - bIdx * 0.6]} scale={0.9}>
            <mesh position={[-0.08, 0, 0]} rotation={[0, 0, 0.25 + flap]}>
              <boxGeometry args={[0.16, 0.018, 0.04]} />
              <meshBasicMaterial color="#334155" />
            </mesh>
            <mesh position={[0.08, 0, 0]} rotation={[0, 0, -0.25 - flap]}>
              <boxGeometry args={[0.16, 0.018, 0.04]} />
              <meshBasicMaterial color="#334155" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
