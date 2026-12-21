import React, { useMemo } from "react";
import * as THREE from "three";
import {
  HEAD_LANDMARKS,
  PixarBrow3D,
  PixarEye3D,
  PixarFootSandal3D,
  PixarMouth3D,
  createSculptedEarGeometry,
  createSculptedHeadGeometry,
  createTaperedLimbGeometry,
  makeClothMaterial,
  makeSkinMaterial,
} from "./characterSculpt";
import { PixarFishingRodProp3D } from "./PixarWorldProps3D";

export type ExtraKind3D =
  | "bapak_pemancing"
  | "ibu_belanja"
  | "petani_caping"
  | "mas_ojek"
  | "warga_ngobrol"
  | "kapten_nyasar";

export type PixarExtra3DProps = {
  kind: ExtraKind3D;
  frame?: number;
  position?: [number, number, number];
  rotationY?: number;
  pose?: "standing" | "seated";
  holdingRod?: boolean;
  scale?: number;
};

type ExtraPalette = {
  profile: "paijo" | "tole";
  skin: string;
  shirt: string;
  bottom: string;
  accent: string;
  sandal: string;
};

const EXTRA_PALETTES: Record<ExtraKind3D, ExtraPalette> = {
  bapak_pemancing: {
    profile: "paijo",
    skin: "#d8a07a",
    shirt: "#4d7c0f",
    bottom: "#475569",
    accent: "#1e293b",
    sandal: "#573a27",
  },
  ibu_belanja: {
    profile: "tole",
    skin: "#e1ad88",
    shirt: "#be185d",
    bottom: "#7c2d12",
    accent: "#fda4af",
    sandal: "#78350f",
  },
  petani_caping: {
    profile: "paijo",
    skin: "#cf936c",
    shirt: "#1d4ed8",
    bottom: "#334155",
    accent: "#ca8a04",
    sandal: "#4a3222",
  },
  mas_ojek: {
    profile: "tole",
    skin: "#dca47f",
    shirt: "#15803d",
    bottom: "#1e293b",
    accent: "#0f172a",
    sandal: "#334155",
  },
  warga_ngobrol: {
    profile: "paijo",
    skin: "#dfa982",
    shirt: "#b45309",
    bottom: "#3f3f46",
    accent: "#fef3c7",
    sandal: "#5c3d28",
  },
  kapten_nyasar: {
    profile: "tole",
    skin: "#e3b28e",
    shirt: "#1d4ed8",
    bottom: "#1e3a8a",
    accent: "#dc2626",
    sandal: "#991b1b",
  },
};

function createExtraTorsoGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.155, 0.01),
    new THREE.Vector2(0.168, 0.08),
    new THREE.Vector2(0.162, 0.22),
    new THREE.Vector2(0.155, 0.34),
    new THREE.Vector2(0.125, 0.39),
    new THREE.Vector2(0.055, 0.405),
  ];
  const g = new THREE.LatheGeometry(pts, 24);
  g.computeVertexNormals();
  return g;
}

function createCapingGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.005, 0.165),
    new THREE.Vector2(0.085, 0.115),
    new THREE.Vector2(0.19, 0.045),
    new THREE.Vector2(0.28, 0.0),
    new THREE.Vector2(0.265, -0.012),
  ];
  const g = new THREE.LatheGeometry(pts, 28);
  g.computeVertexNormals();
  return g;
}

/**
 * Pixar-sculpted non-speaking Indonesian background villager built with characterSculpt.ts primitives.
 * Seamless hip/knee seating at benchTopY = 0.446 and gentle organic idle breathing (zero in-place walk).
 */
