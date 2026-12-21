import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const plateTexCache = new Map<string, THREE.CanvasTexture>();
let sawahTexCache: THREE.CanvasTexture | null = null;

function getIndonesianPlateTexture(plate: string, expiry = "08·29"): THREE.CanvasTexture {
  const key = `${plate}|${expiry}`;
  const cached = plateTexCache.get(key);
  if (cached) return cached;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 88);
  ctx.fillStyle = "#0f172a";
  ctx.textAlign = "center";
  ctx.font = "900 44px sans-serif";
  ctx.fillText(plate, 128, 54, 232);
  ctx.font = "700 18px sans-serif";
  ctx.fillText(expiry, 128, 80, 120);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  plateTexCache.set(key, tex);
  return tex;
}

function getOrganicSawahTexture(): THREE.CanvasTexture {
  if (sawahTexCache) return sawahTexCache;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#4d7c0f");
  grad.addColorStop(0.5, "#65a30d");
  grad.addColorStop(1, "#3f6212");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  // Subtle organic rice rows (strictly green/gold, zero blue/cyan water illusion)
  for (let y = 0; y < 512; y += 12) {
    ctx.fillStyle = y % 24 === 0 ? "rgba(163,230,53,0.22)" : "rgba(54,83,20,0.22)";
    ctx.fillRect(0, y, 512, 5);
  }
  for (let i = 0; i < 600; i++) {
    const px = (i * 97) % 512;
    const py = (i * 53) % 512;
    ctx.fillStyle = i % 3 === 0 ? "rgba(217,249,157,0.26)" : "rgba(42,70,16,0.20)";
    ctx.fillRect(px, py, 3, 7);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.needsUpdate = true;
  sawahTexCache = tex;
  return tex;
}

/**
 * Sculpted curved bamboo/graphite fishing rod with reel, guide rings, line & red-white bobber.
 * Origin [0, 0, 0] sits cleanly inside palm grip; pole extends along +Y with gentle forward droop (+Z).
 */
export const PixarFishingRodProp3D: React.FC<{
  frame?: number;
  length?: number;
  showLine?: boolean;
}> = ({ frame = 0, length = 1.25, showLine = true }) => {
  const flex = Math.sin(frame * 0.08) * 0.03;
  const rodGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.06, 0),
      new THREE.Vector3(0, length * 0.35, 0.02),
      new THREE.Vector3(0, length * 0.72, 0.09),
      new THREE.Vector3(0, length, 0.24),
    ]);
    return new THREE.TubeGeometry(curve, 18, 0.0085, 8, false);
  }, [length]);

  const tipGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, length * 0.65, 0.075),
      new THREE.Vector3(0, length * 0.96, 0.22),
      new THREE.Vector3(0, length * 1.14, 0.36),
    ]);
    return new THREE.TubeGeometry(curve, 12, 0.0042, 6, false);
  }, [length]);

  const lineLen = 0.72;
  const tipY = length * 1.14;
  const tipZ = 0.36;

  return (
    <group rotation={[flex * 0.4, 0, 0]}>
      {/* Cork ergonomic handle */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.015, 0.014, 0.22, 12]} />
        <meshStandardMaterial color="#b48352" roughness={0.86} />
      </mesh>
      {/* Butt cap */}
      <mesh position={[0, -0.085, 0]}>
        <sphereGeometry args={[0.014, 10, 10]} />
        <meshStandardMaterial color="#1f2937" roughness={0.5} />
      </mesh>
      {/* Spinning reel assembly */}
      <group position={[0, 0.14, 0.042]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.026, 0.026, 0.042, 14]} />
          <meshPhysicalMaterial color="#334155" metalness={0.65} roughness={0.28} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, 0, -0.026]}>
          <boxGeometry args={[0.012, 0.038, 0.028]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.026, 0, 0.006]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.005, 0.005, 0.03, 8]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
      {/* Curved bamboo-amber main rod & fine flexible tip */}
      <mesh geometry={rodGeo} castShadow>
        <meshPhysicalMaterial color="#a16207" roughness={0.34} clearcoat={0.55} />
      </mesh>
      <mesh geometry={tipGeo} castShadow>
        <meshStandardMaterial color="#ca8a04" roughness={0.38} />
      </mesh>
      {showLine && (
        <group position={[0, tipY, tipZ]}>
          <mesh position={[0, -lineLen / 2, 0]}>
            <cylinderGeometry args={[0.0014, 0.0014, lineLen, 4]} />
            <meshBasicMaterial color="#e2e8f0" transparent opacity={0.72} />
          </mesh>
          {/* Classic red-white fishing bobber */}
          <group position={[0, -lineLen, 0]}>
            <mesh position={[0, 0.012, 0]}>
              <sphereGeometry args={[0.016, 10, 10]} />
              <meshStandardMaterial color="#dc2626" roughness={0.35} />
            </mesh>
            <mesh position={[0, -0.008, 0]}>
              <sphereGeometry args={[0.015, 10, 10]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.35} />
            </mesh>
          </group>
        </group>
      )}
    </group>
  );
};

