import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { BackgroundExtraSlot3D } from "./PixarExtras3D";
import { PixarScooter3D, PixarVillageCar3D } from "./PixarWorldProps3D";
import {
  getAturanRapatMultiversePosterTexture,
  getBalaiRapatSignTexture,
  getGoldenEveningBalaiSkyTexture,
  getRekapTerjelekPosterTexture,
} from "./paijoTextures";

/** Warm 17:15 GoldenEvening lighting rig for Ep 66 Special Finale (Halaman Balai Warga / Pendopo Rapat RT Sore). */
export const GoldenEveningBalaiRig3D: React.FC = () => {
  const skyTex = useMemo(() => getGoldenEveningBalaiSkyTexture(), []);
  return (
    <>
      <color attach="background" args={["#7c2d12"]} />
      <fog attach="fog" args={["#b45309", 17, 44]} />
      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 36, 22]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <ambientLight intensity={0.48} color="#fed7aa" />
      <hemisphereLight args={["#fcd34d", "#78350f", 0.96]} />
      <directionalLight
        position={[-4.8, 5.2, 5.4]}
        intensity={2.65}
        color="#fde68a"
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
      <directionalLight position={[4.5, 3.6, 3.2]} intensity={0.92} color="#c4b5fd" />
      <directionalLight position={[0, 3.4, -5.2]} intensity={1.15} color="#fb923c" />
    </>
  );
};

/**
 * Tole right-hand prop: Crimson cinema review folder ("SKOR MERAH") + red low-score badge seal
 * + fanned golden-cream cinema tickets (Seated-Prop Rule v4.2: handle hooked inside fist, body shifted outward x = 0.056).
 */