export const PixarExtra3D: React.FC<PixarExtra3DProps> = ({
  kind,
  frame = 0,
  position = [0, 0, 0],
  rotationY = 0,
  pose = "standing",
  holdingRod = false,
  scale = 0.96,
}) => {
  const pal = EXTRA_PALETTES[kind];
  const lm = HEAD_LANDMARKS[pal.profile];
  const HEAD_SCALE = pal.profile === "paijo" ? 0.192 : 0.178;
  const isSeated = pose === "seated";

  const geos = useMemo(() => {
    const head = createSculptedHeadGeometry(pal.profile);
    const earL = createSculptedEarGeometry(-1);
    const earR = createSculptedEarGeometry(1);
    const torso = createExtraTorsoGeometry();
    const upperArm = createTaperedLimbGeometry(0.046, 0.038, 0.19);
    const forearm = createTaperedLimbGeometry(0.037, 0.030, 0.175);
    const thigh = createTaperedLimbGeometry(0.072, 0.060, 0.265);
    const shin = createTaperedLimbGeometry(0.056, 0.042, 0.27);
    const caping = createCapingGeometry();
    return { head, earL, earR, torso, upperArm, forearm, thigh, shin, caping };
  }, [pal.profile]);

  const mats = useMemo(() => {
    return {
      skin: makeSkinMaterial(pal.skin),
      shirt: makeClothMaterial({ color: pal.shirt, roughness: 0.84 }),
      bottom: makeClothMaterial({ color: pal.bottom, roughness: 0.88 }),
      accent: makeClothMaterial({ color: pal.accent, roughness: 0.82 }),
      hair: new THREE.MeshStandardMaterial({ color: "#1c1917", roughness: 0.78 }),
      caping: new THREE.MeshStandardMaterial({ color: "#ca9a4e", roughness: 0.86, side: THREE.DoubleSide }),
    };
  }, [pal]);

  const phase = kind.length * 1.1;
  const breath = Math.sin(frame * 0.065 + phase) * 0.005;
  const isLostCaptain = kind === "kapten_nyasar";
  const headNod = isLostCaptain
    ? Math.sin(frame * 0.055) * 0.08 + 0.04
    : Math.sin(frame * 0.045 + phase) * 0.04;
  const headTurn = isLostCaptain
    ? Math.sin(frame * 0.072) * 0.52
    : Math.sin(frame * 0.03 + phase * 1.7) * 0.08;

  // Standing hip sits at y = 0.54 (legs reach exact y = 0); seated hip rests cleanly at benchTopY = 0.446 + 0.055
  const hipY = isSeated ? 0.50 : 0.545;
  const thighRotX = isSeated ? -1.48 : 0;
  const kneeRotX = isSeated ? 1.48 : 0;

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Grounded hip pelvis bridge (eliminates hip-thigh gap while seated!) */}
      <group position={[0, hipY, 0]}>
        <mesh material={mats.bottom} scale={[1.08, 0.78, 0.92]} castShadow receiveShadow>
          <sphereGeometry args={[0.152, 18, 14]} />
        </mesh>

        {/* Left & Right Sculpted Legs with knee-cap spheres for seamless seated bends */}
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 0.084, -0.025, 0]} rotation={[thighRotX, side * 0.04, 0]}>
            <mesh geometry={geos.thigh} material={mats.bottom} position={[0, -0.125, 0]} castShadow receiveShadow />
            {/* Knee joint sphere bridging thigh and shin smoothly */}
            <mesh position={[0, -0.255, 0]} material={mats.bottom}>
              <sphereGeometry args={[0.058, 12, 10]} />
            </mesh>
            <group position={[0, -0.255, 0]} rotation={[kneeRotX, 0, 0]}>
              <mesh geometry={geos.shin} material={mats.bottom} position={[0, -0.13, 0]} castShadow receiveShadow />
              <group position={[0, -0.265, 0]}>
                <PixarFootSandal3D
                  side={side}
                  skinColor={pal.skin}
                  soleColor={pal.sandal}
                  strapColor="#292524"
                  scale={0.96}
                />
              </group>
            </group>
          </group>
        ))}

        {/* Torso + Arms + Sculpted Pixar Head */}
        <group position={[0, 0.02 + breath, 0]}>
          <mesh geometry={geos.torso} material={mats.shirt} castShadow receiveShadow />
          {/* Parody cosplayer chest star emblem + red-white waist stripes for kapten_nyasar */}
          {isLostCaptain && (
            <group>
              {/* White chest star medallion */}
              <mesh position={[0, 0.275, 0.162]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.042, 0.042, 0.012, 5]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.35} metalness={0.2} />
              </mesh>
              {/* Red-white torso stripes */}
              {[-0.075, -0.025, 0.025, 0.075].map((sx, idx) => (
                <mesh key={idx} position={[sx, 0.12, 0.158]}>
                  <boxGeometry args={[0.024, 0.13, 0.018]} />
                  <meshStandardMaterial color={idx % 2 === 0 ? "#dc2626" : "#f8fafc"} roughness={0.65} />
                </mesh>
              ))}
              {/* Brown tactical utility belt */}
              <mesh position={[0, 0.04, 0]} scale={[1.05, 1, 1.05]}>
                <cylinderGeometry args={[0.166, 0.168, 0.042, 20]} />
                <meshStandardMaterial color="#78350f" roughness={0.72} />
              </mesh>
            </group>
          )}
          {/* Neck */}
          <mesh position={[0, 0.415, 0]} material={mats.skin} castShadow>
            <cylinderGeometry args={[0.048, 0.056, 0.08, 12]} />
          </mesh>

          {/* Left Arm (-X) — carries glossy concentric parody shield for kapten_nyasar */}
          <group
            position={[-0.165, 0.33, 0]}
            rotation={[isLostCaptain ? -0.35 : -0.22, 0, isLostCaptain ? -0.26 : -0.16]}
          >
            <mesh position={[0, 0, 0]} material={mats.shirt}>
              <sphereGeometry args={[0.052, 12, 10]} />
            </mesh>
            <mesh geometry={geos.upperArm} material={isLostCaptain ? mats.shirt : mats.skin} position={[0, -0.10, 0]} castShadow />
            <group position={[0, -0.19, 0]} rotation={[isLostCaptain ? -0.78 : -0.42, 0, 0.1]}>
              <mesh geometry={geos.forearm} material={isLostCaptain ? mats.accent : mats.skin} position={[0, -0.085, 0]} castShadow />
              <mesh position={[0, -0.18, 0]} material={isLostCaptain ? mats.accent : mats.skin}>
                <sphereGeometry args={[0.036, 10, 10]} />
              </mesh>
              {isLostCaptain && (
                <group position={[-0.075, -0.09, 0.04]} rotation={[0.12, -0.58, 0.15]}>
                  {/* Iconic concentric red-white-blue parody shield */}
                  <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                    <cylinderGeometry args={[0.24, 0.24, 0.022, 28]} />
                    <meshPhysicalMaterial color="#dc2626" metalness={0.55} roughness={0.24} clearcoat={0.7} />
                  </mesh>
                  <mesh position={[0, 0, 0.008]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.185, 0.185, 0.012, 28]} />
                    <meshPhysicalMaterial color="#f8fafc" metalness={0.45} roughness={0.22} clearcoat={0.7} />
                  </mesh>
                  <mesh position={[0, 0, 0.013]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.132, 0.132, 0.012, 28]} />
                    <meshPhysicalMaterial color="#dc2626" metalness={0.55} roughness={0.24} clearcoat={0.7} />
                  </mesh>
                  <mesh position={[0, 0, 0.018]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.084, 0.084, 0.012, 24]} />
                    <meshPhysicalMaterial color="#1d4ed8" metalness={0.5} roughness={0.24} clearcoat={0.7} />
                  </mesh>
                  <mesh position={[0, 0, 0.023]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.048, 0.048, 0.01, 5]} />
                    <meshPhysicalMaterial color="#f8fafc" metalness={0.55} roughness={0.2} clearcoat={0.8} />
                  </mesh>
                </group>
              )}
            </group>
          </group>

          {/* Right Arm (+X) — holds fishing rod, basket, or unfolded street map for kapten_nyasar */}
          <group
            position={[0.165, 0.33, 0]}
            rotation={[holdingRod ? -0.68 : isLostCaptain ? -0.78 : -0.24, 0, 0.18]}
          >
            <mesh position={[0, 0, 0]} material={mats.shirt}>
              <sphereGeometry args={[0.052, 12, 10]} />
            </mesh>
            <mesh geometry={geos.upperArm} material={isLostCaptain ? mats.shirt : mats.skin} position={[0, -0.10, 0]} castShadow />
            <group position={[0, -0.19, 0]} rotation={[holdingRod ? -0.74 : isLostCaptain ? -0.82 : -0.45, 0, -0.08]}>
              <mesh geometry={geos.forearm} material={isLostCaptain ? mats.accent : mats.skin} position={[0, -0.085, 0]} castShadow />
              <mesh position={[0, -0.18, 0]} material={isLostCaptain ? mats.accent : mats.skin}>
                <sphereGeometry args={[0.036, 10, 10]} />
              </mesh>
              {holdingRod && (
                <group position={[0.02, -0.18, 0.02]} rotation={[1.38, 0.14, -0.12]}>
                  <PixarFishingRodProp3D frame={frame} length={1.32} showLine={true} />
                </group>
              )}
              {isLostCaptain && !holdingRod && (
                /* Unfolded tourist street map held up while looking lost! */
                <group position={[-0.04, -0.18, 0.08]} rotation={[0.95, -0.22, 0.08]}>
                  <mesh position={[-0.07, 0, 0]} rotation={[0, 0.24, 0]} castShadow>
                    <boxGeometry args={[0.13, 0.18, 0.006]} />
                    <meshStandardMaterial color="#fef3c7" roughness={0.85} />
                  </mesh>
                  <mesh position={[0.055, 0, 0.015]} rotation={[0, -0.24, 0]} castShadow>
                    <boxGeometry args={[0.13, 0.18, 0.006]} />
                    <meshStandardMaterial color="#fde68a" roughness={0.85} />
                  </mesh>
                  {/* Tiny map route lines */}
                  <mesh position={[0, 0.02, 0.024]}>
                    <boxGeometry args={[0.14, 0.014, 0.004]} />
                    <meshStandardMaterial color="#dc2626" roughness={0.7} />
                  </mesh>
                  <mesh position={[-0.02, -0.03, 0.024]}>
                    <boxGeometry args={[0.014, 0.09, 0.004]} />
                    <meshStandardMaterial color="#2563eb" roughness={0.7} />
                  </mesh>
                </group>
              )}
              {kind === "ibu_belanja" && !holdingRod && (
                <group position={[0.05, -0.24, 0.03]} rotation={[0.65, 0, 0]}>
                  <mesh castShadow>
                    <cylinderGeometry args={[0.11, 0.085, 0.17, 12]} />
                    <meshStandardMaterial color="#b4834e" roughness={0.86} />
                  </mesh>
                </group>
              )}
            </group>
          </group>

          {/* Sculpted Pixar Head (non-speaking: calm pleasant mouth) */}
          <group position={[0, 0.56, 0.008]} rotation={[headNod, headTurn, 0]}>
            <group scale={HEAD_SCALE}>
              <mesh geometry={geos.head} material={mats.skin} castShadow receiveShadow />
            </group>
            <mesh
              geometry={geos.earL}
              material={mats.skin}
              position={[lm.earLeft[0] * HEAD_SCALE, lm.earLeft[1] * HEAD_SCALE, lm.earLeft[2] * HEAD_SCALE]}
              scale={lm.earScale * HEAD_SCALE}
            />
            <mesh
              geometry={geos.earR}
              material={mats.skin}
              position={[lm.earRight[0] * HEAD_SCALE, lm.earRight[1] * HEAD_SCALE, lm.earRight[2] * HEAD_SCALE]}
              scale={lm.earScale * HEAD_SCALE}
            />
            <group position={[lm.eyeLeft[0] * HEAD_SCALE, lm.eyeLeft[1] * HEAD_SCALE, lm.eyeLeft[2] * HEAD_SCALE]}>
              <PixarEye3D side={-1} radius={lm.eyeRadius * HEAD_SCALE} lookX={0} lookY={0} skinColor={pal.skin} />
            </group>
            <group position={[lm.eyeRight[0] * HEAD_SCALE, lm.eyeRight[1] * HEAD_SCALE, lm.eyeRight[2] * HEAD_SCALE]}>
              <PixarEye3D side={1} radius={lm.eyeRadius * HEAD_SCALE} lookX={0} lookY={0} skinColor={pal.skin} />
            </group>
            <group position={[lm.browLeft[0] * HEAD_SCALE, lm.browLeft[1] * HEAD_SCALE, lm.browLeft[2] * HEAD_SCALE]}>
              <PixarBrow3D side={-1} thickness={0.013} length={0.058} color="#1c1917" />
            </group>
            <group position={[lm.browRight[0] * HEAD_SCALE, lm.browRight[1] * HEAD_SCALE, lm.browRight[2] * HEAD_SCALE]}>
              <PixarBrow3D side={1} thickness={0.013} length={0.058} color="#1c1917" />
            </group>
            <group position={[lm.mouth[0] * HEAD_SCALE, lm.mouth[1] * HEAD_SCALE, lm.mouth[2] * HEAD_SCALE + 0.002]}>
              <PixarMouth3D width={lm.mouthWidth * HEAD_SCALE} open={0} smile={0.35} lipColor="#c97d68" />
            </group>

            {/* Archetype-specific Indonesian headgear / hair */}
            {kind === "petani_caping" && (
              <mesh geometry={geos.caping} material={mats.caping} position={[0, 0.105, -0.005]} castShadow />
            )}
            {kind === "bapak_pemancing" && (
              <group position={[0, 0.135, -0.01]} rotation={[-0.08, 0, 0]}>
                <mesh material={mats.accent} castShadow>
                  <cylinderGeometry args={[0.145, 0.155, 0.09, 18]} />
                </mesh>
                <mesh position={[0, -0.035, 0.09]} rotation={[0.1, 0, 0]} material={mats.accent}>
                  <cylinderGeometry args={[0.13, 0.13, 0.018, 16, 1, false, -Math.PI * 0.4, Math.PI * 0.8]} />
                </mesh>
              </group>
            )}
            {kind === "ibu_belanja" && (
              <group position={[0, 0.01, -0.025]}>
                <mesh material={mats.accent} scale={[1.09, 1.08, 1.06]} castShadow>
                  <sphereGeometry args={[HEAD_SCALE, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.72]} />
                </mesh>
                <mesh position={[0, -0.15, 0.01]} material={mats.accent} castShadow>
                  <cylinderGeometry args={[0.13, 0.18, 0.14, 18]} />
                </mesh>
              </group>
            )}
            {kind === "mas_ojek" && (
              <group position={[0, 0.04, -0.01]}>
                <mesh castShadow>
                  <sphereGeometry args={[HEAD_SCALE * 1.12, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
                  <meshPhysicalMaterial color="#15803d" roughness={0.22} clearcoat={0.85} />
                </mesh>
                <mesh position={[0, 0.01, HEAD_SCALE * 0.82]} rotation={[0.15, 0, 0]}>
                  <boxGeometry args={[0.25, 0.08, 0.05]} />
                  <meshPhysicalMaterial color="#0f172a" transparent opacity={0.78} roughness={0.1} clearcoat={0.95} />
                </mesh>
              </group>
            )}
            {kind === "warga_ngobrol" && (
              <mesh position={[0, 0.03, -0.02]} material={mats.hair} scale={[1.04, 1.03, 1.03]} castShadow>
                <sphereGeometry args={[HEAD_SCALE, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
              </mesh>
            )}
            {kind === "kapten_nyasar" && (
              <group position={[0, 0.038, -0.008]}>
                {/* Sculpted blue parody hero helmet with twin white miniature side wings */}
                <mesh castShadow>
                  <sphereGeometry args={[HEAD_SCALE * 1.08, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
                  <meshPhysicalMaterial color="#1d4ed8" roughness={0.28} clearcoat={0.65} />
                </mesh>
                {/* Silver-white "A" forehead emblem bar */}
                <mesh position={[0, 0.095, HEAD_SCALE * 0.92]} rotation={[-0.22, 0, 0]}>
                  <boxGeometry args={[0.038, 0.052, 0.012]} />
                  <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.35} />
                </mesh>
                {/* Twin white mini side wings on helmet temples */}
                {([-1, 1] as const).map((side) => (
                  <mesh
                    key={side}
                    position={[side * (HEAD_SCALE * 1.08), 0.068, 0.025]}
                    rotation={[0.25, side * -0.35, side * -0.25]}
                  >
                    <boxGeometry args={[0.012, 0.034, 0.072]} />
                    <meshStandardMaterial color="#f8fafc" roughness={0.35} />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        </group>
      </group>
    </group>
  );
};

/**
 * Safe background placement wrapper enforcing midground/background coordinates (z <= -2.6 or |x| >= 1.65)
 * so non-speaking extras bring the kampung alive without overlapping Paijo/Tole heads or subtitles.
 */
export const BackgroundExtraSlot3D: React.FC<PixarExtra3DProps> = (props) => {
  const [x, y, z] = props.position ?? [0, 0, -3.0];
  const safeZ = Math.abs(x) < 1.65 ? Math.min(z, -2.6) : z;
  return <PixarExtra3D {...props} position={[x, y, safeZ]} />;
};
