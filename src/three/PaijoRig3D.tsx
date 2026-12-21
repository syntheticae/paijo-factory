import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  HEAD_LANDMARKS,
  PixarBrow3D,
  PixarEye3D,
  PixarFootSandal3D,
  PixarHand3D,
  type PixarHandPose,
  PixarMouth3D,
  createHairLockGeometry,
  createSculptedEarGeometry,
  createSculptedHeadGeometry,
  createTaperedLimbGeometry,
  makeClothMaterial,
  makeSkinMaterial,
} from "./characterSculpt";
import {
  getPaijoLinenShirtTexture,
  getPaijoRattanTexture,
  getPaijoSarungTexture,
  getPeciVelvetTexture,
  getPixarSkinTexture,
  getSkinMicroBumpTexture,
} from "./characterTextures";
import { PixarFishingRodProp3D } from "./PixarWorldProps3D";

export type ArmPose3D = {
  shoulderX?: number;
  shoulderY?: number;
  shoulderZ?: number;
  elbowX?: number;
  elbowY?: number;
  elbowZ?: number;
};

export type PaijoExpression3D =
  | "calm"
  | "smug"
  | "sideeye"
  | "suspicious"
  | "laugh"
  | "shocked"
  | "thinking";

export type PaijoHandPose3D = PixarHandPose;

export type PaijoRig3DProps = {
  frame: number;
  position?: [number, number, number];
  rotationY?: number;
  expression?: PaijoExpression3D;
  mouthOpen?: number;
  mouthO?: number;
  mouthWide?: number;
  eyeLookX?: number;
  eyeLookY?: number;
  headYaw?: number;
  headPitch?: number;
  headRoll?: number;
  torsoLean?: number;
  walkPhase?: number;
  sitProgress?: number;
  leftArm?: ArmPose3D;
  rightArm?: ArmPose3D;
  leftHandPose?: PaijoHandPose3D;
  rightHandPose?: PaijoHandPose3D;
  holdingEsTeh?: boolean;
  esTehShake?: number;
  holdingFishingRod?: boolean;
  /** Special Episode 64 gimmick: sculpted 3D metallic parody Doctor Doom mask worn under Paijo's black peci. */
  wearingDoomMask?: boolean;
};

const PAIJO_SKIN_HEX = "#efb892";
const HEAD_SCALE = 0.172; // ~1.38m standing height, ~1:4.15 Pixar head-to-body ratio

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Authentic Indonesian warung iced tea glass ("Es Teh Manis") with ice cubes & bent straw. */
export const EsTehProp3D: React.FC<{ shake?: number; frame?: number }> = ({
  shake = 0,
  frame = 0,
}) => {
  const jx = shake > 0 ? Math.sin(frame * 1.8) * shake * 0.007 : 0;
  const jz = shake > 0 ? Math.cos(frame * 2.1) * shake * 0.005 : 0;
  const iceBob = Math.sin(frame * 0.22) * (0.0015 + shake * 0.004);

  const strawGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.006, -0.056, -0.004),
      new THREE.Vector3(0.011, 0.048, 0.003),
      new THREE.Vector3(0.018, 0.095, 0.006),
      new THREE.Vector3(0.044, 0.118, 0.012),
    ]);
    return new THREE.TubeGeometry(curve, 18, 0.0042, 8, false);
  }, []);

  return (
    <group position={[jx, 0, jz]}>
      {/* Thick glass base + faceted warung glass wall */}
      <mesh position={[0, -0.064, 0]} castShadow>
        <cylinderGeometry args={[0.036, 0.034, 0.014, 18]} />
        <meshPhysicalMaterial
          color="#eef5f9"
          transparent
          opacity={0.55}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[0.044, 0.035, 0.144, 18]} />
        <meshPhysicalMaterial
          color="#edf4f8"
          transparent
          opacity={0.34}
          roughness={0.12}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>
      {/* Subtle glass lip rim */}
      <mesh position={[0, 0.072, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.0435, 0.0022, 8, 24]} />
        <meshPhysicalMaterial color="#f8fafc" transparent opacity={0.62} roughness={0.1} />
      </mesh>
      {/* Rich sweet amber-brown Indonesian iced tea */}
      <mesh position={[0, -0.012, 0]}>
        <cylinderGeometry args={[0.0395, 0.032, 0.106, 18]} />
        <meshPhysicalMaterial
          color="#9e4309"
          roughness={0.18}
          clearcoat={0.7}
          clearcoatRoughness={0.14}
        />
      </mesh>
      {/* Tea surface highlight meniscus */}
      <mesh position={[0, 0.0415, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.0392, 18]} />
        <meshPhysicalMaterial color="#c45c14" roughness={0.12} clearcoat={0.9} />
      </mesh>
      {/* Floating translucent ice cubes */}
      <mesh
        position={[-0.012, 0.028 + iceBob, 0.009]}
        rotation={[0.32, 0.55, 0.22]}
      >
        <boxGeometry args={[0.023, 0.022, 0.023]} />
        <meshPhysicalMaterial
          color="#f4f9fc"
          transparent
          opacity={0.78}
          roughness={0.12}
          clearcoat={0.9}
        />
      </mesh>
      <mesh
        position={[0.014, 0.024 - iceBob * 0.7, -0.010]}
        rotation={[-0.38, 0.25, 0.36]}
      >
        <boxGeometry args={[0.021, 0.021, 0.021]} />
        <meshPhysicalMaterial
          color="#f4f9fc"
          transparent
          opacity={0.76}
          roughness={0.12}
          clearcoat={0.9}
        />
      </mesh>
      <mesh
        position={[0.002, 0.004 + iceBob * 0.4, 0.013]}
        rotation={[0.45, -0.4, 0.18]}
      >
        <boxGeometry args={[0.018, 0.018, 0.018]} />
        <meshPhysicalMaterial
          color="#eef6fa"
          transparent
          opacity={0.72}
          roughness={0.14}
          clearcoat={0.8}
        />
      </mesh>
      {/* Classic bent warung plastic straw */}
      <mesh geometry={strawGeo} castShadow>
        <meshStandardMaterial color="#f5f3ee" roughness={0.36} />
      </mesh>
    </group>
  );
};

type ExpressionPreset = {
  upperLid: number;
  lowerLid: number;
  happySquint: number;
  browL: { tilt: number; lift: number; arch: number };
  browR: { tilt: number; lift: number; arch: number };
  smile: number;
  smirk: number;
  frown: number;
  minOpen: number;
  minO: number;
  minWide: number;
  showTeeth: boolean;
};

const EXPRESSION_PRESETS: Record<PaijoExpression3D, ExpressionPreset> = {
  calm: {
    upperLid: 0.22,
    lowerLid: 0.08,
    happySquint: 0,
    browL: { tilt: 0.03, lift: 0.0, arch: 0.007 },
    browR: { tilt: 0.03, lift: 0.0, arch: 0.007 },
    smile: 0.36,
    smirk: 0.06,
    frown: 0,
    minOpen: 0,
    minO: 0,
    minWide: 0,
    showTeeth: false,
  },
  smug: {
    upperLid: 0.43,
    lowerLid: 0.16,
    happySquint: 0,
    browL: { tilt: 0.11, lift: -0.001, arch: 0.006 },
    browR: { tilt: -0.03, lift: 0.004, arch: 0.011 },
    smile: 0.56,
    smirk: 0.52,
    frown: 0,
    minOpen: 0.05,
    minO: 0,
    minWide: 0.12,
    showTeeth: true,
  },
  sideeye: {
    upperLid: 0.48,
    lowerLid: 0.15,
    happySquint: 0,
    browL: { tilt: 0.15, lift: -0.002, arch: 0.004 },
    browR: { tilt: -0.02, lift: 0.004, arch: 0.009 },
    smile: 0.0,
    smirk: -0.22,
    frown: 0.26,
    minOpen: 0,
    minO: 0,
    minWide: 0,
    showTeeth: false,
  },
  suspicious: {
    upperLid: 0.52,
    lowerLid: 0.20,
    happySquint: 0,
    browL: { tilt: 0.19, lift: -0.003, arch: 0.003 },
    browR: { tilt: 0.15, lift: -0.002, arch: 0.004 },
    smile: 0.0,
    smirk: 0.0,
    frown: 0.36,
    minOpen: 0,
    minO: 0,
    minWide: 0,
    showTeeth: false,
  },
  laugh: {
    upperLid: 0.94,
    lowerLid: 0.85,
    happySquint: 1.0,
    browL: { tilt: -0.06, lift: 0.007, arch: 0.013 },
    browR: { tilt: -0.06, lift: 0.007, arch: 0.013 },
    smile: 0.92,
    smirk: 0.0,
    frown: 0,
    minOpen: 0.78,
    minO: 0,
    minWide: 0.58,
    showTeeth: true,
  },
  shocked: {
    upperLid: 0.02,
    lowerLid: 0.0,
    happySquint: 0,
    browL: { tilt: -0.14, lift: 0.010, arch: 0.015 },
    browR: { tilt: -0.14, lift: 0.010, arch: 0.015 },
    smile: 0.0,
    smirk: 0.0,
    frown: 0.24,
    minOpen: 0.62,
    minO: 0.58,
    minWide: 0,
    showTeeth: true,
  },
  thinking: {
    upperLid: 0.18,
    lowerLid: 0.10,
    happySquint: 0,
    browL: { tilt: -0.14, lift: 0.006, arch: 0.011 },
    browR: { tilt: 0.12, lift: -0.001, arch: 0.005 },
    smile: 0.0,
    smirk: 0.18,
    frown: 0.16,
    minOpen: 0,
    minO: 0.24,
    minWide: 0,
    showTeeth: false,
  },
};

