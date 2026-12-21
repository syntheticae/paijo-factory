import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { LincakBench3D } from "./KampungAssets3D";
import { BackgroundExtraSlot3D } from "./PixarExtras3D";
import { PixarBicycle3D, PixarScooter3D } from "./PixarWorldProps3D";
import {
  getAturanLayarTancapPosterTexture,
  getBimbelDoomsdayPosterTexture,
  getLayarTancapScreenTexture,
  getTwilightLayarTancapSkyTexture,
} from "./paijoTextures";

/** Warm 17:45 Twilight lighting rig for Ep 65 Special (Lapangan Layar Tancap Kampung Senja). */
export const TwilightLayarTancapRig3D: React.FC = () => {
  const skyTex = useMemo(() => getTwilightLayarTancapSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#3b1d5e"]} />
      <fog attach="fog" args={["#7c3f4c", 16, 42]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 36, 22]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <ambientLight intensity={0.46} color="#fed7aa" />
      <hemisphereLight args={["#c4b5fd", "#78350f", 0.92]} />
      <directionalLight
        position={[-4.6, 5.4, 5.2]}
        intensity={2.55}
        color="#fdba74"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={26}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.018}
      />
      <directionalLight position={[4.5, 3.6, 3.2]} intensity={0.95} color="#93c5fd" />
      <directionalLight position={[0, 3.5, -5.2]} intensity={1.08} color="#fde68a" />
    </>
  );
};

/**
 * Tole right-hand prop: Comically thick strapped stack of "SKRIPSI DOOMSDAY" hardcover binders
 * with colorful sticky-note tabs (Seated-Prop Rule v4.2: handle hooked inside fist, body shifted outward x = 0.056).
 */