/**
 * Pixar-sculpted Indonesian compact MPV/SUV (ground contact strictly y = 0 at tire bottom).
 * Beveled body panels, sloped hood, tinted cabin greenhouse, wheel wells, alloy rims, mirrors & custom plate.
 */
export const PixarVillageCar3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  bodyColor?: string;
  plateText?: string;
}> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  bodyColor = "#cbd5e1",
  plateText = "B 63NG SI",
}) => {
  const plateTex = useMemo(() => getIndonesianPlateTexture(plateText), [plateText]);
  const lowerBodyGeo = useMemo(() => new RoundedBoxGeometry(1.58, 0.56, 3.68, 4, 0.14), []);
  const hoodGeo = useMemo(() => new RoundedBoxGeometry(1.48, 0.24, 1.05, 4, 0.10), []);
  const cabinGeo = useMemo(() => new RoundedBoxGeometry(1.38, 0.62, 2.02, 4, 0.16), []);
  const bumperGeo = useMemo(() => new RoundedBoxGeometry(1.62, 0.20, 0.26, 3, 0.06), []);

  const wheelPositions: [number, number, number][] = [
    [-0.78, 0.29, 1.12],
    [0.78, 0.29, 1.12],
    [-0.78, 0.29, -1.10],
    [0.78, 0.29, -1.10],
  ];

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Contact ground shadow disc */}
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.95, 3.95]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.28} depthWrite={false} />
      </mesh>

      {/* Main lower chassis body */}
      <mesh geometry={lowerBodyGeo} position={[0, 0.58, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={bodyColor}
          metalness={0.36}
          roughness={0.24}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* Gently sloped sculpted hood */}
      <mesh geometry={hoodGeo} position={[0, 0.84, 1.18]} rotation={[0.14, 0, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={bodyColor}
          metalness={0.36}
          roughness={0.24}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* Beveled cabin greenhouse */}
      <mesh geometry={cabinGeo} position={[0, 1.12, -0.22]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={bodyColor}
          metalness={0.32}
          roughness={0.24}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* Dark tinted glass wrap (front windshield, side windows, rear window) */}
      <mesh position={[0, 1.14, 0.72]} rotation={[-0.36, 0, 0]}>
        <boxGeometry args={[1.24, 0.48, 0.04]} />
        <meshPhysicalMaterial color="#1e293b" roughness={0.08} metalness={0.2} clearcoat={1} />
      </mesh>
      <mesh position={[0, 1.14, -1.18]} rotation={[0.24, 0, 0]}>
        <boxGeometry args={[1.20, 0.44, 0.04]} />
        <meshPhysicalMaterial color="#1e293b" roughness={0.08} metalness={0.2} clearcoat={1} />
      </mesh>
      {[-0.695, 0.695].map((wx, idx) => (
        <mesh key={idx} position={[wx, 1.15, -0.22]}>
          <boxGeometry args={[0.025, 0.39, 1.66]} />
          <meshPhysicalMaterial color="#1e293b" roughness={0.08} metalness={0.25} clearcoat={1} />
        </mesh>
      ))}
      {/* B & C Pillars */}
      {[-0.698, 0.698].map((px, i) =>
        [-0.08, -0.68].map((pz, j) => (
          <mesh key={`${i}-${j}`} position={[px, 1.15, pz]}>
            <boxGeometry args={[0.032, 0.41, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} />
          </mesh>
        ))
      )}

      {/* Roof rails */}
      {[-0.56, 0.56].map((rx, idx) => (
        <mesh key={idx} position={[rx, 1.45, -0.24]} castShadow>
          <boxGeometry args={[0.045, 0.04, 1.62]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.35} />
        </mesh>
      ))}

      {/* Front & Rear bumpers + chrome grille */}
      <mesh geometry={bumperGeo} position={[0, 0.34, 1.78]} castShadow>
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>
      <mesh geometry={bumperGeo} position={[0, 0.34, -1.78]} castShadow>
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.60, 1.845]}>
        <boxGeometry args={[0.78, 0.22, 0.04]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>
      {[-0.05, 0.02, 0.08].map((gy, idx) => (
        <mesh key={idx} position={[0, 0.59 + gy, 1.868]}>
          <boxGeometry args={[0.72, 0.022, 0.015]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.18} />
        </mesh>
      ))}

      {/* Headlights & Amber turn signals */}
      {[-0.56, 0.56].map((hx, idx) => (
        <group key={idx} position={[hx, 0.64, 1.84]}>
          <mesh>
            <boxGeometry args={[0.30, 0.14, 0.05]} />
            <meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={0.45} roughness={0.15} />
          </mesh>
          <mesh position={[hx < 0 ? -0.14 : 0.14, -0.02, -0.02]}>
            <boxGeometry args={[0.06, 0.10, 0.08]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Ruby taillights */}
      {[-0.58, 0.58].map((tx, idx) => (
        <mesh key={idx} position={[tx, 0.68, -1.84]}>
          <boxGeometry args={[0.26, 0.18, 0.05]} />
          <meshStandardMaterial color="#dc2626" emissive="#b91c1c" emissiveIntensity={0.35} roughness={0.2} />
        </mesh>
      ))}

      {/* Side mirrors */}
      {[-0.84, 0.84].map((mx, idx) => (
        <group key={idx} position={[mx, 0.98, 0.54]}>
          <mesh position={[mx < 0 ? 0.08 : -0.08, -0.03, 0]}>
            <boxGeometry args={[0.14, 0.04, 0.05]} />
            <meshStandardMaterial color="#1e293b" roughness={0.45} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[0.14, 0.10, 0.09]} />
            <meshPhysicalMaterial color={bodyColor} metalness={0.3} roughness={0.25} clearcoat={0.8} />
          </mesh>
        </group>
      ))}

      {/* Indonesian License Plates (front + rear) */}
      <mesh position={[0, 0.36, 1.915]}>
        <planeGeometry args={[0.42, 0.14]} />
        <meshStandardMaterial map={plateTex} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.44, -1.915]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.42, 0.14]} />
        <meshStandardMaterial map={plateTex} roughness={0.4} />
      </mesh>

      {/* 4 Grounded Wheels (center y = 0.29, tire outer radius = 0.29 -> exact ground y = 0) */}
      {wheelPositions.map(([wx, wy, wz], idx) => (
        <group key={idx} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.29, 0.29, 0.20, 20]} />
            <meshStandardMaterial color="#171717" roughness={0.88} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.175, 0.175, 0.212, 16]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.78} roughness={0.24} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.055, 0.055, 0.222, 12]} />
            <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Pixar-sculpted Indonesian matic scooter (exact tire contact y = 0).
 */
