import * as THREE from "three";

const texCache = new Map<string, THREE.CanvasTexture>();

function createPrng(seedInit: number): () => number {
  let seed = Math.abs(Math.floor(seedInit)) % 2147483647 || 1337;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function makeCanvasTex(
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  opts?: {
    srgb?: boolean;
    repeat?: boolean;
    repeatX?: number;
    repeatY?: number;
  }
): THREE.CanvasTexture {
  const cached = texCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(`2D canvas context unavailable for ${key}`);
  draw(ctx, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = opts?.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  if (opts?.repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    if (opts.repeatX !== undefined || opts.repeatY !== undefined) {
      tex.repeat.set(opts.repeatX ?? 1, opts.repeatY ?? 1);
    }
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  texCache.set(key, tex);
  return tex;
}

function fillRadialEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  stops: Array<[number, string]>
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(rx, ry);
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Pixar-grade equirectangular facial skin albedo texture aligned to
 * SphereGeometry(1, 72, 54, -Math.PI / 2) so +Z front center sits at u = 0.5,
 * seam hides at -Z (u = 0 / 1), and +Y top pole maps to canvas y = 0.
 */
export function getPixarSkinTexture(character: "paijo" | "tole"): THREE.CanvasTexture {
  const isPaijo = character === "paijo";
  return makeCanvasTex(`pixar_skin_${character}`, 1024, 512, (ctx, w, h) => {
    const baseHex = isPaijo ? "#efb892" : "#f2be98";
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical facial warmth gradient (slightly golden forehead, warm coral midface, soft jaw shadow)
    const vGrad = ctx.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.0, "rgba(255, 224, 182, 0.14)");
    vGrad.addColorStop(0.32, "rgba(255, 228, 190, 0.10)");
    vGrad.addColorStop(0.55, "rgba(242, 165, 134, 0.08)");
    vGrad.addColorStop(0.80, "rgba(176, 108, 76, 0.10)");
    vGrad.addColorStop(1.0, "rgba(148, 86, 58, 0.18)");
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    // Soft golden forehead highlight
    fillRadialEllipse(ctx, cx, h * 0.31, w * 0.10, h * 0.075, [
      [0, "rgba(255, 236, 208, 0.22)"],
      [0.65, "rgba(255, 228, 195, 0.08)"],
      [1, "rgba(255, 228, 195, 0)"],
    ]);

    // Warm coral-peach subsurface cheek blush (broader & slightly lower on chubby Paijo)
    const cheekDx = w * (isPaijo ? 0.098 : 0.086);
    const cheekCy = h * (isPaijo ? 0.562 : 0.548);
    const cheekRx = w * (isPaijo ? 0.068 : 0.056);
    const cheekRy = h * (isPaijo ? 0.068 : 0.058);
    for (const s of [-1, 1]) {
      fillRadialEllipse(ctx, cx + s * cheekDx, cheekCy, cheekRx, cheekRy, [
        [0, isPaijo ? "rgba(232, 114, 88, 0.25)" : "rgba(236, 118, 92, 0.24)"],
        [0.52, "rgba(232, 122, 96, 0.12)"],
        [1, "rgba(232, 122, 96, 0)"],
      ]);
    }

    // Soft orbital eye socket AO (warm translucent sienna, zero stray forehead/brow stripes)
    const eyeDx = w * (isPaijo ? 0.056 : 0.054);
    const eyeCy = h * (isPaijo ? 0.456 : 0.452);
    for (const s of [-1, 1]) {
      fillRadialEllipse(ctx, cx + s * eyeDx, eyeCy, w * 0.038, h * 0.042, [
        [0, "rgba(176, 102, 72, 0.16)"],
        [0.6, "rgba(182, 112, 82, 0.07)"],
        [1, "rgba(182, 112, 82, 0)"],
      ]);
    }

    // Subsurface glow on cute Pixar nose tip + gentle highlight
    const noseCy = h * (isPaijo ? 0.522 : 0.516);
    fillRadialEllipse(ctx, cx, noseCy, w * 0.026, h * 0.024, [
      [0, "rgba(236, 126, 98, 0.22)"],
      [0.6, "rgba(236, 134, 106, 0.09)"],
      [1, "rgba(236, 134, 106, 0)"],
    ]);
    fillRadialEllipse(ctx, cx, noseCy - h * 0.008, w * 0.013, h * 0.011, [
      [0, "rgba(255, 242, 226, 0.24)"],
      [1, "rgba(255, 242, 226, 0)"],
    ]);

    // Soft warm philtrum hint (no harsh dark nostril/mustache spots)
    fillRadialEllipse(ctx, cx, noseCy + h * 0.048, w * 0.008, h * 0.018, [
      [0, "rgba(184, 114, 84, 0.08)"],
      [1, "rgba(184, 114, 84, 0)"],
    ]);

    // Gentle warm lip-bed & chin subsurface blush (3D mouth provides crisp corners)
    const mouthCy = h * (isPaijo ? 0.625 : 0.618);
    fillRadialEllipse(ctx, cx, mouthCy, w * 0.042, h * 0.022, [
      [0, "rgba(226, 130, 108, 0.12)"],
      [1, "rgba(226, 130, 108, 0)"],
    ]);
    fillRadialEllipse(ctx, cx, mouthCy + h * 0.072, w * 0.032, h * 0.026, [
      [0, "rgba(244, 152, 122, 0.14)"],
      [1, "rgba(244, 152, 122, 0)"],
    ]);

    // Warm translucent coral glow at ear attachment zones (u = 0.25 & u = 0.75)
    for (const eu of [0.25, 0.75]) {
      fillRadialEllipse(ctx, w * eu, h * 0.52, w * 0.055, h * 0.075, [
        [0, "rgba(232, 122, 92, 0.20)"],
        [1, "rgba(232, 122, 92, 0)"],
      ]);
    }

    // Subtle peach-fuzz organic skin micro-variation (prevents sterile flat CGI look)
    const rand = createPrng(isPaijo ? 4109 : 7321);
    for (let i = 0; i < 4200; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 0.8 + rand() * 2.2;
      ctx.fillStyle =
        rand() > 0.5
          ? "rgba(255, 232, 212, 0.035)"
          : "rgba(168, 96, 66, 0.028)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

/** Subtle velvety organic skin/soft-clay micro-bump texture. */
export function getSkinMicroBumpTexture(): THREE.CanvasTexture {
  return makeCanvasTex(
    "pixar_skin_micro_bump",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      const rand = createPrng(2026);
      // Soft broad clay-velvet undulations
      for (let i = 0; i < 450; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 8 + rand() * 18;
        const bright = rand() > 0.5;
        fillRadialEllipse(ctx, x, y, r, r, [
          [0, bright ? "rgba(142,142,142,0.16)" : "rgba(114,114,114,0.16)"],
          [1, "rgba(128,128,128,0)"],
        ]);
      }
      // Fine dermal pore/peach-fuzz micro grain
      for (let i = 0; i < 6500; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 0.7 + rand() * 1.8;
        const v = Math.floor(116 + rand() * 24);
        ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    { srgb: false, repeat: true }
  );
}

/**
 * High-resolution circular Pixar iris texture (512x512) with crisp dark limbal ring,
 * radial iris fibers, deep black pupil, warm lower caustic glow, and subtle top-lid shadow.
 */
export function getPixarIrisTexture(
  tone: "darkChestnut" | "warmHazel" = "darkChestnut"
): THREE.CanvasTexture {
  const isHazel = tone === "warmHazel";
  return makeCanvasTex(`pixar_iris_${tone}`, 512, 512, (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const irisR = w * 0.45;
    const pupilR = w * 0.21;

    // Warm ivory sclera surround (keeps edge seamless on spherical iris dome)
    ctx.fillStyle = "#f7f3ec";
    ctx.fillRect(0, 0, w, h);

    // Subtle soft sclera-to-limbus transition halo
    const outerHalo = ctx.createRadialGradient(cx, cy, irisR * 0.94, cx, cy, irisR * 1.07);
    outerHalo.addColorStop(0, "rgba(28, 18, 14, 0.85)");
    outerHalo.addColorStop(0.45, "rgba(62, 48, 42, 0.22)");
    outerHalo.addColorStop(1, "rgba(247, 243, 236, 0)");
    ctx.fillStyle = outerHalo;
    ctx.beginPath();
    ctx.arc(cx, cy, irisR * 1.07, 0, Math.PI * 2);
    ctx.fill();

    // Base rich iris gradient (dark chestnut for Paijo, warm golden-hazel for Tole)
    const baseGrad = ctx.createRadialGradient(cx, cy, pupilR * 0.85, cx, cy, irisR);
    if (isHazel) {
      baseGrad.addColorStop(0.0, "#241309");
      baseGrad.addColorStop(0.28, "#76461f");
      baseGrad.addColorStop(0.68, "#4c2a12");
      baseGrad.addColorStop(0.88, "#251409");
      baseGrad.addColorStop(1.0, "#120905");
    } else {
      baseGrad.addColorStop(0.0, "#190d07");
      baseGrad.addColorStop(0.30, "#552f17");
      baseGrad.addColorStop(0.68, "#341b0d");
      baseGrad.addColorStop(0.88, "#1c0e07");
      baseGrad.addColorStop(1.0, "#0e0704");
    }
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, irisR, 0, Math.PI * 2);
    ctx.fill();

    // Radial iris crypts & luminous fibers clipped neatly inside iris
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, irisR * 0.95, 0, Math.PI * 2);
    ctx.clip();

    const rand = createPrng(isHazel ? 881 : 337);
    for (let i = 0; i < 190; i++) {
      const ang = (i / 190) * Math.PI * 2 + (rand() - 0.5) * 0.04;
      const r0 = pupilR * (0.95 + rand() * 0.25);
      const r1 = irisR * (0.70 + rand() * 0.24);
      const bright = rand() > 0.42;
      ctx.strokeStyle = isHazel
        ? bright
          ? `rgba(186, 128, 62, ${0.14 + rand() * 0.24})`
          : `rgba(32, 16, 8, ${0.18 + rand() * 0.24})`
        : bright
        ? `rgba(136, 80, 40, ${0.14 + rand() * 0.22})`
        : `rgba(22, 10, 5, ${0.20 + rand() * 0.24})`;
      ctx.lineWidth = 1.4 + rand() * 2.4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(
        cx + Math.cos(ang + (rand() - 0.5) * 0.06) * r1,
        cy + Math.sin(ang + (rand() - 0.5) * 0.06) * r1
      );
      ctx.stroke();
    }

    // Pixar signature translucent caustic bounce arc in lower half of iris
    const caustic = ctx.createRadialGradient(
      cx + irisR * 0.14,
      cy + irisR * 0.42,
      irisR * 0.08,
      cx + irisR * 0.08,
      cy + irisR * 0.34,
      irisR * 0.72
    );
    caustic.addColorStop(
      0,
      isHazel ? "rgba(232, 174, 96, 0.50)" : "rgba(182, 114, 58, 0.42)"
    );
    caustic.addColorStop(
      0.55,
      isHazel ? "rgba(186, 120, 52, 0.22)" : "rgba(130, 74, 34, 0.18)"
    );
    caustic.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = caustic;
    ctx.fillRect(0, 0, w, h);

    // Subtle collarette ring around pupil
    ctx.strokeStyle = isHazel ? "rgba(196, 134, 68, 0.35)" : "rgba(148, 86, 42, 0.32)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, pupilR * 1.24, 0, Math.PI * 2);
    ctx.stroke();

    // Crisp dark limbal outer ring
    ctx.strokeStyle = "rgba(14, 8, 5, 0.85)";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, irisR * 0.94, 0, Math.PI * 2);
    ctx.stroke();

    // Deep velvety black pupil
    ctx.fillStyle = "#050404";
    ctx.beginPath();
    ctx.arc(cx, cy, pupilR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle soft upper-eyelid ambient cast shadow over top third of iris
    const lidShadow = ctx.createLinearGradient(0, cy - irisR, 0, cy + irisR * 0.12);
    lidShadow.addColorStop(0.0, "rgba(12, 7, 5, 0.56)");
    lidShadow.addColorStop(0.45, "rgba(16, 9, 6, 0.22)");
    lidShadow.addColorStop(1.0, "rgba(16, 9, 6, 0.0)");
    ctx.fillStyle = lidShadow;
    ctx.fillRect(0, 0, w, h);

    ctx.restore();
  });
}

/** Deep matte black velvet felt texture + relief bump map for Paijo's Indonesian peci. */
export function getPeciVelvetTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const map = makeCanvasTex(
    "peci_velvet_map",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#1a191b";
      ctx.fillRect(0, 0, w, h);

      const rand = createPrng(9001);
      // Soft matte velvet nap streaks
      for (let i = 0; i < 8500; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const len = 2 + rand() * 5;
        const v = Math.floor(19 + rand() * 18);
        ctx.fillStyle = `rgba(${v},${v},${v + 2},0.42)`;
        ctx.fillRect(x, y, len, 1.3);
      }

      // Subtle darker lower sweatband fold & top crown rim seam
      ctx.fillStyle = "rgba(8, 8, 10, 0.45)";
      ctx.fillRect(0, h * 0.14, w, 4);
      ctx.fillStyle = "rgba(56, 54, 60, 0.26)";
      ctx.fillRect(0, h * 0.14 + 4, w, 2);

      // Subtle dashed stitch along rim
      ctx.fillStyle = "rgba(44, 42, 46, 0.35)";
      for (let x = 0; x < w; x += 12) {
        ctx.fillRect(x, h * 0.16, 6, 1.5);
        ctx.fillRect(x, h * 0.91, 6, 1.5);
      }
    },
    { repeat: true }
  );

  const bumpMap = makeCanvasTex(
    "peci_velvet_bump",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      const rand = createPrng(9002);
      for (let i = 0; i < 11000; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const v = Math.floor(104 + rand() * 48);
        ctx.fillStyle = `rgba(${v},${v},${v},0.48)`;
        ctx.fillRect(x, y, 2 + rand() * 3, 1.5);
      }
      ctx.fillStyle = "#484848";
      ctx.fillRect(0, h * 0.14, w, 4);
      ctx.fillStyle = "#a8a8a8";
      ctx.fillRect(0, h * 0.14 + 4, w, 2);
    },
    { srgb: false, repeat: true }
  );

  return { map, bumpMap };
}

/** Warm beige/oatmeal linen shirt fabric texture for Paijo (matching paijo.png, NOT sterile white). */
export function getPaijoLinenShirtTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const map = makeCanvasTex(
    "paijo_linen_shirt_map",
    1024,
    1024,
    (ctx, w, h) => {
      ctx.fillStyle = "#e6d8c3";
      ctx.fillRect(0, 0, w, h);

      const rand = createPrng(5150);
      // Organic warm oatmeal linen tonal softness
      for (let i = 0; i < 140; i++) {
        fillRadialEllipse(ctx, rand() * w, rand() * h, 45 + rand() * 105, 45 + rand() * 105, [
          [
            0,
            rand() > 0.5
              ? "rgba(246, 237, 222, 0.09)"
              : "rgba(188, 166, 140, 0.07)",
          ],
          [1, "rgba(230, 216, 195, 0)"],
        ]);
      }

      // Very delicate woven linen threads (soft tactile cotton-linen, never graph paper!)
      for (let y = 0; y < h; y += 3) {
        ctx.fillStyle =
          y % 6 === 0
            ? "rgba(250, 244, 232, 0.065)"
            : "rgba(176, 156, 132, 0.042)";
        ctx.fillRect(0, y, w, 1);
      }
      for (let x = 0; x < w; x += 3) {
        ctx.fillStyle =
          x % 6 === 0
            ? "rgba(250, 244, 232, 0.055)"
            : "rgba(176, 156, 132, 0.038)";
        ctx.fillRect(x, 0, 1, h);
      }
      // Subtle random short organic linen fiber slubs
      for (let i = 0; i < 520; i++) {
        const horiz = rand() > 0.5;
        ctx.fillStyle =
          rand() > 0.45
            ? "rgba(174, 152, 126, 0.075)"
            : "rgba(252, 246, 236, 0.085)";
        if (horiz) {
          ctx.fillRect(rand() * w, rand() * h, 10 + rand() * 24, 1.3);
        } else {
          ctx.fillRect(rand() * w, rand() * h, 1.3, 10 + rand() * 24);
        }
      }

      // Subtle soft center button placket band along u = 0.5
      const cx = w * 0.5;
      ctx.fillStyle = "rgba(172, 150, 124, 0.11)";
      ctx.fillRect(cx - 16, 0, 32, h);
      ctx.strokeStyle = "rgba(148, 126, 102, 0.18)";
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 14, 0);
      ctx.lineTo(cx - 14, h);
      ctx.moveTo(cx + 14, 0);
      ctx.lineTo(cx + 14, h);
      ctx.stroke();
      ctx.setLineDash([]);
    },
    { repeat: true }
  );

  const bumpMap = makeCanvasTex(
    "paijo_linen_shirt_bump",
    1024,
    1024,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? "#8a8a8a" : "#767676";
        ctx.fillRect(0, y, w, 1);
      }
      for (let x = 0; x < w; x += 3) {
        ctx.fillStyle = x % 6 === 0 ? "rgba(140,140,140,0.45)" : "rgba(116,116,116,0.45)";
        ctx.fillRect(x, 0, 1, h);
      }
    },
    { srgb: false, repeat: true }
  );

  return { map, bumpMap };
}

