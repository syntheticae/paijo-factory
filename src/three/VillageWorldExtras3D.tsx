import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  HEAD_LANDMARKS,
  PixarBrow3D,
  PixarEye3D,
  PixarFootSandal3D,
  PixarHand3D,
  PixarMouth3D,
  createHairLockGeometry,
  createSculptedEarGeometry,
  createSculptedHeadGeometry,
  createTaperedLimbGeometry,
  makeClothMaterial,
  makeSkinMaterial,
} from "./characterSculpt";
import { getSkinMicroBumpTexture } from "./characterTextures";
import {
  getAngkotPlateTexture,
  getBambooTexture,
  getBoxVanPlateTexture,
  getGerobakTehPociSignTexture,
  getMovingVanDecalTexture,
  getPickupPlateTexture,
  getScooterPlateTexture,
  getSedanPlateTexture,
  getSuvDoorDecalTexture,
  getSuvPlateTexture,
  getTerracottaTileTexture,
} from "./paijoTextures";

/**
 * Reusable curved bamboo/fiberglass fishing rod with spinning reel, taut line, and bobbing float.
 * Origin (0,0,0) sits inside the holder's right-hand grip; rod extends forward (+Z) and slightly up (+Y)
 * so it stays completely clear of the character's head, face, and torso.
 */
export const FishingRodProp3D: React.FC<{
  frame?: number;
  lineLength?: number;
  scale?: number;
  withLine?: boolean;
}> = ({ frame = 0, lineLength = 0.72, scale = 1, withLine = true }) => {
  const bob = Math.sin(frame * 0.14) * 0.018;
  const rodGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.06, -0.10),
      new THREE.Vector3(0, 0.08, 0.08),
      new THREE.Vector3(0, 0.30, 0.36),
      new THREE.Vector3(0, 0.48, 0.72),
      new THREE.Vector3(0, 0.56 + bob * 0.35, 1.08),
      new THREE.Vector3(0, 0.50 + bob * 0.6, 1.38),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.0068, 8, false);
  }, [bob]);

  const tipY = 0.50 + bob * 0.6;
  const tipZ = 1.38;
  const floatY = tipY - lineLength + bob * 0.45;

  return (
    <group scale={scale}>
      {/* Cork grip handle */}
      <mesh position={[0, 0.0, -0.02]} rotation={[Math.PI / 2 - 0.62, 0, 0]} castShadow>
        <cylinderGeometry args={[0.014, 0.016, 0.24, 10]} />
        <meshStandardMaterial color="#b48454" roughness={0.82} />
      </mesh>
      {/* Black rubber butt cap */}
      <mesh position={[0, -0.062, -0.10]} rotation={[Math.PI / 2 - 0.62, 0, 0]}>
        <cylinderGeometry args={[0.016, 0.017, 0.03, 10]} />
        <meshStandardMaterial color="#1f2937" roughness={0.78} />
      </mesh>
      {/* Metallic spinning reel */}
      <group position={[0, 0.02, 0.14]}>
        <mesh castShadow>
          <boxGeometry args={[0.018, 0.056, 0.03]} />
          <meshStandardMaterial color="#334155" roughness={0.38} metalness={0.65} />
        </mesh>
        <mesh position={[0, -0.032, 0.01]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.026, 0.026, 0.034, 12]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.78} />
        </mesh>
        <mesh position={[0.024, -0.032, 0.018]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.01, 0.044, 0.01]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.55} />
        </mesh>
      </group>
      {/* Gently curved bamboo/composite shaft */}
      <mesh geometry={rodGeo} castShadow>
        <meshStandardMaterial color="#ca9a48" roughness={0.46} />
      </mesh>
      {/* Dark wrapping rings along rod */}
      {[
        [0, 0.18, 0.21],
        [0, 0.39, 0.54],
        [0, 0.53, 0.90],
      ].map(([gx, gy, gz], idx) => (
        <mesh key={idx} position={[gx, gy, gz]}>
          <sphereGeometry args={[0.009, 8, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
        </mesh>
      ))}
      {/* Taut fishing line + red/white floating bobber */}
      {withLine && (
        <>
          <mesh position={[0, tipY - lineLength * 0.5, tipZ]}>
            <cylinderGeometry args={[0.0014, 0.0014, lineLength, 4]} />
            <meshBasicMaterial color="#f1f5f9" transparent opacity={0.85} />
          </mesh>
          <group position={[0, floatY, tipZ]}>
            <mesh position={[0, 0.014, 0]}>
              <sphereGeometry args={[0.018, 10, 8]} />
              <meshStandardMaterial color="#ef4444" roughness={0.32} />
            </mesh>
            <mesh position={[0, -0.006, 0]}>
              <sphereGeometry args={[0.017, 10, 8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.032, 0]}>
              <cylinderGeometry args={[0.003, 0.003, 0.032, 6]} />
              <meshStandardMaterial color="#facc15" roughness={0.35} />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
};

/**
 * Grounded teal fishing bucket flush on y = 0 filled with shimmering water and 3 wiggling stylized fish.
 */
export const FishBucketProp3D: React.FC<{
  frame: number;
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ frame, position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const wiggle = Math.sin(frame * 0.22) * 0.14;
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Tapered teal plastic bucket body (bottom strictly y=0) */}
      <mesh position={[0, 0.145, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.165, 0.128, 0.29, 20]} />
        <meshStandardMaterial color="#0d9488" roughness={0.42} />
      </mesh>
      {/* Top rolled rim */}
      <mesh position={[0, 0.29, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.166, 0.012, 8, 24]} />
        <meshStandardMaterial color="#0f766e" roughness={0.38} />
      </mesh>
      {/* Resting curved wire handle */}
      <mesh position={[0, 0.255, 0.14]} rotation={[1.25, 0, 0]}>
        <torusGeometry args={[0.172, 0.006, 6, 20, Math.PI]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.72} />
      </mesh>
      {/* Shimmering bucket water disc */}
      <mesh position={[0, 0.258, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.15, 20]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          roughness={0.14}
          metalness={0.08}
          clearcoat={0.85}
        />
      </mesh>
      {/* 3 colorful wiggling kampung fish poking out */}
      {[
        { pos: [-0.055, 0.265, 0.025] as [number, number, number], rot: [0.35, 0.4, 0.25 + wiggle] as [number, number, number], col: "#f97316", s: 1.05 },
        { pos: [0.05, 0.262, -0.02] as [number, number, number], rot: [-0.28, -0.9, -0.22 - wiggle * 0.8] as [number, number, number], col: "#cbd5e1", s: 0.96 },
        { pos: [0.01, 0.272, 0.068] as [number, number, number], rot: [0.42, 1.4, 0.18 + wiggle * 1.1] as [number, number, number], col: "#fbbf24", s: 0.9 },
      ].map((f, idx) => (
        <group key={idx} position={f.pos} rotation={f.rot} scale={f.s}>
          <mesh scale={[0.7, 1.1, 1.7]} castShadow>
            <sphereGeometry args={[0.032, 10, 8]} />
            <meshStandardMaterial color={f.col} roughness={0.32} metalness={0.22} />
          </mesh>
          {/* Tail fin */}
          <mesh position={[0, 0.035, -0.05]} rotation={[0.4, 0, 0]}>
            <coneGeometry args={[0.026, 0.05, 4]} />
            <meshStandardMaterial color={f.col} roughness={0.36} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Right-hand resort canvas tote bag with forest-green trim, rolled sage mat, and straw hat rim
 * (strict Seated-Prop Rule v4.2: body offset x = 0.054 >= 0.048, contents below fist base).
 */
export const ResortToteProp3D: React.FC = () => (
  <group>
    {/* Handle ring gripped inside right fist */}
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0046, 8, 16]} />
      <meshStandardMaterial color="#14532d" roughness={0.62} />
    </mesh>
    {/* Two dark green webbing straps */}
    {[-0.018, 0.018].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.004, 0.004, 0.056, 6]} />
        <meshStandardMaterial color="#166534" roughness={0.68} />
      </mesh>
    ))}
    <group position={[0.054, -0.092, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Cream canvas tote body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.15, 0.142, 0.092]} />
        <meshStandardMaterial color="#fefce8" roughness={0.82} />
      </mesh>
      {/* Forest green bottom panel & trim */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <boxGeometry args={[0.154, 0.044, 0.095]} />
        <meshStandardMaterial color="#14532d" roughness={0.72} />
      </mesh>
      {/* Front leaf-badge emblem */}
      <mesh position={[0, 0.012, 0.048]}>
        <planeGeometry args={[0.112, 0.068]} />
        <meshStandardMaterial color="#15803d" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.012, 0.05]}>
        <planeGeometry args={[0.09, 0.022]} />
        <meshStandardMaterial color="#fde047" roughness={0.4} />
      </mesh>
      {/* Rolled sage picnic/yoga mat peeking out low */}
      <mesh position={[-0.026, 0.072, -0.005]} rotation={[0, 0.15, Math.PI / 2 - 0.12]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.12, 10]} />
        <meshStandardMaterial color="#4ade80" roughness={0.68} />
      </mesh>
      {/* Woven straw sun-hat edge peeking low */}
      <mesh position={[0.032, 0.07, 0.004]} rotation={[0.28, 0.1, -0.18]} castShadow>
        <cylinderGeometry args={[0.042, 0.046, 0.016, 12]} />
        <meshStandardMaterial color="#eab308" roughness={0.76} />
      </mesh>
    </group>
  </group>
);

/**
 * Cute Pixar-grade pearl-white city SUV strictly grounded on y = 0 (wheel radius = 0.32, center y = 0.32).
 * Nose faces +Z. Equipped with roof rack (coral suitcase + cyan cooler), "B 510W LV" plates,
 * and "WISATA SLOW LIVING" side door decals. Zero real-brand emblems.
 */
