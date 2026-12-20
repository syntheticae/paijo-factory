import React, { useMemo } from "react";
import * as THREE from "three";
import { getPixarIrisTexture, getSkinMicroBumpTexture } from "./characterTextures";

// Typed helper for creating R3F elements inside a pure .ts module (zero JSX parser needed)
const h = React.createElement as (
  type: string | React.ComponentType<never>,
  props?: Record<string, unknown> | null,
  ...children: React.ReactNode[]
) => React.ReactElement;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function gauss3(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  cz: number,
  sx: number,
  sy: number,
  sz: number
): number {
  const dx = (x - cx) / sx;
  const dy = (y - cy) / sy;
  const dz = (z - cz) / sz;
  return Math.exp(-0.5 * (dx * dx + dy * dy + dz * dz));
}

/**
 * Normalized unit-head landmark positions (for createSculptedHeadGeometry at scale = 1.0).
 * Multiply coordinates & radii by your head scale (e.g. ~0.205m for Paijo, ~0.185m for Tole).
 */
export const HEAD_LANDMARKS = {
  paijo: {
    recommendedScale: 0.205,
    eyeLeft: [-0.345, 0.135, 0.818] as [number, number, number],
    eyeRight: [0.345, 0.135, 0.818] as [number, number, number],
    eyeRadius: 0.188,
    browLeft: [-0.345, 0.375, 0.898] as [number, number, number],
    browRight: [0.345, 0.375, 0.898] as [number, number, number],
    earLeft: [-1.03, -0.055, -0.04] as [number, number, number],
    earRight: [1.03, -0.055, -0.04] as [number, number, number],
    earScale: 0.215,
    noseTip: [0, -0.075, 1.165] as [number, number, number],
    mouth: [0, -0.372, 0.916] as [number, number, number],
    mouthWidth: 0.34,
    neckBase: [0, -0.88, -0.04] as [number, number, number],
  },
  tole: {
    recommendedScale: 0.185,
    eyeLeft: [-0.335, 0.145, 0.808] as [number, number, number],
    eyeRight: [0.335, 0.145, 0.808] as [number, number, number],
    eyeRadius: 0.212,
    browLeft: [-0.335, 0.405, 0.886] as [number, number, number],
    browRight: [0.335, 0.405, 0.886] as [number, number, number],
    earLeft: [-0.94, -0.045, -0.04] as [number, number, number],
    earRight: [0.94, -0.045, -0.04] as [number, number, number],
    earScale: 0.23,
    noseTip: [0, -0.058, 1.172] as [number, number, number],
    mouth: [0, -0.372, 0.906] as [number, number, number],
    mouthWidth: 0.35,
    neckBase: [0, -0.94, -0.05] as [number, number, number],
  },
} as const;

/**
 * Warm Pixar skin material with rosy subsurface sheen (#ffbfa3) and soft micro-bump.
 * When `map` (e.g. getPixarSkinTexture) is provided, albedo color is kept #ffffff to avoid
 * double-multiplying the skin tone; when omitted (arms/hands/ears/lids), `colorHex` is used.
 */
export function makeSkinMaterial(
  colorHex: string,
  map?: THREE.CanvasTexture,
  bumpMap?: THREE.CanvasTexture
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: map ? "#ffffff" : colorHex,
    map: map ?? null,
    bumpMap: bumpMap ?? getSkinMicroBumpTexture(),
    bumpScale: 0.0016,
    roughness: 0.58,
    metalness: 0.0,
    sheen: 0.38,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color("#ffbfa3"),
    clearcoat: 0.05,
    clearcoatRoughness: 0.64,
  });
}

/** Tactile Pixar fabric material with soft velvet/cotton sheen and woven bump response. */
export function makeClothMaterial(opts: {
  color?: string;
  map?: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
  roughness?: number;
  sheen?: number;
  sheenColor?: string;
  bumpScale?: number;
  side?: THREE.Side;
}): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: opts.color ?? "#ffffff",
    map: opts.map ?? null,
    bumpMap: opts.bumpMap ?? null,
    bumpScale: opts.bumpScale ?? 0.0035,
    roughness: opts.roughness ?? 0.86,
    metalness: 0.0,
    sheen: opts.sheen ?? 0.34,
    sheenRoughness: 0.78,
    sheenColor: new THREE.Color(opts.sheenColor ?? "#f4e7d6"),
    side: opts.side ?? THREE.FrontSide,
  });
}

/**
 * Analytically sculpted Pixar head mesh built from SphereGeometry(1, 72, 54, -Math.PI / 2).
 * UV u=0.5 faces +Z front center; seam hides at -Z back.
 * Features recessed orbital sockets, soft brow ridge, continuous upturned Pixar nose + alae/nostrils,
 * chubby cheeks & round chin ("paijo") or youthful heart-shaped cheeks & slim chin ("tole"),
 * lip mound, subtle oral seat, and recomputed smooth normals.
 */
