import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { BackgroundExtraSlot3D } from "./PixarExtras3D";
import { PixarScooter3D, PixarVillageCar3D } from "./PixarWorldProps3D";
import {
  getBioskop24JamSignTexture,
  getDoomsdayParodyPosterTexture,
  getGoldenBioskopSkyTexture,
  getPaketAntiSpoilerPosterTexture,
} from "./paijoTextures";

/** Warm 16:30 Golden Afternoon lighting rig for Episode 64 Special (Outdoor 24H Cinema Plaza). */
export const GoldenAfternoonBioskopRig3D: React.FC = () => {
  const skyTex = useMemo(() => getGoldenBioskopSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#f7be82"]} />
      <fog attach="fog" args={["#f4cfa0", 16, 44]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 36, 22]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <hemisphereLight args={["#ffe8c8", "#7c6552", 1.05]} />
      <directionalLight
        position={[-5.2, 6.4, 5.4]}
        intensity={2.48}
        color="#ffe2b5"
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
      <directionalLight position={[4.8, 3.2, 3.4]} intensity={0.68} color="#fde68a" />
      <directionalLight position={[-1.2, 3.8, -5.6]} intensity={1.15} color="#fed7aa" />
    </>
  );
};

/**
 * Tole right-hand prop: Collector Metallic Emerald-Gold Popcorn Bucket brimming with 3D popcorn
 * + red VIP 24H cinema ticket stub (handles hooked cleanly inside Tole's fingers, body shifted outward x >= 0.048).
 */