export const CitySuvCar3D: React.FC<{
  frame?: number;
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ frame = 0, position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const plateTex = useMemo(() => getSuvPlateTexture(), []);
  const decalTex = useMemo(() => getSuvDoorDecalTexture(), []);
  const lowerBodyGeo = useMemo(() => new RoundedBoxGeometry(1.56, 0.56, 3.24, 3, 0.12), []);
  const cabinGeo = useMemo(() => new RoundedBoxGeometry(1.38, 0.56, 1.88, 3, 0.14), []);
  const hoodGeo = useMemo(() => new RoundedBoxGeometry(1.48, 0.24, 1.15, 2, 0.08), []);
  const bumperGeo = useMemo(() => new RoundedBoxGeometry(1.58, 0.20, 0.24, 2, 0.06), []);
  const idleY = Math.sin(frame * 0.42) * 0.003;

  const paintMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f8fafc",
        roughness: 0.24,
        metalness: 0.08,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
      }),
    []
  );
  const trimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.72 }),
    []
  );
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#1e3a5f",
        roughness: 0.12,
        metalness: 0.35,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
      }),
    []
  );
  const rimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.26, metalness: 0.82 }),
    []
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Chassis group gently breathing with idle vibration; wheels stay anchored to y=0 */}
      <group position={[0, idleY, 0]}>
        {/* Lower dark protective cladding skirt */}
        <mesh position={[0, 0.36, 0]} material={trimMat} castShadow receiveShadow>
          <boxGeometry args={[1.54, 0.16, 3.06]} />
        </mesh>
        {/* Main pearl-white lower body */}
        <mesh geometry={lowerBodyGeo} material={paintMat} position={[0, 0.64, 0]} castShadow receiveShadow />
        {/* Sculpted gently sloping front hood */}
        <mesh geometry={hoodGeo} material={paintMat} position={[0, 0.88, 1.0]} rotation={[0.06, 0, 0]} castShadow />
        {/* Upper cabin greenhouse */}
        <mesh geometry={cabinGeo} material={paintMat} position={[0, 1.15, -0.22]} castShadow receiveShadow />

        {/* Tinted Windshield (+Z), Rear Window (-Z), Side Windows (±X) */}
        <mesh position={[0, 1.14, 0.72]} rotation={[-0.24, 0, 0]} material={glassMat}>
          <boxGeometry args={[1.22, 0.42, 0.06]} />
        </mesh>
        <mesh position={[0, 1.14, -1.16]} rotation={[0.16, 0, 0]} material={glassMat}>
          <boxGeometry args={[1.18, 0.38, 0.06]} />
        </mesh>
        {[-0.70, 0.70].map((wx, idx) => (
          <group key={idx}>
            <mesh position={[wx, 1.15, -0.22]} material={glassMat}>
              <boxGeometry args={[0.04, 0.38, 1.56]} />
            </mesh>
            {/* White B-pillar divider */}
            <mesh position={[wx * 1.01, 1.15, -0.18]} material={paintMat}>
              <boxGeometry args={[0.045, 0.42, 0.11]} />
            </mesh>
            {/* Side wing mirror */}
            <mesh position={[wx * 1.24, 0.94, 0.62]} material={trimMat} castShadow>
              <boxGeometry args={[0.16, 0.11, 0.14]} />
            </mesh>
            {/* Door handles */}
            {[-0.44, 0.20].map((hz, hi) => (
              <mesh key={hi} position={[wx * 1.13, 0.74, hz]} material={trimMat}>
                <boxGeometry args={[0.03, 0.04, 0.16]} />
              </mesh>
            ))}
            {/* Door decal badge: "WISATA SLOW LIVING" */}
            <mesh
              position={[wx > 0 ? 0.786 : -0.786, 0.62, 0.08]}
              rotation={[0, wx > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
            >
              <planeGeometry args={[0.78, 0.38]} />
              <meshStandardMaterial map={decalTex} roughness={0.42} />
            </mesh>
          </group>
        ))}

        {/* Front & Rear charcoal bumpers */}
        <mesh geometry={bumperGeo} material={trimMat} position={[0, 0.36, 1.60]} castShadow />
        <mesh geometry={bumperGeo} material={trimMat} position={[0, 0.36, -1.60]} castShadow />

        {/* Generic front grille + warm white headlights */}
        <mesh position={[0, 0.60, 1.625]} material={trimMat}>
          <boxGeometry args={[0.88, 0.22, 0.05]} />
        </mesh>
        {[-0.24, 0, 0.24].map((gy, idx) => (
          <mesh key={idx} position={[gy, 0.60, 1.652]} material={rimMat}>
            <boxGeometry args={[0.04, 0.18, 0.02]} />
          </mesh>
        ))}
        {[-0.56, 0.56].map((hx, idx) => (
          <group key={idx}>
            <mesh position={[hx, 0.68, 1.615]}>
              <boxGeometry args={[0.28, 0.14, 0.08]} />
              <meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={0.65} roughness={0.18} />
            </mesh>
            <mesh position={[hx, 0.42, 1.66]}>
              <cylinderGeometry args={[0.055, 0.055, 0.05, 10]} />
              <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={0.4} />
            </mesh>
            {/* Crimson taillights */}
            <mesh position={[hx, 0.72, -1.62]}>
              <boxGeometry args={[0.28, 0.14, 0.06]} />
              <meshStandardMaterial color="#dc2626" emissive="#ef4444" emissiveIntensity={0.55} roughness={0.28} />
            </mesh>
          </group>
        ))}

        {/* Indonesian license plates front (+Z) & rear (-Z): "B 510W LV" */}
        <mesh position={[0, 0.41, 1.725]}>
          <planeGeometry args={[0.46, 0.17]} />
          <meshStandardMaterial map={plateTex} roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.52, -1.635]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.46, 0.17]} />
          <meshStandardMaterial map={plateTex} roughness={0.42} />
        </mesh>

        {/* Roof Rack + City-Tourist Luggage (coral suitcase + cyan cooler box) */}
        <group position={[0, 1.44, -0.26]}>
          {[-0.50, 0.50].map((rx, idx) => (
            <mesh key={idx} position={[rx, 0.04, 0]} material={trimMat} castShadow>
              <boxGeometry args={[0.05, 0.07, 1.48]} />
            </mesh>
          ))}
          {[-0.58, 0, 0.58].map((rz, idx) => (
            <mesh key={idx} position={[0, 0.075, rz]} material={trimMat}>
              <boxGeometry args={[1.06, 0.035, 0.05]} />
            </mesh>
          ))}
          {/* Coral-red tourist suitcase */}
          <mesh position={[-0.18, 0.19, 0.14]} rotation={[0, 0.06, 0]} castShadow>
            <boxGeometry args={[0.52, 0.22, 0.72]} />
            <meshStandardMaterial color="#f97316" roughness={0.46} />
          </mesh>
          {/* Strap over suitcase */}
          <mesh position={[-0.18, 0.20, 0.14]} material={trimMat}>
            <boxGeometry args={[0.54, 0.23, 0.05]} />
          </mesh>
          {/* Cyan picnic cooler box */}
          <mesh position={[0.26, 0.21, -0.28]} castShadow>
            <boxGeometry args={[0.40, 0.26, 0.44]} />
            <meshStandardMaterial color="#06b6d4" roughness={0.36} />
          </mesh>
          <mesh position={[0.26, 0.34, -0.28]}>
            <boxGeometry args={[0.42, 0.05, 0.46]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.38} />
          </mesh>
        </group>

        {/* Wheel well dark arches */}
        {[
          [-0.75, 0.38, 1.02],
          [0.75, 0.38, 1.02],
          [-0.75, 0.38, -1.02],
          [0.75, 0.38, -1.02],
        ].map(([ax, ay, az], idx) => (
          <mesh key={idx} position={[ax, ay, az]} rotation={[0, 0, Math.PI / 2]} material={trimMat}>
            <cylinderGeometry args={[0.37, 0.37, 0.22, 16, 1, false, 0, Math.PI]} />
          </mesh>
        ))}
      </group>

      {/* 4 Chunky Rubber Wheels — radius 0.32, center strictly at y = 0.32 so tires kiss y = 0 */}
      {[
        [-0.74, 0.32, 1.02],
        [0.74, 0.32, 1.02],
        [-0.74, 0.32, -1.02],
        [0.74, 0.32, -1.02],
      ].map(([wx, wy, wz], idx) => (
        <group key={idx} position={[wx, wy, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[0.32, 0.32, 0.24, 20]} />
            <meshStandardMaterial color="#18181b" roughness={0.92} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
            <cylinderGeometry args={[0.19, 0.19, 0.252, 16]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={trimMat}>
            <cylinderGeometry args={[0.075, 0.075, 0.264, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export type WargaFiguranVariant =
  | "petani_caping"
  | "pemancing_bapak"
  | "warga_ibu"
  | "pemancing_pemuda";

type WargaGeos = {
  head: THREE.BufferGeometry;
  earL: THREE.BufferGeometry;
  earR: THREE.BufferGeometry;
  torso: THREE.BufferGeometry;
  pelvis: THREE.BufferGeometry;
  thigh: THREE.BufferGeometry;
  shin: THREE.BufferGeometry;
  upperArm: THREE.BufferGeometry;
  forearm: THREE.BufferGeometry;
  neck: THREE.BufferGeometry;
  hairLock: THREE.BufferGeometry;
};

let cachedWargaGeos: WargaGeos | null = null;
function getWargaGeos(): WargaGeos {
  if (cachedWargaGeos) return cachedWargaGeos;
  cachedWargaGeos = {
    head: createSculptedHeadGeometry("paijo"),
    earL: createSculptedEarGeometry(-1),
    earR: createSculptedEarGeometry(1),
    torso: new RoundedBoxGeometry(0.32, 0.42, 0.22, 3, 0.09),
    pelvis: new RoundedBoxGeometry(0.30, 0.16, 0.22, 3, 0.07),
    thigh: createTaperedLimbGeometry(0.068, 0.056, 0.25, 16),
    shin: createTaperedLimbGeometry(0.054, 0.044, 0.25, 16),
    upperArm: createTaperedLimbGeometry(0.048, 0.040, 0.21, 14),
    forearm: createTaperedLimbGeometry(0.040, 0.033, 0.20, 14),
    neck: createTaperedLimbGeometry(0.056, 0.064, 0.09, 14),
    hairLock: createHairLockGeometry(
      [
        [0, 0.02, -0.02],
        [0.01, 0.08, 0.04],
        [0.02, 0.05, 0.12],
      ],
      [0.026, 0.022, 0.008],
      0.6
    ),
  };
  return cachedWargaGeos;
}

const FIGURAN_PALETTES: Record<
  WargaFiguranVariant,
  {
    skin: string;
    shirt: string;
    pants: string;
    sandal: string;
    hair: string;
    headwear: "caping" | "bucket_hat" | "kerudung" | "cap";
    hatColor: string;
    hasMoustache?: boolean;
    hasSkirt?: boolean;
  }
> = {
  petani_caping: {
    skin: "#df9f74",
    shirt: "#4d7c0f",
    pants: "#374151",
    sandal: "#451a03",
    hair: "#1c1917",
    headwear: "caping",
    hatColor: "#d6ad60",
    hasMoustache: true,
  },
  pemancing_bapak: {
    skin: "#e6aa82",
    shirt: "#0284c7",
    pants: "#3f3f46",
    sandal: "#3f2e22",
    hair: "#27272a",
    headwear: "bucket_hat",
    hatColor: "#d97706",
    hasMoustache: true,
  },
  warga_ibu: {
    skin: "#ebb48e",
    shirt: "#ea580c",
    pants: "#78350f",
    sandal: "#451a03",
    hair: "#18181b",
    headwear: "kerudung",
    hatColor: "#0f766e",
    hasSkirt: true,
  },
  pemancing_pemuda: {
    skin: "#efb892",
    shirt: "#f43f5e",
    pants: "#1e3a8a",
    sandal: "#334155",
    hair: "#18181b",
    headwear: "cap",
    hatColor: "#1d4ed8",
  },
};

/**
 * Cohesive non-speaking Pixar village extra ("figuran") reusing characterSculpt.ts anatomy.
 * Standing feet ground flush on y = 0; seated pelvis rests on benchTop = 0.446.
 */
export const WargaFiguran3D: React.FC<{
  frame: number;
  position?: [number, number, number];
  rotationY?: number;
  variant: WargaFiguranVariant;
  sit?: boolean;
  walkPhase?: number;
  holdingRod?: boolean;
  headTurn?: number;
  scale?: number;
}> = ({
  frame,
  position = [0, 0, 0],
  rotationY = 0,
  variant,
  sit = false,
  walkPhase = 0,
  holdingRod = false,
  headTurn = 0,
  scale = 1,
}) => {
  const pal = FIGURAN_PALETTES[variant];
  const geos = useMemo(() => getWargaGeos(), []);
  const skinBump = useMemo(() => getSkinMicroBumpTexture(), []);
  const bambooTex = useMemo(() => getBambooTexture(), []);

  const skinMat = useMemo(
    () => makeSkinMaterial(pal.skin, undefined, skinBump),
    [pal.skin, skinBump]
  );
  const shirtMat = useMemo(
    () => makeClothMaterial({ color: pal.shirt, roughness: 0.84 }),
    [pal.shirt]
  );
  const pantsMat = useMemo(
    () => makeClothMaterial({ color: pal.pants, roughness: 0.88 }),
    [pal.pants]
  );
  const hatMat = useMemo(
    () => makeClothMaterial({ color: pal.hatColor, roughness: 0.78 }),
    [pal.hatColor]
  );

  // Subtle idle breathing, natural blink, and warm non-speaking smile
  const breath = Math.sin(frame * 0.06 + (variant.length * 0.9)) * 0.012;
  const blinkPhase = (frame + variant.length * 17) % 108;
  const blinkLid = blinkPhase > 100 && blinkPhase < 105 ? 0.92 : 0.18;
  const lm = HEAD_LANDMARKS.paijo;
  const headScale = 0.158;

  const strideL = sit ? 0 : Math.sin(walkPhase) * 0.42;
  const strideR = sit ? 0 : -Math.sin(walkPhase) * 0.42;
  const walkBob = sit ? 0 : Math.abs(Math.sin(walkPhase)) * 0.022;

  const rootHipY = sit ? 0.492 : 0.548 + walkBob;

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Hip / Pelvis Origin */}
      <group position={[0, rootHipY, 0]}>
        <mesh geometry={geos.pelvis} material={pantsMat} castShadow receiveShadow />

        {/* Long modest batik-toned skirt for warga_ibu when standing */}
        {pal.hasSkirt && !sit && (
          <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.145, 0.185, 0.44, 16]} />
            <meshStandardMaterial color={pal.pants} roughness={0.86} />
          </mesh>
        )}

        {/* Legs (with seamless hip & knee joint spheres so seated bends never show gaps) */}
        {[-0.088, 0.088].map((lx, idx) => {
          const swing = idx === 0 ? strideL : strideR;
          return (
            <group
              key={idx}
              position={[lx, sit ? -0.02 : -0.05, sit ? 0.015 : 0]}
              rotation={[sit ? -1.46 : swing, 0, 0]}
            >
              {!(pal.hasSkirt && !sit) && (
                <>
                  <mesh material={pantsMat} position={[0, 0, 0]} castShadow>
                    <sphereGeometry args={[0.058, 10, 8]} />
                  </mesh>
                  <mesh geometry={geos.thigh} material={pantsMat} position={[0, -0.12, 0]} castShadow />
                </>
              )}
              <group position={[0, -0.245, 0]} rotation={[sit ? 1.48 : Math.max(0, -swing * 0.45), 0, 0]}>
                {!(pal.hasSkirt && !sit) && (
                  <>
                    <mesh material={pantsMat} position={[0, 0, 0]} castShadow>
                      <sphereGeometry args={[0.052, 10, 8]} />
                    </mesh>
                    <mesh geometry={geos.shin} material={pantsMat} position={[0, -0.125, 0]} castShadow />
                  </>
                )}
                <group position={[0, -0.268, 0.02]}>
                  <PixarFootSandal3D
                    side={idx === 0 ? -1 : 1}
                    skinColor={pal.skin}
                    strapColor={pal.sandal}
                    soleColor="#3a2a1d"
                    scale={0.95}
                  />
                </group>
              </group>
            </group>
          );
        })}

        {/* Upper Torso (gently breathing) */}
        <group position={[0, 0.05 + breath * 0.5, 0]} rotation={[sit ? 0.06 : 0, 0, 0]}>
          <mesh geometry={geos.torso} material={shirtMat} position={[0, 0.21, 0]} castShadow receiveShadow />

          {/* Farmer shoulder towel accent */}
          {variant === "petani_caping" && (
            <mesh position={[-0.12, 0.34, 0.02]} rotation={[0.1, 0, -0.22]} castShadow>
              <boxGeometry args={[0.07, 0.24, 0.24]} />
              <meshStandardMaterial color="#dc2626" roughness={0.86} />
            </mesh>
          )}

          {/* Left Arm */}
          <group position={[-0.195, 0.36, 0]} rotation={[sit ? -0.35 : -strideL * 0.65, 0, -0.16]}>
            <mesh geometry={geos.upperArm} material={skinMat} position={[0, -0.10, 0]} castShadow />
            <mesh position={[0, -0.025, 0]} material={shirtMat}>
              <cylinderGeometry args={[0.054, 0.050, 0.11, 12]} />
            </mesh>
            <group position={[0, -0.20, 0]} rotation={[sit ? -0.5 : -0.25, 0, 0.08]}>
              <mesh geometry={geos.forearm} material={skinMat} position={[0, -0.095, 0]} castShadow />
              <group position={[0, -0.195, 0]}>
                <PixarHand3D side={-1} pose={variant === "warga_ibu" ? "fist" : "relaxed"} skinColor={pal.skin} scale={0.98} />
                {variant === "warga_ibu" && (
                  <group position={[-0.02, -0.11, 0.02]}>
                    {/* Small woven bamboo market basket ("bakul") */}
                    <mesh castShadow>
                      <cylinderGeometry args={[0.10, 0.075, 0.12, 12]} />
                      <meshStandardMaterial map={bambooTex} color="#d6ad60" roughness={0.8} />
                    </mesh>
                    <mesh position={[0, 0.06, 0]} rotation={[0, Math.PI / 2, 0]}>
                      <torusGeometry args={[0.088, 0.009, 6, 14, Math.PI]} />
                      <meshStandardMaterial color="#92400e" roughness={0.78} />
                    </mesh>
                  </group>
                )}
              </group>
            </group>
          </group>

          {/* Right Arm (holds fishing rod or farmer's hoe!) */}
          <group
            position={[0.195, 0.36, 0]}
            rotation={[
              holdingRod ? -0.78 : variant === "petani_caping" ? -0.62 : sit ? -0.35 : -strideR * 0.65,
              0,
              holdingRod ? 0.16 : 0.16,
            ]}
          >
            <mesh geometry={geos.upperArm} material={skinMat} position={[0, -0.10, 0]} castShadow />
            <mesh position={[0, -0.025, 0]} material={shirtMat}>
              <cylinderGeometry args={[0.054, 0.050, 0.11, 12]} />
            </mesh>
            <group
              position={[0, -0.20, 0]}
              rotation={[holdingRod ? -0.52 : variant === "petani_caping" ? -0.92 : sit ? -0.45 : -0.22, 0, -0.08]}
            >
              <mesh geometry={geos.forearm} material={skinMat} position={[0, -0.095, 0]} castShadow />
              <group position={[0, -0.195, 0]}>
                <PixarHand3D
                  side={1}
                  pose={holdingRod || variant === "petani_caping" ? "fist" : "relaxed"}
                  skinColor={pal.skin}
                  scale={0.98}
                />
                {holdingRod && (
                  <group
                    position={[-0.015, -0.015, 0.022]}
                    rotation={[1.3, 0.06, -0.08]}
                  >
                    <FishingRodProp3D frame={frame} lineLength={0.68} scale={0.92} />
                  </group>
                )}
                {variant === "petani_caping" && !holdingRod && (
                  <group position={[0.01, 0.05, -0.04]} rotation={[1.45, 0, -0.1]}>
                    {/* Bamboo farmer hoe resting gently on shoulder */}
                    <mesh castShadow>
                      <cylinderGeometry args={[0.014, 0.016, 1.1, 8]} />
                      <meshStandardMaterial color="#a16207" roughness={0.82} />
                    </mesh>
                    <mesh position={[0, 0.52, -0.09]} rotation={[0.45, 0, 0]} castShadow>
                      <boxGeometry args={[0.14, 0.02, 0.18]} />
                      <meshStandardMaterial color="#475569" roughness={0.48} metalness={0.55} />
                    </mesh>
                  </group>
                )}
              </group>
            </group>
          </group>

          {/* Neck + Sculpted Head */}
          <mesh geometry={geos.neck} material={skinMat} position={[0, 0.43, 0]} castShadow />
          <group position={[0, 0.575, 0.01]} rotation={[0, headTurn + Math.sin(frame * 0.03 + 1) * 0.06, 0]}>
            <group scale={headScale}>
              <mesh geometry={geos.head} material={skinMat} castShadow receiveShadow />
              <mesh
                geometry={geos.earL}
                material={skinMat}
                position={lm.earLeft}
                scale={lm.earScale}
                castShadow
              />
              <mesh
                geometry={geos.earR}
                material={skinMat}
                position={lm.earRight}
                scale={lm.earScale}
                castShadow
              />
              {/* Simple hair cap behind head */}
              {pal.headwear !== "kerudung" && (
                <mesh position={[0, 0.14, -0.14]} scale={[1.04, 0.96, 1.0]}>
                  <sphereGeometry args={[0.96, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
                  <meshStandardMaterial color={pal.hair} roughness={0.84} />
                </mesh>
              )}
              {variant === "pemancing_pemuda" && (
                <group position={[0, 0.56, 0.65]}>
                  <mesh geometry={geos.hairLock} scale={2.4}>
                    <meshStandardMaterial color={pal.hair} roughness={0.82} />
                  </mesh>
                </group>
              )}
              {/* Eyes, Brows, Friendly Non-Speaking Smile */}
              <group position={lm.eyeLeft}>
                <PixarEye3D side={-1} radius={lm.eyeRadius} upperLid={blinkLid} lowerLid={0.08} skinColor={pal.skin} />
              </group>
              <group position={lm.eyeRight}>
                <PixarEye3D side={1} radius={lm.eyeRadius} upperLid={blinkLid} lowerLid={0.08} skinColor={pal.skin} />
              </group>
              <group position={lm.browLeft}>
                <PixarBrow3D side={-1} length={0.34} thickness={0.056} arch={0.04} color={pal.hair} />
              </group>
              <group position={lm.browRight}>
                <PixarBrow3D side={1} length={0.34} thickness={0.056} arch={0.04} color={pal.hair} />
              </group>
              <group position={lm.mouth}>
                <PixarMouth3D width={lm.mouthWidth} open={0} smile={0.38} showTeeth={false} />
              </group>
              {pal.hasMoustache && (
                <mesh position={[0, -0.22, 0.98]} rotation={[0, 0, Math.PI / 2]}>
                  <capsuleGeometry args={[0.045, 0.24, 6, 8]} />
                  <meshStandardMaterial color={pal.hair} roughness={0.84} />
                </mesh>
              )}
            </group>

            {/* Authentic Indonesian Headwear */}
            {pal.headwear === "caping" && (
              <group position={[0, 0.145, -0.01]} rotation={[-0.08, 0, 0]}>
                <mesh castShadow receiveShadow>
                  <coneGeometry args={[0.31, 0.15, 24]} />
                  <meshStandardMaterial map={bambooTex} color={pal.hatColor} roughness={0.78} />
                </mesh>
                <mesh position={[0, -0.068, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.295, 0.011, 6, 24]} />
                  <meshStandardMaterial color="#92400e" roughness={0.78} />
                </mesh>
              </group>
            )}
            {pal.headwear === "bucket_hat" && (
              <group position={[0, 0.08, -0.01]}>
                <mesh position={[0, 0.06, 0]} castShadow material={hatMat}>
                  <cylinderGeometry args={[0.14, 0.165, 0.11, 18]} />
                </mesh>
                <mesh position={[0, 0.005, 0]} castShadow material={hatMat}>
                  <cylinderGeometry args={[0.24, 0.22, 0.016, 20]} />
                </mesh>
                <mesh position={[0, 0.02, 0]}>
                  <cylinderGeometry args={[0.167, 0.167, 0.026, 18]} />
                  <meshStandardMaterial color="#0f766e" roughness={0.75} />
                </mesh>
              </group>
            )}
            {pal.headwear === "kerudung" && (
              <group>
                {/* Modest emerald-teal headscarf framing face cleanly */}
                <mesh position={[0, 0.01, -0.035]} scale={[1.14, 1.12, 1.06]} castShadow material={hatMat}>
                  <sphereGeometry args={[0.156, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.72]} />
                </mesh>
                {/* Draped shoulder wrap */}
                <mesh position={[0, -0.145, -0.02]} material={hatMat} castShadow>
                  <cylinderGeometry args={[0.125, 0.195, 0.16, 16]} />
                </mesh>
              </group>
            )}
            {pal.headwear === "cap" && (
              <group position={[0, 0.095, -0.01]} rotation={[0.04, 0.25, 0]}>
                <mesh castShadow material={hatMat}>
                  <sphereGeometry args={[0.165, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
                </mesh>
                {/* Backward brim */}
                <mesh position={[0, 0.008, -0.165]} rotation={[0.16, 0, 0]} material={hatMat} castShadow>
                  <boxGeometry args={[0.18, 0.016, 0.13]} />
                </mesh>
              </group>
            )}
          </group>
        </group>
      </group>
    </group>
  );
};

/* ==================== EPISODE 59 REUSABLE PROPS & VEHICLES ==================== */

/**
 * Cute Pixar-grade mint-green retro Indonesian scooter strictly grounded on y = 0
 * (wheels radius = 0.24, centers at y = 0.24; angled kickstand kissing y = 0). Nose faces +Z.
 */
export const VillageScooter3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const plateTex = useMemo(() => getScooterPlateTexture(), []);
  const bodyMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#34d399",
        roughness: 0.24,
        metalness: 0.1,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
      }),
    []
  );
  const accentMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#ecfdf5", roughness: 0.42 }),
    []
  );
  const chromeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.2, metalness: 0.86 }),
    []
  );
  const tireMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#18181b", roughness: 0.92 }),
    []
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Front & rear chunky rubber wheels (radius 0.24, center strictly y = 0.24 -> kisses y = 0) */}
      {[0.58, -0.58].map((wz, idx) => (
        <group key={idx} position={[0, 0.24, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow receiveShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.13, 20]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
            <cylinderGeometry args={[0.13, 0.13, 0.14, 16]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 0.15, 10]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Angled chrome side kickstand touching y = 0 */}
      <mesh position={[0.16, 0.14, -0.04]} rotation={[0.15, 0, -0.45]} material={chromeMat} castShadow>
        <cylinderGeometry args={[0.012, 0.01, 0.3, 8]} />
      </mesh>

      {/* Low footboard deck */}
      <mesh position={[0, 0.26, 0.02]} material={accentMat} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.08, 0.72]} />
      </mesh>
      {/* Front leg shield / apron */}
      <mesh position={[0, 0.56, 0.42]} rotation={[-0.22, 0, 0]} material={bodyMat} castShadow>
        <boxGeometry args={[0.42, 0.62, 0.2]} />
      </mesh>
      {/* Front sculpted fender */}
      <mesh position={[0, 0.44, 0.58]} rotation={[0, 0, Math.PI / 2]} material={bodyMat} castShadow>
        <cylinderGeometry args={[0.27, 0.27, 0.22, 16, 1, false, 0, Math.PI]} />
      </mesh>
      {/* Rear sculpted body pod */}
      <mesh position={[0, 0.54, -0.42]} scale={[0.92, 0.72, 1.32]} material={bodyMat} castShadow receiveShadow>
        <sphereGeometry args={[0.34, 16, 12]} />
      </mesh>
      {/* Cream side accents */}
      {[-0.28, 0.28].map((sx, idx) => (
        <mesh key={idx} position={[sx, 0.56, -0.42]} scale={[0.25, 0.52, 0.92]} material={accentMat}>
          <sphereGeometry args={[0.26, 12, 10]} />
        </mesh>
      ))}
      {/* Warm saddle-brown cushioned seat */}
      <mesh position={[0, 0.78, -0.34]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.14, 0.68]} />
        <meshStandardMaterial color="#78350f" roughness={0.76} />
      </mesh>
      {/* Steering column & retro headlamp pod */}
      <mesh position={[0, 0.96, 0.34]} rotation={[-0.22, 0, 0]} material={bodyMat} castShadow>
        <cylinderGeometry args={[0.075, 0.088, 0.28, 12]} />
      </mesh>
      <mesh position={[0, 1.06, 0.39]} rotation={[Math.PI / 2, 0, 0]} material={bodyMat} castShadow>
        <cylinderGeometry args={[0.11, 0.1, 0.14, 14]} />
      </mesh>
      <mesh position={[0, 1.06, 0.46]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.092, 14]} />
        <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={0.85} roughness={0.2} />
      </mesh>
      {/* Chrome handlebars + grips + round mirrors */}
      <mesh position={[0, 1.08, 0.26]} rotation={[0, 0, Math.PI / 2]} material={chromeMat} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.68, 10]} />
      </mesh>
      {[-0.34, 0.34].map((gx, idx) => (
        <group key={idx}>
          <mesh position={[gx, 1.08, 0.26]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.025, 0.025, 0.11, 10]} />
            <meshStandardMaterial color="#78350f" roughness={0.78} />
          </mesh>
          <mesh position={[gx * 0.85, 1.18, 0.28]} rotation={[0, 0, idx === 0 ? 0.25 : -0.25]} material={chromeMat}>
            <cylinderGeometry args={[0.008, 0.008, 0.18, 6]} />
          </mesh>
          <mesh position={[gx * 0.94, 1.27, 0.28]} material={chromeMat}>
            <cylinderGeometry args={[0.055, 0.055, 0.02, 12]} />
          </mesh>
        </group>
      ))}
      {/* Rear red taillight */}
      <mesh position={[0, 0.66, -0.82]}>
        <boxGeometry args={[0.14, 0.075, 0.04]} />
        <meshStandardMaterial color="#dc2626" emissive="#ef4444" emissiveIntensity={0.65} />
      </mesh>
      {/* Indonesian motorcycle plates: "B 470H MC" */}
      <mesh position={[0, 0.6, 0.54]} rotation={[-0.22, 0, 0]}>
        <planeGeometry args={[0.28, 0.13]} />
        <meshStandardMaterial map={plateTex} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.48, -0.85]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.28, 0.13]} />
        <meshStandardMaterial map={plateTex} roughness={0.42} />
      </mesh>
    </group>
  );
};