export function createSculptedHeadGeometry(
  profile: "paijo" | "tole"
): THREE.BufferGeometry {
  const isPaijo = profile === "paijo";
  const geo = new THREE.SphereGeometry(1, 72, 54, -Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i);
    const ny = pos.getY(i);
    const nz = pos.getZ(i);

    let x = nx * (isPaijo ? 1.06 : 0.96);
    let y = ny * (isPaijo ? 0.96 : 1.03);
    let z = nz * (isPaijo ? 0.99 : 0.98);

    const sideSign = nx >= 0 ? 1 : -1;
    const absX = Math.abs(nx);

    if (isPaijo) {
      // Gentle crown/forehead taper so black velvet peci perches with cute pear silhouette
      const crownTaper = smoothstep(0.22, 0.88, ny);
      x *= 1 - 0.075 * crownTaper;

      // Slightly compact lower face height for cute rounded chubby Pixar proportions
      if (ny < 0) {
        y = ny * 0.92;
      }

      // Iconic plump lower chubby cheeks ("tembem")
      const cheekFull = gauss3(absX, ny, nz, 0.60, -0.20, 0.62, 0.34, 0.27, 0.44);
      x += sideSign * cheekFull * 0.132;
      z += cheekFull * 0.052;

      // Soft lower jowl roundness
      const jowl = gauss3(absX, ny, nz, 0.44, -0.50, 0.52, 0.36, 0.24, 0.44);
      x += sideSign * jowl * 0.050;
      y -= jowl * 0.018;

      // Soft full rounded chin
      const chin = gauss3(nx, ny, nz, 0, -0.74, 0.64, 0.34, 0.20, 0.34);
      y -= chin * 0.032;
      z += chin * 0.048;
    } else {
      // Youthful full upper cranium + compact heart-shaped lower face matching tole.png
      const crownFull = smoothstep(0.18, 0.72, ny);
      x *= 1 + 0.032 * crownFull;
      y = ny >= 0 ? ny * 0.98 : ny * 0.81;

      const jawTaper = smoothstep(-0.16, -0.80, ny);
      x *= 1 - 0.145 * jawTaper;

      // Higher youthful apple-cheek warmth (soft rounded heart silhouette, NOT lightbulb)
      const cheekApple = gauss3(absX, ny, nz, 0.50, -0.14, 0.72, 0.30, 0.24, 0.38);
      x += sideSign * cheekApple * 0.072;
      z += cheekApple * 0.038;

      // Compact cute youthful Pixar chin (~20% shorter than before)
      const chin = gauss3(nx, ny, nz, 0, -0.78, 0.58, 0.26, 0.18, 0.28);
      y -= chin * 0.022;
      z += chin * 0.046;
    }

    // Subtle flat forehead plane above brow ridge
    const forehead = gauss3(nx, ny, nz, 0, 0.52, 0.84, 0.40, 0.22, 0.30);
    z -= forehead * 0.026;

    // Front facial sculpt features (blended smoothly on +Z hemisphere)
    if (nz > 0.15) {
      // Recessed orbital eye sockets
      const eyeCx = isPaijo ? 0.35 : 0.34;
      const eyeCy = isPaijo ? 0.14 : 0.15;
      const eyeSocket = gauss3(
        absX,
        ny,
        nz,
        eyeCx,
        eyeCy,
        0.926,
        isPaijo ? 0.20 : 0.21,
        isPaijo ? 0.145 : 0.165,
        0.35
      );
      z -= eyeSocket * (isPaijo ? 0.092 : 0.098);

      // Soft sculpted brow ridge above sockets
      const browRidge = gauss3(absX, ny, nz, eyeCx, eyeCy + 0.20, 0.875, 0.24, 0.095, 0.30);
      z += browRidge * 0.032;

      // Gentle infraorbital cheek shelf catching warm top light under eyes
      const underEyeRim = gauss3(absX, ny, nz, eyeCx + 0.04, eyeCy - 0.18, 0.92, 0.22, 0.095, 0.30);
      z += underEyeRim * 0.028;

      // Smooth slender Pixar nasal bridge (gentle ski-slope, zero horizontal shelf!)
      const bridge = gauss3(nx, ny, nz, 0, 0.065, 0.995, 0.064, 0.115, 0.22);
      z += bridge * 0.048;

      // Cute narrow rounded upturned Pixar button nose (soft transition into philtrum below)
      const tipCy = isPaijo ? -0.072 : -0.058;
      const noseTip = gauss3(
        nx,
        ny,
        nz,
        0,
        tipCy,
        0.996,
        isPaijo ? 0.076 : 0.066,
        isPaijo ? 0.072 : 0.068,
        0.22
      );
      z += noseTip * (isPaijo ? 0.132 : 0.142);
      y += noseTip * (isPaijo ? 0.016 : 0.022);

      // Soft rounded side alae blended gently into cheeks (no sharp shelf overhang!)
      const alae = gauss3(absX, ny, nz, 0.076, tipCy - 0.028, 0.990, 0.052, 0.048, 0.20);
      z += alae * 0.026;
      x += sideSign * alae * 0.012;

      // Broad silky oral bed (subtle recess so wide 3D Pixar mouth seats flush with zero skin clipping)
      const oralSeat = gauss3(nx, ny, nz, 0, -0.37, 0.928, 0.28, 0.12, 0.28);
      z -= oralSeat * 0.024;

      // Gentle chin cushion contour below lower lip
      const mentolabial = gauss3(nx, ny, nz, 0, -0.54, 0.845, 0.20, 0.075, 0.24);
      z -= mentolabial * 0.016;
    }

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Organic sculpted Pixar outer ear with raised helix rim, recessed inner concha bowl,
 * subtle tragus, and plump rounded earlobe. Built at ~unit radius (scale by ~0.042m).
 */
export function createSculptedEarGeometry(side: -1 | 1): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 28, 22);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i);
    const ny = pos.getY(i);
    const nz = pos.getZ(i);

    // Charming round outward-angled Pixar ear (lifted rounder bottom lobe matching paijo.png & tole.png)
    const lobeFactor = 1.0 - 0.10 * smoothstep(-0.15, -0.85, ny);
    let x = nx * 0.54;
    let y = ny >= 0 ? ny * 1.32 : ny * 1.12;
    let z = nz * 1.04 * lobeFactor;

    // Slight gentle backward sweep toward upper helix
    z -= smoothstep(-0.3, 0.9, ny) * 0.16;

    // Outward-facing surface coordinate (front-outer side of ear)
    const isOuterFace = nx * side > -0.15;
    if (isOuterFace) {
      const rEdge = Math.hypot(ny * 0.92, (nz + 0.08) * 1.15);
      // Raised smooth helix rim along top, back, and outer contour
      const rim = Math.exp(-Math.pow((rEdge - 0.78) / 0.22, 2)) * smoothstep(-0.6, 0.2, ny);
      x += side * rim * 0.24;

      // Recessed inner concha bowl
      const concha = gauss3(nx * side, ny, nz, 0.5, -0.02, -0.04, 0.9, 0.42, 0.38);
      x -= side * concha * 0.34;

      // Subtle tragus bump on inner-front edge
      const tragus = gauss3(nx * side, ny, nz, 0.4, -0.12, 0.48, 0.8, 0.20, 0.22);
      x += side * tragus * 0.15;
    }

    // Cute compact rounded earlobe (zero vertical teardrop droop)
    const lobe = gauss3(nx, ny, nz, 0, -0.62, 0.08, 0.8, 0.30, 0.45);
    x += side * lobe * 0.12;
    y += lobe * 0.04;

    // Cup ear generously outward so ears read cleanly from front & 3/4 views
    const angleOut = side * 0.44;
    const rx = x * Math.cos(angleOut) + z * Math.sin(angleOut) + side * 0.20;
    const rz = -x * Math.sin(angleOut) + z * Math.cos(angleOut);

    pos.setXYZ(i, rx, y, rz);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Smooth lofted elliptical 3D hair strand along CatmullRomCurve3 using parallel-transport
 * (Bishop) frames so strands never twist/pinch, tapering smoothly to closed soft tips.
 */