export const PixarScooter3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  bodyColor?: string;
  plateText?: string;
}> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  bodyColor = "#dc2626",
  plateText = "AD 4012 PJ",
}) => {
  const plateTex = useMemo(() => getIndonesianPlateTexture(plateText), [plateText]);
  const rearGeo = useMemo(() => new RoundedBoxGeometry(0.42, 0.36, 0.86, 3, 0.12), []);
  const shieldGeo = useMemo(() => new RoundedBoxGeometry(0.40, 0.56, 0.24, 3, 0.10), []);
  const seatGeo = useMemo(() => new RoundedBoxGeometry(0.32, 0.12, 0.68, 3, 0.05), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.75, 1.75]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.24} depthWrite={false} />
      </mesh>
      {/* Front & Rear tires (radius 0.22, center y=0.22 -> exact y=0) */}
      {[0.58, -0.52].map((wz, idx) => (
        <group key={idx} position={[0, 0.22, wz]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.11, 18]} />
            <meshStandardMaterial color="#18181b" roughness={0.86} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.13, 0.13, 0.12, 14]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.26} />
          </mesh>
        </group>
      ))}
      {/* Floorboard */}
      <mesh position={[0, 0.27, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 0.08, 0.68]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>
      {/* Rear sculpted fairing */}
      <mesh geometry={rearGeo} position={[0, 0.50, -0.32]} castShadow receiveShadow>
        <meshPhysicalMaterial color={bodyColor} roughness={0.24} clearcoat={0.82} />
      </mesh>
      {/* Seat */}
      <mesh geometry={seatGeo} position={[0, 0.72, -0.26]} castShadow>
        <meshStandardMaterial color="#1f2937" roughness={0.78} />
      </mesh>
      {/* Front legshield + steering column + headlight */}
      <mesh geometry={shieldGeo} position={[0, 0.58, 0.44]} rotation={[-0.22, 0, 0]} castShadow>
        <meshPhysicalMaterial color={bodyColor} roughness={0.24} clearcoat={0.82} />
      </mesh>
      <mesh position={[0, 0.96, 0.36]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 0.62, 10]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.96, 0.44]} castShadow>
        <sphereGeometry args={[0.095, 14, 12]} />
        <meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={0.35} roughness={0.2} />
      </mesh>
      {/* Chrome mirrors */}
      {[-0.24, 0.24].map((mx, idx) => (
        <group key={idx} position={[mx, 1.07, 0.36]}>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.11, 6]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.044, 10, 10]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.2} />
          </mesh>
        </group>
      ))}
      {/* Exhaust muffler */}
      <mesh position={[0.20, 0.28, -0.46]} rotation={[Math.PI / 2 - 0.14, 0, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.052, 0.48, 12]} />
        <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.32} />
      </mesh>
      {/* Front plate */}
      <mesh position={[0, 0.62, 0.565]} rotation={[-0.22, 0, 0]}>
        <planeGeometry args={[0.24, 0.09]} />
        <meshStandardMaterial map={plateTex} roughness={0.4} />
      </mesh>
    </group>
  );
};