/**
 * Creates a smooth, twist-free, outward-facing flat woven crossbody strap along a 3D CatmullRomCurve3.
 * Uses smoothly guided parallel-transport normals so the ribbon hugs chest -> shoulder -> back with zero
 * pinching, zero back-face culling, and solid closed end caps anchored cleanly into the bag rim rings.
 */
function createBodyHuggingStrapGeometry(
  pts: [number, number, number][],
  halfWidth: number,
  halfThick: number,
  steps = 60
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(
    pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    "catmullrom",
    0.5
  );
  const segs = 12;
  const ringStride = segs + 1;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  let prevOut = new THREE.Vector3(-0.92, 0.05, 0.38).normalize();

  for (let k = 0; k <= steps; k++) {
    const t = k / steps;
    const c = curve.getPoint(t);
    const tang = curve.getTangent(t).normalize();

    // Smoothly steer outward ribbon normal from radial torso axis to +Y over shoulder crest
    const shoulderBlend = smoothstep(0.275, 0.342, c.y);
    const radial = new THREE.Vector3(c.x, 0, c.z);
    if (radial.lengthSq() < 1e-5) radial.set(0, 0, 1);
    radial.normalize();
    const desiredOut = radial
      .clone()
      .lerp(new THREE.Vector3(0.24, 0.97, 0.0).normalize(), shoulderBlend)
      .normalize();

    // Transport previous normal & blend smoothly toward desiredOut (prevents any 180-deg Möbius flip!)
    const out = prevOut.clone().addScaledVector(tang, -prevOut.dot(tang));
    if (out.lengthSq() < 1e-6) {
      out.copy(desiredOut).addScaledVector(tang, -desiredOut.dot(tang));
    }
    out.normalize();
    const projDesired = desiredOut.clone().addScaledVector(tang, -desiredOut.dot(tang));
    if (projDesired.lengthSq() > 1e-5) {
      projDesired.normalize();
      if (projDesired.dot(out) > -0.25) {
        out.lerp(projDesired, 0.45).normalize();
      }
    }
    prevOut = out.clone();
    const side = new THREE.Vector3().crossVectors(tang, out).normalize();

    for (let j = 0; j <= segs; j++) {
      const u = j / segs;
      const phi = u * Math.PI * 2;
      const cs = Math.cos(phi);
      const sn = Math.sin(phi);
      const wOff = side
        .clone()
        .multiplyScalar(Math.sign(cs) * Math.pow(Math.abs(cs), 0.72) * halfWidth);
      const tOff = out
        .clone()
        .multiplyScalar(Math.sign(sn) * Math.pow(Math.abs(sn), 0.72) * halfThick);
      const v = c.clone().add(wOff).add(tOff);
      positions.push(v.x, v.y, v.z);
      uvs.push(u * 1.4, t * 8.5);
    }
  }

  // Outward-facing winding: d_t (tang) x d_phi (out at phi=0) = +side (strictly outward!)
  for (let k = 0; k < steps; k++) {
    const r0 = k * ringStride;
    const r1 = (k + 1) * ringStride;
    for (let j = 0; j < segs; j++) {
      indices.push(r0 + j, r1 + j, r0 + j + 1);
      indices.push(r0 + j + 1, r1 + j, r1 + j + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Sculpted Indonesian velvet peci (songkok) with sleeker tapered crown matching paijo.png. */
function createPaijoPeciGeometry(): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector2(0.160, 0.000),
    new THREE.Vector2(0.165, 0.008), // subtle lower velvet rim lip
    new THREE.Vector2(0.162, 0.024),
    new THREE.Vector2(0.152, 0.068),
    new THREE.Vector2(0.137, 0.114),
    new THREE.Vector2(0.122, 0.136), // sleeker tapered upper songkok silhouette
    new THREE.Vector2(0.104, 0.146),
    new THREE.Vector2(0.058, 0.150),
    new THREE.Vector2(0.001, 0.151),
  ];
  const geo = new THREE.LatheGeometry(pts, 44);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    x *= 0.98;
    z *= 1.06;
    const topZone = smoothstep(0.122, 0.151, y);
    const centerFrac = Math.exp(-Math.pow(x / 0.068, 2));
    y -= topZone * centerFrac * 0.004;
    y += topZone * Math.exp(-Math.pow(z / 0.125, 2)) * 0.0045;
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Stocky linen torso shirt with cozy belly fullness, waist tuck overhang & soft cloth folds. */
function createPaijoTorsoShirtGeometry(): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector2(0.001, -0.022),
    new THREE.Vector2(0.160, -0.018), // tucked neatly inside sarung waist
    new THREE.Vector2(0.190, 0.012), // soft shirt blouse roll just above sash
    new THREE.Vector2(0.200, 0.068), // slight belly fullness
    new THREE.Vector2(0.194, 0.145),
    new THREE.Vector2(0.184, 0.228),
    new THREE.Vector2(0.174, 0.274), // relaxed organic sloping shoulder curve
    new THREE.Vector2(0.154, 0.304),
    new THREE.Vector2(0.122, 0.326),
    new THREE.Vector2(0.078, 0.346), // clean neckline base under collar
    new THREE.Vector2(0.056, 0.348),
    new THREE.Vector2(0.001, 0.345),
  ];
  const geo = new THREE.LatheGeometry(pts, 40);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    x *= 1.04;
    z *= 0.86;
    // Remember mesh will be rotated Math.PI around Y so local -Z becomes world +Z front!
    const isFront = z < 0 ? Math.min(1, -z / 0.16) : 0;
    const bellyZone = Math.exp(-Math.pow((y - 0.085) / 0.085, 2));
    z -= isFront * bellyZone * 0.014; // warm rounded Pixar belly forward (+world Z)
    // Gentle waist tuck fabric folds near lower shirt hem
    const hemZone = smoothstep(0.16, 0.02, y) * smoothstep(-0.02, 0.015, y);
    const phi = Math.atan2(x, z);
    const ripple = (Math.sin(phi * 7 + 0.5) * 0.55 + Math.cos(phi * 11) * 0.45) * 0.0042 * hemZone;
    const rad = Math.hypot(x, z);
    if (rad > 0.01) {
      x += (x / rad) * ripple;
      z += (z / rad) * ripple;
    }
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Sculpted 3D wrap-around collar band + pointed front lapels + curved chest pocket. */
function createPaijoCollarGeometries() {
  // Back & side wrap-around collar band hugging neck seamlessly (open at front V-notch)
  const collarBandPts: [number, number, number][] = [];
  const collarBandRads: number[] = [];
  const bandN = 15;
  for (let i = 0; i < bandN; i++) {
    const u = i / (bandN - 1); // 0 = front-left V edge -> back -> 1 = front-right V edge
    const ang = -Math.PI * 0.86 + u * Math.PI * 1.72; // 0 = -Z back, +/-PI = +Z front
    const rx = 0.088;
    const rz = 0.080;
    const x = Math.sin(ang) * rx;
    const z = -Math.cos(ang) * rz;
    // Slightly higher at back nape, sloping cleanly down toward open front V-neck
    const y = 0.352 + Math.cos(ang) * 0.013;
    collarBandPts.push([x, y, z]);
    collarBandRads.push(0.015 + Math.max(0, Math.cos(ang)) * 0.004);
  }
  const collarBand = createHairLockGeometry(collarBandPts, collarBandRads, 0.56);

  // Left & right folded collar lapels laying cleanly over upper chest (zero neck gap!)
  const makeLapel = (side: -1 | 1): THREE.BufferGeometry => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(side * 0.036, 0.008, side * 0.068, -0.018);
    shape.quadraticCurveTo(side * 0.056, -0.048, side * 0.032, -0.054);
    shape.quadraticCurveTo(side * 0.012, -0.038, 0, -0.014);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.009,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 2,
      curveSegments: 12,
    });
    // Curve lapel smoothly forward over sloping clavicle/upper chest (zero chest clipping!)
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      const dist = Math.abs(px);
      const bendZ = -dist * dist * 2.2 - py * 1.18;
      pos.setXYZ(i, px, py, pz + bendZ);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  };

  // Curved stitched left chest pocket (+X = viewer's right) conforming to upper chest ellipsoid
  const pocket = new THREE.PlaneGeometry(0.078, 0.084, 10, 10);
  const pPos = pocket.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pPos.count; i++) {
    const lx = pPos.getX(i);
    const ly = pPos.getY(i);
    // Project cleanly onto front-left chest surface (+0.0065 proud)
    const wx = 0.104 + lx * 0.92;
    const wy = 0.208 + ly;
    const rx = 0.196;
    const rz = 0.168;
    const ratio = clamp((wx * wx) / (rx * rx), 0, 0.85);
    const wz = Math.sqrt(1 - ratio) * rz + 0.007 - Math.abs(ly) * 0.025;
    pPos.setXYZ(i, wx, wy, wz);
  }
  pPos.needsUpdate = true;
  pocket.computeVertexNormals();

  // Center front button placket strip hugging chest front curvature
  const placket = new THREE.PlaneGeometry(0.030, 0.275, 4, 16);
  const plPos = placket.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < plPos.count; i++) {
    const lx = plPos.getX(i);
    const ly = plPos.getY(i);
    const wy = 0.148 + ly;
    const belly = Math.exp(-Math.pow((wy - 0.085) / 0.085, 2)) * 0.014;
    const rAtY =
      wy > 0.228
        ? 0.184 - ((wy - 0.228) / 0.092) * 0.035
        : wy > 0.068
        ? 0.200 - ((wy - 0.068) / 0.160) * 0.016
        : 0.190 + ((wy - 0.012) / 0.056) * 0.010;
    const wz = rAtY * 0.86 + belly + 0.0055 - lx * lx * 4.5;
    plPos.setXYZ(i, lx, wy, wz);
  }
  plPos.needsUpdate = true;
  placket.computeVertexNormals();

  return {
    collarBand,
    lapelLeft: makeLapel(-1),
    lapelRight: makeLapel(1),
    pocket,
    placket,
  };
}

