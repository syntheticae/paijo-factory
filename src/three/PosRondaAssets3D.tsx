import React, { useMemo } from "react";
import * as THREE from "three";
import {
  getBambooTexture,
  getPosRondaSignTexture,
  getSunsetDuskSkyTexture,
  getTerracottaTileTexture,
} from "./paijoTextures";

/**
 * Warm golden sunset-dusk lighting rig (17:20) for Episode 6 Pos Ronda scenes:
 * twilight indigo-plum dome fading to glowing amber sunset horizon, warm tungsten pos-ronda bulb
 * + twilight moonlight fill so faces stay bright, warm & Pixar-readable.
 */
export const SunsetDuskRig3D: React.FC = () => {
  const skyTex = useMemo(() => getSunsetDuskSkyTexture(), []);

  return (
    <>
      <color attach="background" args={["#3c2b4d"]} />
      <fog attach="fog" args={["#583d58", 14, 38]} />

      <mesh scale={[-1, 1, 1]} renderOrder={-10}>
        <sphereGeometry args={[42, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#f2a88c", "#523a48", 0.96]} />

      <directionalLight
        position={[-4.8, 5.2, 4.4]}
        intensity={2.25}
        color="#ffd199"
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

      <pointLight position={[-0.18, 2.15, -0.42]} intensity={3.2} distance={7.5} color="#ffd89c" />

      <directionalLight position={[4.2, 2.8, 3.6]} intensity={0.62} color="#b4b8f8" />
      <directionalLight position={[-1.6, 3.4, -5.2]} intensity={1.25} color="#ff9f68" />
    </>
  );
};

/** Authentic Indonesian Pos Ronda / Gardu Kampung at dusk (17:20) with Kentongan & Thermos. */
export const PosRondaEnvironment3D: React.FC<{
  frame: number;
  kentonganHitFrame?: number;
}> = ({ frame, kentonganHitFrame }) => {
  const bambooTex = useMemo(() => getBambooTexture(), []);
  const signTex = useMemo(() => getPosRondaSignTexture(), []);
  const roofTex = useMemo(() => {
    const t = getTerracottaTileTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 2);
    return t;
  }, []);

  const woodDarkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4e331f", roughness: 0.78 }),
    []
  );
  const woodWarmMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9c6b3f", map: bambooTex, roughness: 0.72 }),
    [bambooTex]
  );

  // Damped swing for hanging bamboo kentongan on roast beat
  const dt = kentonganHitFrame !== undefined ? frame - kentonganHitFrame : -1;
  const kentonganSwing =
    dt >= 0 && dt < 75 ? Math.sin(dt * 0.85) * Math.exp(-dt * 0.08) * 0.24 : 0;

  return (
    <group>
      {/* Evening Village Grass & Earth Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -5]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshStandardMaterial color="#2f422b" roughness={0.96} />
      </mesh>

      {/* Flush Paved Village Alley ("Gang Kampung", y=0 flush for characters!) */}
      <mesh position={[0, -0.02, 0.10]} receiveShadow>
        <boxGeometry args={[8.5, 0.04, 3.6]} />
        <meshStandardMaterial color="#8f887d" roughness={0.88} />
      </mesh>
      {/* Painted Red-White Alley Curb */}
      {[-2.4, -1.2, 0, 1.2, 2.4].map((cx, idx) => (
        <mesh key={idx} position={[cx, -0.02, -1.72]} receiveShadow>
          <boxGeometry args={[1.18, 0.05, 0.12]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#dc2626" : "#f1f5f9"} roughness={0.84} />
        </mesh>
      ))}

      {/* Authentic Indonesian Pos Ronda / Gardu Kampung (bench top STRICTLY y = 0.446!) */}
      <group position={[-0.18, 0, -0.64]}>
        {/* Wooden Bale-Bale Bench */}
        <mesh position={[-0.04, 0.416, 0.06]} material={woodWarmMat} castShadow receiveShadow>
          <boxGeometry args={[1.78, 0.06, 0.62]} />
        </mesh>
        {[
          [-0.80, -0.20],
          [0.72, -0.20],
          [-0.80, 0.28],
          [0.72, 0.28],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.20, lz]} material={woodDarkMat} castShadow>
            <boxGeometry args={[0.08, 0.40, 0.08]} />
          </mesh>
        ))}
        {/* Rear Railing */}
        <mesh position={[-0.04, 0.72, -0.32]} material={woodWarmMat} castShadow>
          <boxGeometry args={[1.76, 0.08, 0.05]} />
        </mesh>

        {/* 4 Wide Timber Posts (clear 2.30m bay -> zero occlusion on medium close-ups) */}
        {[
          [-1.06, 0.42],
          [1.24, 0.42],
          [-1.06, -0.52],
          [1.24, -0.52],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 1.26, pz]} material={woodDarkMat} castShadow>
            <boxGeometry args={[0.12, 2.52, 0.12]} />
          </mesh>
        ))}

        {/* Front Fascia & "POS RONDA • RT 04 • JAGA KAMPUNG" Signboard (right-shifted clear of top-left logo) */}
        <mesh position={[0.09, 2.42, 0.42]} material={woodDarkMat} castShadow>
          <boxGeometry args={[2.44, 0.12, 0.12]} />
        </mesh>
        <mesh position={[0.28, 2.02, 0.44]} castShadow>
          <boxGeometry args={[0.92, 0.36, 0.04]} />
          <meshStandardMaterial map={signTex} roughness={0.65} />
        </mesh>

        {/* Hip / Pyramid Terracotta Roof */}
        <mesh position={[0.09, 2.86, -0.05]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[2.05, 0.78, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.84} />
        </mesh>

        {/* Hanging Enamel Bulb Lamp */}
        <group position={[0.08, 2.18, 0.18]}>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.48, 8]} />
            <meshStandardMaterial color="#1f2937" />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <coneGeometry args={[0.13, 0.07, 14, 1, true]} />
            <meshStandardMaterial color="#15803d" roughness={0.4} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -0.045, 0]}>
            <sphereGeometry args={[0.046, 12, 10]} />
            <meshBasicMaterial color="#fde68a" />
          </mesh>
        </group>

        {/* Hanging Carved Bamboo Kentongan + Mallet clearly visible in wide shots */}
        <group position={[-0.74, 1.72, 0.42]} rotation={[0, 0, kentonganSwing]}>
          <mesh position={[0, 0.10, 0]}>
            <cylinderGeometry args={[0.006, 0.006, 0.22, 6]} />
            <meshStandardMaterial color="#78350f" />
          </mesh>
          <mesh position={[0, -0.14, 0]} material={woodWarmMat} castShadow>
            <cylinderGeometry args={[0.056, 0.058, 0.42, 14]} />
          </mesh>
          {/* Sound slit */}
          <mesh position={[0.01, -0.14, 0.054]}>
            <boxGeometry args={[0.018, 0.26, 0.016]} />
            <meshStandardMaterial color="#1c1917" />
          </mesh>
          {/* Hanging wooden mallet */}
          <mesh position={[0.10, -0.06, 0.01]} rotation={[0, 0, -0.18]} material={woodDarkMat}>
            <cylinderGeometry args={[0.012, 0.014, 0.24, 8]} />
          </mesh>
        </group>
      </group>

      {/* Side Stool with Indonesian Thermos Flask, Enamel Mugs & Golden Gorengan Plate */}
      <group position={[0.86, 0, -0.52]}>
        <mesh position={[0, 0.46, 0]} material={woodWarmMat} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.04, 0.42]} />
        </mesh>
        {[
          [-0.16, -0.16],
          [0.16, -0.16],
          [-0.16, 0.16],
          [0.16, 0.16],
        ].map(([lx, lz], idx) => (
          <mesh key={idx} position={[lx, 0.22, lz]} material={woodDarkMat} castShadow>
            <boxGeometry args={[0.045, 0.44, 0.045]} />
          </mesh>
        ))}
        {/* Red-and-Cream Indonesian Thermos Flask */}
        <group position={[-0.08, 0.59, -0.04]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.048, 0.050, 0.22, 14]} />
            <meshStandardMaterial color="#dc2626" roughness={0.42} />
          </mesh>
          <mesh position={[0, 0.125, 0]} castShadow>
            <cylinderGeometry args={[0.040, 0.046, 0.05, 14]} />
            <meshStandardMaterial color="#f5f5f4" roughness={0.38} />
          </mesh>
        </group>
        {/* Plate of Golden Gorengan */}
        <group position={[0.09, 0.50, 0.06]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.085, 0.065, 0.016, 14]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.35} />
          </mesh>
          {[
            [-0.025, 0.018, 0.01],
            [0.026, 0.018, -0.012],
            [0.0, 0.028, 0.022],
          ].map(([gx, gy, gz], idx) => (
            <mesh key={idx} position={[gx, gy, gz]} scale={[1.2, 0.65, 0.9]}>
              <sphereGeometry args={[0.024, 8, 6]} />
              <meshStandardMaterial color="#d97706" roughness={0.78} />
            </mesh>
          ))}
        </group>
        {/* Two Classic Striped Enamel Mugs */}
        {[-0.09, 0.08].map((mx, idx) => (
          <mesh key={idx} position={[mx, 0.515, 0.11]} castShadow>
            <cylinderGeometry args={[0.028, 0.025, 0.065, 12]} />
            <meshStandardMaterial color={idx === 0 ? "#16a34a" : "#eab308"} roughness={0.36} />
          </mesh>
        ))}
      </group>

      {/* Background Indonesian Gapura Kampung (Red-White Archway) */}
      <group position={[2.45, 0, -5.8]} rotation={[0, -0.22, 0]}>
        <mesh position={[-0.78, 1.35, 0]} castShadow>
          <boxGeometry args={[0.32, 2.7, 0.32]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.82} />
        </mesh>
        <mesh position={[0.78, 1.35, 0]} castShadow>
          <boxGeometry args={[0.32, 2.7, 0.32]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.82} />
        </mesh>
        <mesh position={[0, 2.72, 0]} castShadow>
          <boxGeometry args={[2.05, 0.38, 0.36]} />
          <meshStandardMaterial color="#dc2626" roughness={0.72} />
        </mesh>
      </group>

      {/* Background Dusk Houses with Warm Glowing Windows */}
      {[-3.2, 0.4, 4.2].map((hx, idx) => (
        <group key={idx} position={[hx, 0, -9.2 - idx * 0.4]}>
          <mesh position={[0, 1.25, 0]}>
            <boxGeometry args={[2.6, 2.5, 2.2]} />
            <meshStandardMaterial color="#d6c8b4" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.35, 1.12]}>
            <planeGeometry args={[0.68, 0.65]} />
            <meshBasicMaterial color="#fbbf24" />
          </mesh>
          <mesh position={[0, 2.85, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[2.1, 1.1, 4]} />
            <meshStandardMaterial map={roofTex} roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Palms strictly outside character silhouettes & diagonal close-up sightlines */}
      {[
        [-10.5, 0, -10.5],
        [9.8, 0, -11.5],
      ].map(([px, py, pz], idx) => (
        <group key={idx} position={[px, py, pz]} rotation={[0, idx * 1.2, Math.sin(frame * 0.04 + idx) * 0.03]}>
          <mesh position={[0, 2.4, 0]}>
            <cylinderGeometry args={[0.10, 0.16, 4.8, 10]} />
            <meshStandardMaterial color="#4a3322" roughness={0.9} />
          </mesh>
          {[0, 1.25, 2.51, 3.77, 5.03].map((ang, fIdx) => (
            <group key={fIdx} position={[0, 4.72, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, -0.18]} scale={[1.1, 0.20, 0.7]}>
                <sphereGeometry args={[0.48, 8, 6]} />
                <meshStandardMaterial color="#2c4e18" roughness={0.82} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};