/**
 * Rich earthy forest-olive, warm chestnut-brown, and terracotta-red Indonesian plaid sarung
 * matching paijo.png (with RepeatWrapping enabled on both albedo and bump maps).
 */
export function getPaijoSarungTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const map = makeCanvasTex(
    "paijo_sarung_map",
    1024,
    1024,
    (ctx, w, h) => {
      // Deep forest-olive base
      ctx.fillStyle = "#34462a";
      ctx.fillRect(0, 0, w, h);

      const cell = 256;
      const drawPlaidBands = (horizontal: boolean) => {
        const fillBand = (pos: number, thickness: number, color: string) => {
          ctx.fillStyle = color;
          if (horizontal) {
            ctx.fillRect(0, pos, w, thickness);
          } else {
            ctx.fillRect(pos, 0, thickness, h);
          }
        };

        for (let base = 0; base < w; base += cell) {
          // Deep pine-olive block
          fillBand(base + 0, 56, "rgba(38, 53, 30, 0.56)");
          // Warm earthy chestnut-brown stripe
          fillBand(base + 62, 42, "rgba(110, 74, 45, 0.62)");
          // Narrow dark espresso border thread
          fillBand(base + 106, 8, "rgba(36, 26, 18, 0.52)");
          // Twin terracotta-rust woven check bands (iconic in paijo.png!)
          fillBand(base + 120, 26, "rgba(154, 58, 36, 0.66)");
          fillBand(base + 150, 12, "rgba(176, 72, 42, 0.55)");
          // Warm ochre-cream accent pinstripe
          fillBand(base + 168, 6, "rgba(212, 174, 118, 0.44)");
          // Secondary muted olive-moss band
          fillBand(base + 182, 34, "rgba(74, 88, 48, 0.48)");
          // Soft warm brown companion stripe
          fillBand(base + 222, 22, "rgba(96, 62, 38, 0.50)");
          // Hairline rust thread
          fillBand(base + 247, 5, "rgba(148, 54, 34, 0.48)");
        }
      };

      // Weave warp (vertical) and weft (horizontal)
      drawPlaidBands(false);
      drawPlaidBands(true);

      // Authentic woven yarn twill crosshatch over the whole plaid
      for (let y = 0; y < h; y += 4) {
        ctx.fillStyle = y % 8 === 0 ? "rgba(255, 240, 212, 0.05)" : "rgba(18, 22, 14, 0.14)";
        ctx.fillRect(0, y, w, 1.5);
      }
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? "rgba(255, 240, 212, 0.04)" : "rgba(18, 22, 14, 0.12)";
        ctx.fillRect(x, 0, 1.5, h);
      }

      // Diagonal woven micro-specks at yarn intersections
      const rand = createPrng(6421);
      for (let i = 0; i < 4500; i++) {
        const x = Math.floor(rand() * (w / 4)) * 4;
        const y = Math.floor(rand() * (h / 4)) * 4;
        ctx.fillStyle = rand() > 0.5 ? "rgba(235, 206, 160, 0.09)" : "rgba(20, 16, 12, 0.12)";
        ctx.fillRect(x, y, 2, 2);
      }
    },
    { repeat: true, repeatX: 2, repeatY: 1.5 }
  );

  const bumpMap = makeCanvasTex(
    "paijo_sarung_bump",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 4) {
          const high = ((x / 4 + y / 4) % 2) === 0;
          ctx.fillStyle = high ? "#9f9f9f" : "#626262";
          ctx.fillRect(x, y, 3, 3);
        }
      }
    },
    { srgb: false, repeat: true, repeatX: 2, repeatY: 1.5 }
  );

  return { map, bumpMap };
}