/**
 * Authentic handcrafted Indonesian wooden tea cart ("Gerobak Teh Poci") strictly grounded on y = 0:
 * 2 spoked wooden cart wheels (radius 0.30, center y = 0.30) + 2 front support legs touching y = 0.
 */
export const GerobakTehPoci3D: React.FC<{
  frame?: number;
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ frame = 0, position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const signTex = useMemo(() => getGerobakTehPociSignTexture(), []);
  const roofTex = useMemo(() => {
    const t = getTerracottaTileTexture();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 1);
    return t;
  }, []);
  const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7c4a26", roughness: 0.84 }), []);
  const darkWoodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4e3018", roughness: 0.88 }), []);
  const clayMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b45309", roughness: 0.58 }), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Wooden cabinet body (bottom y = 0.30, top counter y = 0.92) */}
      <mesh position={[0, 0.61, 0]} material={woodMat} castShadow receiveShadow>
        <boxGeometry args={[1.48, 0.62, 0.78]} />
      </mesh>
      <mesh position={[0, 0.94, 0]} material={darkWoodMat} castShadow receiveShadow>
        <boxGeometry args={[1.56, 0.05, 0.88]} />
      </mesh>
      {/* Front signboard banner mapped onto cabinet front */}
      <mesh position={[0, 0.62, 0.398]}>
        <planeGeometry args={[1.28, 0.52]} />
        <meshStandardMaterial map={signTex} roughness={0.55} />
      </mesh>

      {/* 2 Spoked Wooden Cart Wheels (radius 0.30, center strictly y = 0.30 -> kisses y = 0) */}
      {[-0.46, 0.46].map((wz, idx) => (
        <group key={idx} position={[-0.36, 0.3, wz]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={darkWoodMat} castShadow receiveShadow>
            <torusGeometry args={[0.275, 0.028, 8, 22]} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={woodMat}>
            <cylinderGeometry args={[0.055, 0.055, 0.08, 12]} />
          </mesh>
          {[0, 1, 2, 3].map((si) => (
            <mesh key={si} rotation={[0, 0, (si * Math.PI) / 4]} material={darkWoodMat}>
              <boxGeometry args={[0.028, 0.52, 0.028]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Axle bar between wheels */}
      <mesh position={[-0.36, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkWoodMat}>
        <cylinderGeometry args={[0.026, 0.026, 0.96, 8]} />
      </mesh>

      {/* 2 Sturdy Front Wooden Support Legs touching y = 0 */}
      {[-0.28, 0.28].map((lz, idx) => (
        <mesh key={idx} position={[0.56, 0.16, lz]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.07, 0.32, 0.07]} />
        </mesh>
      ))}
      {/* Push handles extending to the right */}
      {[-0.3, 0.3].map((hz, idx) => (
        <mesh key={idx} position={[0.88, 0.82, hz]} rotation={[0, 0, Math.PI / 2]} material={darkWoodMat} castShadow>
          <cylinderGeometry args={[0.026, 0.026, 0.36, 8]} />
        </mesh>
      ))}

      {/* 4 Upright Roof Corner Posts + Overhead Pitched Terracotta Canopy */}
      {[
        [-0.7, -0.35],
        [0.7, -0.35],
        [-0.7, 0.35],
        [0.7, 0.35],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 1.44, pz]} material={darkWoodMat} castShadow>
          <boxGeometry args={[0.055, 1.0, 0.055]} />
        </mesh>
      ))}
      <group position={[0, 1.98, 0]}>
        <mesh position={[0, 0.1, -0.26]} rotation={[-0.34, 0, 0]} castShadow>
          <boxGeometry args={[1.76, 0.06, 0.64]} />
          <meshStandardMaterial map={roofTex} roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.1, 0.26]} rotation={[0.34, 0, 0]} castShadow>
          <boxGeometry args={[1.76, 0.06, 0.64]} />
          <meshStandardMaterial map={roofTex} roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.21, 0]} material={darkWoodMat}>
          <boxGeometry args={[1.8, 0.07, 0.08]} />
        </mesh>
      </group>
      {/* Warm hanging Edison bulb */}
      <mesh position={[0, 1.78, 0.06]}>
        <sphereGeometry args={[0.07, 10, 8]} />
        <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.3} />
      </mesh>
      <mesh position={[0, 1.9, 0.06]}>
        <cylinderGeometry args={[0.008, 0.008, 0.18, 6]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>

      {/* Countertop Props (y = 0.965): Steaming Terracotta Teko Poci, 3 Clay Cups, Glass Snack Jar */}
      <group position={[-0.36, 0.965, 0.04]}>
        <mesh position={[0, 0.09, 0]} scale={[1.05, 0.9, 1.05]} material={clayMat} castShadow>
          <sphereGeometry args={[0.1, 14, 10]} />
        </mesh>
        <mesh position={[0, 0.17, 0]} material={darkWoodMat}>
          <cylinderGeometry args={[0.05, 0.06, 0.03, 12]} />
        </mesh>
        <mesh position={[0.1, 0.12, 0]} rotation={[0, 0, -0.95]} material={clayMat}>
          <cylinderGeometry args={[0.015, 0.025, 0.1, 8]} />
        </mesh>
        {[0, 1, 2].map((si) => {
          const p = (frame * 0.026 + si * 0.33) % 1;
          return (
            <mesh
              key={si}
              position={[0.13 + Math.sin(frame * 0.08 + si) * 0.02, 0.18 + p * 0.24, 0]}
              scale={0.75 + p * 0.85}
            >
              <sphereGeometry args={[0.02, 7, 6]} />
              <meshBasicMaterial color="#fffbeb" transparent opacity={(1 - p) * 0.45} />
            </mesh>
          );
        })}
      </group>
      {[-0.08, 0.06, 0.2].map((cx, idx) => (
        <mesh key={idx} position={[cx, 1.0, 0.16]} material={clayMat} castShadow>
          <cylinderGeometry args={[0.038, 0.03, 0.075, 10]} />
        </mesh>
      ))}
      {/* Clear glass jar filled with golden fried snacks */}
      <group position={[0.46, 0.965, -0.02]}>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.24, 0.24, 0.2]} />
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.42} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.07, 0]} castShadow>
          <boxGeometry args={[0.18, 0.11, 0.14]} />
          <meshStandardMaterial color="#d97706" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[0.25, 0.03, 0.21]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Right-hand 2-cup takeaway matcha caddy carrier (strict Seated-Prop Rule v4.2:
 * body shifted outward to x = 0.054 >= 0.048, cups & straws tucked cleanly below fist base).
 */