export const PopcornCollectorBucketProp3D: React.FC = () => {
  const ticketGeo = useMemo(() => new RoundedBoxGeometry(0.085, 0.042, 0.008, 2, 0.004), []);
  const kernels: Array<[number, number, number, number]> = [
    [-0.048, 0.114, 0.024, 0.027],
    [-0.006, 0.128, 0.032, 0.030],
    [0.046, 0.116, 0.018, 0.026],
    [-0.028, 0.124, -0.026, 0.028],
    [0.030, 0.126, -0.022, 0.027],
    [0.002, 0.144, -0.002, 0.030],
    [-0.058, 0.106, -0.012, 0.023],
    [0.056, 0.108, -0.010, 0.023],
    [-0.028, 0.138, 0.012, 0.025],
    [0.028, 0.136, 0.014, 0.024],
    [0.0, 0.116, 0.056, 0.022],
  ];

  return (
    <group position={[0.022, -0.148, 0.014]} rotation={[0.04, -0.15, 0.03]}>
      {/* Metallic handle loop hooked directly through Tole's gripped palm */}
      <mesh position={[0.006, 0.132, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.056, 0.0065, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.65} roughness={0.28} />
      </mesh>
      <group position={[0.032, 0, 0]}>
        {/* Tapered collector metallic emerald-green cinema tub */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.096, 0.072, 0.215, 20]} />
          <meshPhysicalMaterial color="#14532d" metalness={0.55} roughness={0.28} clearcoat={0.75} />
        </mesh>
        {/* Gold collector rim & metallic crest band */}
        <mesh position={[0, 0.102, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.096, 0.0085, 8, 24]} />
          <meshStandardMaterial color="#facc15" metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.008, 0]}>
          <cylinderGeometry args={[0.088, 0.083, 0.052, 20]} />
          <meshStandardMaterial color="#eab308" metalness={0.62} roughness={0.32} />
        </mesh>
        {/* Sculpted buttery 3D popcorn mound on top */}
        {kernels.map(([kx, ky, kz, kr], idx) => (
          <mesh key={idx} position={[kx, ky, kz]} scale={[1.15, 0.92, 1.05]} castShadow>
            <dodecahedronGeometry args={[kr, 1]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#fef3c7" : "#fde68a"} roughness={0.72} />
          </mesh>
        ))}
        {/* Red VIP 02:00 cinema ticket stub clipped to front of tub */}
        <mesh geometry={ticketGeo} position={[0, -0.045, 0.082]} rotation={[0, 0, 0.12]}>
          <meshStandardMaterial color="#dc2626" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Episode 64 Special (v5.1 STRICTLY 1 Consistent Location s0..s6):
 * Outdoor 24-Hour Cinema Plaza ("Halaman Luar Bioskop 24 Jam") in GoldenAfternoon light.
 * Surface-Zone Grounding Contract:
 * - Solid plaza paving floor (y = 0), zero benches on road/driveway.
 * - Grounded PixarVillageCar3D (B 64DO OM) & PixarScooter3D (B 24JM AD) on outer parking curb (y = 0).
 * - Viral non-speaking BackgroundExtraSlot3D: "kapten_nyasar" (parody Captain America looking lost
 *   with street map & shield in open center plaza gap!) + 1 moviegoer further back.
 * - Overhead cinema fascia sign + original 3D parody Doomsday poster shifted left above Paijo's peci.
 */
export const HalamanBioskopEp64Env3D: React.FC = () => {
  const frame = useCurrentFrame();
  const signTex = useMemo(() => getBioskop24JamSignTexture(), []);
  const parodyPosterTex = useMemo(() => getDoomsdayParodyPosterTexture(), []);
  const promoBoardTex = useMemo(() => getPaketAntiSpoilerPosterTexture(), []);

  return (
    <group>
      {/* Solid warm stone-tile outdoor cinema plaza floor (y = 0) */}
      <mesh position={[0, 0, 0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 7.6]} />
        <meshStandardMaterial color="#78716c" roughness={0.88} />
      </mesh>
      {/* Subtle plaza walkway stone accent band */}
      <mesh position={[0, 0.004, -0.15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 2.2]} />
        <meshStandardMaterial color="#a8a29e" roughness={0.84} />
      </mesh>
      {/* Raised concrete curb along cinema front walkway (z = -3.4) */}
      <mesh position={[0, 0.035, -3.45]} receiveShadow>
        <boxGeometry args={[20, 0.07, 0.18]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.86} />
      </mesh>
      {/* Outer parking asphalt lane behind plaza (z <= -3.55, strictly clear of benches) */}
      <mesh position={[0, -0.005, -6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 5.6]} />
        <meshStandardMaterial color="#334155" roughness={0.92} />
      </mesh>
      {/* Distant warm city skyline silhouettes on horizon */}
      {[
        [-5.2, 2.4, -12.5, 2.0, 4.8],
        [-2.8, 1.9, -13.2, 1.8, 3.8],
        [0.4, 2.8, -14.0, 2.2, 5.6],
        [3.3, 2.2, -13.0, 1.9, 4.4],
        [5.8, 1.8, -12.6, 2.1, 3.6],
      ].map(([bx, by, bz, bw, bh], idx) => (
        <mesh key={idx} position={[bx, by, bz]}>
          <boxGeometry args={[bw, bh, 1.4]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#64748b" : "#475569"} roughness={0.9} />
        </mesh>
      ))}

      {/* Cinema entrance steel-and-glass pillars + overhanging golden marquee canopy */}
      {[-1.72, 1.72].map((px, idx) => (
        <group key={idx} position={[px, 0, -2.38]}>
          <mesh position={[0, 1.38, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 2.76, 0.24]} />
            <meshStandardMaterial color="#1e293b" roughness={0.55} metalness={0.35} />
          </mesh>
          {/* Warm vertical golden accent light strip on cinema column */}
          <mesh position={[0, 1.35, 0.125]}>
            <boxGeometry args={[0.045, 2.1, 0.015]} />
            <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={0.65} />
          </mesh>
        </group>
      ))}

      {/* Cinema overhanging marquee roof + glowing marquee bulbs */}
      <mesh position={[0, 2.74, -1.78]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 0.18, 1.65]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 2.64, -0.96]}>
        <boxGeometry args={[4.02, 0.06, 0.06]} />
        <meshStandardMaterial color="#eab308" metalness={0.6} roughness={0.3} />
      </mesh>
      {[-1.4, -0.7, 0, 0.7, 1.4].map((lx, idx) => (
        <mesh key={idx} position={[lx, 2.61, -1.12]}>
          <sphereGeometry args={[0.042, 12, 10]} />
          <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={1.1} />
        </mesh>
      ))}

      {/* Overhead Cinema Fascia Signboard (clear below Reels top 13% & clear of logo!) */}
      <group position={[0.0, 2.30, -2.26]}>
        {[-0.52, 0.52].map((hx, idx) => (
          <mesh key={idx} position={[hx, 0.32, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 0.28, 6]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
        ))}
        <mesh castShadow>
          <boxGeometry args={[1.56, 0.52, 0.06]} />
          <meshStandardMaterial color="#0f172a" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0, 0.034]}>
          <planeGeometry args={[1.48, 0.46]} />
          <meshStandardMaterial map={signTex} roughness={0.42} />
        </mesh>
      </group>

      {/* Framed 3D Parody Doomsday Poster Lightbox Stand (shifted left & elevated cleanly above Paijo's peci!) */}
      <group position={[-0.70, 0, -2.35]}>
        {[-0.36, 0.36].map((px, idx) => (
          <mesh key={idx} position={[px, 0.94, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.028, 1.88, 8]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.4} />
          </mesh>
        ))}
        {/* Illuminated poster frame box */}
        <mesh position={[0, 1.68, 0.03]} castShadow>
          <boxGeometry args={[0.82, 0.54, 0.055]} />
          <meshStandardMaterial color="#14532d" roughness={0.45} metalness={0.35} />
        </mesh>
        <mesh position={[0, 1.68, 0.062]}>
          <planeGeometry args={[0.76, 0.48]} />
          <meshStandardMaterial
            map={parodyPosterTex}
            emissiveMap={parodyPosterTex}
            emissive="#ffffff"
            emissiveIntensity={0.22}
            roughness={0.45}
          />
        </mesh>
      </group>

      {/* Side Promo Tariff Board on right behind Tole (framed cleanly inside viewport, clear of Tole's hair!) */}
      <group position={[1.00, 0, -2.42]}>
        {[-0.30, 0.30].map((px, idx) => (
          <mesh key={idx} position={[px, 0.92, 0]} castShadow>
            <cylinderGeometry args={[0.022, 0.026, 1.84, 8]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 1.65, 0.03]} castShadow>
          <boxGeometry args={[0.72, 0.48, 0.05]} />
          <meshStandardMaterial color="#7f1d1d" roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.65, 0.058]}>
          <planeGeometry args={[0.66, 0.42]} />
          <meshStandardMaterial map={promoBoardTex} roughness={0.48} />
        </mesh>
      </group>

      {/* Ornamental potted golden palms flanking cinema plaza entrance */}
      {[-1.72, 1.72].map((px, idx) => (
        <group key={idx} position={[px, 0, -1.85]}>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.20, 0.15, 0.44, 14]} />
            <meshStandardMaterial color="#44403c" roughness={0.82} />
          </mesh>
          {[-0.45, 0, 0.45].map((ang, fIdx) => (
            <mesh key={fIdx} position={[Math.sin(ang) * 0.14, 0.62, Math.cos(ang) * 0.08]} rotation={[0.35, ang, ang * 0.5]} castShadow>
              <coneGeometry args={[0.12, 0.48, 6]} />
              <meshStandardMaterial color="#15803d" roughness={0.78} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Grounded sculpted MPV & Scooter parked cleanly on outer parking curb (y = 0) */}
      <PixarVillageCar3D
        position={[1.82, 0, -4.68]}
        rotationY={-0.46}
        scale={0.76}
        bodyColor="#cbd5e1"
        plateText="B 64DO OM"
      />
      <PixarScooter3D
        position={[-1.56, 0, -3.95]}
        rotationY={0.58}
        scale={0.85}
        bodyColor="#dc2626"
        plateText="B 24JM AD"
      />

      {/* VIRAL BACKGROUND EXTRA #1: Parody Cosplayer "Kapten Nyasar" looking lost with map & shield right in open center gap! */}
      <BackgroundExtraSlot3D
        kind="kapten_nyasar"
        frame={frame}
        position={[0.04, 0, -2.98]}
        rotationY={0.14}
        pose="standing"
        scale={0.98}
      />

      {/* Background Extra #2: Casual moviegoer further right on outer parking walkway (zero pillar clipping!) */}
      <BackgroundExtraSlot3D
        kind="warga_ngobrol"
        frame={frame}
        position={[2.22, 0, -3.65]}
        rotationY={-0.48}
        pose="standing"
        scale={0.90}
      />
    </group>
  );
};