/** Woven herringbone / criss-cross Indonesian rattan wicker texture + high-relief bump map. */
export function getPaijoRattanTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const drawWeave = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    isBump: boolean
  ) => {
    ctx.fillStyle = isBump ? "#262626" : "#56381b";
    ctx.fillRect(0, 0, w, h);

    // Herringbone / basket-weave repeating strips in diagonal orientation
    const tile = 64;
    const stripW = 24;
    const stripL = 44;

    const drawCane = (cx: number, cy: number, vertical: boolean) => {
      ctx.save();
      ctx.translate(cx, cy);
      if (vertical) ctx.rotate(Math.PI / 2);

      // Arched cane shading across width and along over-under length
      const gLen = ctx.createLinearGradient(-stripL / 2, 0, stripL / 2, 0);
      if (isBump) {
        gLen.addColorStop(0.0, "#383838");
        gLen.addColorStop(0.18, "#c2c2c2");
        gLen.addColorStop(0.5, "#efefef");
        gLen.addColorStop(0.82, "#c2c2c2");
        gLen.addColorStop(1.0, "#383838");
      } else {
        gLen.addColorStop(0.0, "#6b4823");
        gLen.addColorStop(0.18, "#be9158");
        gLen.addColorStop(0.5, "#dab178");
        gLen.addColorStop(0.82, "#b7894f");
        gLen.addColorStop(1.0, "#664320");
      }
      ctx.fillStyle = gLen;
      ctx.beginPath();
      ctx.roundRect(-stripL / 2, -stripW / 2, stripL, stripW, 5);
      ctx.fill();

      // Cross-section rounding shadow on top & bottom edges of reed
      const gAcross = ctx.createLinearGradient(0, -stripW / 2, 0, stripW / 2);
      if (isBump) {
        gAcross.addColorStop(0, "rgba(0,0,0,0.45)");
        gAcross.addColorStop(0.5, "rgba(255,255,255,0.12)");
        gAcross.addColorStop(1, "rgba(0,0,0,0.52)");
      } else {
        gAcross.addColorStop(0, "rgba(68,42,18,0.45)");
        gAcross.addColorStop(0.35, "rgba(255,232,190,0.16)");
        gAcross.addColorStop(0.65, "rgba(255,232,190,0.06)");
        gAcross.addColorStop(1, "rgba(52,30,12,0.52)");
      }
      ctx.fillStyle = gAcross;
      ctx.beginPath();
      ctx.roundRect(-stripL / 2, -stripW / 2, stripL, stripW, 5);
      ctx.fill();

      // Longitudinal natural rattan fibers
      ctx.strokeStyle = isBump ? "rgba(180,180,180,0.22)" : "rgba(116,78,38,0.24)";
      ctx.lineWidth = 1;
      for (let fy = -stripW * 0.34; fy <= stripW * 0.34; fy += 4) {
        ctx.beginPath();
        ctx.moveTo(-stripL * 0.42, fy);
        ctx.lineTo(stripL * 0.42, fy);
        ctx.stroke();
      }
      ctx.restore();
    };

    // Draw tiled diagonal weave grid wrapped seamlessly across canvas edges
    ctx.save();
    for (let gy = -tile; gy <= h + tile; gy += tile / 2) {
      const row = Math.round(gy / (tile / 2));
      for (let gx = -tile; gx <= w + tile; gx += tile / 2) {
        const col = Math.round(gx / (tile / 2));
        const isVert = ((row + col) & 1) === 0;
        drawCane(gx, gy, isVert);
      }
    }
    ctx.restore();
  };

  const map = makeCanvasTex(
    "paijo_rattan_map",
    512,
    512,
    (ctx, w, h) => drawWeave(ctx, w, h, false),
    { repeat: true, repeatX: 2.2, repeatY: 2.2 }
  );

  const bumpMap = makeCanvasTex(
    "paijo_rattan_bump",
    512,
    512,
    (ctx, w, h) => drawWeave(ctx, w, h, true),
    { srgb: false, repeat: true, repeatX: 2.2, repeatY: 2.2 }
  );

  return { map, bumpMap };
}

