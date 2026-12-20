import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import { EsTehProp3D } from "./PaijoRig3D";
import { PhoneProp3D } from "./ToleRig3D";

const gltfCache = new Map<string, GLTF>();
const gltfPending = new Map<string, Promise<GLTF>>();
const loader = new GLTFLoader();

function loadGltfOnce(url: string): Promise<GLTF> {
  const hit = gltfCache.get(url);
  if (hit) return Promise.resolve(hit);

  const pending = gltfPending.get(url);
  if (pending) return pending;

  const p = loader.loadAsync(url).then((gltf) => {
    gltfCache.set(url, gltf);
    gltfPending.delete(url);
    return gltf;
  });
  gltfPending.set(url, p);
  return p;
}

/** Preloads an array of public GLB paths under Remotion delayRender before ThreeCanvas captures frames. */
export function usePreloadGlbs(relPaths: readonly string[]): boolean {
  const urlsKey = relPaths.map((p) => staticFile(p)).join("|");
  const allReadyInitially = relPaths.every((p) => gltfCache.has(staticFile(p)));
  const [ready, setReady] = useState(allReadyInitially);
  const [handle] = useState<number | null>(() =>
    allReadyInitially ? null : delayRender(`Preloading GLBs: ${relPaths.join(", ")}`)
  );

  useEffect(() => {
    let active = true;
    const urls = urlsKey.split("|").filter(Boolean);
    if (urls.every((u) => gltfCache.has(u))) {
      setReady(true);
      return;
    }

    Promise.all(urls.map((u) => loadGltfOnce(u)))
      .then(() => {
        if (active) setReady(true);
      })
      .catch((err) => {
        if (handle !== null) cancelRender(err);
      });

    return () => {
      active = false;
    };
  }, [urlsKey, handle]);

  useEffect(() => {
    if (!ready || handle === null) return;
    // Wait two animation frames so <ThreeCanvas> mounts & renders GLB children before screenshot capture
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        continueRender(handle);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [ready, handle]);

  return ready;
}

export type GlbCharacterRig3DProps = {
  character: "paijo" | "tole";
  frame: number;
  position?: [number, number, number];
  rotationY?: number;
  action: string;
  actionTimeSec?: number;
  blendAction?: string;
  blendActionTimeSec?: number;
  blendWeight?: number;
  expression?: string;
  expressionWeight?: number;
  secondaryExpression?: string;
  secondaryExpressionWeight?: number;
  mouthOpen?: number;
  mouthO?: number;
  mouthWide?: number;
  eyeLookX?: number;
  eyeLookY?: number;
  headYaw?: number;
  headPitch?: number;
  headRoll?: number;
  torsoLean?: number;
  talkEnergy?: number;
  holdingEsTeh?: boolean;
  esTehShake?: number;
  holdingPhone?: boolean;
  phoneMode?: "leftHand" | "chest";
  phoneFacingBack?: boolean;
  phoneScreenOn?: boolean;
  sweatProgress?: number;
};

type RigInstance = {
  scene: THREE.Object3D;
  mixer: THREE.AnimationMixer;
  actions: Map<string, { clipAction: THREE.AnimationAction; duration: number }>;
  morphMeshes: THREE.Mesh[];
  bones: Map<string, THREE.Object3D>;
};

const _euler = new THREE.Euler();
const _quat = new THREE.Quaternion();
const _mat = new THREE.Matrix4();
const _vec = new THREE.Vector3();

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function premultiplyEuler(node: THREE.Object3D | undefined, rx: number, ry: number, rz: number): void {
  if (!node) return;
  if (Math.abs(rx) < 1e-5 && Math.abs(ry) < 1e-5 && Math.abs(rz) < 1e-5) return;
  _euler.set(rx, ry, rz, "YXZ");
  _quat.setFromEuler(_euler);
  node.quaternion.premultiply(_quat);
}

function getPointInRoot(
  node: THREE.Object3D | undefined,
  root: THREE.Object3D,
  localOffset: [number, number, number] = [0, 0, 0]
): [number, number, number] {
  if (!node) return [0, 0.9, 0.1];
  _mat.identity();
  let curr: THREE.Object3D | null = node;
  while (curr && curr !== root) {
    curr.updateMatrix();
    _mat.premultiply(curr.matrix);
    curr = curr.parent;
  }
  _vec.set(localOffset[0], localOffset[1], localOffset[2]).applyMatrix4(_mat);
  return [_vec.x, _vec.y, _vec.z];
}

/**
 * Deterministic Blender-exported GLB character rig driven cleanly by Remotion `frame`.
 * Evaluates SkeletonUtils clone + AnimationMixer.update(0) + additive bones + 13 Shape Keys with zero useFrame().
 */
export const GlbCharacterRig3D: React.FC<GlbCharacterRig3DProps> = ({
  character,
  frame,
  position = [0, 0, 0],
  rotationY = 0,
  action,
  actionTimeSec = 0,
  blendAction,
  blendActionTimeSec = 0,
  blendWeight = 0,
  expression = character === "paijo" ? "expr_smug" : "expr_happy",
  expressionWeight = 1,
  secondaryExpression,
  secondaryExpressionWeight = 0,
  mouthOpen = 0,
  mouthO = 0,
  mouthWide = 0,
  eyeLookX = 0,
  eyeLookY = 0,
  headYaw = 0,
  headPitch = 0,
  headRoll = 0,
  torsoLean = 0,
  talkEnergy = 0,
  holdingEsTeh = false,
  esTehShake = 0,
  holdingPhone = false,
  phoneMode = "leftHand",
  phoneFacingBack = true,
  phoneScreenOn = false,
  sweatProgress = 0,
}) => {
  const url = staticFile(`models/${character}.glb`);
  const sourceGltf = gltfCache.get(url) ?? null;

  const instance = useMemo<RigInstance | null>(() => {
    if (!sourceGltf) return null;
    const cloned = SkeletonUtils.clone(sourceGltf.scene);
    const mixer = new THREE.AnimationMixer(cloned);
    const morphMeshes: THREE.Mesh[] = [];
    const bones = new Map<string, THREE.Object3D>();

    cloned.traverse((obj) => {
      if (obj instanceof THREE.Bone || obj.name) {
        bones.set(obj.name, obj);
      }
      if (obj.name.includes("PhoneProp") || obj.name.includes("phone_body")) {
        obj.visible = false;
      }
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
        if (obj.morphTargetDictionary && obj.morphTargetInfluences) {
          morphMeshes.push(obj);
        }
      }
    });

    const actions = new Map<string, { clipAction: THREE.AnimationAction; duration: number }>();
    for (const clip of sourceGltf.animations) {
      const act = mixer.clipAction(clip);
      actions.set(clip.name.toLowerCase(), {
        clipAction: act,
        duration: Math.max(0.01, clip.duration),
      });
    }

    console.info(
      `[GlbCharacterRig3D] Ready character=${character} bones=${bones.size} morphMeshes=${morphMeshes.length} actions=${actions.size}`
    );

    return { scene: cloned, mixer, actions, morphMeshes, bones };
  }, [sourceGltf, character]);

  if (!instance) return null;

  const { scene, mixer, actions, morphMeshes, bones } = instance;

  // 1. Evaluate Skeletal Actions deterministically for this exact frame
  for (const entry of actions.values()) {
    entry.clipAction.stop();
    entry.clipAction.enabled = false;
    entry.clipAction.setEffectiveWeight(0);
  }

  const bw = blendAction ? clamp01(blendWeight) : 0;
  const primary = actions.get(action.toLowerCase()) ?? actions.get("idle");
  const secondary = blendAction ? actions.get(blendAction.toLowerCase()) : undefined;

  if (primary && secondary && primary !== secondary && bw > 0.001) {
    primary.clipAction.reset();
    primary.clipAction.enabled = true;
    primary.clipAction.setEffectiveTimeScale(1);
    primary.clipAction.setEffectiveWeight(1 - bw);
    primary.clipAction.time = ((actionTimeSec % primary.duration) + primary.duration) % primary.duration;
    primary.clipAction.play();

    secondary.clipAction.reset();
    secondary.clipAction.enabled = true;
    secondary.clipAction.setEffectiveTimeScale(1);
    secondary.clipAction.setEffectiveWeight(bw);
    secondary.clipAction.time =
      ((blendActionTimeSec % secondary.duration) + secondary.duration) % secondary.duration;
    secondary.clipAction.play();
  } else if (primary) {
    primary.clipAction.reset();
    primary.clipAction.enabled = true;
    primary.clipAction.setEffectiveTimeScale(1);
    primary.clipAction.setEffectiveWeight(1);
    primary.clipAction.time = ((actionTimeSec % primary.duration) + primary.duration) % primary.duration;
    primary.clipAction.play();
  }

  mixer.update(0);

  // 2. Additive living motion on Spine, Head, Eyeballs & Crossbody Bag
  const phaseOffset = character === "tole" ? 1.15 : 0;
  const breath = Math.sin(frame * 0.085 + phaseOffset) * 0.018;
  const talkBounce = talkEnergy * 0.016 * Math.sin(frame * 0.42);
  premultiplyEuler(bones.get("Spine1"), torsoLean + breath + talkBounce, 0, 0);

  const talkNod = talkEnergy * 0.048 * Math.sin(frame * 0.48);
  const talkTilt = talkEnergy * 0.024 * Math.sin(frame * 0.27);
  premultiplyEuler(bones.get("Head"), headPitch + talkNod, headYaw, headRoll + talkTilt);

  const eyePitch = -eyeLookY * 0.24;
  const eyeYaw = eyeLookX * 0.34;
  premultiplyEuler(bones.get("Eye_L"), eyePitch, eyeYaw, 0);
  premultiplyEuler(bones.get("Eye_R"), eyePitch, eyeYaw, 0);

  premultiplyEuler(
    bones.get("Bag_Secondary"),
    Math.sin(frame * 0.12 + phaseOffset) * 0.032,
    0,
    Math.cos(frame * 0.09 + phaseOffset) * 0.024
  );

  // 3. Apply 13 Facial Shape Keys deterministically (blink, expression, 3-band lip sync)
  const blinkMod = (frame + (character === "tole" ? 37 : 0)) % 102;
  const blinkWeight =
    expression === "expr_laugh"
      ? 0
      : blinkMod === 98
      ? 0.45
      : blinkMod === 99
      ? 1.0
      : blinkMod === 100
      ? 0.72
      : blinkMod === 101
      ? 0.25
      : 0;

  // Prevent double jaw stacking when open-mouth expressions combine with speech mouthOpen
  const jawOf = (name?: string): number =>
    name === "expr_laugh"
      ? 0.95
      : name === "expr_shocked"
      ? 1.0
      : name === "expr_happy"
      ? 0.50
      : name === "expr_awkward"
      ? 0.22
      : 0;
  const bakedJaw =
    jawOf(expression) * expressionWeight + jawOf(secondaryExpression) * secondaryExpressionWeight;
  const effectiveMouth = clamp01(Math.max(0, mouthOpen - bakedJaw * 0.85));

  for (const mesh of morphMeshes) {
    const dict = mesh.morphTargetDictionary;
    const inf = mesh.morphTargetInfluences;
    if (!dict || !inf) continue;

    inf.fill(0);
    if (expression && dict[expression] !== undefined) {
      inf[dict[expression]] = clamp01(expressionWeight);
    }
    if (secondaryExpression && dict[secondaryExpression] !== undefined) {
      inf[dict[secondaryExpression]] = clamp01(secondaryExpressionWeight);
    }
    if (dict.mouth_open !== undefined) inf[dict.mouth_open] = effectiveMouth;
    if (dict.mouth_o !== undefined) inf[dict.mouth_o] = clamp01(mouthO);
    if (dict.mouth_wide !== undefined) inf[dict.mouth_wide] = clamp01(mouthWide);
    if (dict.blink_L !== undefined) inf[dict.blink_L] = blinkWeight;
    if (dict.blink_R !== undefined) inf[dict.blink_R] = blinkWeight;
  }

  // 4. Read exact local-space prop anchors straight from evaluated bone matrices
  const esTehPos = holdingEsTeh
    ? getPointInRoot(bones.get("RightHand"), scene, [0.022, 0.022, 0.052])
    : null;

  const phonePos = holdingPhone
    ? phoneMode === "chest"
      ? getPointInRoot(bones.get("Spine1"), scene, [0.0, 0.145, 0.125])
      : getPointInRoot(bones.get("LeftHand"), scene, [0.008, 0.052, 0.028])
    : null;

  const sweatPos =
    sweatProgress > 0
      ? getPointInRoot(bones.get("Head"), scene, [
          -0.112,
          0.165 - (sweatProgress % 1) * 0.075,
          0.085,
        ])
      : null;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <primitive object={scene} />

      {esTehPos && (
        <group position={esTehPos}>
          <EsTehProp3D shake={esTehShake} frame={frame} />
        </group>
      )}

      {phonePos && (
        <group
          position={phonePos}
          rotation={phoneMode === "chest" ? [0.06, 0.0, 0.05] : [0.22, -0.35, -0.15]}
          scale={phoneMode === "chest" ? 1.02 : 0.92}
        >
          <PhoneProp3D facingBack={phoneFacingBack} screenOn={phoneScreenOn} />
        </group>
      )}

      {sweatPos && (
        <mesh position={sweatPos} scale={[0.85, 1.38, 0.85]}>
          <sphereGeometry args={[0.018, 12, 10]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.28}
            roughness={0.14}
            transparent
            opacity={0.92}
          />
        </mesh>
      )}
    </group>
  );
};