export const SkripsiDoomsdayBinderProp3D: React.FC = () => {
  const bookGeo = useMemo(() => new RoundedBoxGeometry(0.165, 0.056, 0.215, 2, 0.008), []);
  return (
    <group>
      {/* Tan canvas carry strap handle hooked cleanly through Tole's fist */}
      <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.022, 0.005, 8, 16]} />
        <meshStandardMaterial color="#d97706" roughness={0.62} />
      </mesh>
      {[-0.02, 0.02].map((zOff, i) => (
        <mesh key={i} position={[0.036, -0.036, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <cylinderGeometry args={[0.0042, 0.0042, 0.062, 6]} />
          <meshStandardMaterial color="#92400e" roughness={0.68} />
        </mesh>
      ))}
      <group position={[0.056, -0.118, 0.01]} rotation={[0.04, 0.14, -0.04]}>
        {/* Bottom thick navy binder ("38 FILM LAMA") */}
        <mesh geometry={bookGeo} position={[0, -0.056, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#1e3a8a" roughness={0.55} />
        </mesh>
        {/* Middle thick emerald binder ("12 SERIAL WAJIB") */}
        <mesh geometry={bookGeo} position={[0.005, 0, 0.004]} rotation={[0, 0.05, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#14532d" roughness={0.52} />
        </mesh>
        {/* Top thick crimson binder ("SKRIPSI DOOMSDAY") */}
        <mesh geometry={bookGeo} position={[-0.004, 0.056, -0.003]} rotation={[0, -0.04, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#991b1b" roughness={0.5} />
        </mesh>
        {/* White paper page blocks along right & front edges */}
        {[-0.056, 0, 0.056].map((by, idx) => (
          <mesh key={idx} position={[0.008, by, 0.008]}>
            <boxGeometry args={[0.156, 0.042, 0.204]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.86} />
          </mesh>
        ))}
        {/* Gold label emblem on top crimson binder spine */}
        <mesh position={[0, 0.056, 0.111]}>
          <planeGeometry args={[0.11, 0.028]} />
          <meshStandardMaterial color="#facc15" roughness={0.35} metalness={0.35} />
        </mesh>
        {/* Vertical binding strap holding the 3 thick binders together */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.024, 0.178, 0.224]} />
          <meshStandardMaterial color="#b45309" roughness={0.65} />
        </mesh>
        {/* Colorful sticky-note tabs poking out the sides (exam-cram visual gag!) */}
        {[
          [0.088, 0.058, 0.04, "#fde047"],
          [0.088, 0.004, -0.02, "#f472b6"],
          [0.088, -0.052, 0.05, "#38bdf8"],
        ].map(([tx, ty, tz, col], idx) => (
          <mesh key={idx} position={[tx as number, ty as number, tz as number]}>
            <boxGeometry args={[0.022, 0.012, 0.032]} />
            <meshStandardMaterial color={col as string} roughness={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * Episode 65 Special (v5.1 STRICTLY 1 Consistent Location s0..s5):
 * Lapangan Layar Tancap Kampung Senja ("Twilight" 17:45) — 100% authentic Indonesian outdoor cinema field.
 * Surface-Zone Grounding Contract:
 * - Solid village grass field + packed earth walkway (y = 0); bamboo lincak top strictly y = 0.446 on grass/earth.
 * - Grounded PixarScooter3D (AD 65LT KP) & PixarBicycle3D on outer gravel edge (y = 0).
 * - Viral running-gag BackgroundExtraSlot3D: "kapten_nyasar" (still lost from Ep 64, wandered all the way to the
 *   village Layar Tancap with shield & map in open center gap!).
 * - Giant stretched cloth Layar Tancap banner on bamboo poles + warm glowing yellow string bulbs (lampu renteng).
 */
export const LayarTancapEp65Env3D: React.FC = () => {
  const frame = useCurrentFrame();
  const screenTex = useMemo(() => getLayarTancapScreenTexture(), []);
  const bimbelTex = useMemo(() => getBimbelDoomsdayPosterTexture(), []);
  const aturanTex = useMemo(() => getAturanLayarTancapPosterTexture(), []);

  return (
    <group>
      {/* Solid lush kampung grass field (y = 0) */}
      <mesh position={[0, 0, 0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 9.0]} />
        <meshStandardMaterial color="#3f6b2c" roughness={0.92} />
      </mesh>
      {/* Packed earthen central viewing strip under characters & lincak */}
      <mesh position={[0, 0.004, -0.45]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.8, 3.6]} />
        <meshStandardMaterial color="#8c7456" roughness={0.9} />
      </mesh>
      {/* Outer village gravel parking strip far behind (z <= -3.7) */}
      <mesh position={[0, 0.002, -5.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 4.6]} />
        <meshStandardMaterial color="#64748b" roughness={0.92} />
      </mesh>

      {/* Distant dark-green kampung tree silhouettes & warm dusk house roofs on horizon */}
      {[
        [-5.2, 1.8, -11.5, 1.5],
        [-2.8, 1.6, -12.2, 1.3],
        [0.6, 2.0, -12.8, 1.6],
        [3.4, 1.7, -11.8, 1.4],
        [5.8, 1.5, -11.2, 1.3],
      ].map(([tx, ty, tz, tr], idx) => (
        <mesh key={idx} position={[tx, ty, tz]}>
          <dodecahedronGeometry args={[tr, 1]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#1f3d1c" : "#163016"} roughness={0.94} />
        </mesh>
      ))}

      {/* Reusable Bamboo Lincak Bench — seat top strictly y = 0.446 for standing_swap_bench! */}
      <LincakBench3D position={[-0.12, 0, -0.62]} />

      {/* Giant Rustic Bamboo Poles & Stretched Cloth Layar Tancap Frame */}
      {[-1.72, 1.72].map((px, idx) => (
        <group key={idx} position={[px, 0, -2.55]}>
          <mesh position={[0, 1.56, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.045, 0.056, 3.12, 10]} />
            <meshStandardMaterial color="#854d0e" roughness={0.82} />
          </mesh>
          {/* Bamboo joint rings */}
          {[0.65, 1.35, 2.05, 2.75].map((jy, jIdx) => (
            <mesh key={jIdx} position={[0, jy, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.052, 0.009, 6, 12]} />
              <meshStandardMaterial color="#5c3b18" roughness={0.88} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Top horizontal bamboo pole + warm glowing village festival string bulbs (lampu renteng) */}
      <mesh position={[0, 2.86, -2.55]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.036, 0.036, 3.62, 10]} />
        <meshStandardMaterial color="#854d0e" roughness={0.82} />
      </mesh>
      {[-1.35, -0.9, -0.45, 0, 0.45, 0.9, 1.35].map((bx, idx) => {
        const sag = -0.14 * (1 - Math.pow(bx / 1.5, 2));
        return (
          <group key={idx} position={[bx, 2.78 + sag, -2.42]}>
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.006, 0.006, 0.12, 6]} />
              <meshStandardMaterial color="#1e293b" roughness={0.7} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.044, 12, 10]} />
              <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={1.45} roughness={0.2} />
            </mesh>
          </group>
        );
      })}

      {/* Overhead Projected Layar Tancap Cloth Banner (clear below Reels top 13% & clear of logo!) */}
      <group position={[0.0, 2.30, -2.50]}>
        <mesh castShadow>
          <boxGeometry args={[1.66, 0.56, 0.05]} />
          <meshStandardMaterial color="#78350f" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0, 0.032]}>
          <planeGeometry args={[1.58, 0.50]} />
          <meshStandardMaterial
            map={screenTex}
            emissiveMap={screenTex}
            emissive="#fffbeb"
            emissiveIntensity={0.28}
            roughness={0.48}
          />
        </mesh>
      </group>

      {/* Left Wooden Notice Board: BIMBEL NONTON DOOMSDAY (elevated above Paijo's peci & opens center gap!) */}
      <group position={[-0.74, 0, -2.42]}>
        {[-0.36, 0.36].map((px, idx) => (
          <mesh key={idx} position={[px, 0.94, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.03, 1.88, 8]} />
            <meshStandardMaterial color="#78350f" roughness={0.84} />
          </mesh>
        ))}
        <mesh position={[0, 1.68, 0.03]} castShadow>
          <boxGeometry args={[0.82, 0.54, 0.055]} />
          <meshStandardMaterial color="#14532d" roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.68, 0.062]}>
          <planeGeometry args={[0.76, 0.48]} />
          <meshStandardMaterial
            map={bimbelTex}
            emissiveMap={bimbelTex}
            emissive="#ffffff"
            emissiveIntensity={0.18}
            roughness={0.48}
          />
        </mesh>
      </group>

      {/* Right Rustic Wooden Board: ATURAN LAYAR TANCAP (elevated cleanly above Tole's hair!) */}
      <group position={[1.06, 0, -2.46]}>
        {[-0.30, 0.30].map((px, idx) => (
          <mesh key={idx} position={[px, 1.00, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.028, 2.00, 8]} />
            <meshStandardMaterial color="#78350f" roughness={0.84} />
          </mesh>
        ))}
        <mesh position={[0, 1.80, 0.03]} castShadow>
          <boxGeometry args={[0.72, 0.46, 0.05]} />
          <meshStandardMaterial color="#92400e" roughness={0.68} />
        </mesh>
        <mesh position={[0, 1.80, 0.058]}>
          <planeGeometry args={[0.66, 0.40]} />
          <meshStandardMaterial
            map={aturanTex}
            emissiveMap={aturanTex}
            emissive="#fffbeb"
            emissiveIntensity={0.15}
            roughness={0.48}
          />
        </mesh>
      </group>

      {/* Rustic corner snack crate + warm yellow lamp far right (x = 1.72, zero clipping) */}
      <group position={[1.72, 0, -1.78]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.48, 0.36]} />
          <meshStandardMaterial color="#78350f" roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.08, 0.16, 12]} />
          <meshStandardMaterial color="#dc2626" roughness={0.48} />
        </mesh>
      </group>

      {/* Grounded Kampung Scooter & Bicycle parked cleanly on outer gravel edge (y = 0) */}
      <PixarScooter3D
        position={[-1.58, 0, -4.05]}
        rotationY={0.56}
        scale={0.85}
        bodyColor="#16a34a"
        plateText="AD 65LT KP"
      />
      <PixarBicycle3D
        position={[1.78, 0, -4.25]}
        rotationY={-0.52}
        scale={0.92}
        frameColor="#0284c7"
      />

      {/* VIRAL RUNNING GAG EXTRA: "kapten_nyasar" still lost from Ep 64, wandered into the village Layar Tancap! */}
      <BackgroundExtraSlot3D
        kind="kapten_nyasar"
        frame={frame}
        position={[0.04, 0, -2.98]}
        rotationY={0.14}
        pose="standing"
        scale={0.98}
      />
    </group>
  );
};