/**
 * Draped Indonesian plaid sarung (standing skirt with soft folds + sculpted front overlap pleat
 * "lipatan sarung" + seated thigh lap & front waterfall drape + contoured terracotta waist sash & bow tails).
 */
function createPaijoSarungGeometries() {
  // 1. Standing draped sarung cylinder with subtle A-line flare & organic vertical cloth folds
  const skirtPts: THREE.Vector2[] = [];
  const vSteps = 12;
  for (let i = 0; i <= vSteps; i++) {
    const f = i / vSteps; // 0 = hem (y=0), 1 = waist (y=0.395)
    const y = f * 0.395;
    const r = 0.232 - f * 0.036 + Math.sin(f * Math.PI) * 0.006;
    skirtPts.push(new THREE.Vector2(r, y));
  }
  const skirt = new THREE.LatheGeometry(skirtPts, 44);
  const sPos = skirt.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < sPos.count; i++) {
    let x = sPos.getX(i);
    const y = sPos.getY(i);
    let z = sPos.getZ(i);
    x *= 1.04;
    z *= 0.89;
    const hemWeight = 1.0 - smoothstep(0.05, 0.36, y);
    const phi = Math.atan2(x, z);
    const fold =
      (Math.sin(phi * 6 + 0.8) * 0.55 + Math.cos(phi * 10 - 0.4) * 0.45) *
      0.0065 *
      hemWeight;
    const rad = Math.hypot(x, z);
    if (rad > 0.01) {
      x += (x / rad) * fold;
      z += (z / rad) * fold;
    }
    sPos.setXYZ(i, x, y, z);
  }
  sPos.needsUpdate = true;
  skirt.computeVertexNormals();

  // 2. Signature sculpted front overlap pleat ("lipatan sarung" running from waist to hem with crisp shadow crease!)
  const pleat = new THREE.PlaneGeometry(0.126, 0.398, 14, 18);
  const plPos = pleat.attributes.position as THREE.BufferAttribute;
  const plUv = pleat.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < plPos.count; i++) {
    const lx = plPos.getX(i); // -0.063 .. +0.063
    const ly = plPos.getY(i); // -0.199 .. +0.199
    const f = (ly + 0.199) / 0.398; // 0 = bottom hem, 1 = waist
    // Crisp angled overlap running slightly rightward down from the terracotta knot (matches paijo.png!)
    const centerShift = 0.032 + (1 - f) * 0.026;
    const widthScale = 0.72 + (1 - f) * 0.44;
    const wx = centerShift + lx * widthScale;
    const rBase = 0.232 - f * 0.036 + Math.sin(f * Math.PI) * 0.006;
    const rx = rBase * 1.04;
    const rz = rBase * 0.89;
    const normX = clamp(wx / rx, -0.88, 0.88);
    const uEdge = (lx + 0.063) / 0.126; // 0 = tucked left edge, 1 = bold overlapping right edge
    // Proud folded cloth shelf (+16mm) with crisp tucked hem edge casting real vertical fold shadow!
    const lift =
      uEdge < 0.12
        ? 0.003 + (uEdge / 0.12) * 0.010
        : uEdge > 0.88
        ? 0.017 - ((uEdge - 0.88) / 0.12) * 0.011
        : 0.013 + uEdge * 0.005;
    const wz = Math.sqrt(1 - normX * normX) * rz + lift;
    plPos.setXYZ(i, wx, f * 0.398, wz);
    // Offset plaid UV phase horizontally so folded layer visibly shifts pattern across the fold seam!
    plUv.setXY(i, plUv.getX(i) * 0.38 + 0.23, plUv.getY(i) * 1.0);
  }
  plPos.needsUpdate = true;
  plUv.needsUpdate = true;
  pleat.computeVertexNormals();

  // Crisp subtle vertical shadow crease line hugging flush right along the overlapping right pleat edge
  const creasePts: [number, number, number][] = [];
  const creaseRads: number[] = [];
  for (let i = 0; i <= 5; i++) {
    const f = 1 - i / 5; // waist -> hem
    const centerShift = 0.032 + (1 - f) * 0.026;
    const widthScale = 0.72 + (1 - f) * 0.44;
    const wx = centerShift + 0.061 * widthScale;
    const rBase = 0.232 - f * 0.036 + Math.sin(f * Math.PI) * 0.006;
    const rx = rBase * 1.04;
    const rz = rBase * 0.89;
    const normX = clamp(wx / rx, -0.88, 0.88);
    const wz = Math.sqrt(1 - normX * normX) * rz + 0.0055;
    creasePts.push([wx + 0.003, f * 0.394, wz]);
    creaseRads.push(0.0045);
  }
  const pleatCrease = createHairLockGeometry(creasePts, creaseRads, 0.45);

  // 3. Sculpted seated sarung lap & front waterfall drape over thighs & lincak edge
  const lapCurvePts: THREE.Vector3[] = [];
  const lapProfile = [
    [0.02, -0.04], // back of hips on bench
    [0.03, 0.06], // upper thighs
    [0.02, 0.18], // knees
    [-0.01, 0.255], // front knee bend
    [-0.12, 0.275], // draping down front edge of lincak
    [-0.245, 0.268], // draped front sarung hem cleanly above trouser cuffs
  ];
  for (const [py, pz] of lapProfile) {
    lapCurvePts.push(new THREE.Vector3(0, py, pz));
  }
  const lapCurve = new THREE.CatmullRomCurve3(lapCurvePts);
  const lapSteps = 22;
  const lapArcSegs = 24;
  const lapPositions: number[] = [];
  const lapUvs: number[] = [];
  const lapIndices: number[] = [];

  for (let k = 0; k <= lapSteps; k++) {
    const t = k / lapSteps;
    const c = lapCurve.getPoint(t);
    const tang = lapCurve.getTangent(t).normalize();
    // Normal pointing upward over lap and forward (+Z) along front waterfall
    const upN = new THREE.Vector3(0, tang.z, -tang.y).normalize();
    if (upN.y + upN.z < 0) upN.negate();
    const halfW = 0.215 + Math.sin(t * Math.PI) * 0.025;
    const depth = t < 0.55 ? 0.085 : 0.085 * (1 - (t - 0.55) * 0.55);

    for (let j = 0; j <= lapArcSegs; j++) {
      const u = j / lapArcSegs; // 0 = left side (-X), 0.5 = top/front center, 1 = right side (+X)
      const ang = (u - 0.5) * Math.PI * 1.18;
      const x = Math.sin(ang) * halfW;
      const archLift = Math.cos(ang) * depth;
      // Subtle soft central lap drape valley between thighs
      const thighDip =
        t > 0.12 && t < 0.65 ? Math.exp(-Math.pow((u - 0.5) / 0.16, 2)) * -0.011 : 0;
      const v = c.clone().addScaledVector(upN, archLift + thighDip);
      v.x = x;
      // Clamp underside strictly above seated plane (y_local >= -0.082 -> world y >= 0.448m above lincak!)
      if (t < 0.52) {
        v.y = Math.max(v.y, -0.078);
      }
      lapPositions.push(v.x, v.y, v.z);
      lapUvs.push(u * 1.35, t * 1.25);
    }
  }
  const lStride = lapArcSegs + 1;
  for (let k = 0; k < lapSteps; k++) {
    const r0 = k * lStride;
    const r1 = (k + 1) * lStride;
    for (let j = 0; j < lapArcSegs; j++) {
      lapIndices.push(r0 + j, r1 + j, r0 + j + 1);
      lapIndices.push(r0 + j + 1, r1 + j, r1 + j + 1);
    }
  }
  const seatedLap = new THREE.BufferGeometry();
  seatedLap.setAttribute("position", new THREE.Float32BufferAttribute(lapPositions, 3));
  seatedLap.setAttribute("uv", new THREE.Float32BufferAttribute(lapUvs, 2));
  seatedLap.setIndex(lapIndices);
  seatedLap.computeVertexNormals();

  // 4. Flat snug terracotta-red cloth waist sash band (replaces puffy lifebuoy torus! matches paijo.png inset 4)
  const beltSteps = 44;
  const beltSegs = 12;
  const bStride = beltSegs + 1;
  const bPos: number[] = [];
  const bUvs: number[] = [];
  const bIdx: number[] = [];
  const beltHalfH = 0.021;
  const beltHalfT = 0.0082;
  for (let k = 0; k <= beltSteps; k++) {
    const uBelt = k / beltSteps;
    const phi = uBelt * Math.PI * 2;
    const rX = 0.205;
    const rZ = 0.177;
    const cx = Math.sin(phi) * rX;
    const cz = Math.cos(phi) * rZ;
    const cy = Math.sin(phi * 3) * 0.0025;
    const outX = Math.sin(phi);
    const outZ = Math.cos(phi);
    for (let j = 0; j <= beltSegs; j++) {
      const vAng = (j / beltSegs) * Math.PI * 2;
      const cs = Math.cos(vAng);
      const sn = Math.sin(vAng);
      // Flat rounded-ribbon vertical cloth band hugging waist snugly
      const radOff = Math.sign(cs) * Math.pow(Math.abs(cs), 0.72) * beltHalfT;
      const yOff = Math.sign(sn) * Math.pow(Math.abs(sn), 0.72) * beltHalfH;
      bPos.push(cx + outX * radOff, cy + yOff, cz + outZ * radOff);
      bUvs.push(uBelt * 4.0, j / beltSegs);
    }
  }
  for (let k = 0; k < beltSteps; k++) {
    const r0 = k * bStride;
    const r1 = (k + 1) * bStride;
    for (let j = 0; j < beltSegs; j++) {
      bIdx.push(r0 + j, r1 + j, r0 + j + 1);
      bIdx.push(r0 + j + 1, r1 + j, r1 + j + 1);
    }
  }
  const sashBelt = new THREE.BufferGeometry();
  sashBelt.setAttribute("position", new THREE.Float32BufferAttribute(bPos, 3));
  sashBelt.setAttribute("uv", new THREE.Float32BufferAttribute(bUvs, 2));
  sashBelt.setIndex(bIdx);
  sashBelt.computeVertexNormals();

  // Twin broad flat-draped cloth ribbon tails hanging asymmetrically over the front sarung pleat
  const sashTailLeft = createHairLockGeometry(
    [
      [0.028, 0.004, 0.180],
      [0.006, -0.028, 0.194],
      [-0.012, -0.072, 0.204],
      [-0.020, -0.118, 0.209],
    ],
    [0.017, 0.022, 0.023, 0.017],
    0.24
  );
  const sashTailRight = createHairLockGeometry(
    [
      [0.036, 0.004, 0.180],
      [0.048, -0.032, 0.196],
      [0.056, -0.084, 0.206],
      [0.052, -0.138, 0.211],
    ],
    [0.017, 0.022, 0.024, 0.016],
    0.24
  );

  return { skirt, pleat, pleatCrease, seatedLap, sashBelt, sashTailLeft, sashTailRight };
}