export const MatchaCarrierProp3D: React.FC = () => (
  <group>
    {/* Twisted kraft cord loop gripped inside right fist */}
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0046, 8, 16]} />
      <meshStandardMaterial color="#78350f" roughness={0.72} />
    </mesh>
    {[-0.018, 0.018].map((zOff, i) => (
      <mesh key={i} position={[0.033, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.004, 0.004, 0.056, 6]} />
        <meshStandardMaterial color="#92400e" roughness={0.72} />
      </mesh>
    ))}
    <group position={[0.054, -0.09, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Cream-and-forest-green kraft caddy body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.15, 0.118, 0.095]} />
        <meshStandardMaterial color="#f5e6c8" roughness={0.82} />
      </mesh>
      <mesh position={[0, -0.038, 0]} castShadow>
        <boxGeometry args={[0.154, 0.042, 0.098]} />
        <meshStandardMaterial color="#14532d" roughness={0.72} />
      </mesh>
      {/* Front leaf emblem */}
      <mesh position={[0, 0.01, 0.049]}>
        <planeGeometry args={[0.098, 0.054]} />
        <meshStandardMaterial color="#15803d" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.01, 0.051]}>
        <planeGeometry args={[0.072, 0.018]} />
        <meshStandardMaterial color="#fef08a" roughness={0.4} />
      </mesh>
      {/* 2 iced-matcha cups peeking out cleanly below fist base */}
      {[-0.036, 0.036].map((cx, idx) => (
        <group key={idx} position={[cx, 0.068, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.028, 0.022, 0.058, 12]} />
            <meshStandardMaterial color="#4d7c0f" roughness={0.36} />
          </mesh>
          <mesh position={[0, 0.032, 0]}>
            <cylinderGeometry args={[0.03, 0.029, 0.014, 12]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.42} />
          </mesh>
          <mesh position={[0.008, 0.052, 0]} rotation={[0, 0, -0.14]}>
            <cylinderGeometry args={[0.003, 0.003, 0.044, 6]} />
            <meshStandardMaterial color="#16a34a" roughness={0.38} />
          </mesh>
        </group>
      ))}
    </group>
  </group>
);