/**
 * Pixar-sculpted Indonesian village bicycle ("sepeda ontel") with rattan basket (ground y = 0).
 */
export const PixarBicycle3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  frameColor?: string;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1, frameColor = "#0f766e" }) => {
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {[0.54, -0.52].map((wz, idx) => (
        <group key={idx} position={[0, 0.31, wz]} rotation={[0, Math.PI / 2, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.29, 0.024, 10, 24]} />
            <meshStandardMaterial color="#1f2937" roughness={0.86} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.26, 0.012, 8, 22]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.06, 10]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}
      {/* Frame tubes */}
      <mesh position={[0, 0.55, 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.016, 0.016, 0.82, 10]} />
        <meshPhysicalMaterial color={frameColor} roughness={0.32} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.58, -0.22]} rotation={[-0.25, 0, 0]} castShadow>
        <cylinderGeometry args={[0.016, 0.016, 0.56, 10]} />
        <meshPhysicalMaterial color={frameColor} roughness={0.32} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.62, 0.42]} rotation={[-0.26, 0, 0]} castShadow>
        <cylinderGeometry args={[0.016, 0.016, 0.68, 10]} />
        <meshPhysicalMaterial color={frameColor} roughness={0.32} clearcoat={0.6} />
      </mesh>
      {/* Saddle & Handlebars */}
      <mesh position={[0, 0.86, -0.28]} castShadow>
        <boxGeometry args={[0.16, 0.06, 0.24]} />
        <meshStandardMaterial color="#78350f" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.94, 0.34]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.014, 0.014, 0.52, 10]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Front rattan basket */}
      <mesh position={[0, 0.78, 0.54]} castShadow>
        <cylinderGeometry args={[0.15, 0.11, 0.20, 12]} />
        <meshStandardMaterial color="#b4834e" roughness={0.88} />
      </mesh>
    </group>
  );
};

/**
 * Pixar-sculpted Indonesian street vendor cart ("gerobak") grounded cleanly at y = 0.
 */