export function createHairLockGeometry(
  points: [number, number, number][],
  radii: number[],
  flatten = 0.58
): THREE.BufferGeometry {
  const safePts =
    points.length >= 2
      ? points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
      : [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.05, 0)];
  const curve = new THREE.CatmullRomCurve3(safePts, false, "catmullrom", 0.45);

  const flat = clamp(flatten, 0.25, 1.0);
  const steps = Math.max(14, safePts.length * 6);
  const radialSegs = 12;

  const sampleRadius = (t: number): number => {
    if (radii.length === 0) return 0.02;
    if (radii.length === 1) return Math.max(0.0005, radii[0]);
    const scaled = clamp(t, 0, 1) * (radii.length - 1);
    const i0 = Math.floor(scaled);
    const i1 = Math.min(radii.length - 1, i0 + 1);
    const f = scaled - i0;
    return Math.max(0.0004, radii[i0] * (1 - f) + radii[i1] * f);
  };

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const tangents: THREE.Vector3[] = [];
  const centers: THREE.Vector3[] = [];
  for (let k = 0; k <= steps; k++) {
    const t = k / steps;
    centers.push(curve.getPoint(t));
    tangents.push(curve.getTangent(t).normalize());
  }

  // Parallel-transport frames along strand
  const normals: THREE.Vector3[] = [];
  const binormals: THREE.Vector3[] = [];
  const t0 = tangents[0];
  const refUp = Math.abs(t0.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  let prevN = new THREE.Vector3().crossVectors(refUp, t0).normalize();
  for (let k = 0; k <= steps; k++) {
    const tk = tangents[k];
    const proj = prevN.clone().addScaledVector(tk, -prevN.dot(tk));
    if (proj.lengthSq() > 1e-8) {
      prevN = proj.normalize();
    }
    const bk = new THREE.Vector3().crossVectors(tk, prevN).normalize();
    normals.push(prevN.clone());
    binormals.push(bk);
  }

  const ringStride = radialSegs + 1;
  for (let k = 0; k <= steps; k++) {
    const t = k / steps;
    const c = centers[k];
    const n = normals[k];
    const b = binormals[k];

    // Smooth dome start at root and tapered soft pointed tip at end
    const rootPinch = k === 0 ? 0.12 : k === 1 ? 0.78 : 1.0;
    const tipPinch = k === steps ? 0.04 : k === steps - 1 ? 0.52 : 1.0;
    const r = sampleRadius(t) * rootPinch * tipPinch;
    const rx = r;
    const ry = r * flat;

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const phi = u * Math.PI * 2;
      const cs = Math.cos(phi);
      const sn = Math.sin(phi);
      const vx = c.x + n.x * rx * cs + b.x * ry * sn;
      const vy = c.y + n.y * rx * cs + b.y * ry * sn;
      const vz = c.z + n.z * rx * cs + b.z * ry * sn;
      positions.push(vx, vy, vz);
      uvs.push(u, t);
    }
  }

  // Outward-facing quad triangulation
  for (let k = 0; k < steps; k++) {
    const row0 = k * ringStride;
    const row1 = (k + 1) * ringStride;
    for (let j = 0; j < radialSegs; j++) {
      const v00 = row0 + j;
      const v01 = row0 + j + 1;
      const v10 = row1 + j;
      const v11 = row1 + j + 1;
      indices.push(v00, v01, v10);
      indices.push(v01, v11, v10);
    }
  }

  // Close root and tip caps cleanly
  const rootCenterIdx = positions.length / 3;
  const startCap = centers[0].clone().addScaledVector(tangents[0], -sampleRadius(0) * 0.25);
  positions.push(startCap.x, startCap.y, startCap.z);
  uvs.push(0.5, 0);
  for (let j = 0; j < radialSegs; j++) {
    indices.push(rootCenterIdx, j + 1, j);
  }

  const tipCenterIdx = positions.length / 3;
  const endCap = centers[steps]
    .clone()
    .addScaledVector(tangents[steps], sampleRadius(1) * 0.35);
  positions.push(endCap.x, endCap.y, endCap.z);
  uvs.push(0.5, 1);
  const lastRow = steps * ringStride;
  for (let j = 0; j < radialSegs; j++) {
    indices.push(tipCenterIdx, lastRow + j, lastRow + j + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Smooth C1-continuous capsule-capped tapered limb centered at y = 0.
 * Shaft spans [+length/2 .. -length/2] with hemispherical tangent caps extending
 * radiusTop above and radiusBottom below — eliminates harsh cylinder rings at joints.
 */
export function createTaperedLimbGeometry(
  radiusTop: number,
  radiusBottom: number,
  length: number,
  segs = 28
): THREE.BufferGeometry {
  const rTop = Math.max(0.002, radiusTop);
  const rBot = Math.max(0.002, radiusBottom);
  const halfL = Math.max(0.002, length * 0.5);
  const capSegs = 10;

  // Exact tangent angle where tapered frustum meets top & bottom spherical caps
  const sinAlpha = clamp((rBot - rTop) / Math.max(length, 0.004), -0.82, 0.82);
  const alpha = Math.asin(sinAlpha);

  const pts: THREE.Vector2[] = [];
  // Bottom spherical cap from closed south pole (r=0) up to tangent latitude (alpha)
  for (let i = 0; i <= capSegs; i++) {
    const phi = -Math.PI * 0.5 + (i / capSegs) * (Math.PI * 0.5 + alpha);
    const r = i === 0 ? 0 : Math.max(0.0002, rBot * Math.cos(phi));
    const y = -halfL + rBot * Math.sin(phi);
    pts.push(new THREE.Vector2(r, y));
  }
  // Smooth intermediate shaft rings for silky shading
  const botTangY = -halfL + rBot * Math.sin(alpha);
  const botTangR = rBot * Math.cos(alpha);
  const topTangY = halfL + rTop * Math.sin(alpha);
  const topTangR = rTop * Math.cos(alpha);
  for (let m = 1; m <= 3; m++) {
    const f = m / 4;
    pts.push(
      new THREE.Vector2(
        botTangR * (1 - f) + topTangR * f,
        botTangY * (1 - f) + topTangY * f
      )
    );
  }
  // Top spherical cap from tangent latitude (alpha) up to closed north pole (r=0)
  for (let i = 0; i <= capSegs; i++) {
    const phi = alpha + (i / capSegs) * (Math.PI * 0.5 - alpha);
    const r = i === capSegs ? 0 : Math.max(0.0002, rTop * Math.cos(phi));
    const y = halfL + rTop * Math.sin(phi);
    pts.push(new THREE.Vector2(r, y));
  }

  const geo = new THREE.LatheGeometry(pts, segs);
  // Hide LatheGeometry UV/shading seam cleanly on back (-Z)
  geo.rotateY(Math.PI);
  geo.computeVertexNormals();

  // Enforce clean axial pole normals (eliminates tiny black pinhole shadow dots on fingertips!)
  const posAttr = geo.attributes.position as THREE.BufferAttribute;
  const normAttr = geo.attributes.normal as THREE.BufferAttribute;
  const southY = -halfL - rBot;
  const northY = halfL + rTop;
  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i);
    if (y <= southY + 1e-4) {
      normAttr.setXYZ(i, 0, -1, 0);
    } else if (y >= northY - 1e-4) {
      normAttr.setXYZ(i, 0, 1, 0);
    }
  }
  normAttr.needsUpdate = true;
  return geo;
}

// Cached unit-scale spherical iris dome geometry with planar front-projected UVs (zero polar pinch)
let cachedIrisDomeGeo: THREE.BufferGeometry | null = null;
function getIrisDomeGeometry(): THREE.BufferGeometry {
  if (cachedIrisDomeGeo) return cachedIrisDomeGeo;

  const coneAngle = 0.62; // ~35.5 deg half-angle -> iris fills ~52% of eyeball radius
  const rings = 14;
  const segs = 32;
  const maxR = Math.sin(coneAngle);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rings; r++) {
    const theta = (r / rings) * coneAngle;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    for (let j = 0; j <= segs; j++) {
      const phi = (j / segs) * Math.PI * 2;
      const x = sinT * Math.cos(phi);
      const y = sinT * Math.sin(phi);
      const z = cosT;
      positions.push(x, y, z);
      uvs.push(0.5 + (x / maxR) * 0.49, 0.5 + (y / maxR) * 0.49);
    }
  }

  const stride = segs + 1;
  for (let r = 0; r < rings; r++) {
    for (let j = 0; j < segs; j++) {
      const v00 = r * stride + j;
      const v01 = r * stride + j + 1;
      const v10 = (r + 1) * stride + j;
      const v11 = (r + 1) * stride + j + 1;
      indices.push(v00, v10, v01);
      indices.push(v10, v11, v01);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  cachedIrisDomeGeo = geo;
  return geo;
}

// Cached unit-scale upper lashline & happy-squint arc geometries per side
const lashGeoCache = new Map<string, THREE.BufferGeometry>();
function getUpperLashGeo(side: -1 | 1): THREE.BufferGeometry {
  const key = `lash_${side}`;
  const cached = lashGeoCache.get(key);
  if (cached) return cached;

  const pts: [number, number, number][] = [];
  const rads: number[] = [];
  const count = 9;
  const lidR = 1.095;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1); // 0 = inner corner, 1 = outer temple corner
    const ang = side * (-1.02 + u * 2.18);
    const lift = Math.sin(u * Math.PI) * 0.045 + u * 0.035;
    pts.push([lidR * Math.sin(ang), lift, lidR * Math.cos(ang)]);
    const thick = 0.055 + Math.sin(u * Math.PI) * 0.048 + u * 0.025;
    rads.push(thick);
  }
  const geo = createHairLockGeometry(pts, rads, 0.62);
  lashGeoCache.set(key, geo);
  return geo;
}