/** Woven trapezoid rattan pouch + braided top rim + continuous twist-free body-hugging diagonal strap. */
function createPaijoRattanBagGeometries() {
  // Rounded U-bottom trapezoid woven basket pouch (local X=thickness, Y=height, Z=width)
  const pouch = new THREE.SphereGeometry(1, 32, 24);
  const pos = pouch.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i);
    const ny = pos.getY(i);
    const nz = pos.getZ(i);
    const signX = Math.sign(nx);
    const signY = Math.sign(ny);
    const signZ = Math.sign(nz);
    const sx = signX * Math.pow(Math.abs(nx), 0.78);
    const sy = signY * Math.pow(Math.abs(ny), 0.82);
    const sz = signZ * Math.pow(Math.abs(nz), 0.78);
    const trapezoid = 1.0 + (1.0 - smoothstep(-0.6, 0.75, ny)) * 0.14;
    const hipFlatten = nx > 0 ? 0.76 : 1.08;
    const x = sx * 0.044 * hipFlatten;
    const y = Math.min(0.072, sy * 0.095);
    const z = sz * 0.084 * trapezoid;
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  pouch.computeVertexNormals();

  // Rolled braided rattan rim ring circling the top pouch opening
  const rimPts: THREE.Vector3[] = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    rimPts.push(new THREE.Vector3(Math.cos(a) * 0.036, 0.074, Math.sin(a) * 0.078));
  }
  const rim = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts, true), 32, 0.0085, 10, true);

  // Continuous twist-free flat woven strap resting FLUSH over left shoulder (+X), verified strictly outside torso
  // ellipsoid at every point & midpoint and cleanly INSIDE/CLEAR of the -X hanging/seated arm corridor!
  // Pouch at [-0.212, -0.022, -0.118], rot [0.04, -0.14, 0.08] -> front clasp [-0.229, 0.052, -0.041], rear clasp [-0.207, 0.052, -0.198].
  const strap = createBodyHuggingStrapGeometry(
    [
      [-0.229, 0.052, -0.041], // locked straight into rear-hip front pouch clasp (behind hanging arm!)
      [-0.216, 0.068, 0.032], // hugs side ribcage inside -X arm corridor (E=1.06)
      [-0.178, 0.104, 0.124], // wraps forward around right lower belly (E=1.09)
      [-0.088, 0.158, 0.184], // lower front belly cleanly proud of shirt (E=1.10)
      [0.018, 0.228, 0.182], // mid-chest diagonal
      [0.096, 0.290, 0.136], // upper left chest (+X)
      [0.118, 0.326, 0.052], // front left shoulder curve (flush on shirt)
      [0.118, 0.334, -0.014], // top shoulder crest (flush on shoulder, zero floating arch!)
      [0.108, 0.310, -0.092], // rear shoulder descent
      [0.068, 0.264, -0.148], // upper back
      [-0.026, 0.192, -0.172], // mid-back diagonal
      [-0.122, 0.114, -0.166], // snug lower back-right return (zero midair bow in back view!)
      [-0.207, 0.052, -0.198], // locked straight into rear pouch rim clasp
    ],
    0.0155,
    0.0058,
    64
  );

  return { pouch, rim, strap };
}

/**
 * Paijo's smooth matte hair shell + organic varied wispy temple/sideburn/ear/nape locks.
 * Lower-front hair edges pull strictly behind ears & above jawline so ZERO hair peeks under cheeks!
 * Built in unit head space (mounted inside <group scale={HEAD_SCALE}>).
 */
function createPaijoHairGeometries() {
  // Smooth matte hair shell strictly covering occiput, back nape & behind-ear sides (never wraps under jaw!)
  const cap = new THREE.SphereGeometry(
    1,
    44,
    32,
    Math.PI * 0.87,
    Math.PI * 1.26,
    Math.PI * 0.06,
    Math.PI * 0.65
  );
  const pos = cap.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const crownTaper = smoothstep(0.22, 0.88, y);
    x *= 1.095 * (1 - 0.072 * crownTaper);
    y *= 0.99;
    z *= 1.04;
    // Soft organic sculpted hair fullness at back occiput (zero comb ridges!)
    const phi = Math.atan2(x, -z);
    const backZone = smoothstep(0.10, -0.45, z);
    const organicWave =
      (Math.sin(phi * 5 + 0.4) * 0.011 + Math.cos(phi * 9 - 0.8) * 0.006) *
      backZone *
      smoothstep(0.55, -0.15, y);
    x += Math.sin(phi) * organicWave;
    z -= Math.cos(phi) * organicWave;
    // Keep front temple hairline cleanly behind brow/eyes
    if (z > 0.22) {
      const pull = smoothstep(0.22, 0.82, z);
      z -= pull * 0.22;
    }
    // Pull lower-side edges cleanly UP & BACK behind ear line so ZERO hair peeks under cheeks/jawline!
    if (y < -0.08) {
      const low = smoothstep(-0.08, -0.66, y);
      const sideFront = smoothstep(-0.55, 0.20, z);
      y += low * sideFront * 0.36;
      z -= low * sideFront * 0.28;
      x *= 1 - low * (0.14 + sideFront * 0.14);
      z *= 1 - low * 0.07;
    }
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  cap.computeVertexNormals();

  const locks: THREE.BufferGeometry[] = [];
  // Sculpted temple sweeps, neat sideburns & behind-ear locks (all terminating strictly above jawline!)
  for (const s of [-1, 1] as const) {
    // 1. Subtle tucked temple sweep staying cleanly below peci brim
    locks.push(
      createHairLockGeometry(
        [
          [s * 0.56, 0.50, 0.68],
          [s * 0.78, 0.42, 0.54],
          [s * 0.94, 0.24, 0.39],
          [s * 0.97, 0.08, 0.30],
        ],
        [0.066, 0.086, 0.080, 0.036],
        0.42
      )
    );
    // 2. Neat Pixar sideburn tapering cleanly in front of ear (ends above lower cheek!)
    locks.push(
      createHairLockGeometry(
        [
          [s * 0.84, 0.38, 0.40],
          [s * 0.98, 0.19, 0.31],
          [s * 1.00, 0.01, 0.24],
          [s * 0.95, -0.11, 0.20],
        ],
        [0.078, 0.090, 0.068, 0.026],
        0.40
      )
    );
    // 3. Soft behind-ear contour lock sweeping cleanly behind ear toward back nape (zero chinstrap arc!)
    locks.push(
      createHairLockGeometry(
        [
          [s * 0.88, 0.36, 0.12],
          [s * 0.99, 0.16, -0.14],
          [s * 0.91, -0.14, -0.38],
          [s * 0.74, -0.44, -0.56],
          [s * 0.60, -0.58, -0.64],
        ],
        [0.090, 0.108, 0.112, 0.092, 0.040],
        0.44
      )
    );
    // 4. Lower rear behind-ear nape fill lock (strictly behind Z = -0.44 so invisible from front cheeks!)
    locks.push(
      createHairLockGeometry(
        [
          [s * 0.84, -0.02, -0.44],
          [s * 0.78, -0.28, -0.58],
          [s * 0.64, -0.54, -0.66],
          [s * 0.50, -0.68, -0.70],
        ],
        [0.098, 0.104, 0.080, 0.034],
        0.40
      )
    );
  }

  // 7 varied, soft, flattened wispy nape tips hugging close to the smooth rear hair cap
  const napeSpecs: Array<{ ang: number; endY: number; w: number; curve: number }> = [
    { ang: -0.56, endY: -0.68, w: 0.108, curve: 0.05 },
    { ang: -0.38, endY: -0.74, w: 0.118, curve: -0.04 },
    { ang: -0.19, endY: -0.71, w: 0.124, curve: 0.03 },
    { ang: 0.02, endY: -0.76, w: 0.128, curve: -0.03 },
    { ang: 0.21, endY: -0.70, w: 0.120, curve: 0.04 },
    { ang: 0.40, endY: -0.73, w: 0.114, curve: -0.05 },
    { ang: 0.58, endY: -0.67, w: 0.105, curve: 0.03 },
  ];
  for (const ns of napeSpecs) {
    const sa = Math.sin(ns.ang);
    const ca = Math.cos(ns.ang);
    const sa2 = Math.sin(ns.ang + ns.curve);
    const ca2 = Math.cos(ns.ang + ns.curve);
    locks.push(
      createHairLockGeometry(
        [
          [sa * 0.92, -0.12, -ca * 0.95],
          [sa * 0.87, -0.38, -ca * 0.91],
          [sa2 * 0.75, ns.endY + 0.10, -ca2 * 0.82],
          [sa2 * 0.64, ns.endY, -ca2 * 0.73],
        ],
        [ns.w, ns.w * 0.94, ns.w * 0.66, 0.028],
        0.34
      )
    );
  }

  return { cap, locks };
}