export const PixarGerobak3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  accentColor?: string;
}> = ({ position = [0, 0, 0], rotationY = 0, accentColor = "#15803d" }) => {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Main wooden counter cabinet */}
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.78, 0.72]} />
        <meshStandardMaterial color="#92400e" roughness={0.82} />
      </mesh>
      {/* Painted accent trim */}
      <mesh position={[0, 0.96, 0.365]}>
        <boxGeometry args={[1.34, 0.16, 0.02]} />
        <meshStandardMaterial color={accentColor} roughness={0.65} />
      </mesh>
      {/* Glass display box */}
      <mesh position={[0.26, 1.32, 0]} castShadow>
        <boxGeometry args={[0.68, 0.42, 0.56]} />
        <meshPhysicalMaterial color="#e0f2fe" transparent opacity={0.38} roughness={0.1} clearcoat={0.9} />
      </mesh>
      {/* Roof poles & awning */}
      {[
        [-0.64, -0.32],
        [0.64, -0.32],
        [-0.64, 0.32],
        [0.64, 0.32],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 1.48, pz]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.76, 8]} />
          <meshStandardMaterial color="#78350f" roughness={0.84} />
        </mesh>
      ))}
      <mesh position={[0, 1.88, 0]} rotation={[0.08, 0, 0]} castShadow>
        <boxGeometry args={[1.56, 0.06, 0.92]} />
        <meshStandardMaterial color={accentColor} roughness={0.78} />
      </mesh>
      {/* Wheels (radius 0.32 -> center y=0.32) + grounded front legs */}
      {[-0.42, 0.42].map((wz, idx) => (
        <group key={idx} position={[-0.24, 0.32, wz]}>
          <mesh castShadow>
            <torusGeometry args={[0.29, 0.03, 10, 22]} />
            <meshStandardMaterial color="#1f2937" roughness={0.85} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.08, 10]} />
            <meshStandardMaterial color="#78350f" roughness={0.7} />
          </mesh>
        </group>
      ))}
      {[-0.28, 0.28].map((lz, idx) => (
        <mesh key={idx} position={[0.56, 0.17, lz]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 0.34, 8]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Tiered organic green Indonesian terraced rice fields + earthen bunds + sculpted palm trees.
 * Strictly green/earth palette — zero blue/cyan water illusion.
 */
export const PixarSawahBackdrop3D: React.FC<{
  zStart?: number;
}> = ({ zStart = -4.2 }) => {
  const sawahTex = useMemo(() => getOrganicSawahTexture(), []);
  return (
    <group>
      {/* Low foreground dirt bund separating shoulder/road from rice terraces */}
      <mesh position={[0, 0.06, zStart + 0.22]} receiveShadow>
        <boxGeometry args={[16, 0.14, 0.46]} />
        <meshStandardMaterial color="#785a3a" roughness={0.94} />
      </mesh>
      {/* Tier 1, 2, 3 terraced paddy fields */}
      {[
        { y: -0.02, z: zStart - 2.6, depth: 5.2, col: "#ffffff" },
        { y: 0.22, z: zStart - 7.8, depth: 5.4, col: "#e2f5c4" },
        { y: 0.56, z: zStart - 13.0, depth: 6.0, col: "#c9e89f" },
      ].map((t, idx) => (
        <group key={idx}>
          <mesh position={[0, t.y, t.z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[22, t.depth]} />
            <meshStandardMaterial map={sawahTex} color={t.col} roughness={0.92} />
          </mesh>
          <mesh position={[0, t.y + 0.08, t.z - t.depth / 2]}>
            <boxGeometry args={[22, 0.18, 0.38]} />
            <meshStandardMaterial color="#6b5134" roughness={0.95} />
          </mesh>
        </group>
      ))}
      {/* Sculpted curved coconut palms along distant bunds (zero plastic-ball trees) */}
      {[
        [-4.2, zStart - 3.6, 0.12, 1.05],
        [-1.8, zStart - 7.4, -0.08, 0.95],
        [2.6, zStart - 5.2, -0.14, 1.12],
        [4.8, zStart - 8.2, 0.10, 0.92],
      ].map(([px, pz, lean, sc], idx) => (
        <group key={idx} position={[px, 0, pz]} scale={sc}>
          <mesh position={[lean * 0.6, 1.65, 0]} rotation={[0, 0, lean]} castShadow>
            <cylinderGeometry args={[0.075, 0.13, 3.4, 10]} />
            <meshStandardMaterial color="#7c5b3e" roughness={0.92} />
          </mesh>
          <group position={[lean * 1.1, 3.32, 0]}>
            {[0, 1, 2, 3, 4, 5].map((f) => {
              const ang = (f * Math.PI) / 3 + idx * 0.4;
              return (
                <group key={f} rotation={[0, ang, 0]}>
                  <mesh position={[0.58, 0.04, 0]} rotation={[0, 0, -0.42]} castShadow>
                    <boxGeometry args={[1.18, 0.045, 0.24]} />
                    <meshStandardMaterial color="#2f6b24" roughness={0.82} />
                  </mesh>
                  <mesh position={[1.16, -0.28, 0]} rotation={[0, 0, -0.88]}>
                    <boxGeometry args={[0.42, 0.035, 0.18]} />
                    <meshStandardMaterial color="#3d822c" roughness={0.82} />
                  </mesh>
                </group>
              );
            })}
          </group>
        </group>
      ))}
      {/* Soft distant hills */}
      {[-5.5, 0.8, 6.2].map((hx, idx) => (
        <mesh key={idx} position={[hx, 0.6, zStart - 17.5]} scale={[1.8, 0.55, 0.8]}>
          <sphereGeometry args={[3.4, 20, 12]} />
          <meshStandardMaterial color={idx === 1 ? "#638a5e" : "#567d54"} roughness={0.96} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Grounded Indonesian riverside pond/kali (water y = -0.34), solid earth/stone bank,
 * 4-pile timber fishing dock (deck y = 0) & optional grounded 4-leg bamboo bench (seat top y = 0.446).
 */
export const PixarKaliDock3D: React.FC<{
  position?: [number, number, number];
  withBench?: boolean;
}> = ({ position = [0, 0, -3.2], withBench = true }) => {
  return (
    <group position={position}>
      {/* Calm teal-green river water strictly below bank at y = -0.34 */}
      <mesh position={[0, -0.34, -2.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 8.5]} />
        <meshPhysicalMaterial color="#1f6f6d" roughness={0.18} clearcoat={0.85} clearcoatRoughness={0.12} />
      </mesh>
      {/* Solid earthen embankment & river stones separating terrace from water */}
      <mesh position={[0, -0.16, 1.85]} receiveShadow>
        <boxGeometry args={[18, 0.40, 1.4]} />
        <meshStandardMaterial color="#6e5336" roughness={0.94} />
      </mesh>
      {[-2.4, -1.6, -0.8, 0.9, 1.8, 2.5].map((sx, idx) => (
        <mesh key={idx} position={[sx, -0.18, 1.15]} scale={[1.2, 0.72, 0.9]} castShadow>
          <dodecahedronGeometry args={[0.20, 1]} />
          <meshStandardMaterial color="#78716c" roughness={0.92} />
        </mesh>
      ))}
      {/* 4-Pile wooden pier grounded deeply into riverbed (deck top y = 0) */}
      {[
        [-0.86, 0.92],
        [0.86, 0.92],
        [-0.86, -0.74],
        [0.86, -0.74],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, -0.36, pz]} castShadow>
          <cylinderGeometry args={[0.055, 0.062, 0.84, 10]} />
          <meshStandardMaterial color="#5c3a21" roughness={0.88} />
        </mesh>
      ))}
      {/* Cross-bracing under deck */}
      <mesh position={[0, -0.18, -0.74]}>
        <boxGeometry args={[1.76, 0.07, 0.07]} />
        <meshStandardMaterial color="#6b4423" roughness={0.88} />
      </mesh>
      {/* Wooden pier planks (top strictly y = 0) */}
      {[-0.64, -0.32, 0, 0.32, 0.64, 0.92].map((dz, idx) => (
        <mesh key={idx} position={[0, -0.035, dz]} castShadow receiveShadow>
          <boxGeometry args={[2.04, 0.07, 0.27]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#8b5a2b" : "#7c4f24"} roughness={0.84} />
        </mesh>
      ))}
      {/* Grounded 4-leg bench on pier (seat top strictly y = 0.446) */}
      {withBench && (
        <group position={[0, 0, -0.18]}>
          <mesh position={[0, 0.416, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.24, 0.06, 0.40]} />
            <meshStandardMaterial color="#9a6434" roughness={0.82} />
          </mesh>
          {[
            [-0.50, -0.14],
            [0.50, -0.14],
            [-0.50, 0.14],
            [0.50, 0.14],
          ].map(([lx, lz], idx) => (
            <mesh key={idx} position={[lx, 0.195, lz]} castShadow>
              <cylinderGeometry args={[0.028, 0.03, 0.39, 8]} />
              <meshStandardMaterial color="#6b4423" roughness={0.88} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/** Iconic Indonesian blue-and-white wedding tent ("tenda hajatan") for village background storytelling. */
export const PixarTendaHajatan3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, -6.5], rotationY = 0, scale = 1 }) => {
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {[
        [-1.8, -1.2],
        [1.8, -1.2],
        [-1.8, 1.2],
        [1.8, 1.2],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 1.35, pz]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 2.7, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 2.78, 0]} castShadow>
        <boxGeometry args={[3.9, 0.24, 2.7]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.72} />
      </mesh>
      {/* White scalloped valance border */}
      <mesh position={[0, 2.58, 1.36]}>
        <boxGeometry args={[3.92, 0.22, 0.04]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.78} />
      </mesh>
    </group>
  );
};