/**
 * Paijo's right-hand terracotta clay tea mug ("Cangkir Teh Poci") with animated steam wisps.
 */
export const TehPociCupProp3D: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <group>
    <mesh position={[0, 0, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.042, 0.034, 0.095, 16]} />
      <meshStandardMaterial color="#b45309" roughness={0.58} />
    </mesh>
    {/* Rolled clay lip */}
    <mesh position={[0, 0.046, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.041, 0.005, 6, 16]} />
      <meshStandardMaterial color="#9a3412" roughness={0.52} />
    </mesh>
    {/* Side handle */}
    <mesh position={[0.046, 0.004, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <torusGeometry args={[0.026, 0.007, 6, 12, Math.PI]} />
      <meshStandardMaterial color="#9a3412" roughness={0.6} />
    </mesh>
    {/* Dark amber hot village tea surface */}
    <mesh position={[0, 0.039, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.038, 14]} />
      <meshPhysicalMaterial color="#78350f" roughness={0.18} clearcoat={0.85} />
    </mesh>
    {/* 2 subtle animated rising steam wisps */}
    {[0, 1].map((si) => {
      const p = (frame * 0.028 + si * 0.5) % 1;
      return (
        <mesh
          key={si}
          position={[Math.sin(frame * 0.09 + si) * 0.012, 0.06 + p * 0.12, 0]}
          scale={0.65 + p * 0.75}
        >
          <sphereGeometry args={[0.012, 6, 6]} />
          <meshBasicMaterial color="#fffbeb" transparent opacity={(1 - p) * 0.42} />
        </mesh>
      );
    })}
  </group>
);

// =========================================================================
// EP 60 Reusable Vehicles & Props — Angkot, Sepeda Onthel, Commuter Bag, Kopi Mug
// =========================================================================

/**
 * Reusable Indonesian turquoise commuter minibus ("Angkot", plate "B 741N KJ").
 * All 4 tires rest strictly flush on y = 0 (wheelR = 0.24, center y = 0.24).
 */
export const AngkotKomuterVan3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const plateTex = useMemo(() => getAngkotPlateTexture(), []);
  const bodyMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#0284c7", roughness: 0.34, metalness: 0.16, clearcoat: 0.65 }),
    []
  );
  const stripeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.42 }), []);
  const glassMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#0f172a", roughness: 0.14, metalness: 0.25, clearcoat: 0.9 }),
    []
  );
  const tireMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#18181b", roughness: 0.88 }), []);
  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.3, metalness: 0.72 }), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Lower body hull */}
      <mesh position={[0, 0.76, 0]} material={bodyMat} castShadow receiveShadow>
        <boxGeometry args={[1.46, 0.88, 2.86]} />
      </mesh>
      {/* Yellow Indonesian angkot route stripe wrapping sides + bumpers */}
      <mesh position={[0, 0.56, 0]} material={stripeMat} castShadow>
        <boxGeometry args={[1.49, 0.14, 2.89]} />
      </mesh>
      {/* Upper cabin & roof */}
      <mesh position={[0, 1.44, -0.06]} material={bodyMat} castShadow>
        <boxGeometry args={[1.38, 0.58, 2.66]} />
      </mesh>
      <mesh position={[0, 1.76, -0.06]} material={stripeMat} castShadow>
        <boxGeometry args={[1.3, 0.08, 2.52]} />
      </mesh>
      {/* Roof luggage rail */}
      {[-0.56, 0.56].map((rx, idx) => (
        <mesh key={idx} position={[rx, 1.84, -0.18]} material={rimMat}>
          <boxGeometry args={[0.04, 0.08, 1.9]} />
        </mesh>
      ))}
      {/* Tinted windshield, rear & side windows */}
      <mesh position={[0, 1.44, 1.28]} material={glassMat}>
        <boxGeometry args={[1.22, 0.42, 0.04]} />
      </mesh>
      <mesh position={[0, 1.44, -1.4]} material={glassMat}>
        <boxGeometry args={[1.18, 0.4, 0.04]} />
      </mesh>
      {[-0.7, 0.7].map((sx, idx) => (
        <mesh key={idx} position={[sx, 1.44, -0.06]} material={glassMat}>
          <boxGeometry args={[0.04, 0.4, 2.28]} />
        </mesh>
      ))}
      {/* Glowing warm headlights & front grille */}
      <mesh position={[0, 0.62, 1.44]} material={rimMat}>
        <boxGeometry args={[0.66, 0.18, 0.04]} />
      </mesh>
      {[-0.5, 0.5].map((hx, idx) => (
        <mesh key={idx} position={[hx, 0.66, 1.445]}>
          <boxGeometry args={[0.24, 0.14, 0.04]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.6} />
        </mesh>
      ))}
      {/* Red glowing taillights */}
      {[-0.52, 0.52].map((tx, idx) => (
        <mesh key={idx} position={[tx, 0.68, -1.445]}>
          <boxGeometry args={[0.22, 0.14, 0.04]} />
          <meshStandardMaterial color="#fecaca" emissive="#ef4444" emissiveIntensity={1.3} />
        </mesh>
      ))}
      {/* Front & rear yellow plates ("B 741N KJ") */}
      <mesh position={[0, 0.4, 1.45]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      <mesh position={[0, 0.4, -1.45]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      {/* 4 Wheels strictly flush on y = 0 (radius = 0.24, center y = 0.24) */}
      {[
        [-0.72, 0.88],
        [0.72, 0.88],
        [-0.72, -0.88],
        [0.72, -0.88],
      ].map(([wx, wz], idx) => (
        <group key={idx} position={[wx, 0.24, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.16, 18]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
            <cylinderGeometry args={[0.13, 0.13, 0.175, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Reusable classic Indonesian village bicycle ("Sepeda Onthel/Jengki").
 * Both spoked wheels (wheelR = 0.28, center y = 0.28) and kickstand ground strictly flush on y = 0.
 */
export const VillageBicycle3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  frameColor?: string;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1, frameColor = "#7f1d1d" }) => {
  const frameMat = useMemo(() => new THREE.MeshStandardMaterial({ color: frameColor, roughness: 0.4, metalness: 0.28 }), [frameColor]);
  const chromeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.26, metalness: 0.78 }), []);
  const tireMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#18181b", roughness: 0.88 }), []);
  const leatherMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#78350f", roughness: 0.68 }), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Front & Rear spoked wheels strictly resting on y = 0 */}
      {[-0.44, 0.44].map((wz, idx) => (
        <group key={idx} position={[0, 0.28, wz]}>
          <mesh rotation={[0, Math.PI / 2, 0]} material={tireMat} castShadow>
            <torusGeometry args={[0.255, 0.025, 10, 24]} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]} material={chromeMat}>
            <torusGeometry args={[0.23, 0.01, 6, 20]} />
          </mesh>
          {[0, 1, 2, 3].map((si) => (
            <mesh key={si} rotation={[si * (Math.PI / 4), 0, 0]} material={chromeMat}>
              <cylinderGeometry args={[0.005, 0.005, 0.46, 5]} />
            </mesh>
          ))}
          <mesh rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
            <cylinderGeometry args={[0.028, 0.028, 0.09, 10]} />
          </mesh>
        </group>
      ))}
      {/* Classic diamond/jengki tubular steel frame */}
      <mesh position={[0, 0.56, -0.02]} rotation={[Math.PI / 2 + 0.14, 0, 0]} material={frameMat} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.58, 8]} />
      </mesh>
      <mesh position={[0, 0.44, 0.14]} rotation={[0.72, 0, 0]} material={frameMat} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.54, 8]} />
      </mesh>
      <mesh position={[0, 0.52, -0.18]} rotation={[0.22, 0, 0]} material={frameMat} castShadow>
        <cylinderGeometry args={[0.019, 0.019, 0.5, 8]} />
      </mesh>
      {/* Rear stays & fork */}
      {[-0.04, 0.04].map((sx, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[sx, 0.46, 0.40]} rotation={[0.18, 0, 0]} material={frameMat} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.42, 6]} />
          </mesh>
          <mesh position={[sx, 0.42, -0.32]} rotation={[-0.65, 0, 0]} material={frameMat}>
            <cylinderGeometry args={[0.012, 0.012, 0.4, 6]} />
          </mesh>
        </React.Fragment>
      ))}
      {/* Leather saddle */}
      <mesh position={[0, 0.78, -0.22]} scale={[1.1, 0.5, 1.5]} material={leatherMat} castShadow>
        <sphereGeometry args={[0.075, 10, 8]} />
      </mesh>
      {/* Handlebar stem + curved chrome bar + rubber grips */}
      <mesh position={[0, 0.76, 0.34]} rotation={[-0.12, 0, 0]} material={chromeMat} castShadow>
        <cylinderGeometry args={[0.014, 0.014, 0.28, 8]} />
      </mesh>
      <mesh position={[0, 0.88, 0.31]} rotation={[0, 0, Math.PI / 2]} material={chromeMat} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.48, 8]} />
      </mesh>
      {[-0.22, 0.22].map((gx, idx) => (
        <mesh key={idx} position={[gx, 0.88, 0.29]} rotation={[Math.PI / 2, 0, 0]} material={leatherMat}>
          <cylinderGeometry args={[0.017, 0.017, 0.09, 8]} />
        </mesh>
      ))}
      {/* Warm glowing vintage dynamo headlamp */}
      <mesh position={[0, 0.74, 0.44]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.036, 0.028, 0.06, 10]} />
        <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.6} />
      </mesh>
      {/* Front woven rattan basket w/ trim rim & fresh green veggies */}
      <group position={[0, 0.68, 0.49]}>
        <mesh castShadow>
          <boxGeometry args={[0.24, 0.16, 0.18]} />
          <meshStandardMaterial color="#b48454" roughness={0.86} />
        </mesh>
        {/* Woven dark rattan rim + horizontal bands */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.256, 0.022, 0.196]} />
          <meshStandardMaterial color="#784c27" roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.0, 0]}>
          <boxGeometry args={[0.246, 0.016, 0.186]} />
          <meshStandardMaterial color="#8c5a30" roughness={0.86} />
        </mesh>
        <mesh position={[-0.045, 0.105, 0]}>
          <sphereGeometry args={[0.052, 8, 6]} />
          <meshStandardMaterial color="#16a34a" roughness={0.85} />
        </mesh>
        <mesh position={[0.048, 0.098, 0.02]}>
          <sphereGeometry args={[0.044, 8, 6]} />
          <meshStandardMaterial color="#ea580c" roughness={0.78} />
        </mesh>
        <mesh position={[-0.02, 0.125, -0.02]} rotation={[0.3, 0.2, 0.5]}>
          <boxGeometry args={[0.025, 0.06, 0.012]} />
          <meshStandardMaterial color="#22c55e" roughness={0.8} />
        </mesh>
      </group>
      {/* Rear luggage rack */}
      <mesh position={[0, 0.59, -0.44]} material={chromeMat} castShadow>
        <boxGeometry args={[0.16, 0.02, 0.36]} />
      </mesh>
      {/* Grounded kickstand touching y = 0 */}
      <mesh position={[-0.09, 0.14, -0.14]} rotation={[0.12, 0, 0.38]} material={chromeMat}>
        <cylinderGeometry args={[0.008, 0.008, 0.3, 6]} />
      </mesh>
    </group>
  );
};