type PaijoGeoSet = {
  head: THREE.BufferGeometry;
  earLeft: THREE.BufferGeometry;
  earRight: THREE.BufferGeometry;
  peci: THREE.BufferGeometry;
  hair: ReturnType<typeof createPaijoHairGeometries>;
  torso: THREE.BufferGeometry;
  neck: THREE.BufferGeometry;
  collar: ReturnType<typeof createPaijoCollarGeometries>;
  sarung: ReturnType<typeof createPaijoSarungGeometries>;
  bag: ReturnType<typeof createPaijoRattanBagGeometries>;
  sleeve: THREE.BufferGeometry;
  upperArm: THREE.BufferGeometry;
  forearm: THREE.BufferGeometry;
  thighTrouser: THREE.BufferGeometry;
  shinTrouser: THREE.BufferGeometry;
  bareAnkle: THREE.BufferGeometry;
};

let cachedPaijoGeos: PaijoGeoSet | null = null;
function getPaijoGeos(): PaijoGeoSet {
  if (cachedPaijoGeos) return cachedPaijoGeos;

  // Short shirt sleeve: STRICTLY BOTTOM-TO-TOP along outer wall with softly sloped dome shoulder cap (zero square pad!)
  const sleevePts = [
    new THREE.Vector2(0.050, -0.092), // inner cuff lining top (descends -> inward normals inside sleeve)
    new THREE.Vector2(0.058, -0.128), // inner cuff lip
    new THREE.Vector2(0.070, -0.128), // outer cuff hem edge (ASCENDS -> 100% outward normals!)
    new THREE.Vector2(0.069, -0.112), // subtle rolled cuff ridge
    new THREE.Vector2(0.065, -0.058),
    new THREE.Vector2(0.061, -0.012),
    new THREE.Vector2(0.055, 0.010), // smooth organic deltoid taper matching sloping torso shoulder
    new THREE.Vector2(0.044, 0.028),
    new THREE.Vector2(0.028, 0.041),
    new THREE.Vector2(0.001, 0.047),
  ];
  const sleeve = new THREE.LatheGeometry(sleevePts, 28);
  sleeve.computeVertexNormals();

  // Wide cropped charcoal-brown village trouser leg: STRICTLY BOTTOM-TO-TOP on outer wall (outward normals!)
  const shinTrouserPts = [
    new THREE.Vector2(0.050, -0.162), // inner cuff lining
    new THREE.Vector2(0.058, -0.196), // inner hem lip
    new THREE.Vector2(0.069, -0.196), // outer cuffed hem (ASCENDS -> 100% outward normals!)
    new THREE.Vector2(0.066, -0.174),
    new THREE.Vector2(0.067, -0.072),
    new THREE.Vector2(0.070, 0.032),
  ];
  const shinTrouser = new THREE.LatheGeometry(shinTrouserPts, 26);
  shinTrouser.computeVertexNormals();

  cachedPaijoGeos = {
    head: createSculptedHeadGeometry("paijo"),
    earLeft: createSculptedEarGeometry(-1),
    earRight: createSculptedEarGeometry(1),
    peci: createPaijoPeciGeometry(),
    hair: createPaijoHairGeometries(),
    torso: createPaijoTorsoShirtGeometry(),
    neck: createTaperedLimbGeometry(0.062, 0.068, 0.12, 24),
    collar: createPaijoCollarGeometries(),
    sarung: createPaijoSarungGeometries(),
    bag: createPaijoRattanBagGeometries(),
    sleeve,
    upperArm: createTaperedLimbGeometry(0.047, 0.042, 0.168, 28),
    forearm: createTaperedLimbGeometry(0.041, 0.034, 0.165, 28),
    thighTrouser: createTaperedLimbGeometry(0.078, 0.068, 0.25, 24),
    shinTrouser,
    bareAnkle: createTaperedLimbGeometry(0.040, 0.035, 0.115, 22),
  };
  return cachedPaijoGeos;
}

/**
 * Subdivide non-indexed triangle geometry by splitting edges longer than `maxEdgeLen`
 * so curved metallic shells bend smoothly without coarse diagonal chord creases.
 */
function subdivideMaskGeometry(
  source: THREE.BufferGeometry,
  maxEdgeLen: number,
  maxPasses: number
): THREE.BufferGeometry {
  const nonIndexed = source.index ? source.toNonIndexed() : source.clone();
  const srcPos = nonIndexed.attributes.position as THREE.BufferAttribute;
  let verts: number[] = Array.from(srcPos.array as Float32Array);

  const dist = (ax: number, ay: number, az: number, bx: number, by: number, bz: number) =>
    Math.hypot(bx - ax, by - ay, bz - az);

  for (let pass = 0; pass < maxPasses; pass++) {
    const next: number[] = [];
    let splitAny = false;
    for (let i = 0; i < verts.length; i += 9) {
      const ax = verts[i], ay = verts[i + 1], az = verts[i + 2];
      const bx = verts[i + 3], by = verts[i + 4], bz = verts[i + 5];
      const cx = verts[i + 6], cy = verts[i + 7], cz = verts[i + 8];
      const dAB = dist(ax, ay, az, bx, by, bz);
      const dBC = dist(bx, by, bz, cx, cy, cz);
      const dCA = dist(cx, cy, cz, ax, ay, az);
      const maxD = Math.max(dAB, dBC, dCA);
      if (maxD <= maxEdgeLen) {
        next.push(ax, ay, az, bx, by, bz, cx, cy, cz);
        continue;
      }
      splitAny = true;
      if (dAB >= dBC && dAB >= dCA) {
        const mx = (ax + bx) * 0.5, my = (ay + by) * 0.5, mz = (az + bz) * 0.5;
        next.push(ax, ay, az, mx, my, mz, cx, cy, cz);
        next.push(mx, my, mz, bx, by, bz, cx, cy, cz);
      } else if (dBC >= dAB && dBC >= dCA) {
        const mx = (bx + cx) * 0.5, my = (by + cy) * 0.5, mz = (bz + cz) * 0.5;
        next.push(ax, ay, az, bx, by, bz, mx, my, mz);
        next.push(ax, ay, az, mx, my, mz, cx, cy, cz);
      } else {
        const mx = (cx + ax) * 0.5, my = (cy + ay) * 0.5, mz = (cz + az) * 0.5;
        next.push(ax, ay, az, bx, by, bz, mx, my, mz);
        next.push(mx, my, mz, bx, by, bz, cx, cy, cz);
      }
    }
    verts = next;
    if (!splitAny) break;
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  return out;
}

/**
 * Sculpted curved 3D metallic Doctor Doom parody mask worn right under Paijo's iconic black peci.
 * Built by finely subdividing a beveled ExtrudeGeometry (with real eye-opening cutouts) BEFORE
 * wrapping around Paijo's Pixar head curvature, paired with a separate sculpted metallic mouth grille
 * so zero diagonal creases, zero nose/cheek clipping, and 100% expressive animated eyes!
 */
let cachedDoomMaskGeo: THREE.BufferGeometry | null = null;
function getPaijoDoomMaskGeometry(): THREE.BufferGeometry {
  if (cachedDoomMaskGeo) return cachedDoomMaskGeo;

  const shape = new THREE.Shape();
  shape.moveTo(0, 0.056); // stern central furrowed brow V-dip
  shape.lineTo(0.068, 0.084);
  shape.lineTo(0.148, 0.068);
  shape.lineTo(0.168, 0.008);
  shape.lineTo(0.156, -0.068);
  shape.lineTo(0.098, -0.122);
  shape.lineTo(0, -0.138); // sculpted steel chin guard apex
  shape.lineTo(-0.098, -0.122);
  shape.lineTo(-0.156, -0.068);
  shape.lineTo(-0.168, 0.008);
  shape.lineTo(-0.148, 0.068);
  shape.lineTo(-0.068, 0.084);
  shape.closePath();

  // Left & right angular eye-slot cutouts aligned strictly over Paijo's animated eyes (±0.059, +0.023)
  for (const s of [-1, 1]) {
    const hole = new THREE.Path();
    hole.moveTo(s * 0.026, 0.024);
    hole.lineTo(s * 0.060, 0.044);
    hole.lineTo(s * 0.100, 0.036);
    hole.lineTo(s * 0.095, 0.003);
    hole.lineTo(s * 0.046, 0.002);
    hole.closePath();
    shape.holes.push(hole);
  }

  const rawGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.0045,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 8,
  });

  // Subdivide coarse Earcut triangles BEFORE bending so curvature is Pixar-smooth with 0 creases
  const geo = subdivideMaskGeometry(rawGeo, 0.022, 4);
  rawGeo.dispose();

  // Bend faceplate cleanly proud of Paijo's plump cheeks & noseTip (z = 0.2004)
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const bendR = 0.265;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const zBend = Math.sqrt(Math.max(0.01, bendR * bendR - x * x)) - bendR;
    const zVert = -Math.pow((y - 0.005) / 0.26, 2) * 0.026;
    const noseRidge =
      Math.exp(-Math.pow(x / 0.034, 2)) *
      Math.exp(-Math.pow((y + 0.012) / 0.054, 2)) *
      0.028;
    const browRidge =
      Math.exp(-Math.pow((y - 0.060) / 0.022, 2)) * 0.010;
    const cheekRidge =
      Math.exp(-Math.pow((Math.abs(x) - 0.096) / 0.042, 2)) *
      Math.exp(-Math.pow((y + 0.026) / 0.046, 2)) *
      0.012;
    pos.setXYZ(i, x, y, z + 0.184 + zBend + zVert + noseRidge + browRidge + cheekRidge);
  }
  pos.needsUpdate = true;
  // Weld shared vertices so vertex normals interpolate silky-smooth like forged Pixar steel
  const smoothGeo = mergeVertices(geo, 1e-4);
  geo.dispose();
  smoothGeo.computeVertexNormals();
  cachedDoomMaskGeo = smoothGeo;
  return smoothGeo;
}