function getHappySquintGeo(side: -1 | 1): THREE.BufferGeometry {
  const key = `squint_${side}`;
  const cached = lashGeoCache.get(key);
  if (cached) return cached;

  const pts: [number, number, number][] = [];
  const rads: number[] = [];
  const count = 9;
  const rArc = 1.12;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const t = u * 2 - 1; // -1 .. +1
    const ang = side * (t * 0.96);
    // Joyful upward crescent arch matching paijo.png & tole.png laughing eyes
    const yArch = 0.24 - t * t * 0.42 + t * 0.04;
    const zPos = Math.sqrt(Math.max(0.15, rArc * rArc - Math.pow(rArc * Math.sin(ang), 2) - yArch * yArch * 0.35));
    pts.push([rArc * Math.sin(ang), yArch, zPos]);
    rads.push(0.055 + Math.sin(u * Math.PI) * 0.055);
  }
  const geo = createHairLockGeometry(pts, rads, 0.58);
  lashGeoCache.set(key, geo);
  return geo;
}

export type PixarEye3DProps = {
  side: -1 | 1;
  radius?: number;
  lookX?: number;
  lookY?: number;
  upperLid?: number;
  lowerLid?: number;
  happySquint?: number;
  irisTone?: "darkChestnut" | "warmHazel";
  skinColor?: string;
};

/**
 * Recessed glossy Pixar eye with MeshPhysicalMaterial clearcoat cornea, high-res radial iris,
 * dual specular catchlight dots, sculpted 3D curved upper & lower eyelids with dark lashline rim,
 * and joyful curved happy-laugh squint support.
 */
export const PixarEye3D: React.FC<PixarEye3DProps> = ({
  side,
  radius = 0.038,
  lookX = 0,
  lookY = 0,
  upperLid = 0.22,
  lowerLid = 0.08,
  happySquint = 0,
  irisTone = "darkChestnut",
  skinColor = "#efb892",
}) => {
  const irisTex = useMemo(() => getPixarIrisTexture(irisTone), [irisTone]);
  const irisDomeGeo = useMemo(() => getIrisDomeGeometry(), []);
  const upperLashGeo = useMemo(() => getUpperLashGeo(side), [side]);
  const squintArcGeo = useMemo(() => getHappySquintGeo(side), [side]);

  const scleraMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#faf6f0",
        roughness: 0.08,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        reflectivity: 0.9,
      }),
    []
  );

  const irisMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: irisTex,
        roughness: 0.10,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        reflectivity: 0.95,
      }),
    [irisTex]
  );

  const lidMat = useMemo(() => makeSkinMaterial(skinColor), [skinColor]);
  const lashMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#1b1310",
        roughness: 0.78,
        sheen: 0.2,
        sheenColor: new THREE.Color("#3b2a22"),
      }),
    []
  );
  const lowerRimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d99d80",
        roughness: 0.68,
      }),
    []
  );

  const lx = clamp(lookX, -1, 1);
  const ly = clamp(lookY, -1, 1);
  const sq = clamp(happySquint, 0, 1);
  const up = clamp(Math.max(upperLid, sq * 0.92), 0, 1);
  const lo = clamp(Math.max(lowerLid, sq * 0.85), 0, 1);

  // Positive rotation.x lowers the upper hemisphere front rim down across the eyeball
  const upperRotX = -0.68 + up * 1.14;
  // Positive rotation.x keeps lower hemisphere front rim down; lowering it raises lower lid
  const lowerRotX = 0.72 - lo * 0.86;
  const lidTiltZ = side * (0.045 - up * 0.025);
  const showCatchlights = up < 0.86 && sq < 0.55;

  return h(
    "group",
    { scale: [radius, radius, radius] },
    // Glossy eyeball sclera
    h(
      "mesh",
      { material: scleraMat, castShadow: false, receiveShadow: true },
      h("sphereGeometry", { args: [1.0, 32, 24] })
    ),
    // Articulated iris dome rotating cleanly with (lookX, lookY)
    h(
      "group",
      { rotation: [-ly * 0.34, lx * 0.44, 0] },
      h("mesh", {
        geometry: irisDomeGeo,
        material: irisMat,
        scale: [1.012, 1.012, 1.012],
      })
    ),
    // Dual crisp Pixar specular catchlights (primary upper-left + fill lower-right)
    showCatchlights
      ? h(
          "group",
          { rotation: [-ly * 0.16, lx * 0.20, 0] },
          h(
            "mesh",
            { position: [-0.24, 0.25, 0.985], scale: [1.0, 0.92, 0.45] },
            h("sphereGeometry", { args: [0.135, 14, 12] }),
            h("meshBasicMaterial", { color: "#ffffff" })
          ),
          h(
            "mesh",
            { position: [0.22, -0.19, 0.988], scale: [1.0, 1.0, 0.45] },
            h("sphereGeometry", { args: [0.062, 10, 10] }),
            h("meshBasicMaterial", { color: "#fff8ee" })
          )
        )
      : null,
    // Sculpted curved 3D upper eyelid + attached dark lashline rim
    h(
      "group",
      { rotation: [upperRotX, 0, lidTiltZ] },
      h(
        "mesh",
        { material: lidMat, castShadow: true, receiveShadow: true },
        h("sphereGeometry", {
          args: [1.078, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.51],
        })
      ),
      // Soft upper eyelid crease fold ridge
      h(
        "mesh",
        {
          material: lidMat,
          position: [0, 0.16, 0.02],
          rotation: [Math.PI * 0.44, 0, 0],
        },
        h("torusGeometry", { args: [1.075, 0.045, 8, 24, Math.PI] })
      ),
      // Crisp dark espresso lashline riding exact lid edge
      sq < 0.5
        ? h("mesh", { geometry: upperLashGeo, material: lashMat })
        : null
    ),
    // Sculpted curved 3D lower eyelid + subtle warm lower rim
    h(
      "group",
      { rotation: [lowerRotX, 0, -side * 0.03] },
      h(
        "mesh",
        { material: lidMat, receiveShadow: true },
        h("sphereGeometry", {
          args: [1.072, 26, 14, 0, Math.PI * 2, Math.PI * 0.49, Math.PI * 0.51],
        })
      ),
      h(
        "mesh",
        {
          material: lowerRimMat,
          rotation: [Math.PI * 0.5, 0, 0],
        },
        h("torusGeometry", { args: [1.072, 0.015, 8, 22, Math.PI] })
      )
    ),
    // Joyful arched happy-laugh crescent crease (paijo.png / tole.png laugh pose)
    sq >= 0.45
      ? h("mesh", {
          geometry: squintArcGeo,
          material: lashMat,
          scale: [1, 0.85 + sq * 0.25, 1],
        })
      : null
  );
};