/** Washed slate-blue denim/chambray twill texture + bump map for Tole's open overshirt. */
export function getToleDenimShirtTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const map = makeCanvasTex(
    "tole_denim_shirt_map",
    1024,
    1024,
    (ctx, w, h) => {
      ctx.fillStyle = "#567396";
      ctx.fillRect(0, 0, w, h);

      const rand = createPrng(3141);
      // Soft garment-wash light & dark denim patina
      for (let i = 0; i < 110; i++) {
        fillRadialEllipse(ctx, rand() * w, rand() * h, 45 + rand() * 95, 45 + rand() * 95, [
          [
            0,
            rand() > 0.5
              ? "rgba(130, 162, 198, 0.11)"
              : "rgba(52, 74, 102, 0.11)",
          ],
          [1, "rgba(86, 115, 150, 0)"],
        ]);
      }

      // Crisp 45-degree diagonal denim twill lines
      ctx.lineWidth = 1.6;
      for (let d = -h; d < w + h; d += 5) {
        ctx.strokeStyle =
          (d / 5) % 2 === 0
            ? "rgba(164, 190, 218, 0.16)"
            : "rgba(38, 56, 78, 0.18)";
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + h, h);
        ctx.stroke();
      }

      // Fine vertical chambray warp slubs
      for (let i = 0; i < 650; i++) {
        const sx = rand() * w;
        const sy = rand() * h;
        ctx.fillStyle =
          rand() > 0.5
            ? "rgba(190, 210, 232, 0.14)"
            : "rgba(44, 62, 86, 0.13)";
        ctx.fillRect(sx, sy, 1.5, 14 + rand() * 34);
      }
    },
    { repeat: true }
  );

  const bumpMap = makeCanvasTex(
    "tole_denim_shirt_bump",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      ctx.lineWidth = 2;
      for (let d = -h; d < w + h; d += 5) {
        ctx.strokeStyle = (d / 5) % 2 === 0 ? "#9c9c9c" : "#646464";
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + h, h);
        ctx.stroke();
      }
    },
    { srgb: false, repeat: true }
  );

  return { map, bumpMap };
}