/**
 * Tole's right-hand commuter laptop tote with dangling office ID lanyard & compact umbrella
 * (strict Seated-Prop Rule v4.2: body shifted outward to x = 0.056 >= 0.048).
 */
export const CommuterBagProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0046, 8, 16]} />
      <meshStandardMaterial color="#1e293b" roughness={0.7} />
    </mesh>
    {[-0.018, 0.018].map((zOff, i) => (
      <mesh key={i} position={[0.034, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0042, 0.0042, 0.056, 6]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
    ))}
    <group position={[0.056, -0.105, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Brightened steel-blue commuter laptop bag (reads clearly against twilight!) */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.162, 0.132, 0.088]} />
        <meshStandardMaterial color="#2563eb" roughness={0.7} />
      </mesh>
      {/* Front zipper pocket flap + silver zipper trim */}
      <mesh position={[0, -0.014, 0.046]}>
        <boxGeometry args={[0.138, 0.072, 0.012]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.02, 0.053]}>
        <boxGeometry args={[0.128, 0.007, 0.004]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.5} />
      </mesh>
      {/* Office ID badge peeking on yellow lanyard */}
      <mesh position={[0.032, 0.064, 0.048]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.032, 0.046, 0.005]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.42} />
      </mesh>
      <mesh position={[0.032, 0.076, 0.051]}>
        <boxGeometry args={[0.022, 0.012, 0.003]} />
        <meshStandardMaterial color="#0284c7" roughness={0.4} />
      </mesh>
      {/* Compact folded umbrella tucked sideways under top handle */}
      <mesh position={[-0.01, 0.074, -0.008]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.016, 0.015, 0.145, 10]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.65} />
      </mesh>
    </group>
  </group>
);

/**
 * Paijo's right-hand vintage Indonesian enamel coffee mug ("Cangkir Blirik") with animated steam wisps.
 */