export type PixarBrow3DProps = {
  side: -1 | 1;
  thickness?: number;
  length?: number;
  arch?: number;
  tilt?: number;
  lift?: number;
  color?: string;
};

/**
 * Sculpted 3D tapered Pixar eyebrow curving smoothly around the brow ridge.
 * `tilt` > 0 slants inner brow down (smug/determined); `tilt` < 0 lifts inner brow (worried/sad).
 */
export const PixarBrow3D: React.FC<PixarBrow3DProps> = ({
  side,
  thickness = 0.011,
  length = 0.068,
  arch = 0.008,
  tilt = 0,
  lift = 0,
  color = "#171415",
}) => {
  const archQ = Math.round(clamp(arch, -0.02, 0.03) * 400) / 400;

  const browGeo = useMemo(() => {
    const halfL = length * 0.5;
    const pts: [number, number, number][] = [];
    const rads: number[] = [];
    const n = 7;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1); // 0 = inner nose side, 1 = outer temple tail
      const x = side * (-halfL + u * length);
      // Natural Pixar arch peaking around u = 0.62
      const peak = Math.sin(Math.pow(u, 0.85) * Math.PI);
      const y = peak * archQ + (u - 0.5) * 0.002;
      // Wrap backward gently around forehead curvature
      const t = u * 2 - 1;
      const z = -halfL * 0.28 * t * t;
      pts.push([x, y, z]);
      // Thick rounded inner head tapering gracefully to outer tail (matches paijo.png inset!)
      const taper = 1.0 - 0.58 * Math.pow(u, 1.55);
      rads.push(thickness * (0.85 + 0.28 * Math.sin(u * Math.PI * 0.8)) * taper);
    }
    return createHairLockGeometry(pts, rads, 0.58);
  }, [side, thickness, length, archQ]);

  const browMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        roughness: 0.78,
        metalness: 0.0,
        sheen: 0.24,
        sheenColor: new THREE.Color("#3a3230"),
      }),
    [color]
  );

  return h(
    "group",
    {
      position: [0, lift, 0],
      rotation: [0, -side * 0.14, side * tilt],
    },
    h("mesh", { geometry: browGeo, material: browMat, castShadow: true })
  );
};