/**
 * Warm vintage cream cotton tee texture (#f0e7d8) with retro beige-olive palm-tree
 * beach illustration centered cleanly on chest (u = 0.5, canvas y = 0.30..0.66 => UV v = 0.34..0.70).
 */
export function getTolePalmTeeTexture(): THREE.CanvasTexture {
  return makeCanvasTex("tole_palm_tee_map", 1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#f0e7d8";
    ctx.fillRect(0, 0, w, h);

    // Fine vertical jersey knit grain
    for (let x = 0; x < w; x += 4) {
      ctx.fillStyle = x % 8 === 0 ? "rgba(255, 250, 240, 0.18)" : "rgba(186, 170, 148, 0.10)";
      ctx.fillRect(x, 0, 1.5, h);
    }

    // Centered retro chest print (u: 0.39..0.61, canvas y: 0.30..0.66)
    const cx = w * 0.5;
    const bx = cx - 114;
    const by = h * 0.30;
    const bw = 228;
    const bh = 356;

    // Soft faded parchment beach backdrop block
    const bgGrad = ctx.createLinearGradient(0, by, 0, by + bh);
    bgGrad.addColorStop(0.0, "rgba(218, 205, 182, 0.55)");
    bgGrad.addColorStop(0.65, "rgba(206, 192, 166, 0.72)");
    bgGrad.addColorStop(1.0, "rgba(184, 169, 142, 0.85)");
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 18);
    ctx.fill();

    // Retro sun disk
    ctx.fillStyle = "#c9b899";
    ctx.beginPath();
    ctx.arc(cx + 46, by + 102, 36, 0, Math.PI * 2);
    ctx.fill();

    // Distant horizon line, soft ocean waves & beach shore
    ctx.fillStyle = "#9e8f74";
    ctx.fillRect(bx + 12, by + 236, bw - 24, 24);
    ctx.fillStyle = "#7f7158";
    ctx.beginPath();
    ctx.moveTo(bx + 10, by + 286);
    ctx.quadraticCurveTo(cx - 20, by + 258, bx + bw - 10, by + 278);
    ctx.lineTo(bx + bw - 10, by + bh - 34);
    ctx.lineTo(bx + 10, by + bh - 34);
    ctx.closePath();
    ctx.fill();

    // Helper for crisp retro curved palm tree with arched feathery fronds
    const drawPalm = (
      baseX: number,
      baseY: number,
      topX: number,
      topY: number,
      ctrlX: number,
      ctrlY: number,
      trunkW: number,
      frondScale: number,
      color: string
    ) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = trunkW;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, topX, topY);
      ctx.stroke();

      const angles = [-2.55, -2.05, -1.45, -0.82, -0.22, 0.38, 0.92];
      ctx.fillStyle = color;
      for (const ang of angles) {
        ctx.save();
        ctx.translate(topX, topY);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(26 * frondScale, -16 * frondScale, 58 * frondScale, 4 * frondScale);
        ctx.quadraticCurveTo(28 * frondScale, -3 * frondScale, 0, 4 * frondScale);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    };

    // Main tall leaning palm + smaller companion palm
    drawPalm(cx - 24, by + 292, cx - 34, by + 98, cx + 6, by + 190, 12, 1.05, "#786950");
    drawPalm(cx + 36, by + 286, cx + 52, by + 158, cx + 26, by + 220, 8.5, 0.72, "#8f7f64");

    // Retro minimal caption stripes below artwork
    ctx.fillStyle = "#8a7b60";
    ctx.fillRect(cx - 72, by + bh - 22, 144, 5);
    ctx.fillStyle = "rgba(138, 123, 96, 0.65)";
    ctx.fillRect(cx - 46, by + bh - 12, 92, 4);

    // Subtle vintage screen-print distress speckling so ink integrates into cotton
    const rand = createPrng(5502);
    ctx.fillStyle = "rgba(240, 231, 216, 0.28)";
    for (let i = 0; i < 600; i++) {
      const dx = bx + rand() * bw;
      const dy = by + rand() * bh;
      ctx.fillRect(dx, dy, 1.5 + rand() * 2.5, 1.2 + rand() * 2.0);
    }
  });
}