export const KopiKampungMugProp3D: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <group>
    <mesh position={[0, 0, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.042, 0.038, 0.092, 16]} />
      <meshStandardMaterial color="#166534" roughness={0.34} metalness={0.18} />
    </mesh>
    {/* Rolled dark enamel rim */}
    <mesh position={[0, 0.046, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.041, 0.005, 6, 16]} />
      <meshStandardMaterial color="#1f2937" roughness={0.38} />
    </mesh>
    {/* Cream vintage accent stripe */}
    <mesh position={[0, -0.006, 0]}>
      <cylinderGeometry args={[0.0415, 0.04, 0.022, 16]} />
      <meshStandardMaterial color="#fef9c3" roughness={0.4} />
    </mesh>
    {/* Side handle */}
    <mesh position={[0.046, 0.004, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <torusGeometry args={[0.026, 0.007, 6, 12, Math.PI]} />
      <meshStandardMaterial color="#166534" roughness={0.38} />
    </mesh>
    {/* Dark black kampung coffee surface */}
    <mesh position={[0, 0.039, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.038, 14]} />
      <meshPhysicalMaterial color="#1c1917" roughness={0.14} clearcoat={0.9} />
    </mesh>
    {[0, 1].map((si) => {
      const p = (frame * 0.028 + si * 0.5) % 1;
      return (
        <mesh
          key={si}
          position={[Math.sin(frame * 0.09 + si) * 0.012, 0.06 + p * 0.12, 0]}
          scale={0.65 + p * 0.75}
        >
          <sphereGeometry args={[0.012, 6, 6]} />
          <meshBasicMaterial color="#fef9c3" transparent opacity={(1 - p) * 0.42} />
        </mesh>
      );
    })}
  </group>
);

/**
 * Reusable metallic silver-charcoal city executive sedan with tinted windows, warm headlights,
 * red taillights, roof antenna, Indonesian plate ("B 124P AT"), and 4 wheels strictly flush on y = 0.
 */
export const OfficeSedanCar3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position, rotationY = 0, scale = 1 }) => {
  const plateTex = useMemo(() => getSedanPlateTexture(), []);
  const bodyMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#cbd5e1", roughness: 0.24, metalness: 0.55, clearcoat: 0.8 }), []);
  const accentMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.45, metalness: 0.35 }), []);
  const glassMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.14, metalness: 0.25 }), []);
  const tireMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#18181b", roughness: 0.92 }), []);
  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.28, metalness: 0.72 }), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Lower body chassis */}
      <mesh position={[0, 0.44, 0]} material={bodyMat} castShadow receiveShadow>
        <boxGeometry args={[1.46, 0.44, 3.04]} />
      </mesh>
      {/* Sleek front hood slope & rear trunk accent */}
      <mesh position={[0, 0.62, 1.02]} material={bodyMat} castShadow>
        <boxGeometry args={[1.38, 0.12, 0.84]} />
      </mesh>
      <mesh position={[0, 0.62, -1.08]} material={bodyMat} castShadow>
        <boxGeometry args={[1.38, 0.12, 0.72]} />
      </mesh>
      {/* Lower trim bumper skirts */}
      <mesh position={[0, 0.25, 0]} material={accentMat}>
        <boxGeometry args={[1.48, 0.1, 3.08]} />
      </mesh>
      {/* Cabin greenhouse */}
      <mesh position={[0, 0.88, -0.1]} material={bodyMat} castShadow>
        <boxGeometry args={[1.28, 0.44, 1.54]} />
      </mesh>
      {/* Roof antenna */}
      <mesh position={[0, 1.18, -0.68]} material={accentMat}>
        <cylinderGeometry args={[0.012, 0.018, 0.18, 6]} />
      </mesh>
      {/* Tinted windshield, rear & side windows */}
      <mesh position={[0, 0.88, 0.68]} rotation={[-0.22, 0, 0]} material={glassMat}>
        <boxGeometry args={[1.16, 0.34, 0.04]} />
      </mesh>
      <mesh position={[0, 0.88, -0.88]} rotation={[0.2, 0, 0]} material={glassMat}>
        <boxGeometry args={[1.16, 0.34, 0.04]} />
      </mesh>
      {[-0.65, 0.65].map((sx, idx) => (
        <mesh key={idx} position={[sx, 0.88, -0.1]} material={glassMat}>
          <boxGeometry args={[0.04, 0.3, 1.3]} />
        </mesh>
      ))}
      {/* Glowing warm headlights + chrome-slatted dark grille + amber corner blinkers + side mirrors */}
      <mesh position={[0, 0.44, 1.53]} material={accentMat}>
        <boxGeometry args={[0.68, 0.16, 0.04]} />
      </mesh>
      {[0.48, 0.44, 0.4].map((gy, idx) => (
        <mesh key={idx} position={[0, gy, 1.552]} material={rimMat}>
          <boxGeometry args={[0.6, 0.016, 0.012]} />
        </mesh>
      ))}
      {[-0.5, 0.5].map((hx, idx) => (
        <mesh key={idx} position={[hx, 0.48, 1.535]}>
          <boxGeometry args={[0.24, 0.11, 0.04]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.5} />
        </mesh>
      ))}
      {[-0.66, 0.66].map((ax, idx) => (
        <mesh key={idx} position={[ax, 0.48, 1.535]}>
          <boxGeometry args={[0.08, 0.09, 0.04]} />
          <meshStandardMaterial color="#fdba74" emissive="#f97316" emissiveIntensity={0.85} />
        </mesh>
      ))}
      {[-0.78, 0.78].map((mx, idx) => (
        <mesh key={idx} position={[mx, 0.74, 0.56]} material={accentMat}>
          <boxGeometry args={[0.14, 0.08, 0.09]} />
        </mesh>
      ))}
      {/* Red taillights */}
      {[-0.52, 0.52].map((tx, idx) => (
        <mesh key={idx} position={[tx, 0.5, -1.535]}>
          <boxGeometry args={[0.24, 0.11, 0.04]} />
          <meshStandardMaterial color="#fecaca" emissive="#ef4444" emissiveIntensity={1.2} />
        </mesh>
      ))}
      {/* Front & rear Indonesian plates ("B 124P AT") */}
      <mesh position={[0, 0.3, 1.55]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      <mesh position={[0, 0.3, -1.55]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      {/* 4 Wheels strictly flush on y = 0 (radius = 0.22, centerY = 0.22) */}
      {[
        [-0.73, 0.96],
        [0.73, 0.96],
        [-0.73, -0.96],
        [0.73, -0.96],
      ].map(([wx, wz], idx) => (
        <group key={idx} position={[wx, 0.22, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.16, 18]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
            <cylinderGeometry args={[0.13, 0.13, 0.175, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Reusable Indonesian rural pickup truck ("Pikap Kampung") with forest-green cab, open wooden
 * cargo bed loaded with 3 golden-tan harvest sacks, plate ("D 9070 GR"), and 4 wheels flush on y = 0.
 */
export const VillagePickupTruck3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position, rotationY = 0, scale = 1 }) => {
  const plateTex = useMemo(() => getPickupPlateTexture(), []);
  const cabMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#15803d", roughness: 0.3, clearcoat: 0.65 }), []);
  const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#92400e", roughness: 0.86 }), []);
  const sackMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d6a46c", roughness: 0.94 }), []);
  const chromeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.26, metalness: 0.78 }), []);
  const grilleMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.62 }), []);
  const glassMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.16, metalness: 0.22 }), []);
  const tireMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#18181b", roughness: 0.92 }), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Chassis frame */}
      <mesh position={[0, 0.34, 0]} material={chromeMat}>
        <boxGeometry args={[1.38, 0.14, 3.16]} />
      </mesh>
      {/* Front cab body */}
      <mesh position={[0, 0.72, 0.9]} material={cabMat} castShadow receiveShadow>
        <boxGeometry args={[1.46, 0.68, 1.3]} />
      </mesh>
      {/* Cab upper greenhouse + rain visor lip */}
      <mesh position={[0, 1.28, 0.78]} material={cabMat} castShadow>
        <boxGeometry args={[1.36, 0.48, 1.06]} />
      </mesh>
      <mesh position={[0, 1.5, 1.32]} material={chromeMat}>
        <boxGeometry args={[1.28, 0.045, 0.1]} />
      </mesh>
      <mesh position={[0, 1.26, 1.32]} material={glassMat}>
        <boxGeometry args={[1.18, 0.36, 0.04]} />
      </mesh>
      {[-0.69, 0.69].map((sx, idx) => (
        <mesh key={idx} position={[sx, 1.26, 0.78]} material={glassMat}>
          <boxGeometry args={[0.04, 0.32, 0.8]} />
        </mesh>
      ))}
      {/* Side wing mirrors */}
      {[-0.82, 0.82].map((mx, idx) => (
        <mesh key={idx} position={[mx, 1.18, 1.22]} material={grilleMat}>
          <boxGeometry args={[0.14, 0.18, 0.08]} />
        </mesh>
      ))}
      {/* Slatted radiator grille + chrome brow + warm headlights + amber turn signals */}
      <mesh position={[0, 0.7, 1.555]} material={grilleMat}>
        <boxGeometry args={[0.66, 0.24, 0.04]} />
      </mesh>
      {[0.77, 0.7, 0.63].map((gy, idx) => (
        <mesh key={idx} position={[0, gy, 1.578]} material={chromeMat}>
          <boxGeometry args={[0.6, 0.022, 0.015]} />
        </mesh>
      ))}
      <mesh position={[0, 0.88, 1.555]} material={chromeMat}>
        <boxGeometry args={[1.4, 0.036, 0.04]} />
      </mesh>
      {/* Chrome front bumper & warm headlights */}
      <mesh position={[0, 0.38, 1.58]} material={chromeMat} castShadow>
        <boxGeometry args={[1.5, 0.14, 0.12]} />
      </mesh>
      {[-0.5, 0.5].map((hx, idx) => (
        <mesh key={idx} position={[hx, 0.7, 1.56]}>
          <boxGeometry args={[0.24, 0.15, 0.04]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.5} />
        </mesh>
      ))}
      {[-0.66, 0.66].map((ax, idx) => (
        <mesh key={idx} position={[ax, 0.7, 1.56]}>
          <boxGeometry args={[0.08, 0.12, 0.04]} />
          <meshStandardMaterial color="#fdba74" emissive="#f97316" emissiveIntensity={0.85} />
        </mesh>
      ))}
      {/* Red taillights */}
      {[-0.52, 0.52].map((tx, idx) => (
        <mesh key={idx} position={[tx, 0.54, -1.61]}>
          <boxGeometry args={[0.22, 0.12, 0.04]} />
          <meshStandardMaterial color="#fecaca" emissive="#ef4444" emissiveIntensity={1.2} />
        </mesh>
      ))}
      {/* Open wooden cargo bed */}
      <mesh position={[0, 0.5, -0.72]} material={woodMat} castShadow receiveShadow>
        <boxGeometry args={[1.48, 0.12, 1.76]} />
      </mesh>
      {[-0.72, 0.72].map((bx, idx) => (
        <mesh key={idx} position={[bx, 0.76, -0.72]} material={woodMat} castShadow>
          <boxGeometry args={[0.06, 0.44, 1.76]} />
        </mesh>
      ))}
      <mesh position={[0, 0.76, -1.58]} material={woodMat} castShadow>
        <boxGeometry args={[1.48, 0.44, 0.06]} />
      </mesh>
      {/* 3 Harvest sacks loaded neatly in cargo bed */}
      {[
        [-0.32, 0.78, -0.45, 0.12],
        [0.32, 0.78, -0.52, -0.18],
        [0.0, 0.84, -1.06, 0.08],
      ].map(([sx, sy, sz, ry], idx) => (
        <mesh key={idx} position={[sx, sy, sz]} rotation={[0, ry, Math.PI / 2]} material={sackMat} castShadow>
          <capsuleGeometry args={[0.22, 0.38, 6, 10]} />
        </mesh>
      ))}
      {/* Indonesian plates ("D 9070 GR") */}
      <mesh position={[0, 0.38, 1.65]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      <mesh position={[0, 0.38, -1.63]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      {/* 4 Wheels strictly flush on y = 0 (radius = 0.25, centerY = 0.25) */}
      {[
        [-0.74, 0.96],
        [0.74, 0.96],
        [-0.74, -0.96],
        [0.74, -0.96],
      ].map(([wx, wz], idx) => (
        <group key={idx} position={[wx, 0.25, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.18, 18]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
            <cylinderGeometry args={[0.13, 0.13, 0.195, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Tole's right-hand coral-teal office presentation binder with colorful sticky-note tabs & pointer pen
 * (strict Seated-Prop Rule v4.2: body shifted outward to x = 0.056 >= 0.048).
 */
export const PresentationBinderProp3D: React.FC = () => (
  <group>
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.018, 0.0046, 8, 16]} />
      <meshStandardMaterial color="#1e293b" roughness={0.7} />
    </mesh>
    {[-0.018, 0.018].map((zOff, i) => (
      <mesh key={i} position={[0.034, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0042, 0.0042, 0.056, 6]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
    ))}
    <group position={[0.056, -0.105, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Teal-blue hard binder cover */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.158, 0.138, 0.078]} />
        <meshStandardMaterial color="#0284c7" roughness={0.62} />
      </mesh>
      {/* White inner slide deck edges */}
      <mesh position={[0.004, 0.0, 0.0]}>
        <boxGeometry args={[0.144, 0.124, 0.062]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.85} />
      </mesh>
      {/* Coral spine accent stripe */}
      <mesh position={[-0.075, 0, 0]}>
        <boxGeometry args={[0.014, 0.14, 0.082]} />
        <meshStandardMaterial color="#ea580c" roughness={0.55} />
      </mesh>
      {/* 3 Colorful sticky-note tabs peeking out the right side */}
      {[
        [0.036, "#facc15"],
        [0.0, "#f43f5e"],
        [-0.036, "#22c55e"],
      ].map(([ty, col], idx) => (
        <mesh key={idx} position={[0.086, ty as number, 0.012]}>
          <boxGeometry args={[0.022, 0.024, 0.016]} />
          <meshStandardMaterial color={col as string} roughness={0.7} />
        </mesh>
      ))}
      {/* Metallic laser pointer tucked on top */}
      <mesh position={[0.0, 0.078, 0.008]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.009, 0.009, 0.13, 10]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.75} />
      </mesh>
    </group>
  </group>
);

/**
 * Paijo's right-hand classic Indonesian warm sweet tea glass ("Gelas Teh Manis") with spoon & steam.
 */
export const GelasTehManisProp3D: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <group>
    {/* Clear slightly tinted outer glass */}
    <mesh position={[0, 0, 0]} castShadow>
      <cylinderGeometry args={[0.04, 0.033, 0.098, 16]} />
      <meshPhysicalMaterial color="#fef3c7" transparent opacity={0.44} roughness={0.14} clearcoat={0.9} />
    </mesh>
    {/* Rich amber sweet tea liquid inside */}
    <mesh position={[0, -0.01, 0]}>
      <cylinderGeometry args={[0.035, 0.029, 0.072, 16]} />
      <meshPhysicalMaterial color="#b45309" roughness={0.16} clearcoat={0.85} />
    </mesh>
    {/* Glass base */}
    <mesh position={[0, -0.046, 0]}>
      <cylinderGeometry args={[0.033, 0.032, 0.01, 14]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.25} />
    </mesh>
    {/* Stainless steel spoon peeking diagonally */}
    <mesh position={[0.018, 0.026, 0.006]} rotation={[0, 0, -0.26]}>
      <cylinderGeometry args={[0.0035, 0.0035, 0.11, 8]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.22} metalness={0.85} />
    </mesh>
    {/* Gentle steam wisps clear of glass rim & spoon */}
    {[0, 1].map((si) => {
      const p = (frame * 0.028 + si * 0.5) % 1;
      return (
        <mesh
          key={si}
          position={[Math.sin(frame * 0.09 + si) * 0.012, 0.088 + p * 0.12, 0]}
          scale={0.55 + p * 0.65}
        >
          <sphereGeometry args={[0.01, 6, 6]} />
          <meshBasicMaterial color="#fef9c3" transparent opacity={(1 - p) * 0.18} />
        </mesh>
      );
    })}
  </group>
);

/**
 * Reusable Indonesian moving box van ("Mobil Boks Pindahan" B 257H KP) with ANGKUT PINDAHAN
 * decals on both sides, rounded cab, roll-up rear shutter ribs, headlights/taillights,
 * side mirrors, and 4 wheels strictly flush on y = 0 (radius = 0.27, centerY = 0.27).
 */
export const MovingBoxVan3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position, rotationY = 0, scale = 1 }) => {
  const plateTex = useMemo(() => getBoxVanPlateTexture(), []);
  const decalTex = useMemo(() => getMovingVanDecalTexture(), []);
  const cabMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.34, metalness: 0.22 }),
    []
  );
  const cargoMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#fffbeb", roughness: 0.48, metalness: 0.08 }),
    []
  );
  const accentMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#ea580c", roughness: 0.44 }),
    []
  );
  const glassMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#bae6fd", roughness: 0.14, metalness: 0.4 }),
    []
  );
  const trimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.65 }),
    []
  );
  const chromeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.26, metalness: 0.78 }),
    []
  );
  const tireMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#111827", roughness: 0.9 }),
    []
  );
  const cabGeo = useMemo(() => new RoundedBoxGeometry(1.48, 1.08, 1.18, 3, 0.1), []);
  const hoodGeo = useMemo(() => new RoundedBoxGeometry(1.44, 0.56, 0.56, 3, 0.09), []);
  const boxGeo = useMemo(() => new RoundedBoxGeometry(1.58, 1.48, 2.28, 3, 0.06), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Chassis rail above wheels */}
      <mesh position={[0, 0.38, -0.02]} material={trimMat} castShadow>
        <boxGeometry args={[1.38, 0.18, 3.56]} />
      </mesh>
      {/* Front rounded cab + sloped nose hood */}
      <mesh position={[0, 0.96, 1.02]} geometry={cabGeo} material={cabMat} castShadow receiveShadow />
      <mesh position={[0, 0.7, 1.62]} geometry={hoodGeo} material={cabMat} castShadow receiveShadow />
      {/* Bold orange bumper stripe on cab */}
      <mesh position={[0, 0.58, 1.48]} material={accentMat}>
        <boxGeometry args={[1.5, 0.1, 0.88]} />
      </mesh>
      {/* Windshield & side cab windows */}
      <mesh position={[0, 1.16, 1.59]} rotation={[-0.2, 0, 0]} material={glassMat}>
        <planeGeometry args={[1.28, 0.48]} />
      </mesh>
      {[-0.75, 0.75].map((sx, idx) => (
        <mesh
          key={idx}
          position={[sx, 1.14, 1.12]}
          rotation={[0, sx > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          material={glassMat}
        >
          <planeGeometry args={[0.72, 0.42]} />
        </mesh>
      ))}
      {/* Side mirrors */}
      {[-0.84, 0.84].map((mx, idx) => (
        <group key={idx} position={[mx, 1.08, 1.48]}>
          <mesh material={trimMat}>
            <boxGeometry args={[0.14, 0.035, 0.035]} />
          </mesh>
          <mesh position={[mx > 0 ? 0.05 : -0.05, 0.04, 0]} material={trimMat} castShadow>
            <boxGeometry args={[0.04, 0.18, 0.11]} />
          </mesh>
        </group>
      ))}
      {/* Front bumper, grille, headlights & license plate */}
      <mesh position={[0, 0.36, 1.9]} material={trimMat} castShadow>
        <boxGeometry args={[1.54, 0.18, 0.14]} />
      </mesh>
      <mesh position={[0, 0.62, 1.905]} material={chromeMat}>
        <boxGeometry args={[0.78, 0.2, 0.03]} />
      </mesh>
      {[-0.54, 0.54].map((hx, idx) => (
        <mesh key={idx} position={[hx, 0.64, 1.905]}>
          <boxGeometry args={[0.26, 0.16, 0.04]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={0.9} roughness={0.18} />
        </mesh>
      ))}
      <mesh position={[0, 0.37, 1.975]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      {/* Tall Moving Cargo Box */}
      <mesh position={[0, 1.21, -0.74]} geometry={boxGeo} material={cargoMat} castShadow receiveShadow />
      {/* Orange roof fairing cap */}
      <mesh position={[0, 1.98, -0.74]} material={accentMat} castShadow>
        <boxGeometry args={[1.6, 0.08, 2.3]} />
      </mesh>
      {/* Side decals: ANGKUT PINDAHAN / MUAT MEBEL KLASTER! */}
      <mesh position={[0.795, 1.24, -0.74]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.98, 0.85]} />
        <meshStandardMaterial map={decalTex} roughness={0.5} />
      </mesh>
      <mesh position={[-0.795, 1.24, -0.74]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.98, 0.85]} />
        <meshStandardMaterial map={decalTex} roughness={0.5} />
      </mesh>
      {/* Rear cargo roll-up shutter ribs, taillights & rear plate */}
      <mesh position={[0, 1.22, -1.885]} material={chromeMat}>
        <boxGeometry args={[1.28, 1.24, 0.03]} />
      </mesh>
      {[0.78, 1.0, 1.22, 1.44, 1.66].map((ry, idx) => (
        <mesh key={idx} position={[0, ry, -1.902]} material={trimMat}>
          <boxGeometry args={[1.24, 0.02, 0.015]} />
        </mesh>
      ))}
      <mesh position={[0, 0.36, -1.89]} material={trimMat}>
        <boxGeometry args={[1.56, 0.16, 0.12]} />
      </mesh>
      {[-0.58, 0.58].map((tx, idx) => (
        <mesh key={idx} position={[tx, 0.48, -1.895]}>
          <boxGeometry args={[0.24, 0.12, 0.04]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.65} />
        </mesh>
      ))}
      <mesh position={[0, 0.36, -1.955]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.42, 0.15]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      {/* 4 Wheels strictly flush on y = 0 (radius = 0.27, centerY = 0.27) */}
      {[
        [-0.74, 1.18],
        [0.74, 1.18],
        [-0.74, -1.04],
        [0.74, -1.04],
      ].map(([wx, wz], idx) => (
        <group key={idx} position={[wx, 0.27, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.27, 0.27, 0.19, 18]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
            <cylinderGeometry args={[0.14, 0.14, 0.205, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Reusable Indonesian Village Mango Tree ("Pohon Mangga") grounded strictly on y = 0
 * with lush multi-tier canopy and 7 ripe golden-orange hanging mangoes gently swaying.
 */
export const VillageMangoTree3D: React.FC<{
  position: [number, number, number];
  frame?: number;
  scale?: number;
}> = ({ position, frame = 0, scale = 1 }) => {
  const sway = Math.sin(frame * 0.045) * 0.018;
  const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5c3217", roughness: 0.92 }), []);
  const mangoMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.38, metalness: 0.04 }),
    []
  );
  const mangoGreenMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#84cc16", roughness: 0.42 }),
    []
  );

  const mangoes: Array<[number, number, number, boolean]> = [
    [-0.58, 1.78, 0.48, true],
    [-0.18, 1.66, 0.72, false],
    [0.24, 1.72, 0.68, true],
    [0.62, 1.84, 0.42, true],
    [-0.42, 2.02, 0.62, false],
    [0.08, 2.12, 0.78, true],
    [0.46, 1.98, 0.56, true],
    [0.72, 1.62, 0.56, true],
    [0.42, 1.52, 0.78, true],
    [-0.08, 1.55, 0.82, true],
  ];

  return (
    <group position={position} scale={scale}>
      {/* Grounded root flare & main trunk flush on y = 0 */}
      <mesh position={[0, 0.09, 0]} material={trunkMat} receiveShadow castShadow>
        <cylinderGeometry args={[0.16, 0.28, 0.18, 10]} />
      </mesh>
      <mesh position={[0.02, 0.95, 0]} rotation={[0, 0, -0.05]} material={trunkMat} castShadow>
        <cylinderGeometry args={[0.11, 0.18, 1.74, 10]} />
      </mesh>
      {/* Spreading branches */}
      <mesh position={[-0.36, 1.72, 0.1]} rotation={[0.12, 0, 0.62]} material={trunkMat} castShadow>
        <cylinderGeometry args={[0.05, 0.085, 0.85, 8]} />
      </mesh>
      <mesh position={[0.38, 1.7, -0.06]} rotation={[-0.08, 0, -0.58]} material={trunkMat} castShadow>
        <cylinderGeometry args={[0.05, 0.085, 0.82, 8]} />
      </mesh>

      {/* Canopy + hanging mangoes gently swaying */}
      <group rotation={[0, 0, sway]}>
        <mesh position={[0, 2.28, 0]} scale={[1.28, 0.88, 1.15]} castShadow>
          <sphereGeometry args={[0.92, 14, 12]} />
          <meshStandardMaterial color="#166534" roughness={0.86} />
        </mesh>
        <mesh position={[0.58, 2.02, 0.2]} scale={[0.92, 0.74, 0.88]} castShadow>
          <sphereGeometry args={[0.64, 12, 10]} />
          <meshStandardMaterial color="#15803d" roughness={0.88} />
        </mesh>
        <mesh position={[-0.56, 2.08, -0.14]} scale={[0.9, 0.76, 0.88]} castShadow>
          <sphereGeometry args={[0.62, 12, 10]} />
          <meshStandardMaterial color="#3f6212" roughness={0.88} />
        </mesh>
        <mesh position={[0.04, 2.66, 0.24]} scale={[0.88, 0.66, 0.84]} castShadow>
          <sphereGeometry args={[0.6, 12, 10]} />
          <meshStandardMaterial color="#22c55e" roughness={0.86} />
        </mesh>
        {mangoes.map(([mx, my, mz, ripe], idx) => (
          <group key={idx} position={[mx, my, mz]}>
            <mesh position={[0, 0.09, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.14, 6]} />
              <meshStandardMaterial color="#3f6212" roughness={0.8} />
            </mesh>
            <mesh scale={[0.82, 1.16, 0.78]} rotation={[0.14, idx * 0.6, 0.18]} material={ripe ? mangoMat : mangoGreenMat} castShadow>
              <sphereGeometry args={[0.072, 10, 8]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

/**
 * Tole's right-hand navy-orange property developer brochure tote bag with colorful house flyers
 * (strict Seated-Prop Rule v4.2: body shifted outward to x = 0.056 >= 0.048).
 */
export const PropertyBrochureBagProp3D: React.FC = () => (
  <group>
    {/* Dark grip handle loop seated around palm */}
    <mesh position={[0.012, -0.01, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
      <torusGeometry args={[0.019, 0.0046, 8, 16]} />
      <meshStandardMaterial color="#0f172a" roughness={0.7} />
    </mesh>
    {[-0.02, 0.02].map((zOff, i) => (
      <mesh key={i} position={[0.034, -0.031, zOff]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <cylinderGeometry args={[0.0042, 0.0042, 0.056, 6]} />
        <meshStandardMaterial color="#ea580c" roughness={0.62} />
      </mesh>
    ))}
    {/* Tote bag body shifted strictly outward to x = 0.056 */}
    <group position={[0.056, -0.105, 0.008]} rotation={[0.04, 0.14, -0.05]}>
      {/* Navy glossy tote bag */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.145, 0.072]} />
        <meshStandardMaterial color="#0c4a6e" roughness={0.55} />
      </mesh>
      {/* Orange promo band */}
      <mesh position={[0, -0.015, 0]}>
        <boxGeometry args={[0.164, 0.044, 0.076]} />
        <meshStandardMaterial color="#ea580c" roughness={0.5} />
      </mesh>
      {/* Cream-white glossy KPR brochures peeking cleanly out the top */}
      <mesh position={[-0.028, 0.095, -0.006]} rotation={[0, 0, 0.12]} castShadow>
        <boxGeometry args={[0.068, 0.092, 0.012]} />
        <meshStandardMaterial color="#fef9c3" roughness={0.6} />
      </mesh>
      <mesh position={[0.028, 0.088, 0.01]} rotation={[0, 0, -0.14]} castShadow>
        <boxGeometry args={[0.068, 0.084, 0.012]} />
        <meshStandardMaterial color="#bae6fd" roughness={0.6} />
      </mesh>
      {/* Tiny terracotta gable roof emblem on front brochure */}
      <mesh position={[0.028, 0.102, 0.02]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.028, 0.028, 0.008]} />
        <meshStandardMaterial color="#dc2626" roughness={0.55} />
      </mesh>
    </group>
  </group>
);

/**
 * Paijo's right-hand woven rattan basket overflowing with ripe kampung mangoes & green leaves.
 */
export const FreshMangoBasketProp3D: React.FC = () => {
  const rattanMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b47c3e", roughness: 0.86 }), []);
  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8b5a2b", roughness: 0.8 }), []);
  const mangoMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.34 }), []);
  const leafMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#15803d", roughness: 0.72 }), []);

  return (
    <group position={[0.015, -0.032, 0.02]}>
      {/* Woven basket arch handle */}
      <mesh position={[0, 0.068, 0]} rotation={[0, Math.PI / 2, 0]} material={rimMat} castShadow>
        <torusGeometry args={[0.062, 0.007, 8, 16, Math.PI]} />
      </mesh>
      {/* Basket flared body */}
      <mesh position={[0, -0.012, 0]} material={rattanMat} castShadow receiveShadow>
        <cylinderGeometry args={[0.072, 0.052, 0.092, 14]} />
      </mesh>
      {/* Rim braid */}
      <mesh position={[0, 0.034, 0]} rotation={[Math.PI / 2, 0, 0]} material={rimMat}>
        <torusGeometry args={[0.072, 0.008, 8, 16]} />
      </mesh>
      {/* 5 ripe golden-orange mangoes heaped inside */}
      {[
        [-0.028, 0.038, 0.014, 0.25],
        [0.026, 0.04, 0.016, -0.22],
        [-0.008, 0.036, -0.028, 0.12],
        [0.024, 0.044, -0.022, -0.18],
        [0.0, 0.056, 0.002, 0.35],
      ].map(([mx, my, mz, rz], idx) => (
        <mesh
          key={idx}
          position={[mx, my, mz]}
          rotation={[0.2, idx * 0.7, rz]}
          scale={[0.85, 1.12, 0.8]}
          material={mangoMat}
          castShadow
        >
          <sphereGeometry args={[0.026, 10, 8]} />
        </mesh>
      ))}
      {/* Fresh green mango leaves peeking out */}
      {[-0.044, 0.042].map((lx, idx) => (
        <mesh
          key={idx}
          position={[lx, 0.048, 0.018]}
          rotation={[0.3, idx === 0 ? -0.5 : 0.5, idx === 0 ? 0.6 : -0.6]}
          scale={[1.4, 0.22, 0.65]}
          material={leafMat}
        >
          <sphereGeometry args={[0.022, 8, 6]} />
        </mesh>
      ))}
    </group>
  );
};