function createCurvedMouthRibbon(
  halfW: number,
  tRange: number,
  topFn: (t: number) => number,
  botFn: (t: number) => number,
  zFn: (t: number) => number,
  segs = 14
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const t = (u * 2 - 1) * tRange;
    const x = t * halfW;
    const yTop = topFn(t);
    const yBot = Math.min(yTop - 0.0005, botFn(t));
    const z = zFn(t);
    positions.push(x, yTop, z);
    uvs.push(u, 1);
    positions.push(x, yBot, z);
    uvs.push(u, 0);
  }

  for (let i = 0; i < segs; i++) {
    const top0 = i * 2;
    const bot0 = top0 + 1;
    const top1 = top0 + 2;
    const bot1 = top0 + 3;
    indices.push(top0, bot0, top1);
    indices.push(bot0, bot1, top1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export type PixarMouth3DProps = {
  width?: number;
  open?: number;
  mouthO?: number;
  mouthWide?: number;
  smile?: number;
  smirk?: number;
  frown?: number;
  showTeeth?: boolean;
  lipColor?: string;
};

/**
 * Expressive 3D Pixar mouth with curved recessed oral cavity, curved upper teeth arch,
 * soft pink tongue, and sculpted 3D upper & lower lips morphing across 3-band lip-sync
 * and comedy expressions (smug smirk, broad grin, hearty laugh, shocked O, grumpy frown).
 */
export const PixarMouth3D: React.FC<PixarMouth3DProps> = ({
  width = 0.068,
  open = 0,
  mouthO = 0,
  mouthWide = 0,
  smile = 0.25,
  smirk = 0,
  frown = 0,
  showTeeth = true,
  lipColor = "#c97b67",
}) => {
  // Light quantization keeps Remotion animation buttery smooth while capping mesh rebuilds
  const q = (v: number, lo: number, hi: number) => Math.round(clamp(v, lo, hi) * 32) / 32;
  const op = q(open, 0, 1);
  const mo = q(mouthO, 0, 1);
  const mw = q(mouthWide, 0, 1);
  const sm = q(smile, 0, 1);
  const sk = q(smirk, -1, 1);
  const fr = q(frown, 0, 1);

  const toothGrinOpen = showTeeth ? Math.max(0, sm - 0.35) * 0.36 : 0;
  const visOpen = clamp(Math.max(op, mo * 0.68, toothGrinOpen), 0, 1);

  // Expressive Pixar width (~1.82x raw landmark width so smiles/laughs read generously!)
  const effW = width * 1.82;

  const {
    upperLipGeo,
    lowerLipGeo,
    seamGeo,
    cavityGeo,
    teethGeo,
    lowerTeethGeo,
    tonguePos,
    tongueScale,
  } = useMemo(() => {
    const halfW =
      effW * 0.5 * clamp(0.86 - mo * 0.36 + mw * 0.24 + sm * 0.18 - fr * 0.06, 0.42, 1.24);
    const yLeft = (sm * 0.19 - fr * 0.17 - sk * 0.09) * effW;
    const yRight = (sm * 0.19 - fr * 0.17 + sk * 0.22) * effW;
    // Generous Pixar vertical opening (tall oval on shocked O, wide D-arch on smile/laugh)
    const openH = visOpen * effW * (0.28 + mo * 0.18);

    const cornerLerp = (t: number) => yLeft * (0.5 - 0.5 * t) + yRight * (0.5 + 0.5 * t);
    const arch = (t: number) => Math.max(0, 1 - t * t);

    const yUpperAt = (t: number) => {
      const a = arch(t);
      const bow = -0.014 * effW * Math.exp(-Math.pow(t / 0.20, 2)) * (1 - mo * 0.7);
      // Classic Pixar D-smile keeps upper lip gently curved while corners lift cleanly
      const smileCurve = -sm * 0.055 * effW * a + fr * 0.08 * effW * a;
      return cornerLerp(t) + a * (openH * 0.30 + smileCurve) + bow;
    };

    const yLowerAt = (t: number) => {
      const a = arch(t);
      const smileDip = -sm * 0.065 * effW * a + fr * 0.07 * effW * a;
      return cornerLerp(t) - a * (openH * 0.98 - smileDip);
    };

    // Gentle forward-offset contour hugs sculpted oral bed so mouth corners NEVER bury in cheeks
    const zWrap = (t: number) => effW * 0.048 - halfW * 0.20 * t * t;

    const lipSamples = 11;
    const upperPts: [number, number, number][] = [];
    const upperRads: number[] = [];
    const lowerPts: [number, number, number][] = [];
    const lowerRads: number[] = [];
    const seamPts: [number, number, number][] = [];
    const seamRads: number[] = [];

    // Sleek soft Pixar lip rim (natural boyish lip contour, NOT thick pink pill)
    const baseLipR = effW * 0.036;
    for (let i = 0; i < lipSamples; i++) {
      const t = (i / (lipSamples - 1)) * 2 - 1;
      const x = t * halfW;
      const z = zWrap(t);
      const belly = Math.sqrt(Math.max(0.06, 1 - t * t));

      const yu = yUpperAt(t);
      const yl = yLowerAt(t);
      const closedShift = visOpen < 0.07 ? baseLipR * 0.42 * belly : 0;

      upperPts.push([x, yu + closedShift, z + baseLipR * 0.45 * belly]);
      upperRads.push(baseLipR * (0.38 + 0.56 * belly));

      lowerPts.push([x, yl - closedShift, z + baseLipR * 0.40 * belly]);
      lowerRads.push(baseLipR * (0.38 + 0.68 * belly));

      seamPts.push([x, (yu + yl) * 0.5, z + baseLipR * 0.62 * belly]);
      seamRads.push(baseLipR * (0.34 + 0.28 * belly));
    }

    const upperGeo = createHairLockGeometry(upperPts, upperRads, 0.68);
    const lowerGeo = createHairLockGeometry(lowerPts, lowerRads, 0.72);
    const lineGeo =
      visOpen < 0.08 ? createHairLockGeometry(seamPts, seamRads, 0.55) : null;

    let cavGeo: THREE.BufferGeometry | null = null;
    let upTeethGeo: THREE.BufferGeometry | null = null;
    let loTeethGeo: THREE.BufferGeometry | null = null;

    if (visOpen >= 0.06) {
      // Dark burgundy oral interior strictly IN FRONT of face mesh & neatly inside lip outline
      cavGeo = createCurvedMouthRibbon(
        halfW,
        0.95,
        (t) => yUpperAt(t) + effW * 0.004,
        (t) => yLowerAt(t) - effW * 0.004,
        (t) => zWrap(t) - effW * 0.028 - effW * 0.014 * (1 - t * t),
        16
      );
      if (showTeeth) {
        const teethH = Math.min(openH * 0.64, effW * 0.112);
        const upRange = 0.76;
        // Smooth cosine-tapered biting edge rounds & lifts outer corners cleanly (zero canine spikes!)
        upTeethGeo = createCurvedMouthRibbon(
          halfW,
          upRange,
          (t) => yUpperAt(t) + effW * 0.003,
          (t) => {
            const u = clamp(Math.abs(t) / upRange, 0, 1);
            const roundEdge = Math.pow(Math.cos(u * Math.PI * 0.5), 0.78);
            const bitingY = yUpperAt(t) - teethH * roundEdge;
            return Math.max(yLowerAt(t) + effW * 0.012, bitingY);
          },
          (t) => zWrap(t) - effW * 0.011,
          16
        );
        if (visOpen > 0.58) {
          const loH = effW * 0.046;
          const loRange = 0.58;
          loTeethGeo = createCurvedMouthRibbon(
            halfW,
            loRange,
            (t) => {
              const u = clamp(Math.abs(t) / loRange, 0, 1);
              const roundEdge = Math.pow(Math.cos(u * Math.PI * 0.5), 0.78);
              return Math.min(yUpperAt(t) - effW * 0.036, yLowerAt(t) + loH * roundEdge);
            },
            (t) => yLowerAt(t) - effW * 0.002,
            (t) => zWrap(t) - effW * 0.016,
            12
          );
        }
      }
    }

    const midLowerY = yLowerAt(0);
    return {
      upperLipGeo: upperGeo,
      lowerLipGeo: lowerGeo,
      seamGeo: lineGeo,
      cavityGeo: cavGeo,
      teethGeo: upTeethGeo,
      lowerTeethGeo: loTeethGeo,
      tonguePos: [0, midLowerY + openH * 0.26, zWrap(0) - effW * 0.020] as [
        number,
        number,
        number,
      ],
      tongueScale: [
        halfW * 0.54,
        Math.max(0.004, openH * 0.30),
        effW * 0.034,
      ] as [number, number, number],
    };
  }, [effW, visOpen, mo, mw, sm, sk, fr, showTeeth]);

  const lipMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: lipColor,
        roughness: 0.48,
        metalness: 0.0,
        sheen: 0.3,
        sheenColor: new THREE.Color("#ffd0be"),
        clearcoat: 0.18,
        clearcoatRoughness: 0.45,
      }),
    [lipColor]
  );

  const seamMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5e281f", roughness: 0.65 }),
    []
  );
  const cavityMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#380d14",
        roughness: 0.85,
        side: THREE.DoubleSide,
      }),
    []
  );
  const teethMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#fbf8f2",
        roughness: 0.18,
        clearcoat: 0.65,
        clearcoatRoughness: 0.15,
        side: THREE.DoubleSide,
      }),
    []
  );
  const tongueMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#d96b70",
        roughness: 0.46,
        clearcoat: 0.22,
        clearcoatRoughness: 0.35,
      }),
    []
  );

  return h(
    "group",
    null,
    cavityGeo ? h("mesh", { geometry: cavityGeo, material: cavityMat }) : null,
    teethGeo ? h("mesh", { geometry: teethGeo, material: teethMat }) : null,
    lowerTeethGeo ? h("mesh", { geometry: lowerTeethGeo, material: teethMat }) : null,
    visOpen > 0.16
      ? h(
          "mesh",
          { position: tonguePos, scale: tongueScale, material: tongueMat },
          h("sphereGeometry", { args: [1, 14, 10] })
        )
      : null,
    seamGeo ? h("mesh", { geometry: seamGeo, material: seamMat }) : null,
    h("mesh", { geometry: upperLipGeo, material: lipMat, castShadow: true }),
    h("mesh", { geometry: lowerLipGeo, material: lipMat, castShadow: true })
  );
};

export type PixarHandPose =
  | "relaxed"
  | "point"
  | "holdGlass"
  | "holdPhone"
  | "fist"
  | "open"
  | "peace";

export type PixarHand3DProps = {
  side: -1 | 1;
  pose?: PixarHandPose;
  skinColor?: string;
  scale?: number;
};

type FingerCurl = { base: number; tip: number; splay: number };

const HAND_POSE_PRESETS: Record<
  PixarHandPose,
  {
    thumbBase: [number, number, number];
    thumbTip: number;
    fingers: [FingerCurl, FingerCurl, FingerCurl, FingerCurl]; // index, middle, ring, pinky
  }