const PaijoDoomMaskProp3D: React.FC<{ mouthOpen?: number }> = ({ mouthOpen = 0 }) => {
  const maskGeo = useMemo(() => getPaijoDoomMaskGeometry(), []);
  // Pixar brushed silver-steel: balanced metalness + clearcoat + soft lift so steel gleams brightly without HDRI
  const metalMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#d4dce6",
        emissive: "#64748b",
        emissiveIntensity: 0.16,
        metalness: 0.36,
        roughness: 0.26,
        clearcoat: 0.85,
        clearcoatRoughness: 0.15,
      }),
    []
  );
  const darkSteelMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#64748b",
        emissive: "#1e293b",
        emissiveIntensity: 0.12,
        metalness: 0.42,
        roughness: 0.32,
        clearcoat: 0.55,
      }),
    []
  );
  const grilleSlotMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0f172a",
        roughness: 0.65,
        metalness: 0.25,
      }),
    []
  );

  return (
    <group position={[0, -mouthOpen * 0.003, 0]}>
      <mesh geometry={maskGeo} material={metalMat} castShadow receiveShadow />
      {/* Sculpted angular dark-steel brow accent ridges */}
      {([-1, 1] as const).map((s) => (
        <mesh
          key={`brow-${s}`}
          position={[s * 0.062, 0.062, 0.197]}
          rotation={[0, s * -0.26, s * 0.20]}
          material={darkSteelMat}
        >
          <boxGeometry args={[0.070, 0.011, 0.011]} />
        </mesh>
      ))}
      {/* Sculpted Doctor Doom protruding metallic mouth-grille housing (moves gently with speech!) */}
      <group position={[0, -0.072 - mouthOpen * 0.005, 0.194]}>
        {/* Outer beveled steel mouth-guard frame */}
        <mesh material={darkSteelMat} castShadow>
          <boxGeometry args={[0.132, 0.056, 0.022]} />
        </mesh>
        <mesh position={[0, 0, 0.006]} material={metalMat}>
          <boxGeometry args={[0.118, 0.044, 0.014]} />
        </mesh>
        {/* 5 crisp vertical dark Doom respirator grille vents */}
        {[-0.044, -0.022, 0, 0.022, 0.044].map((vx, idx) => (
          <mesh key={idx} position={[vx, 0, 0.0135]} material={grilleSlotMat}>
            <boxGeometry args={[0.0095, 0.034, 0.005]} />
          </mesh>
        ))}
      </group>
      {/* 6 gleaming steel temple & jaw rivets */}
      {[
        [-0.134, 0.046, 0.160],
        [0.134, 0.046, 0.160],
        [-0.144, -0.022, 0.155],
        [0.144, -0.022, 0.155],
        [-0.088, -0.098, 0.178],
        [0.088, -0.098, 0.178],
      ].map(([rx, ry, rz], idx) => (
        <mesh key={idx} position={[rx, ry, rz]} material={darkSteelMat}>
          <sphereGeometry args={[0.0075, 10, 8]} />
        </mesh>
      ))}
      {/* Emerald-green elastic strap wrapping strictly behind (-Z) Paijo's head under the peci */}
      <mesh position={[0, 0.018, -0.008]} rotation={[-Math.PI / 2, 0, -Math.PI * 0.12]}>
        <torusGeometry args={[0.176, 0.010, 8, 28, Math.PI * 1.24]} />
        <meshStandardMaterial color="#14532d" roughness={0.78} />
      </mesh>
    </group>
  );
};

/**
 * Pixar-grade pure Three.js character rig for Paijo (faithful to assets/references/paijo.png).
 * Zero useFrame() — 100% deterministic from Remotion `frame`.
 * Standing height (sitProgress=0): ~1.38m (sandal soles rest at y=0.000m).
 * Seated height (sitProgress=1, position.y=0): seat rests cleanly at y=0.446m atop the bamboo lincak.
 */