/** Earthy khaki-brown subtle plaid linen weave texture + bump map for Tole's wide culottes. */
export function getToleCulottesPlaidTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const map = makeCanvasTex(
    "tole_culottes_plaid_map",
    1024,
    1024,
    (ctx, w, h) => {
      // Warm earthy khaki-brown base matching tole.png
      ctx.fillStyle = "#8b7052";
      ctx.fillRect(0, 0, w, h);

      const cell = 128;
      for (let i = 0; i < w; i += cell) {
        // Broad tonal umber check band
        ctx.fillStyle = "rgba(96, 72, 48, 0.34)";
        ctx.fillRect(i, 0, 44, h);
        ctx.fillRect(0, i, w, 44);

        // Soft warm tan companion stripe
        ctx.fillStyle = "rgba(176, 150, 114, 0.24)";
        ctx.fillRect(i + 54, 0, 18, h);
        ctx.fillRect(0, i + 54, w, 18);

        // Subtle dark brown windowpane hairline
        ctx.fillStyle = "rgba(64, 46, 30, 0.38)";
        ctx.fillRect(i + 86, 0, 5, h);
        ctx.fillRect(0, i + 86, w, 5);

        // Fine pale oatmeal thread
        ctx.fillStyle = "rgba(212, 188, 152, 0.25)";
        ctx.fillRect(i + 104, 0, 3, h);
        ctx.fillRect(0, i + 104, w, 3);
      }

      // Organic woven linen slubs
      const rand = createPrng(7788);
      for (let y = 0; y < h; y += 4) {
        ctx.fillStyle = y % 8 === 0 ? "rgba(232, 210, 178, 0.08)" : "rgba(56, 40, 26, 0.09)";
        ctx.fillRect(0, y, w, 1.4);
      }
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? "rgba(232, 210, 178, 0.07)" : "rgba(56, 40, 26, 0.08)";
        ctx.fillRect(x, 0, 1.4, h);
      }
      for (let i = 0; i < 400; i++) {
        ctx.fillStyle = rand() > 0.5 ? "rgba(220, 196, 162, 0.10)" : "rgba(62, 44, 28, 0.10)";
        ctx.fillRect(rand() * w, rand() * h, 12 + rand() * 24, 1.5);
      }
    },
    { repeat: true, repeatX: 2, repeatY: 2 }
  );

  const bumpMap = makeCanvasTex(
    "tole_culottes_plaid_bump",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        ctx.fillStyle = y % 8 === 0 ? "#969696" : "#6b6b6b";
        ctx.fillRect(0, y, w, 1.5);
      }
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? "rgba(154,154,154,0.55)" : "rgba(104,104,104,0.55)";
        ctx.fillRect(x, 0, 1.5, h);
      }
    },
    { srgb: false, repeat: true, repeatX: 2, repeatY: 2 }
  );

  return { map, bumpMap };
}