> = {
  relaxed: {
    thumbBase: [0.22, 0.35, -0.35],
    thumbTip: 0.22,
    fingers: [
      { base: 0.28, tip: 0.24, splay: 0.04 },
      { base: 0.34, tip: 0.28, splay: 0.0 },
      { base: 0.42, tip: 0.36, splay: -0.04 },
      { base: 0.52, tip: 0.44, splay: -0.08 },
    ],
  },
  point: {
    thumbBase: [0.48, 0.72, -0.58],
    thumbTip: 0.42,
    fingers: [
      { base: 0.04, tip: 0.04, splay: 0.02 },
      { base: 1.28, tip: 1.15, splay: -0.02 },
      { base: 1.38, tip: 1.22, splay: -0.04 },
      { base: 1.44, tip: 1.25, splay: -0.06 },
    ],
  },
  holdGlass: {
    thumbBase: [0.35, 0.22, -0.45],
    thumbTip: 0.38,
    fingers: [
      { base: 0.68, tip: 0.62, splay: 0.03 },
      { base: 0.74, tip: 0.68, splay: 0.0 },
      { base: 0.78, tip: 0.72, splay: -0.03 },
      { base: 0.84, tip: 0.76, splay: -0.05 },
    ],
  },
  holdPhone: {
    thumbBase: [0.18, 0.25, -0.32],
    thumbTip: 0.26,
    fingers: [
      { base: 0.56, tip: 0.58, splay: 0.06 },
      { base: 0.68, tip: 0.66, splay: 0.01 },
      { base: 0.74, tip: 0.70, splay: -0.03 },
      { base: 0.80, tip: 0.74, splay: -0.06 },
    ],
  },
  fist: {
    thumbBase: [0.58, 0.88, -0.72],
    thumbTip: 0.56,
    fingers: [
      { base: 1.32, tip: 1.28, splay: 0.0 },
      { base: 1.38, tip: 1.32, splay: 0.0 },
      { base: 1.42, tip: 1.34, splay: -0.02 },
      { base: 1.46, tip: 1.36, splay: -0.04 },
    ],
  },
  open: {
    thumbBase: [0.06, -0.18, -0.58],
    thumbTip: 0.08,
    fingers: [
      { base: 0.10, tip: 0.08, splay: 0.18 },
      { base: 0.08, tip: 0.08, splay: 0.05 },
      { base: 0.10, tip: 0.10, splay: -0.07 },
      { base: 0.14, tip: 0.12, splay: -0.18 },
    ],
  },
  peace: {
    thumbBase: [0.54, 0.78, -0.60],
    thumbTip: 0.45,
    fingers: [
      { base: 0.05, tip: 0.05, splay: 0.16 },
      { base: 0.05, tip: 0.05, splay: -0.14 },
      { base: 1.38, tip: 1.25, splay: -0.04 },
      { base: 1.44, tip: 1.28, splay: -0.06 },
    ],
  },
};

// Shared cached finger phalanx geometries so PixarHand3D allocates zero geometry per frame
let cachedHandGeos: {
  palm: THREE.BufferGeometry;
  thumbPad: THREE.BufferGeometry;
  fProx: THREE.BufferGeometry[];
  fDist: THREE.BufferGeometry[];
  tProx: THREE.BufferGeometry;
  tDist: THREE.BufferGeometry;
} | null = null;

function getHandGeos() {
  if (cachedHandGeos) return cachedHandGeos;
  // ~15% fuller, softer Pixar hands with 18-seg smooth tapered phalanges & clean pole normals
  const fingerSpecs = [
    { len: 0.026, r0: 0.0079, r1: 0.0066 }, // index
    { len: 0.029, r0: 0.0082, r1: 0.0068 }, // middle
    { len: 0.027, r0: 0.0076, r1: 0.0062 }, // ring
    { len: 0.022, r0: 0.0068, r1: 0.0055 }, // pinky
  ];
  const palm = new THREE.SphereGeometry(1, 22, 16);
  palm.scale(0.0182, 0.0305, 0.0282);
  const thumbPad = new THREE.SphereGeometry(1, 16, 14);
  thumbPad.scale(0.014, 0.0205, 0.0175);

  cachedHandGeos = {
    palm,
    thumbPad,
    fProx: fingerSpecs.map((f) => createTaperedLimbGeometry(f.r0, f.r1, f.len * 0.56, 18)),
    fDist: fingerSpecs.map((f) =>
      createTaperedLimbGeometry(f.r1 * 0.96, f.r1 * 0.78, f.len * 0.48, 18)
    ),
    tProx: createTaperedLimbGeometry(0.0094, 0.0080, 0.020, 18),
    tDist: createTaperedLimbGeometry(0.0080, 0.0065, 0.018, 18),
  };
  return cachedHandGeos;
}

/**
 * Articulated Pixar hand anchored at the wrist (0, 0, 0), extending along -Y,
 * with palm facing inward (-side * X) and thumb forward (+Z).
 */
export const PixarHand3D: React.FC<PixarHand3DProps> = ({
  side,
  pose = "relaxed",
  skinColor = "#efb892",
  scale = 1,
}) => {
  const skinMat = useMemo(() => makeSkinMaterial(skinColor), [skinColor]);
  const geos = useMemo(() => getHandGeos(), []);
  const preset = HAND_POSE_PRESETS[pose];

  const fingerZ = [0.020, 0.0066, -0.0068, -0.0196];
  const fingerY = [-0.048, -0.051, -0.049, -0.0445];
  const proxLen = [0.0165, 0.0185, 0.017, 0.0138];
  const distLen = [0.0135, 0.015, 0.014, 0.0112];

  // Positive curl folds fingers INWARD toward the palm (-side * X).
  // Rotation around Z by (-side * curl) swings -Y toward (-side * X)!
  // Verify: Ry/Rz: for (0, -1, 0), Rz(theta)*(0, -1, 0) = (sin(theta), -cos(theta), 0).
  // When side = -1 (left arm, palm faces +X): -side * curl = +curl => x = +sin(curl) (+X inward!).
  // When side = +1 (right arm, palm faces -X): -side * curl = -curl => x = -sin(curl) (-X inward!).
  const fingerNodes = fingerZ.map((fz, i) => {
    const f = preset.fingers[i];
    return h(
      "group",
      {
        key: i,
        position: [0, fingerY[i], fz],
        rotation: [f.splay, 0, -side * f.base],
      },
      h("mesh", {
        geometry: geos.fProx[i],
        material: skinMat,
        position: [0, -proxLen[i] * 0.5, 0],
        castShadow: true,
      }),
      h(
        "group",
        {
          position: [0, -proxLen[i], 0],
          rotation: [0, 0, -side * f.tip],
        },
        h("mesh", {
          geometry: geos.fDist[i],
          material: skinMat,
          position: [0, -distLen[i] * 0.5, 0],
          castShadow: true,
        })
      )
    );
  });

  const [tbX, tbY, tbZ] = preset.thumbBase;

  return h(
    "group",
    { scale: [scale, scale, scale] },
    // Soft sculpted rounded Pixar palm
    h("mesh", {
      geometry: geos.palm,
      material: skinMat,
      position: [0, -0.023, 0],
      castShadow: true,
      receiveShadow: true,
    }),
    // Plump thenar thumb base pad
    h("mesh", {
      geometry: geos.thumbPad,
      material: skinMat,
      position: [-side * 0.007, -0.019, 0.017],
      castShadow: true,
    }),
    // Articulated 2-segment opposable thumb
    h(
      "group",
      {
        position: [-side * 0.008, -0.018, 0.022],
        rotation: [-0.52 + tbX, side * tbY, -side * (0.28 - tbZ)],
      },
      h("mesh", {
        geometry: geos.tProx,
        material: skinMat,
        position: [0, -0.010, 0],
        castShadow: true,
      }),
      h(
        "group",
        {
          position: [0, -0.019, 0],
          rotation: [0.14, 0, -side * preset.thumbTip],
        },
        h("mesh", {
          geometry: geos.tDist,
          material: skinMat,
          position: [0, -0.009, 0],
          castShadow: true,
        })
      )
    ),
    ...fingerNodes
  );
};

export type PixarFootSandal3DProps = {
  side: -1 | 1;
  skinColor?: string;
  strapColor?: string;
  soleColor?: string;
  scale?: number;
};

type FootSandalGeoSet = {
  sole: THREE.BufferGeometry;
  footBody: THREE.BufferGeometry;
  heel: THREE.BufferGeometry;
  toeGeos: THREE.BufferGeometry[];
  strapInner: THREE.BufferGeometry;
  strapOuter: THREE.BufferGeometry;
  toePost: THREE.BufferGeometry;
};

const footGeoCache = new Map<number, FootSandalGeoSet>();