export const PaijoRig3D: React.FC<PaijoRig3DProps> = ({
  frame,
  position = [0, 0, 0],
  rotationY = 0,
  expression = "smug",
  mouthOpen = 0,
  mouthO = 0,
  mouthWide = 0,
  eyeLookX = 0,
  eyeLookY = 0,
  headYaw = 0,
  headPitch = 0,
  headRoll = 0,
  torsoLean = 0,
  walkPhase = 0,
  sitProgress = 0,
  leftArm,
  rightArm,
  leftHandPose,
  rightHandPose,
  holdingEsTeh = false,
  esTehShake = 0,
  holdingFishingRod = false,
  wearingDoomMask = false,
}) => {
  const geos = useMemo(() => getPaijoGeos(), []);

  const skinMap = useMemo(() => getPixarSkinTexture("paijo"), []);
  const skinBump = useMemo(() => getSkinMicroBumpTexture(), []);
  const peciTex = useMemo(() => getPeciVelvetTexture(), []);
  const shirtTex = useMemo(() => getPaijoLinenShirtTexture(), []);
  const sarungTex = useMemo(() => getPaijoSarungTexture(), []);
  const rattanTex = useMemo(() => getPaijoRattanTexture(), []);

  const headSkinMat = useMemo(
    () => makeSkinMaterial(PAIJO_SKIN_HEX, skinMap, skinBump),
    [skinMap, skinBump]
  );
  const bodySkinMat = useMemo(
    () => makeSkinMaterial(PAIJO_SKIN_HEX, undefined, skinBump),
    [skinBump]
  );
  const peciMat = useMemo(
    () =>
      makeClothMaterial({
        map: peciTex.map,
        bumpMap: peciTex.bumpMap,
        bumpScale: 0.0038,
        roughness: 0.92,
        sheen: 0.34,
        sheenColor: "#4a4650",
      }),
    [peciTex]
  );
  const hairMat = useMemo(
    () =>
      makeClothMaterial({
        color: "#191616",
        bumpMap: skinBump,
        bumpScale: 0.0018,
        roughness: 0.72,
        sheen: 0.30,
        sheenColor: "#423836",
      }),
    [skinBump]
  );
  const shirtMat = useMemo(
    () =>
      makeClothMaterial({
        map: shirtTex.map,
        bumpMap: shirtTex.bumpMap,
        bumpScale: 0.0032,
        roughness: 0.88,
        sheen: 0.28,
        sheenColor: "#f7ecda",
      }),
    [shirtTex]
  );
  const sleeveMat = useMemo(
    () =>
      makeClothMaterial({
        color: "#e4d6c2",
        bumpMap: shirtTex.bumpMap,
        bumpScale: 0.0032,
        roughness: 0.88,
        sheen: 0.28,
        sheenColor: "#f7ecda",
      }),
    [shirtTex]
  );
  const collarMat = useMemo(
    () =>
      makeClothMaterial({
        color: "#dbccb4",
        bumpMap: shirtTex.bumpMap,
        bumpScale: 0.0028,
        roughness: 0.88,
        sheen: 0.26,
        sheenColor: "#f5e7d2",
      }),
    [shirtTex]
  );
  const sarungMat = useMemo(
    () =>
      makeClothMaterial({
        map: sarungTex.map,
        bumpMap: sarungTex.bumpMap,
        bumpScale: 0.0042,
        roughness: 0.86,
        sheen: 0.30,
        sheenColor: "#d6b88e",
        side: THREE.DoubleSide,
      }),
    [sarungTex]
  );
  const sashMat = useMemo(
    () =>
      makeClothMaterial({
        color: "#983824",
        bumpMap: shirtTex.bumpMap,
        bumpScale: 0.0032,
        roughness: 0.86,
        sheen: 0.30,
        sheenColor: "#d97a60",
      }),
    [shirtTex]
  );
  const pleatShadowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#22291c",
        roughness: 0.94,
      }),
    []
  );
  const rattanMat = useMemo(
    () =>
      makeClothMaterial({
        map: rattanTex.map,
        bumpMap: rattanTex.bumpMap,
        bumpScale: 0.0082,
        roughness: 0.86,
        sheen: 0.18,
        sheenColor: "#ebd09c",
        side: THREE.DoubleSide,
      }),
    [rattanTex]
  );
  const pantsMat = useMemo(
    () =>
      makeClothMaterial({
        color: "#433832",
        bumpMap: shirtTex.bumpMap,
        bumpScale: 0.0026,
        roughness: 0.86,
        sheen: 0.22,
        sheenColor: "#6d5c52",
      }),
    [shirtTex]
  );
  const darkInteriorMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#2b221c", roughness: 0.95 }),
    []
  );
  const buttonMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#d4c3a7",
        roughness: 0.45,
        clearcoat: 0.25,
      }),
    []
  );

  // Deterministic animation curves driven strictly by Remotion `frame`
  const sit = clamp(sitProgress, 0, 1);
  const breath = Math.sin(frame * 0.075) * 0.0048;
  const microSway = Math.sin(frame * 0.055) * 0.012;
  const walkSwing = Math.sin(walkPhase) * 0.50 * (1 - sit);
  const walkBob = Math.abs(Math.sin(walkPhase)) * 0.022 * (1 - sit);
  const bagSwayZ = (Math.sin(walkPhase) * 0.06 * (1 - sit) + Math.sin(frame * 0.06) * 0.014);
  const sashSway = Math.sin(frame * 0.07 + 0.8) * 0.025 + Math.sin(walkPhase) * 0.05 * (1 - sit);

  // Pelvis height: 0.605m standing (soles at y=0.000m); 0.530m seated (seat cushion at y=0.446m on lincak)
  const pelvisY = 0.605 - sit * 0.075 + walkBob;

  const leftThighRotX = -sit * 1.05 + walkSwing;
  const rightThighRotX = -sit * 1.05 - walkSwing;
  const leftKneeRotX = sit * 1.02 + Math.max(0, -walkSwing * 0.45);
  const rightKneeRotX = sit * 1.02 + Math.max(0, walkSwing * 0.45);

  // Smooth deterministic 4-frame eye blink every 108 frames
  const blinkMod = frame % 108;
  const blinkAmt =
    blinkMod === 103 || blinkMod === 106
      ? 0.55
      : blinkMod === 104 || blinkMod === 105
      ? 1.0
      : 0;

  const preset = EXPRESSION_PRESETS[expression] ?? EXPRESSION_PRESETS.smug;
  const effUpperLid = clamp(Math.max(preset.upperLid, blinkAmt), 0, 1);
  const effLowerLid = clamp(Math.max(preset.lowerLid, blinkAmt * 0.35), 0, 1);
  const effMouthOpen = clamp(Math.max(preset.minOpen, mouthOpen), 0, 1);
  const effMouthO = clamp(Math.max(preset.minO, mouthO), 0, 1);
  const effMouthWide = clamp(Math.max(preset.minWide, mouthWide), 0, 1);
  const talkNod = mouthOpen * 0.036 * Math.sin(frame * 0.44);

  // Negative shoulderZ swings left (-X) arm outward; positive shoulderZ swings right (+X) arm outward
  const lArm = {
    shoulderX: leftArm?.shoulderX ?? (sit > 0.5 ? -0.34 : -walkSwing * 0.52 - 0.05),
    shoulderY: leftArm?.shoulderY ?? 0,
    shoulderZ: leftArm?.shoulderZ ?? (sit > 0.5 ? -0.28 : -0.26),
    elbowX: leftArm?.elbowX ?? (sit > 0.5 ? -0.58 : -0.20),
    elbowY: leftArm?.elbowY ?? 0,
    elbowZ: leftArm?.elbowZ ?? (sit > 0.5 ? 0.18 : 0.06),
  };

  const rArm = {
    shoulderX:
      rightArm?.shoulderX ??
      (holdingEsTeh ? -0.72 : sit * -0.26 + (1 - sit) * (walkSwing * 0.52 - 0.05)),
    shoulderY: rightArm?.shoulderY ?? (holdingEsTeh ? -0.18 : 0),
    shoulderZ: rightArm?.shoulderZ ?? (holdingEsTeh ? 0.22 : 0.26),
    elbowX: rightArm?.elbowX ?? (holdingEsTeh ? -0.74 : sit > 0.5 ? -0.52 : -0.20),
    elbowY: rightArm?.elbowY ?? 0,
    elbowZ: rightArm?.elbowZ ?? (holdingEsTeh ? -0.12 : -0.06),
  };

  const lHandPose: PaijoHandPose3D = leftHandPose ?? "relaxed";
  const rHandPose: PaijoHandPose3D = rightHandPose ?? (holdingEsTeh ? "holdGlass" : "relaxed");

  const lm = HEAD_LANDMARKS.paijo;

  const shirtButtons: Array<[number, number]> = [
    [0.255, 0.159],
    [0.195, 0.172],
    [0.135, 0.185],
    [0.075, 0.194],
  ];

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <group position={[0, pelvisY, 0]}>
        {/* Iconic Indonesian Plaid Sarung (standing draped skirt + visible front overlap pleat OR seated lap/waterfall) */}
        {sit < 0.45 ? (
          <group position={[0, -0.355, 0]} rotation={[-sit * 0.16, 0, 0]}>
            <mesh geometry={geos.sarung.skirt} material={sarungMat} castShadow receiveShadow />
            <mesh geometry={geos.sarung.pleat} material={sarungMat} castShadow receiveShadow />
            <mesh geometry={geos.sarung.pleatCrease} material={pleatShadowMat} />
          </group>
        ) : (
          <group>
            {/* Upper hip wrap resting strictly above lincak deck (bottom y_local = -0.078 -> world 0.452m) */}
            <mesh
              geometry={geos.sarung.skirt}
              material={sarungMat}
              position={[0, -0.078, 0]}
              scale={[1.02, 0.30, 1.02]}
              castShadow
              receiveShadow
            />
            {/* Continuous draped plaid sarung lap & front waterfall over thighs/knees */}
            <mesh
              geometry={geos.sarung.seatedLap}
              material={sarungMat}
              castShadow
              receiveShadow
            />
          </group>
        )}

        {/* Sculpted Flat Snug Terracotta-Red Cloth Waist Sash + Front Knot + Flat Draped Ribbon Tails */}
        <group position={[0, 0.030, 0]} rotation={[-sit * 0.12, 0, 0]}>
          <mesh geometry={geos.sarung.sashBelt} material={sashMat} castShadow receiveShadow />
          {/* Crisp sculpted cloth knot tucked right above front sarung overlap pleat */}
          <mesh
            position={[0.032, 0.002, 0.181]}
            scale={[1.28, 0.84, 0.56]}
            material={sashMat}
            castShadow
          >
            <sphereGeometry args={[0.023, 18, 14]} />
          </mesh>
          <group rotation={[0, 0, sashSway]}>
            <mesh geometry={geos.sarung.sashTailLeft} material={sashMat} castShadow />
            <mesh geometry={geos.sarung.sashTailRight} material={sashMat} castShadow />
          </group>
        </group>

        {/* Cropped Dark Charcoal-Brown Trousers, Bare Ankles & Sculpted Pixar Thong Sandals */}
        {sit >= 0.45 ? (
          <>
            {([-1, 1] as const).map((side) => (
              <group
                key={side}
                position={[side * 0.102, -0.105, 0.232]}
                rotation={[0.04, side * 0.08, 0]}
              >
                <mesh geometry={geos.shinTrouser} material={pantsMat} castShadow receiveShadow />
                <mesh
                  geometry={geos.bareAnkle}
                  material={bodySkinMat}
                  position={[0, -0.215, 0]}
                  castShadow
                />
                <group position={[0, -0.2657, 0]}>
                  <PixarFootSandal3D
                    side={side}
                    skinColor={PAIJO_SKIN_HEX}
                    soleColor="#4e3525"
                    strapColor="#382317"
                    scale={1.05}
                  />
                </group>
              </group>
            ))}
          </>
        ) : (
          <>
            {(
              [
                { side: -1 as const, thighRot: leftThighRotX, kneeRot: leftKneeRotX },
                { side: 1 as const, thighRot: rightThighRotX, kneeRot: rightKneeRotX },
              ] as const
            ).map(({ side, thighRot, kneeRot }) => (
              <group
                key={side}
                position={[side * 0.095, -0.020, 0]}
                rotation={[thighRot, side * 0.05, 0]}
              >
                <mesh
                  geometry={geos.thighTrouser}
                  material={pantsMat}
                  position={[0, -0.13, 0]}
                  castShadow
                  receiveShadow
                />
                <group position={[0, -0.260, 0]} rotation={[kneeRot, 0, 0]}>
                  <mesh geometry={geos.shinTrouser} material={pantsMat} castShadow receiveShadow />
                  <mesh
                    geometry={geos.bareAnkle}
                    material={bodySkinMat}
                    position={[0, -0.215, 0]}
                    castShadow
                  />
                  <group position={[0, -0.2657, 0]}>
                    <PixarFootSandal3D
                      side={side}
                      skinColor={PAIJO_SKIN_HEX}
                      soleColor="#4e3525"
                      strapColor="#382317"
                      scale={1.05}
                    />
                  </group>
                </group>
              </group>
            ))}
          </>
        )}

        {/* Upper Torso (Beige Linen Shirt, 3D Collar/Placket/Pocket, Rattan Bag, Arms & Pixar Head) */}
        <group position={[0, 0.020 + breath, 0]} rotation={[torsoLean, 0, microSway * 0.35]}>
          {/* Rotate LatheGeometry Math.PI on Y so placket (u=0.5) & belly sit cleanly on +Z front */}
          <mesh
            geometry={geos.torso}
            material={shirtMat}
            rotation={[0, Math.PI, 0]}
            castShadow
            receiveShadow
          />

          {/* Sturdy Warm Neck bridging collar cleanly into lower skull (zero neck/chin gap) */}
          <mesh
            geometry={geos.neck}
            material={bodySkinMat}
            position={[0, 0.365, -0.004]}
            castShadow
            receiveShadow
          />

          {/* Sculpted 3D Wrap-Around Collar Band + Folded Front Lapels */}
          <mesh geometry={geos.collar.collarBand} material={collarMat} castShadow receiveShadow />
          <mesh
            geometry={geos.collar.lapelLeft}
            material={collarMat}
            position={[-0.030, 0.346, 0.076]}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={geos.collar.lapelRight}
            material={collarMat}
            position={[0.030, 0.346, 0.076]}
            castShadow
            receiveShadow
          />

          {/* Front Button Placket, Stitched Left Chest Pocket (+X), & Subtle Matte Buttons */}
          <mesh geometry={geos.collar.placket} material={collarMat} receiveShadow />
          <mesh geometry={geos.collar.pocket} material={collarMat} receiveShadow />
          {shirtButtons.map(([by, bz], idx) => (
            <mesh
              key={idx}
              position={[0, by, bz]}
              rotation={[Math.PI / 2, 0, 0]}
              material={buttonMat}
              castShadow
            >
              <cylinderGeometry args={[0.0075, 0.0075, 0.0045, 12]} />
            </mesh>
          ))}

          {/* Woven Rattan Crossbody Bag (rear-right hip pouch behind -X arm axis + flush strap locked tightly into both rim clasps) */}
          <mesh geometry={geos.bag.strap} material={rattanMat} castShadow receiveShadow />
          {/* Woven binding clasps anchoring front & back strap ends straight onto the pouch rim */}
          <mesh position={[-0.229, 0.052, -0.041]} rotation={[0, Math.PI / 2 - 0.14, 0]} material={rattanMat} castShadow>
            <torusGeometry args={[0.014, 0.0055, 8, 16]} />
          </mesh>
          <mesh position={[-0.207, 0.052, -0.198]} rotation={[0, Math.PI / 2 - 0.14, 0]} material={rattanMat} castShadow>
            <torusGeometry args={[0.014, 0.0055, 8, 16]} />
          </mesh>
          <group
            position={[-0.212, -0.022, -0.118]}
            rotation={[0.04, -0.14, 0.08 + bagSwayZ * 0.35]}
          >
            <mesh geometry={geos.bag.pouch} material={rattanMat} castShadow receiveShadow />
            <mesh geometry={geos.bag.rim} material={rattanMat} castShadow />
            {/* Dark woven interior opening */}
            <mesh
              position={[0, 0.070, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[0.44, 0.92, 1]}
              material={darkInteriorMat}
            >
              <circleGeometry args={[0.075, 18]} />
            </mesh>
          </group>

          {/* Left Arm (-X, viewer's left) — clear shoulder pivot avoiding rattan bag & strap */}
          <group
            position={[-0.174, 0.266, 0.006]}
            rotation={[lArm.shoulderX, lArm.shoulderY, lArm.shoulderZ]}
          >
            <mesh geometry={geos.sleeve} material={sleeveMat} castShadow receiveShadow />
            <mesh position={[0, -0.095, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkInteriorMat}>
              <circleGeometry args={[0.052, 16]} />
            </mesh>
            <mesh
              geometry={geos.upperArm}
              material={bodySkinMat}
              position={[0, -0.112, 0]}
              castShadow
              receiveShadow
            />
            <group
              position={[0, -0.195, 0]}
              rotation={[lArm.elbowX, lArm.elbowY, lArm.elbowZ]}
            >
              <mesh
                geometry={geos.forearm}
                material={bodySkinMat}
                position={[0, -0.090, 0]}
                castShadow
                receiveShadow
              />
              <group position={[0, -0.180, 0]}>
                <PixarHand3D
                  side={-1}
                  pose={holdingFishingRod ? "fist" : lHandPose}
                  skinColor={PAIJO_SKIN_HEX}
                  scale={1.18}
                />
                {holdingFishingRod && (
                  <group
                    position={[-0.032, -0.024, 0.022]}
                    rotation={[-(lArm.shoulderX + lArm.elbowX) + 0.28, -0.78, -lArm.shoulderZ * 0.5 + 0.46]}
                  >
                    <PixarFishingRodProp3D frame={frame} length={0.96} showLine={true} />
                  </group>
                )}
              </group>
            </group>
          </group>

          {/* Right Arm (+X, viewer's right — holds Es Teh Manis cleanly cradled inside palm/fingers) */}
          <group
            position={[0.174, 0.266, 0.006]}
            rotation={[rArm.shoulderX, rArm.shoulderY, rArm.shoulderZ]}
          >
            <mesh geometry={geos.sleeve} material={sleeveMat} castShadow receiveShadow />
            <mesh position={[0, -0.095, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkInteriorMat}>
              <circleGeometry args={[0.052, 16]} />
            </mesh>
            <mesh
              geometry={geos.upperArm}
              material={bodySkinMat}
              position={[0, -0.112, 0]}
              castShadow
              receiveShadow
            />
            <group
              position={[0, -0.195, 0]}
              rotation={[rArm.elbowX, rArm.elbowY, rArm.elbowZ]}
            >
              <mesh
                geometry={geos.forearm}
                material={bodySkinMat}
                position={[0, -0.090, 0]}
                castShadow
                receiveShadow
              />
              <group position={[0, -0.180, 0]}>
                <PixarHand3D
                  side={1}
                  pose={rHandPose}
                  skinColor={PAIJO_SKIN_HEX}
                  scale={1.18}
                />
                {holdingEsTeh && (
                  <group
                    position={[-0.044, -0.032, 0.020]}
                    rotation={[-(rArm.shoulderX + rArm.elbowX), 0, -rArm.shoulderZ * 0.65]}
                  >
                    <EsTehProp3D shake={esTehShake} frame={frame} />
                  </group>
                )}
              </group>
            </group>
          </group>

          {/* Sculpted Pixar Head Assembly (matching paijo.png front/side/back & expressions!) */}
          <group position={[0, 0.498, 0.008]} rotation={[headPitch + talkNod, headYaw, headRoll]}>
            {/* Unit-space sculpted head + back/side hair cap + 19 sculpted 3D hair locks */}
            <group scale={HEAD_SCALE}>
              <mesh geometry={geos.head} material={headSkinMat} castShadow receiveShadow />
              <mesh geometry={geos.hair.cap} material={hairMat} castShadow receiveShadow />
              {geos.hair.locks.map((lockGeo, idx) => (
                <mesh
                  key={idx}
                  geometry={lockGeo}
                  material={hairMat}
                  castShadow
                  receiveShadow
                />
              ))}
            </group>

            {/* Sculpted Organic Outer Ears */}
            <mesh
              geometry={geos.earLeft}
              material={bodySkinMat}
              position={[
                lm.earLeft[0] * HEAD_SCALE,
                lm.earLeft[1] * HEAD_SCALE,
                lm.earLeft[2] * HEAD_SCALE,
              ]}
              scale={lm.earScale * HEAD_SCALE}
              castShadow
              receiveShadow
            />
            <mesh
              geometry={geos.earRight}
              material={bodySkinMat}
              position={[
                lm.earRight[0] * HEAD_SCALE,
                lm.earRight[1] * HEAD_SCALE,
                lm.earRight[2] * HEAD_SCALE,
              ]}
              scale={lm.earScale * HEAD_SCALE}
              castShadow
              receiveShadow
            />

            {/* Expressive Dark-Chestnut Glossy Pixar Eyes with Half-Lid Smug Gaze & Catchlights */}
            <group
              position={[
                lm.eyeLeft[0] * HEAD_SCALE,
                lm.eyeLeft[1] * HEAD_SCALE,
                lm.eyeLeft[2] * HEAD_SCALE,
              ]}
            >
              <PixarEye3D
                side={-1}
                radius={lm.eyeRadius * HEAD_SCALE}
                lookX={eyeLookX}
                lookY={eyeLookY}
                upperLid={effUpperLid}
                lowerLid={effLowerLid}
                happySquint={preset.happySquint}
                irisTone="darkChestnut"
                skinColor={PAIJO_SKIN_HEX}
              />
            </group>
            <group
              position={[
                lm.eyeRight[0] * HEAD_SCALE,
                lm.eyeRight[1] * HEAD_SCALE,
                lm.eyeRight[2] * HEAD_SCALE,
              ]}
            >
              <PixarEye3D
                side={1}
                radius={lm.eyeRadius * HEAD_SCALE}
                lookX={eyeLookX}
                lookY={eyeLookY}
                upperLid={effUpperLid}
                lowerLid={effLowerLid}
                happySquint={preset.happySquint}
                irisTone="darkChestnut"
                skinColor={PAIJO_SKIN_HEX}
              />
            </group>

            {/* Bold Thick Sculpted Black Eyebrows (hidden when wearing metallic Doom mask so hair doesn't clip visor) */}
            {!wearingDoomMask && (
              <>
                <group
                  position={[
                    lm.browLeft[0] * HEAD_SCALE,
                    lm.browLeft[1] * HEAD_SCALE - 0.003,
                    lm.browLeft[2] * HEAD_SCALE + 0.004,
                  ]}
                >
                  <PixarBrow3D
                    side={-1}
                    thickness={0.0165}
                    length={0.070}
                    arch={preset.browL.arch}
                    tilt={preset.browL.tilt}
                    lift={preset.browL.lift}
                    color="#171415"
                  />
                </group>
                <group
                  position={[
                    lm.browRight[0] * HEAD_SCALE,
                    lm.browRight[1] * HEAD_SCALE - 0.003,
                    lm.browRight[2] * HEAD_SCALE + 0.004,
                  ]}
                >
                  <PixarBrow3D
                    side={1}
                    thickness={0.0165}
                    length={0.070}
                    arch={preset.browR.arch}
                    tilt={preset.browR.tilt}
                    lift={preset.browR.lift}
                    color="#171415"
                  />
                </group>
              </>
            )}

            {/* Special Ep 64 Gimmick: Sculpted 3D Metallic Doctor Doom Parody Mask under black peci */}
            {wearingDoomMask && <PaijoDoomMaskProp3D mouthOpen={effMouthOpen} />}

            {/* Expressive 3D Audio-Driven Pixar Mouth (3-band mouthOpen/mouthO/mouthWide + expressions) */}
            <group
              position={[
                lm.mouth[0] * HEAD_SCALE,
                lm.mouth[1] * HEAD_SCALE,
                lm.mouth[2] * HEAD_SCALE + 0.003,
              ]}
            >
              <PixarMouth3D
                width={lm.mouthWidth * HEAD_SCALE}
                open={effMouthOpen}
                mouthO={effMouthO}
                mouthWide={effMouthWide}
                smile={preset.smile}
                smirk={preset.smirk}
                frown={preset.frown}
                showTeeth={preset.showTeeth || effMouthOpen > 0.18}
                lipColor="#cf846e"
              />
            </group>

            {/* Classic Indonesian Matte Black Velvet Peci (sleeker tapered crown tilted slightly back) */}
            <mesh
              geometry={geos.peci}
              material={peciMat}
              position={[0, 0.074, -0.015]}
              rotation={[-0.13, 0, 0]}
              castShadow
              receiveShadow
            />
          </group>
        </group>
      </group>
    </group>
  );
};