/** Olive-drab heavy cotton duck canvas texture + weave bump map for Tole's satchel bag. */
export function getToleCanvasBagTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const map = makeCanvasTex(
    "tole_canvas_bag_map",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#676342";
      ctx.fillRect(0, 0, w, h);

      const rand = createPrng(6190);
      // Mild vintage cotton canvas wash patina
      for (let i = 0; i < 80; i++) {
        fillRadialEllipse(ctx, rand() * w, rand() * h, 32 + rand() * 72, 32 + rand() * 72, [
          [
            0,
            rand() > 0.5
              ? "rgba(130, 126, 86, 0.12)"
              : "rgba(68, 64, 42, 0.14)",
          ],
          [1, "rgba(103, 99, 66, 0)"],
        ]);
      }

      // Heavy duck-canvas tight basket crosshatch
      for (let y = 0; y < h; y += 4) {
        ctx.fillStyle = y % 8 === 0 ? "rgba(154, 148, 108, 0.15)" : "rgba(48, 45, 28, 0.18)";
        ctx.fillRect(0, y, w, 1.6);
      }
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? "rgba(154, 148, 108, 0.14)" : "rgba(48, 45, 28, 0.16)";
        ctx.fillRect(x, 0, 1.6, h);
      }
    },
    { repeat: true, repeatX: 2, repeatY: 2 }
  );

  const bumpMap = makeCanvasTex(
    "tole_canvas_bag_bump",
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 4) {
          const raised = ((x / 4 + y / 4) & 1) === 0;
          ctx.fillStyle = raised ? "#a4a4a4" : "#5e5e5e";
          ctx.fillRect(x, y, 3, 3);
        }
      }
    },
    { srgb: false, repeat: true, repeatX: 2, repeatY: 2 }
  );

  return { map, bumpMap };
}