function getFootSandalGeos(side: -1 | 1): FootSandalGeoSet {
  const cached = footGeoCache.get(side);
  if (cached) return cached;

  // Organic contoured sandal sole in XZ plane (Shape x -> world X, Shape y -> world -Z after rotX -PI/2)
  const s = new THREE.Shape();
  const inner = -side; // big-toe side
  const outer = side; // pinky-toe side
  s.moveTo(0, 0.048); // back heel (world z = -0.048)
  s.bezierCurveTo(outer * 0.036, 0.048, outer * 0.044, 0.012, outer * 0.048, -0.022);
  s.bezierCurveTo(outer * 0.056, -0.068, outer * 0.052, -0.118, outer * 0.022, -0.136);
  s.bezierCurveTo(inner * 0.012, -0.148, inner * 0.046, -0.136, inner * 0.048, -0.096);
  s.bezierCurveTo(inner * 0.048, -0.058, inner * 0.036, -0.020, inner * 0.034, 0.016);
  s.bezierCurveTo(inner * 0.032, 0.042, inner * 0.018, 0.048, 0, 0.048);

  const sole = new THREE.ExtrudeGeometry(s, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.0045,
    bevelSize: 0.004,
    bevelSegments: 3,
    curveSegments: 16,
  });
  sole.rotateX(-Math.PI / 2);
  sole.translate(0, -0.052, 0); // bottom of bevel sits cleanly at y = -0.0565
  sole.computeVertexNormals();

  // Smooth sculpted foot body (arched instep + forefoot pad)
  const footBody = new THREE.SphereGeometry(1, 22, 16);
  const fPos = footBody.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < fPos.count; i++) {
    const nx = fPos.getX(i);
    const ny = fPos.getY(i);
    const nz = fPos.getZ(i);
    // Wider at forefoot (+Z), narrower at heel (-Z), flat bottom resting on sandal footbed
    const widthProfile = 1.0 + 0.16 * smoothstep(-0.3, 0.7, nz);
    const archSlope = 1.0 - 0.42 * smoothstep(-0.2, 0.85, nz);
    const x = nx * 0.039 * widthProfile;
    const y = ny < 0 ? ny * 0.012 : ny * 0.030 * archSlope;
    const z = nz * 0.068;
    fPos.setXYZ(i, x, y, z);
  }
  fPos.needsUpdate = true;
  footBody.computeVertexNormals();

  const heel = new THREE.SphereGeometry(0.030, 16, 12);
  heel.scale(0.95, 0.92, 1.05);

  // 5 individual tapered cute Pixar toes (big toe -> pinky)
  const toeSpecs = [
    { r0: 0.0122, r1: 0.0102, len: 0.022 }, // big toe
    { r0: 0.0092, r1: 0.0076, len: 0.020 }, // 2nd
    { r0: 0.0084, r1: 0.0068, len: 0.017 }, // 3rd
    { r0: 0.0076, r1: 0.0062, len: 0.014 }, // 4th
    { r0: 0.0068, r1: 0.0054, len: 0.010 }, // pinky
  ];
  const toeGeos = toeSpecs.map((ts) => {
    const tg = createTaperedLimbGeometry(ts.r0, ts.r1, ts.len, 12);
    tg.rotateX(Math.PI / 2); // align along +Z forward
    return tg;
  });

  // V-shaped thong flip-flop straps curving cleanly over instep (zero foot clipping)
  const strapInner = createHairLockGeometry(
    [
      [inner * 0.012, -0.020, 0.098],
      [inner * 0.024, -0.004, 0.072],
      [inner * 0.040, -0.007, 0.040],
      [inner * 0.044, -0.026, 0.014],
      [inner * 0.040, -0.044, 0.004],
    ],
    [0.0075, 0.0105, 0.0115, 0.0105, 0.0085],
    0.42
  );

  const strapOuter = createHairLockGeometry(
    [
      [inner * 0.012, -0.020, 0.098],
      [outer * 0.010, -0.004, 0.072],
      [outer * 0.038, -0.008, 0.038],
      [outer * 0.049, -0.026, 0.010],
      [outer * 0.046, -0.044, -0.002],
    ],
    [0.0075, 0.0105, 0.0115, 0.0105, 0.0085],
    0.42
  );

  const toePost = createTaperedLimbGeometry(0.0048, 0.0052, 0.024, 10);

  const set: FootSandalGeoSet = {
    sole,
    footBody,
    heel,
    toeGeos,
    strapInner,
    strapOuter,
    toePost,
  };
  footGeoCache.set(side, set);
  return set;
}

/**
 * Sculpted Pixar foot with 5 rounded toes resting in a contoured Indonesian thong sandal.
 * Anchored at ankle (0, 0, 0); sole bottom sits at y = -0.0565 * scale; toes point +Z.
 */
export const PixarFootSandal3D: React.FC<PixarFootSandal3DProps> = ({
  side,
  skinColor = "#efb892",
  strapColor = "#3a271b",
  soleColor = "#543b2a",
  scale = 1,
}) => {
  const skinMat = useMemo(() => makeSkinMaterial(skinColor), [skinColor]);
  const soleMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: soleColor,
        roughness: 0.82,
        metalness: 0.0,
        sheen: 0.14,
        sheenColor: new THREE.Color("#8a6d56"),
      }),
    [soleColor]
  );
  const strapMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: strapColor,
        roughness: 0.72,
        metalness: 0.0,
        sheen: 0.22,
        sheenColor: new THREE.Color("#6e5340"),
      }),
    [strapColor]
  );

  const geos = useMemo(() => getFootSandalGeos(side), [side]);
  const inner = -side;
  const outer = side;

  const toePlacements: Array<[number, number, number]> = [
    [inner * 0.027, -0.030, 0.105], // big toe (inner side, clear of thong post)
    [inner * 0.001, -0.031, 0.106], // 2nd toe
    [outer * 0.015, -0.032, 0.101], // 3rd toe
    [outer * 0.028, -0.033, 0.094], // 4th toe
    [outer * 0.039, -0.034, 0.085], // pinky toe
  ];

  return h(
    "group",
    { scale: [scale, scale, scale] },
    // Contoured sandal footbed & outer sole
    h("mesh", {
      geometry: geos.sole,
      material: soleMat,
      castShadow: true,
      receiveShadow: true,
    }),
    // Sculpted instep & forefoot body
    h("mesh", {
      geometry: geos.footBody,
      material: skinMat,
      position: [0, -0.026, 0.034],
      castShadow: true,
      receiveShadow: true,
    }),
    // Rounded heel & ankle blend
    h("mesh", {
      geometry: geos.heel,
      material: skinMat,
      position: [0, -0.016, -0.008],
      castShadow: true,
    }),
    // 5 individual rounded Pixar toes
    ...toePlacements.map((pos, idx) =>
      h("mesh", {
        key: idx,
        geometry: geos.toeGeos[idx],
        material: skinMat,
        position: pos,
        castShadow: true,
      })
    ),
    // V-shaped thong flip-flop straps & toe post
    h("mesh", {
      geometry: geos.toePost,
      material: strapMat,
      position: [inner * 0.012, -0.032, 0.098],
      castShadow: true,
    }),
    h("mesh", {
      geometry: geos.strapInner,
      material: strapMat,
      castShadow: true,
    }),
    h("mesh", {
      geometry: geos.strapOuter,
      material: strapMat,
      castShadow: true,
    })
  );
};