export const ReviewTicketBundleProp3D: React.FC = () => {
  const folderGeo = useMemo(() => new RoundedBoxGeometry(0.165, 0.21, 0.036, 2, 0.008), []);
  const ticketGeo = useMemo(() => new RoundedBoxGeometry(0.088, 0.044, 0.006, 2, 0.002), []);
  return (
    <group>
      {/* Woven nylon carry loop hooked cleanly through Tole's fist */}
      <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.022, 0.005, 8, 16]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.58} />
      </mesh>
      {[-0.018, 0.018].map((zOff, i) => (
        <mesh key={i} position={[0.035, -0.034, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <cylinderGeometry args={[0.004, 0.004, 0.058, 6]} />
          <meshStandardMaterial color="#b45309" roughness={0.62} />
        </mesh>
      ))}

      <group position={[0.056, -0.132, 0.008]} rotation={[0.04, 0.16, -0.05]}>
        {/* Main crimson review dossier folder */}
        <mesh geometry={folderGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#991b1b" roughness={0.48} />
        </mesh>
        {/* Crisp white review sheet edge peeking out */}
        <mesh position={[0.006, 0.008, 0]}>
          <boxGeometry args={[0.156, 0.194, 0.024]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.86} />
        </mesh>
        {/* Prominent red-gold low-score seal badge on front face */}
        <mesh position={[0, 0.018, 0.020]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.044, 0.044, 0.006, 16]} />
          <meshStandardMaterial color="#fef08a" roughness={0.35} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.018, 0.023]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.034, 0.034, 0.005, 16]} />
          <meshStandardMaterial color="#dc2626" roughness={0.42} />
        </mesh>
        {/* Downward bar-chart accent below badge */}
        <mesh position={[0, -0.052, 0.020]}>
          <boxGeometry args={[0.105, 0.022, 0.005]} />
          <meshStandardMaterial color="#fde047" roughness={0.4} />
        </mesh>

        {/* Fan of 3 golden-cream cinema tickets sticking out the top edge (contradicts the bad review!) */}
        {[
          [-0.032, 0.118, 0.006, 0.24, "#fde68a"],
          [0.004, 0.128, 0.0, 0.04, "#fef3c7"],
          [0.038, 0.116, -0.006, -0.22, "#fcd34d"],
        ].map(([tx, ty, tz, rotZ, col], idx) => (
          <group
            key={idx}
            position={[tx as number, ty as number, tz as number]}
            rotation={[0, 0, rotZ as number]}
          >
            <mesh geometry={ticketGeo} castShadow>
              <meshStandardMaterial color={col as string} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0, 0.0036]}>
              <planeGeometry args={[0.064, 0.014]} />
              <meshStandardMaterial color="#b91c1c" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

/**
 * Episode 66 Special Finale (v5.1 STRICTLY 1 Consistent Location s0..s6):
 * Halaman Balai Warga / Pendopo Rapat RT Sore ("GoldenEvening" 17:15) — 100% authentic Indonesian village hall courtyard.
 * Surface-Zone Grounding Contract:
 * - Warm stone & terracotta paving courtyard (y = 0) under Paijo & Tole (walk_and_talk_pair — open walking plaza!).
 * - Carved wooden Pendopo Balai Warga arch with terracotta tile roof overhang & glowing hanging glass lanterns.
 * - Grounded PixarVillageCar3D (B 66DM SY) & PixarScooter3D (AD 66RT KP) parked cleanly on outer lane (y = 0).
 * - Viral Trilogy Finale Running Gag Extra: "kapten_nyasar" standing dead-center in the Pendopo open bay —
 *   directly paying off the "pahlawan senior yang udah pensiun dipanggil lembur lagi" satire!
 */
export const HalamanBalaiRapatEp66Env3D: React.FC = () => {
  const frame = useCurrentFrame();
  const signTex = useMemo(() => getBalaiRapatSignTexture(), []);
  const rekapTex = useMemo(() => getRekapTerjelekPosterTexture(), []);
  const aturanTex = useMemo(() => getAturanRapatMultiversePosterTexture(), []);

  return (
    <group>
      {/* Solid village turf grass edges framing courtyard (y = -0.004) */}
      <mesh position={[0, -0.004, 0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 9.6]} />
        <meshStandardMaterial color="#4d7c0f" roughness={0.92} />
      </mesh>
      {/* Warm terracotta paving-block courtyard (Halaman Balai Warga, y = 0) */}
      <mesh position={[0, 0, -0.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 6.2]} />
        <meshStandardMaterial color="#c49a6c" roughness={0.86} />
      </mesh>
      {/* Inner lighter cream-stone pendopo walkway carpet */}
      <mesh position={[0, 0.003, -0.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.0, 4.4]} />
        <meshStandardMaterial color="#d6b892" roughness={0.84} />
      </mesh>
      {/* Stone curb border separating courtyard from outer village lane */}
      <mesh position={[0, 0.03, -3.50]} castShadow receiveShadow>
        <boxGeometry args={[6.6, 0.06, 0.16]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.85} />
      </mesh>
      {/* Outer village asphalt/gravel parking lane far behind (z <= -3.55, y = 0) */}
      <mesh position={[0, 0.001, -5.9]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 4.7]} />
        <meshStandardMaterial color="#57534e" roughness={0.92} />
      </mesh>

      {/* Distant dark-green tropical kampung foliage silhouettes along horizon */}
      {[
        [-5.4, 1.8, -11.4, 1.5],
        [-2.7, 1.7, -12.2, 1.35],
        [0.4, 2.0, -12.6, 1.55],
        [3.2, 1.7, -11.8, 1.4],
        [5.7, 1.6, -11.2, 1.35],
      ].map(([tx, ty, tz, tr], idx) => (
        <mesh key={idx} position={[tx, ty, tz]}>
          <dodecahedronGeometry args={[tr, 1]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#284c20" : "#1e3a1a"} roughness={0.94} />
        </mesh>
      ))}

      {/* Nusantara Pendopo Balai Warga: Carved Teak Pillars (x = +-1.76, wide open center bay!) */}
      {[-1.76, 1.76].map((px, idx) => (
        <group key={idx} position={[px, 0, -2.55]}>
          {/* Carved stone base plinth (umpak) */}
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 0.28, 0.24]} />
            <meshStandardMaterial color="#64748b" roughness={0.88} />
          </mesh>
          {/* Main warm dark-teak pillar */}
          <mesh position={[0, 1.58, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.14, 2.68, 0.14]} />
            <meshStandardMaterial color="#5c2d16" roughness={0.76} />
          </mesh>
          {/* Decorative gold-ochre Javanese pillar collars */}
          {[0.38, 2.74].map((cy, cIdx) => (
            <mesh key={cIdx} position={[0, cy, 0]}>
              <boxGeometry args={[0.18, 0.08, 0.18]} />
              <meshStandardMaterial color="#b45309" roughness={0.62} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Low cream-plaster outer pendopo wing walls (strictly outside |x| >= 1.85 so center stays wide open!) */}
      {[-2.55, 2.55].map((wx, idx) => (
        <group key={idx} position={[wx, 0, -2.55]}>
          <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.45, 1.04, 0.18]} />
            <meshStandardMaterial color="#f5e6cc" roughness={0.86} />
          </mesh>
          <mesh position={[0, 1.08, 0]} castShadow>
            <boxGeometry args={[1.52, 0.08, 0.24]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
        </group>
      ))}

      {/* Pendopo Horizontal Teak Fascia Beam + Sloped Terracotta Tile Roof Overhang */}
      <mesh position={[0, 2.88, -2.55]} castShadow>
        <boxGeometry args={[4.4, 0.16, 0.22]} />
        <meshStandardMaterial color="#451a03" roughness={0.78} />
      </mesh>
      <mesh position={[0, 3.16, -2.72]} rotation={[0.28, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.75, 0.12, 1.15]} />
        <meshStandardMaterial color="#9a3412" roughness={0.82} />
      </mesh>
      {/* Roof ridge trim */}
      <mesh position={[0, 3.36, -3.12]} castShadow>
        <boxGeometry args={[4.78, 0.10, 0.14]} />
        <meshStandardMaterial color="#7c2d12" roughness={0.8} />
      </mesh>

      {/* Warm Glowing Traditional Hanging Pendopo Lanterns (Lampu Gantung Senja) */}
      {[-1.32, -0.66, 0.0, 0.66, 1.32].map((lx, idx) => {
        const sag = -0.06 * (1 - Math.pow(lx / 1.4, 2));
        return (
          <group key={idx} position={[lx, 2.74 + sag, -2.40]}>
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.14, 6]} />
              <meshStandardMaterial color="#292524" roughness={0.6} />
            </mesh>
            {/* Brass lantern cap */}
            <mesh position={[0, 0.02, 0]}>
              <coneGeometry args={[0.056, 0.04, 8]} />
              <meshStandardMaterial color="#92400e" roughness={0.45} metalness={0.45} />
            </mesh>
            {/* Warm glowing glass core */}
            <mesh position={[0, -0.03, 0]}>
              <cylinderGeometry args={[0.036, 0.030, 0.075, 10]} />
              <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={1.55} roughness={0.18} />
            </mesh>
          </group>
        );
      })}

      {/* Overhead Pendopo Main Signboard: BALAI WARGA • RAPAT TANPA MODERATOR (y = 2.40, clear of logo & top 13%!) */}
      <group position={[0.0, 2.40, -2.50]}>
        <mesh castShadow>
          <boxGeometry args={[1.62, 0.54, 0.055]} />
          <meshStandardMaterial color="#451a03" roughness={0.76} />
        </mesh>
        <mesh position={[0, 0, 0.033]}>
          <planeGeometry args={[1.54, 0.48]} />
          <meshStandardMaterial
            map={signTex}
            emissiveMap={signTex}
            emissive="#fffbeb"
            emissiveIntensity={0.22}
            roughness={0.46}
          />
        </mesh>
      </group>

      {/* Left Notice Board: REKAP "AVENGERS TERJELEK?" (elevated at y = 1.68 above Paijo's peci, opens center gap!) */}
      <group position={[-0.74, 0, -2.42]}>
        {[-0.36, 0.36].map((px, idx) => (
          <mesh key={idx} position={[px, 0.94, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.03, 1.88, 8]} />
            <meshStandardMaterial color="#5c2d16" roughness={0.82} />
          </mesh>
        ))}
        <mesh position={[0, 1.68, 0.03]} castShadow>
          <boxGeometry args={[0.82, 0.54, 0.055]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.68, 0.062]}>
          <planeGeometry args={[0.76, 0.48]} />
          <meshStandardMaterial
            map={rekapTex}
            emissiveMap={rekapTex}
            emissive="#ffffff"
            emissiveIntensity={0.16}
            roughness={0.48}
          />
        </mesh>
      </group>

      {/* Right Notice Board: ATURAN RAPAT & MULTIVERSE (elevated to y = 1.88, 100% clear ABOVE Tole's curly hair!) */}
      <group position={[1.05, 0, -2.46]}>
        {[-0.29, 0.29].map((px, idx) => (
          <mesh key={idx} position={[px, 1.04, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.028, 2.08, 8]} />
            <meshStandardMaterial color="#5c2d16" roughness={0.82} />
          </mesh>
        ))}
        <mesh position={[0, 1.88, 0.03]} castShadow>
          <boxGeometry args={[0.70, 0.44, 0.05]} />
          <meshStandardMaterial color="#78350f" roughness={0.68} />
        </mesh>
        <mesh position={[0, 1.88, 0.058]}>
          <planeGeometry args={[0.64, 0.38]} />
          <meshStandardMaterial
            map={aturanTex}
            emissiveMap={aturanTex}
            emissive="#fffbeb"
            emissiveIntensity={0.14}
            roughness={0.48}
          />
        </mesh>
      </group>

      {/* Corner Prop Far Right (x = 1.72, z = -1.82): Mini RT Meeting Podium Stool + Silver Mic Stand */}
      <group position={[1.72, 0, -1.82]}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.72, 0.34]} />
          <meshStandardMaterial color="#78350f" roughness={0.82} />
        </mesh>
        {/* Festive red-and-cream table runner drape */}
        <mesh position={[0, 0.73, 0.01]} castShadow>
          <boxGeometry args={[0.42, 0.04, 0.38]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.75} />
        </mesh>
        {/* Classic RT meeting desk mic */}
        <mesh position={[0, 0.77, 0.04]}>
          <cylinderGeometry args={[0.06, 0.07, 0.03, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.88, 0.04]} rotation={[0.18, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.01, 0.22, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.99, 0.07]}>
          <sphereGeometry args={[0.028, 12, 10]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.72} roughness={0.28} />
        </mesh>
      </group>

      {/* Corner Terracotta Potted Plant Far Left (x = -1.72, z = -1.84) */}
      <group position={[-1.72, 0, -1.84]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.20, 0.14, 0.44, 14]} />
          <meshStandardMaterial color="#9a3412" roughness={0.84} />
        </mesh>
        {[-0.4, 0, 0.4].map((ang, fIdx) => (
          <mesh
            key={fIdx}
            position={[Math.sin(ang) * 0.13, 0.58, Math.cos(ang) * 0.08]}
            rotation={[0.32, ang, ang * 0.45]}
            castShadow
          >
            <coneGeometry args={[0.13, 0.42, 6]} />
            <meshStandardMaterial color="#15803d" roughness={0.78} />
          </mesh>
        ))}
      </group>

      {/* Grounded Sculpted Village MPV & Scooter parked cleanly on outer lane (y = 0) */}
      <PixarVillageCar3D
        position={[1.84, 0, -4.65]}
        rotationY={-0.48}
        scale={0.76}
        bodyColor="#e2e8f0"
        plateText="B 66DM SY"
      />
      <PixarScooter3D
        position={[-1.58, 0, -4.05]}
        rotationY={0.56}
        scale={0.85}
        bodyColor="#0284c7"
        plateText="AD 66RT KP"
      />

      {/* VIRAL TRILOGY FINALE RUNNING GAG: "kapten_nyasar" standing dead-center in open Pendopo bay! */}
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
