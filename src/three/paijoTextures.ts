import * as THREE from "three";

const cache = new Map<string, THREE.CanvasTexture>();

function makeTex(
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  srgb = true
): THREE.CanvasTexture {
  const existing = cache.get(key);
  if (existing) return existing;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(`2D context unavailable for ${key}`);
  draw(ctx, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}

/** Organic clay micro-texture for soft stop-motion Pixar surface finish. */
export function getClayBumpTexture(): THREE.CanvasTexture {
  return makeTex(
    "clay_bump",
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 4500; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 1 + rand() * 3.5;
        const v = Math.floor(114 + rand() * 28);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    false
  );
}

/** Paijo's signature green-brown-red plaid sarung weave from paijo.png. */
export function getSarungPlaidTexture(): THREE.CanvasTexture {
  return makeTex("sarung_plaid", 512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#354b2c";
    ctx.fillRect(0, 0, w, h);

    // Wide horizontal & vertical olive/brown/terracotta bands
    for (let i = 0; i < w; i += 64) {
      ctx.fillStyle = "rgba(104, 72, 42, 0.55)";
      ctx.fillRect(i, 0, 28, h);
      ctx.fillRect(0, i, w, 28);

      ctx.fillStyle = "rgba(155, 55, 36, 0.62)";
      ctx.fillRect(i + 34, 0, 10, h);
      ctx.fillRect(0, i + 34, w, 10);

      ctx.fillStyle = "rgba(214, 178, 122, 0.42)";
      ctx.fillRect(i + 50, 0, 4, h);
      ctx.fillRect(0, i + 50, w, 4);
    }

    // Fine woven thread crosshatch
    ctx.fillStyle = "rgba(20, 26, 16, 0.16)";
    for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
  });
}

/** Paijo's woven rattan sling bag & strap texture. */
export function getRattanWeaveTexture(): THREE.CanvasTexture {
  return makeTex("rattan_weave", 256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#b88b52";
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 24) {
        const off = (y / 16) % 2 === 0 ? 0 : 12;
        ctx.fillStyle = "#cfa46b";
        ctx.fillRect((x + off) % w, y + 2, 18, 10);
        ctx.strokeStyle = "#7a5429";
        ctx.lineWidth = 2;
        ctx.strokeRect((x + off) % w, y + 2, 18, 10);
      }
    }
  });
}

/** Tole's cream inner graphic tee (tropical palm silhouette print from tole.png). */
export function getToleGraphicTeeTexture(): THREE.CanvasTexture {
  return makeTex("tole_graphic_tee", 512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#f2ece1";
    ctx.fillRect(0, 0, w, h);

    // Tropical retro rectangular illustration centered cleanly on mid-chest (+Z = u 0.50)
    const cx = w * 0.5;
    ctx.fillStyle = "#d9cdb8";
    ctx.fillRect(cx - 56, 220, 112, 130);

    // Sun & beach horizon
    ctx.fillStyle = "#b8a68a";
    ctx.beginPath();
    ctx.arc(cx + 26, 265, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 56, 323, 112, 27);

    // Palm tree trunks & fronds
    ctx.strokeStyle = "#7a6952";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - 12, 330);
    ctx.quadraticCurveTo(cx - 2, 280, cx - 18, 245);
    ctx.stroke();

    ctx.fillStyle = "#7a6952";
    for (const ang of [-2.4, -1.6, -0.8, 0.2, 0.9]) {
      ctx.save();
      ctx.translate(cx - 18, 245);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(16, 0, 20, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

/** Tole's wide brown plaid culotte/cargo pants fabric from tole.png. */
export function getTolePlaidPantsTexture(): THREE.CanvasTexture {
  return makeTex("tole_plaid_pants", 256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#8a6d4b";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 48) {
      ctx.fillStyle = "rgba(70, 52, 34, 0.35)";
      ctx.fillRect(i, 0, 18, h);
      ctx.fillRect(0, i, w, 18);
      ctx.fillStyle = "rgba(182, 152, 114, 0.32)";
      ctx.fillRect(i + 28, 0, 4, h);
      ctx.fillRect(0, i + 28, w, 4);
    }
  });
}

/** Warm sunlit sandy Indonesian kampung dirt road with compacted tracks, pebbles & grass verge. */
export function getDirtRoadTexture(): THREE.CanvasTexture {
  const tex = makeTex("dirt_road", 512, 512, (ctx, w, h) => {
    // Base sandy ochre with subtle green grass verge edges on far left/right
    const baseGrad = ctx.createLinearGradient(0, 0, w, 0);
    baseGrad.addColorStop(0.0, "#6d8c3e");
    baseGrad.addColorStop(0.07, "#b68348");
    baseGrad.addColorStop(0.22, "#cf9a5a");
    baseGrad.addColorStop(0.38, "#bf8a4c");
    baseGrad.addColorStop(0.50, "#d29e60");
    baseGrad.addColorStop(0.64, "#bf8a4c");
    baseGrad.addColorStop(0.84, "#cf9a5a");
    baseGrad.addColorStop(0.94, "#b28146");
    baseGrad.addColorStop(1.0, "#6d8c3e");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    let seed = 888;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    // Subtle mottled earth & pebble grain
    for (let i = 0; i < 4200; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 1 + rand() * 5.2;
      const p = rand();
      ctx.fillStyle =
        p > 0.62
          ? "rgba(242, 206, 150, 0.25)"
          : p > 0.22
          ? "rgba(145, 92, 42, 0.28)"
          : "rgba(92, 58, 28, 0.24)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Scattered dry banyan leaves
    for (let i = 0; i < 95; i++) {
      const lx = 36 + rand() * (w - 72);
      const ly = rand() * h;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rand() * Math.PI * 2);
      ctx.fillStyle = rand() > 0.45 ? "rgba(122, 76, 32, 0.42)" : "rgba(168, 122, 48, 0.36)";
      ctx.beginPath();
      ctx.ellipse(0, 0, 4 + rand() * 3, 2 + rand() * 1.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  return tex;
}

/** Authentic Indonesian warung wooden signboard (strictly zero Indian script). */
export function getWarungSignTexture(): THREE.CanvasTexture {
  return makeTex("warung_sign", 512, 256, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f5ead2");
    bg.addColorStop(1, "#e7d5b2");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle aged plank lines
    ctx.fillStyle = "rgba(107, 68, 35, 0.08)";
    ctx.fillRect(14, h * 0.50, w - 28, 3);

    ctx.strokeStyle = "#5c391b";
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.strokeStyle = "#925c2c";
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, w - 44, h - 44);

    ctx.fillStyle = "#3b2210";
    ctx.font = "900 70px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("WARUNG", w / 2, h * 0.35);
    ctx.fillStyle = "#a84607";
    ctx.font = "900 62px sans-serif";
    ctx.fillText("KOPI & ES TEH", w / 2, h * 0.69);
  });
}

/** Golden late-afternoon 16:00 Indonesian sky dome equirectangular gradient texture. */
export function getGoldenSkyDomeTexture(): THREE.CanvasTexture {
  return makeTex("golden_sky_dome", 512, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, "#3b7db5");
    sky.addColorStop(0.24, "#67a4d0");
    sky.addColorStop(0.41, "#b4d3da");
    sky.addColorStop(0.49, "#f5d7a3");
    sky.addColorStop(0.55, "#f0c588");
    sky.addColorStop(0.70, "#b9915c");
    sky.addColorStop(1.0, "#755a38");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Soft afternoon sun glow halo in upper-left sky quadrant
    const sun = ctx.createRadialGradient(w * 0.24, h * 0.36, 12, w * 0.24, h * 0.36, 190);
    sun.addColorStop(0.0, "rgba(255, 248, 224, 0.92)");
    sun.addColorStop(0.28, "rgba(255, 224, 165, 0.48)");
    sun.addColorStop(1.0, "rgba(255, 210, 145, 0.0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Feathered diagonal warm golden sunbeam gradient texture for volumetric god-rays. */
export function getSunbeamRayTexture(): THREE.CanvasTexture {
  return makeTex("sunbeam_ray", 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const vGrad = ctx.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.0, "rgba(255, 232, 178, 0.0)");
    vGrad.addColorStop(0.18, "rgba(255, 230, 172, 0.42)");
    vGrad.addColorStop(0.68, "rgba(255, 214, 142, 0.18)");
    vGrad.addColorStop(1.0, "rgba(255, 200, 120, 0.0)");
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, w, h);

    // Horizontal Gaussian feather mask
    ctx.globalCompositeOperation = "destination-in";
    const hGrad = ctx.createLinearGradient(0, 0, w, 0);
    hGrad.addColorStop(0.0, "rgba(255, 255, 255, 0.0)");
    hGrad.addColorStop(0.32, "rgba(255, 255, 255, 0.85)");
    hGrad.addColorStop(0.50, "rgba(255, 255, 255, 1.0)");
    hGrad.addColorStop(0.68, "rgba(255, 255, 255, 0.85)");
    hGrad.addColorStop(1.0, "rgba(255, 255, 255, 0.0)");
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
  });
}

/** Organic mottled banyan leaf canopy shadow pattern with feathered radial edge. */
export function getDappledLeafShadowTexture(): THREE.CanvasTexture {
  return makeTex("dappled_leaf_shadow", 512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const base = ctx.createRadialGradient(w * 0.5, h * 0.5, 45, w * 0.5, h * 0.5, w * 0.48);
    base.addColorStop(0.0, "rgba(38, 25, 12, 0.48)");
    base.addColorStop(0.62, "rgba(42, 28, 14, 0.34)");
    base.addColorStop(1.0, "rgba(42, 28, 14, 0.0)");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    // Punched warm sunlit leaf gaps through canopy shadow
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 65; i++) {
      const gx = w * 0.14 + rand() * w * 0.72;
      const gy = h * 0.14 + rand() * h * 0.72;
      const r = 10 + rand() * 24;
      const hole = ctx.createRadialGradient(gx, gy, 1, gx, gy, r);
      hole.addColorStop(0, "rgba(0,0,0,0.92)");
      hole.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = hole;
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  });
}

/** Weathered painted village plaster wall with fine clay grain & damp earth splash near footing. */
export function getWeatheredPlasterTexture(baseHex: string, key: string): THREE.CanvasTexture {
  return makeTex(`plaster_${key}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);

    let seed = key.split("").reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
    const rand = () => {
      seed = (Math.abs(seed * 16807) % 2147483647) || 1;
      return (seed - 1) / 2147483646;
    };
    // Subtle fine plaster micro-texture & vertical wash strokes (no blotchy polka dots)
    for (let i = 0; i < 1800; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const pr = 1 + rand() * 3.0;
      ctx.fillStyle = rand() > 0.5 ? "rgba(255, 246, 226, 0.045)" : "rgba(62, 42, 24, 0.035)";
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 45; i++) {
      const vx = rand() * w;
      ctx.fillStyle = rand() > 0.5 ? "rgba(255, 244, 220, 0.03)" : "rgba(68, 44, 24, 0.03)";
      ctx.fillRect(vx, 0, 3 + rand() * 8, h);
    }
    // Earth splash patina along lower 20% of exterior wall
    const mud = ctx.createLinearGradient(0, h * 0.76, 0, h);
    mud.addColorStop(0.0, "rgba(86, 56, 28, 0.0)");
    mud.addColorStop(1.0, "rgba(74, 48, 22, 0.28)");
    ctx.fillStyle = mud;
    ctx.fillRect(0, h * 0.76, w, h * 0.24);
  });
}

/** Segmented golden bamboo pole texture with natural internode dark rings. */
export function getBambooTexture(): THREE.CanvasTexture {
  const tex = makeTex("bamboo_pole", 256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#c4964c";
    ctx.fillRect(0, 0, w, h);
    // Longitudinal bamboo fibers
    for (let x = 0; x < w; x += 5) {
      ctx.fillStyle = x % 10 === 0 ? "rgba(235, 198, 128, 0.22)" : "rgba(110, 74, 30, 0.14)";
      ctx.fillRect(x, 0, 2, h);
    }
    // Internode bamboo joints
    for (const ny of [48, 128, 208]) {
      ctx.fillStyle = "rgba(84, 52, 18, 0.52)";
      ctx.fillRect(0, ny - 3, w, 6);
      ctx.fillStyle = "rgba(246, 212, 146, 0.35)";
      ctx.fillRect(0, ny + 3, w, 2);
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Warm golden-hour out-of-focus bokeh background texture for Scene 5A macro phone insert. */
export function getMacroBokehBgTexture(): THREE.CanvasTexture {
  return makeTex("macro_bokeh_bg", 512, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w * 0.4, h);
    grad.addColorStop(0.0, "#6d8f44");
    grad.addColorStop(0.45, "#a89852");
    grad.addColorStop(1.0, "#5b7638");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    let seed = 919;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const bokehColors = [
      "rgba(255, 222, 152, 0.32)",
      "rgba(245, 184, 98, 0.24)",
      "rgba(190, 224, 134, 0.24)",
      "rgba(255, 244, 210, 0.22)",
    ];
    for (let i = 0; i < 36; i++) {
      const bx = rand() * w;
      const by = rand() * h;
      const br = 24 + rand() * 72;
      const c = bokehColors[i % bokehColors.length];
      const orb = ctx.createRadialGradient(bx, by, br * 0.15, bx, by, br);
      orb.addColorStop(0.0, c);
      orb.addColorStop(0.8, c);
      orb.addColorStop(1.0, "rgba(255,255,255,0)");
      ctx.fillStyle = orb;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

/** Indonesian terracotta clay roof tiles. */
export function getTerracottaTileTexture(): THREE.CanvasTexture {
  const tex = makeTex("terracotta_tiles", 256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#9a4626";
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      ctx.fillStyle = "rgba(65, 22, 10, 0.38)";
      ctx.fillRect(0, y + 26, w, 6);
      for (let x = 0; x < w; x += 32) {
        ctx.fillStyle = "rgba(214, 118, 72, 0.26)";
        ctx.fillRect(x + 4, y + 2, 22, 20);
      }
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

/** Saturated low-glare Indonesian CicilanPay smartphone lockscreen texture. */
export function getPhoneCicilanTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_cicilan_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#172554");
    grad.addColorStop(0.55, "#0f172a");
    grad.addColorStop(1, "#1e1b4b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Date & Clock
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Kamis, 10 Desember", w / 2, 140);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "900 112px sans-serif";
    ctx.fillText("16:04", w / 2, 245);

    // High-contrast CicilanPay notification banner (muted white #e5e7eb avoids 3D bloom)
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 330, w - 84, 340, 28);
    ctx.fill();

    // Red alert accent bar
    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.roundRect(36, 330, 18, 340, [28, 0, 0, 28]);
    ctx.fill();

    // App badge + timestamp (extra 68px right margin keeps grip fingers well clear)
    ctx.fillStyle = "#b91c1c";
    ctx.font = "800 25px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("● CicilanPay", 72, 385);

    ctx.fillStyle = "#475569";
    ctx.font = "600 21px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("Baru saja", w - 68, 385);

    // Notification Headline
    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("JATUH TEMPO CICILAN", 72, 448);
    ctx.fillText("KE-3 DARI 24 BULAN", 72, 490);

    ctx.fillStyle = "#334155";
    ctx.font = "700 24px sans-serif";
    ctx.fillText("Flagship Boba Pro — Rp 875.000", 72, 548);

    // Urgent tag pill
    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(74, 582, 330, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("BAYAR HARI INI!", 94, 614);

    // Bottom home indicator
    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Saturated low-glare KotaBank Indonesian m-Banking screen texture for Episode 2. */
export function getPhoneMBankingTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_mbanking_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0b3b36");
    grad.addColorStop(0.32, "#0f172a");
    grad.addColorStop(1, "#111827");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Status bar time
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("16:05", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("4G  28%", w - 68, 68);

    // Bank Header
    ctx.textAlign = "left";
    ctx.fillStyle = "#5eead4";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("KotaBank", 42, 134);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("m-Banking • Tabungan UMR", 42, 168);

    // Balance Card (muted soft white avoids 3D bloom)
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#0f766e";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("SALDO AKTIF", 68, 252);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("Rp 152.400", 68, 326);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(68, 354, 276, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("SISA 3% DARI GAJI!", 86, 383);

    // Monthly Expenses Card
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 410, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 24px sans-serif";
    ctx.fillText("Mutasi Bulan Ini", 64, 504);

    const rows: Array<[string, string]> = [
      ["Kos Kamar 3x3", "-1.500.000"],
      ["Makan & Ongkos", "-2.627.600"],
      ["Kopi Susu x18", "-720.000"],
    ];
    rows.forEach(([label, amt], idx) => {
      const ry = 576 + idx * 96;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 44, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#1e293b";
      ctx.font = "700 24px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = "#b91c1c";
      ctx.font = "800 24px sans-serif";
      ctx.fillText(amt, 64, ry + 34);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Starry midnight Indonesian village sky dome for Episode 3 night porch scenes. */
export function getNightSkyDomeTexture(): THREE.CanvasTexture {
  return makeTex("night_sky_dome", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#081024");
    g.addColorStop(0.45, "#0f1b38");
    g.addColorStop(0.75, "#19294d");
    g.addColorStop(1.0, "#243454");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    let seed = 8821;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 220; i++) {
      const sx = rand() * w;
      const sy = rand() * (h * 0.62);
      const r = 0.7 + rand() * 1.9;
      ctx.fillStyle =
        i % 7 === 0
          ? "rgba(254, 240, 138, 0.88)"
          : i % 5 === 0
          ? "rgba(186, 230, 253, 0.85)"
          : "rgba(241, 245, 249, 0.78)";
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

/** Classic square Indonesian kampung terracotta porch floor tiles with mortar grooves. */
export function getTerracottaFloorTexture(): THREE.CanvasTexture {
  return makeTex("terracotta_floor_tiles", 512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#5c3323";
    ctx.fillRect(0, 0, w, h);

    const cells = 4;
    const step = w / cells;
    let seed = 419;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const shade = Math.floor((rand() - 0.5) * 18);
        ctx.fillStyle = `rgb(${136 + shade}, ${76 + Math.floor(shade * 0.7)}, ${53 + Math.floor(shade * 0.5)})`;
        ctx.fillRect(c * step + 4, r * step + 4, step - 8, step - 8);
      }
    }
    for (let i = 0; i < 1600; i++) {
      const x = rand() * w;
      const y = rand() * h;
      ctx.fillStyle = rand() > 0.5 ? "rgba(255,220,190,0.06)" : "rgba(40,18,10,0.09)";
      ctx.fillRect(x, y, 3, 3);
    }
  });
}

/** Stylized cartoon blue 50 RB banknote texture for Episode 3 floor coin macro scene. */
export function getBanknote50kTexture(): THREE.CanvasTexture {
  return makeTex("cartoon_note_50k", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#1e40af");
    g.addColorStop(0.5, "#3b82f6");
    g.addColorStop(1, "#1d4ed8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#93c5fd";
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    ctx.fillStyle = "rgba(219, 234, 254, 0.25)";
    ctx.beginPath();
    ctx.arc(w * 0.25, h * 0.52, 64, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e0f2fe";
    ctx.textAlign = "center";
    ctx.font = "900 76px sans-serif";
    ctx.fillText("50 RB", w * 0.56, h * 0.60);

    ctx.font = "800 26px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("50K", 32, 54);
    ctx.textAlign = "right";
    ctx.fillText("50K", w - 32, h - 30);
  });
}

/** Fresh bright 10:00 morning sky gradient for Episode 4 outdoor cafe scene. */
export function getMorningSkyDomeTexture(): THREE.CanvasTexture {
  return makeTex("morning_sky_dome", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#3b8eea");
    g.addColorStop(0.42, "#8fd1f8");
    g.addColorStop(0.74, "#dcf1fb");
    g.addColorStop(1.0, "#f7f0e2");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Chalkboard aesthetic cafe sign texture ("KOPI SENJA • OAT LATTE 48K • PAYLATER READY!"). */
export function getCafeSignTexture(): THREE.CanvasTexture {
  return makeTex("cafe_sign_menu", 512, 280, (ctx, w, h) => {
    ctx.fillStyle = "#6b4423";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(14, 14, w - 28, h - 28);

    ctx.textAlign = "center";
    ctx.fillStyle = "#5eead4";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("KOPI SENJA", w * 0.5, 76);

    ctx.fillStyle = "#475569";
    ctx.fillRect(48, 94, w - 96, 3);

    ctx.fillStyle = "#f1f5f9";
    ctx.font = "700 28px sans-serif";
    ctx.fillText("OAT LATTE  48K", w * 0.5, 138);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 24px sans-serif";
    ctx.fillText("MATCHA CLOUD  52K", w * 0.5, 174);

    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.roundRect(96, 198, w - 192, 46, 14);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("PAYLATER READY!", w * 0.5, 229);
  });
}

/** Low-glare CicilKopi PayLater screen UI texture for Episode 4 macro phone insert. */
export function getPhonePaylaterTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_paylater_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#451a03");
    grad.addColorStop(0.32, "#1c1917");
    grad.addColorStop(1, "#111827");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#fde68a";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("10:12", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  42%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#fbbf24";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("CicilKopi", 42, 134);
    ctx.fillStyle = "#d6d3d1";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("PayLater • Beli Kopi Sekarang", 42, 168);

    ctx.fillStyle = "#e7e5e4";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 250, 24);
    ctx.fill();

    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 250, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#57534e";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("ES KOPI OAT LATTE", 68, 252);

    ctx.fillStyle = "#1c1917";
    ctx.font = "900 50px sans-serif";
    ctx.fillText("Rp 48.000", 68, 318);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "800 24px sans-serif";
    ctx.fillText("Cicilan 3x Rp 19.800/bln", 68, 366);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 392, w - 140, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("LIMIT 94% • TAGIHAN MENUMPUK!", 76, 420);

    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 482, w - 88, 384, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 24px sans-serif";
    ctx.fillText("Rincian Bunga PayLater", 64, 532);

    const rows: Array<[string, string, string]> = [
      ["Harga Es Kopi", "Rp 48.000", "#1e293b"],
      ["Biaya + Bunga 3 Bln", "+Rp 11.400 (+23.7%)", "#b91c1c"],
      ["Total Harus Dibayar", "Rp 59.400", "#991b1b"],
    ];
    rows.forEach(([label, amt, col], idx) => {
      const ry = 602 + idx * 92;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 42, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#334155";
      ctx.font = "700 22px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 24px sans-serif";
      ctx.fillText(amt, 64, ry + 34);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Crisp 07:30 sunrise sky dome gradient over Indonesian terraced rice paddies (Ep 5). */
export function getSunriseSawahSkyTexture(): THREE.CanvasTexture {
  return makeTex("sunrise_sawah_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#3f8be0");
    g.addColorStop(0.38, "#9bd5f7");
    g.addColorStop(0.72, "#fde2b5");
    g.addColorStop(1.0, "#d7e3c6");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.24, h * 0.42, 8, w * 0.24, h * 0.42, 150);
    sun.addColorStop(0.0, "rgba(255, 250, 224, 0.90)");
    sun.addColorStop(0.35, "rgba(253, 224, 150, 0.45)");
    sun.addColorStop(1.0, "rgba(253, 224, 150, 0.0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Weathered Indonesian wooden sawah sign ("SAWAH DESA • UDARA SEGAR"). */
export function getSawahSignTexture(): THREE.CanvasTexture {
  return makeTex("sawah_wood_sign", 512, 256, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f5ead2");
    bg.addColorStop(1, "#e2ceaa");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(92, 57, 27, 0.09)";
    ctx.fillRect(14, h * 0.50, w - 28, 3);

    ctx.strokeStyle = "#5c391b";
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.strokeStyle = "#166534";
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 22, w - 44, h - 44);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#3b2210";
    ctx.font = "900 64px sans-serif";
    ctx.fillText("SAWAH DESA", w / 2, h * 0.36);
    ctx.fillStyle = "#166534";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("UDARA SEGAR", w / 2, h * 0.69);
  });
}

/** Low-glare GramStory app UI texture for Episode 5 macro phone insert. */
export function getPhoneHealingTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_healing_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#3b173c");
    grad.addColorStop(0.34, "#1e1b2e");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("07:38", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("1 BAR  9%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#f472b6";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("GramStory", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("Digital Detox Day 1", 42, 168);

    // Top Card (muted soft gray-white to prevent bloom)
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 250, 24);
    ctx.fill();

    ctx.fillStyle = "#db2777";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 250, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("DRAFT STORY ANTRE", 68, 252);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("147 Foto", 68, 320);

    ctx.fillStyle = "#334155";
    ctx.font = "700 22px sans-serif";
    ctx.fillText("9x Retake • Sinyal 1 Bar", 68, 366);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 392, w - 140, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("GAGAL UPLOAD • BATERAI 9%!", 76, 420);

    // Bottom Stats Card
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 482, w - 88, 384, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 24px sans-serif";
    ctx.fillText("Statistik Pagi Ini", 64, 532);

    const rows: Array<[string, string, string]> = [
      ["Foto Sawah", "147 jepretan", "#1e293b"],
      ["Konten Video", "12 draft", "#1e293b"],
      ["Screen Time", "3 jam 40 mnt", "#b91c1c"],
    ];
    rows.forEach(([label, amt, col], idx) => {
      const ry = 602 + idx * 92;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 42, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#334155";
      ctx.font = "700 22px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 24px sans-serif";
      ctx.fillText(amt, 64, ry + 34);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Rich 17:20 Indonesian sunset dusk gradient for Episode 6 Pos Ronda scenes. */
export function getSunsetDuskSkyTexture(): THREE.CanvasTexture {
  return makeTex("sunset_dusk_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#24295e");
    g.addColorStop(0.32, "#5c3c6e");
    g.addColorStop(0.60, "#c96452");
    g.addColorStop(0.82, "#f5a65b");
    g.addColorStop(1.0, "#7a4c3b");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.20, h * 0.64, 10, w * 0.20, h * 0.64, 175);
    sun.addColorStop(0.0, "rgba(255, 236, 180, 0.92)");
    sun.addColorStop(0.35, "rgba(245, 166, 91, 0.48)");
    sun.addColorStop(1.0, "rgba(201, 100, 82, 0.0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Authentic Indonesian Pos Ronda wooden signboard ("POS RONDA • RT 04 • JAGA KAMPUNG"). */
export function getPosRondaSignTexture(): THREE.CanvasTexture {
  return makeTex("pos_ronda_sign", 512, 256, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f5e6c8");
    bg.addColorStop(1, "#e3ca9e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#4a2c15";
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 5;
    ctx.strokeRect(22, 22, w - 44, h - 44);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 58px sans-serif";
    ctx.fillText("POS RONDA", w / 2, h * 0.36);
    ctx.fillStyle = "#292524";
    ctx.font = "800 30px sans-serif";
    ctx.fillText("RT 04 • JAGA KAMPUNG", w / 2, h * 0.70);
  });
}

/** Low-glare WargaChat group chat UI texture for Episode 6 macro phone insert. */
export function getPhoneHoaksTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_hoaks_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0b3b2c");
    grad.addColorStop(0.32, "#131c24");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("17:24", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("4G  54%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#4ade80";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("WargaChat", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("Grup Keluarga & Tetangga", 42, 168);

    // Forwarded message card (muted off-white avoids bloom)
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 260, 24);
    ctx.fill();

    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 260, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.roundRect(66, 224, 304, 36, 10);
    ctx.fill();
    ctx.fillStyle = "#92400e";
    ctx.font = "800 17px sans-serif";
    ctx.fillText("DITERUSKAN BERKALI-KALI", 80, 248);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("INFO A1!! KULKAS & WIFI", 66, 304);
    ctx.fillText("MELEDAK BESOK MALAM!", 66, 340);

    ctx.fillStyle = "#334155";
    ctx.font = "600 19px sans-serif";
    ctx.fillText("Kata sepupu teman kantor.", 66, 394);
    ctx.fillText("Wajib kirim ke 10 grup!", 66, 426);

    // Fact-Check Card
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 492, w - 88, 374, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 24px sans-serif";
    ctx.fillText("Status Cek Fakta", 64, 540);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(64, 560, w - 144, 46, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("100% HOAKS LAMA 2018!", 86, 590);

    const rows: Array<[string, string, string]> = [
      ["Sumber Resmi", "Tidak Ada", "#b91c1c"],
      ["Diteruskan", "148 Kali", "#1e293b"],
      ["Fakta", "Aman Terkendali", "#15803d"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 656 + idx * 72;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 32, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#475569";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(val, 224, ry);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Crisp 12:30 tropical midday sky dome gradient for Episode 7 minimarket terrace scenes. */
export function getMiddayBrightSkyTexture(): THREE.CanvasTexture {
  return makeTex("midday_bright_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#1d74d8");
    g.addColorStop(0.45, "#67b7f7");
    g.addColorStop(0.78, "#cae8fb");
    g.addColorStop(1.0, "#f5efe1");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.72, h * 0.28, 12, w * 0.72, h * 0.28, 160);
    sun.addColorStop(0.0, "rgba(255, 252, 232, 0.92)");
    sun.addColorStop(0.38, "rgba(254, 240, 185, 0.45)");
    sun.addColorStop(1.0, "rgba(254, 240, 185, 0.0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Authentic Indonesian minimarket fascia board ("TOKO MAKMUR • PROMO HEMAT"). */
export function getMinimarketSignTexture(): THREE.CanvasTexture {
  return makeTex("minimarket_sign_board", 512, 224, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);

    // Classic Indonesian minimarket tricolor stripes at bottom
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(0, h - 42, w, 16);
    ctx.fillStyle = "#eab308";
    ctx.fillRect(0, h - 26, w, 12);
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, h - 14, w, 14);

    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("TOKO MAKMUR", w / 2, h * 0.34);

    ctx.fillStyle = "#dc2626";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("PROMO HEMAT HARIAN", w / 2, h * 0.64);
  });
}

/** Vertical Indonesian promo standee banner ("DISKON 50% • BELI 2 GRATIS 1"). */
export function getPromoBannerTexture(): THREE.CanvasTexture {
  return makeTex("promo_standee_banner", 384, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#dc2626");
    g.addColorStop(1, "#991b1b");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 14;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("PROMO GILA", w / 2, 82);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 72px sans-serif";
    ctx.fillText("DISKON", w / 2, 182);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 108px sans-serif";
    ctx.fillText("50%", w / 2, 294);

    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.roundRect(34, 344, w - 68, 114, 18);
    ctx.fill();

    ctx.fillStyle = "#991b1b";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("BELI 2 GRATIS 1", w / 2, 392);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("GRATIS ONGKIR TOKO", w / 2, 434);
  });
}

/** Low-glare DiskonMart shopping receipt screen UI texture for Episode 7 macro phone insert. */
export function getPhoneDiskonTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_diskon_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#7f1d1d");
    grad.addColorStop(0.32, "#1f1822");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("12:34", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  61%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#fca5a5";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("DiskonMart", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("Struk Belanja • Hari Ini", 42, 168);

    // Top Summary Card
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 250, 24);
    ctx.fill();

    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 250, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("TOTAL BAYAR KASIR", 66, 252);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 50px sans-serif";
    ctx.fillText("Rp 312.000", 66, 318);

    ctx.fillStyle = "#15803d";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Klaim Hemat: Rp 120.000", 66, 364);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 392, w - 140, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("BARANG TERPAKAI: 1 DARI 7!", 76, 420);

    // Bottom Itemized Receipt Card
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 482, w - 88, 384, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("Isi Kantong Promo", 64, 532);

    const rows: Array<[string, string, string]> = [
      ["Tutup Panci 50%", "Rp 118.000", "#b91c1c"],
      ["Tumbler Lucu x3", "Rp 144.000", "#b91c1c"],
      ["Air Mineral 1 Btl", "Rp 5.000", "#15803d"],
    ];
    rows.forEach(([label, amt, col], idx) => {
      const ry = 602 + idx * 92;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 42, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#334155";
      ctx.font = "700 22px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 24px sans-serif";
      ctx.fillText(amt, 64, ry + 34);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Breezy 14:45 afternoon sky dome for Episode 8 village river bridge scenes. */
export function getRiverAfternoonSkyTexture(): THREE.CanvasTexture {
  return makeTex("river_afternoon_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#2578c7");
    g.addColorStop(0.42, "#6ec3ec");
    g.addColorStop(0.76, "#cbeaf7");
    g.addColorStop(1.0, "#dcecdc");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.25, h * 0.34, 10, w * 0.25, h * 0.34, 155);
    sun.addColorStop(0.0, "rgba(255, 248, 222, 0.88)");
    sun.addColorStop(0.38, "rgba(253, 224, 165, 0.40)");
    sun.addColorStop(1.0, "rgba(253, 224, 165, 0.0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Weathered wooden kampung bridge sign ("JEMBATAN DESA • KALI BENING"). */
export function getJembatanSignTexture(): THREE.CanvasTexture {
  return makeTex("jembatan_wood_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f5ead4");
    bg.addColorStop(1, "#dfd0b0");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#5c3a21";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#3b2313";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("JEMBATAN DESA", w / 2, h * 0.36);

    ctx.fillStyle = "#0f766e";
    ctx.font = "900 40px sans-serif";
    ctx.fillText("KALI BENING", w / 2, h * 0.70);
  });
}

/** Low-glare LayarKu Digital Wellbeing screen UI texture for Episode 8 macro phone insert. */
export function getPhoneScreenTimeTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_screentime_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#1e1b4b");
    grad.addColorStop(0.32, "#17192b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("14:48", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  38%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#93c5fd";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("LayarKu", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("Laporan Waktu Layar • Hari Ini", 42, 168);

    // Top Summary Card
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 250, 24);
    ctx.fill();

    ctx.fillStyle = "#4f46e5";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 250, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("TOTAL AKTIF HARI INI", 66, 252);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("6 Jam 42 Mnt", 66, 318);

    ctx.fillStyle = "#334155";
    ctx.font = "700 21px sans-serif";
    ctx.fillText("Buka HP: 94 Kali", 66, 364);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 392, w - 140, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("PRODUKTIF: 12 MENIT SAJA!", 76, 420);

    // Breakdown Card
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 482, w - 88, 384, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("Rincian Aplikasi", 64, 532);

    const rows: Array<[string, string, string]> = [
      ["Video Pendek", "4 jam 15 mnt", "#b91c1c"],
      ["Gosip & Meme", "2 jam 15 mnt", "#b91c1c"],
      ["Belajar & Kerja", "12 menit", "#15803d"],
    ];
    rows.forEach(([label, amt, col], idx) => {
      const ry = 602 + idx * 92;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 42, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#334155";
      ctx.font = "700 22px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 24px sans-serif";
      ctx.fillText(amt, 64, ry + 34);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Crisp 06:30 fresh sunrise park sky dome gradient for Episode 9 jogging scenes. */
export function getMorningParkSkyTexture(): THREE.CanvasTexture {
  return makeTex("morning_park_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#2b6cb0");
    g.addColorStop(0.42, "#63b3ed");
    g.addColorStop(0.76, "#fde68a");
    g.addColorStop(1.0, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.78, h * 0.36, 10, w * 0.78, h * 0.36, 165);
    sun.addColorStop(0.0, "rgba(255, 251, 224, 0.92)");
    sun.addColorStop(0.40, "rgba(253, 211, 128, 0.45)");
    sun.addColorStop(1.0, "rgba(253, 211, 128, 0.0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Crisp painted green & cream village park sign ("TAMAN DESA • JOGGING PAGI"). */
export function getTamanSignTexture(): THREE.CanvasTexture {
  return makeTex("taman_park_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f4faee");
    bg.addColorStop(1, "#e2f0d5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#166534";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.strokeStyle = "#ca8a04";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#14532d";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("TAMAN DESA", w / 2, h * 0.36);

    ctx.fillStyle = "#b45309";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("JOGGING PAGI", w / 2, h * 0.70);
  });
}

/** Low-glare FitClub Pro Gym Membership UI texture for Episode 9 macro phone insert. */
export function getPhoneGymTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_gym_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0f291e");
    grad.addColorStop(0.32, "#131c1a");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("06:38", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  74%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#a3e635";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("FitClub Pro", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("Keanggotaan • VIP Platinum", 42, 168);

    // Top Membership Card
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 250, 24);
    ctx.fill();

    ctx.fillStyle = "#65a30d";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 250, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("TAGIHAN BULANAN", 66, 252);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("Rp 650.000", 66, 316);

    ctx.fillStyle = "#1e293b";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Status: Auto-Debet Aktif", 66, 362);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 392, w - 140, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("KUNJUNGAN BULAN INI: 2 KALI!", 76, 420);

    // Workout Log Breakdown Card
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 482, w - 88, 384, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("Riwayat Aktivitas Gym", 64, 532);

    const rows: Array<[string, string, string]> = [
      ["Foto Cermin Gym", "45 menit", "#b91c1c"],
      ["Pilih Lagu Playlist", "15 menit", "#d97706"],
      ["Angkat Beban Asli", "6 menit", "#15803d"],
    ];
    rows.forEach(([label, amt, col], idx) => {
      const ry = 602 + idx * 92;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 42, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#334155";
      ctx.font = "700 22px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 24px sans-serif";
      ctx.fillText(amt, 64, ry + 34);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Breezy 15:15 partly-cloudy afternoon sky dome gradient for Episode 10 bus stop scenes. */
export function getOvercastAfternoonSkyTexture(): THREE.CanvasTexture {
  return makeTex("overcast_afternoon_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#3b82b6");
    g.addColorStop(0.45, "#87bdd8");
    g.addColorStop(0.78, "#d4e6f1");
    g.addColorStop(1.0, "#ede6d8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.30, h * 0.32, 14, w * 0.30, h * 0.32, 180);
    glow.addColorStop(0.0, "rgba(255, 250, 235, 0.72)");
    glow.addColorStop(0.45, "rgba(241, 229, 204, 0.30)");
    glow.addColorStop(1.0, "rgba(241, 229, 204, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Blue & yellow Indonesian village bus stop signboard ("HALTE DESA • JALUR KOTA"). */
export function getHalteSignTexture(): THREE.CanvasTexture {
  return makeTex("halte_desa_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f8fafc");
    bg.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("HALTE DESA", w / 2, h * 0.36);

    ctx.fillStyle = "#dc2626";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("JALUR KOTA", w / 2, h * 0.66);
  });
}

/** Village bus route board inside the shelter panel. */
export function getHalteRouteBoardTexture(): THREE.CanvasTexture {
  return makeTex("halte_route_board", 256, 384, (ctx, w, h) => {
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, 0, w, 66);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 24px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RUTE ANGKUTAN", w / 2, 42);

    ctx.textAlign = "left";
    const stops = [
      ["01", "Balai Desa"],
      ["02", "Pasar Pagi"],
      ["03", "Halte Sawah"],
      ["04", "Terminal Kota"],
    ];
    stops.forEach(([num, name], idx) => {
      const sy = 114 + idx * 64;
      ctx.fillStyle = "#1e40af";
      ctx.beginPath();
      ctx.arc(40, sy - 6, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 15px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(num, 40, sy);
      ctx.textAlign = "left";
      ctx.fillStyle = "#1e293b";
      ctx.font = "700 22px sans-serif";
      ctx.fillText(name, 68, sy);
    });
  });
}

/** Low-glare PesanKu chat + GPS OTW proof UI texture for Episode 10 macro phone insert. */
export function getPhoneOtwTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_otw_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#172554");
    grad.addColorStop(0.32, "#131c2e");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("15:15", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  41%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#38bdf8";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("PesanKu", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("Obrolan Paijo • Janjian 13:00", 42, 168);

    // Chat Log Card
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 300, 24);
    ctx.fill();

    ctx.fillStyle = "#0284c7";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 300, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("RIWAYAT JANJI OTW", 66, 248);

    // Bubble 1
    ctx.fillStyle = "#dbeafe";
    ctx.beginPath();
    ctx.roundRect(66, 272, w - 148, 86, 14);
    ctx.fill();
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("13:05 WIB", 82, 300);
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("\"Sabar Jo, udah OTW nih!\"", 82, 336);

    // Bubble 2
    ctx.fillStyle = "#dbeafe";
    ctx.beginPath();
    ctx.roundRect(66, 376, w - 148, 86, 14);
    ctx.fill();
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("13:45 WIB", 82, 404);
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("\"Macet dikit di tikungan!\"", 82, 440);

    // Reality Status Card
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 532, w - 88, 334, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("Pelacak Kehadiran", 64, 580);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 606, w - 140, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("TERLAMBAT: 2 JAM 15 MENIT!", 76, 636);

    const rows: Array<[string, string, string]> = [
      ["Posisi 14:50", "Masih di Kamar Kos", "#b91c1c"],
      ["Kondisi", "Rambut Basah Sampo", "#0f766e"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 708 + idx * 82;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 36, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#475569";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 23px sans-serif";
      ctx.fillText(val, 64, ry + 32);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}


/** Warm lantern-lit indigo-twilight sky dome for Episode 11 evening angkringan scenes. */
export function getLanternNightSkyTexture(): THREE.CanvasTexture {
  return makeTex("lantern_night_sky", 1024, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#0c1630");
    g.addColorStop(0.42, "#1e2d52");
    g.addColorStop(0.80, "#374463");
    g.addColorStop(1.0, "#5e4b45");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Smooth twilight gradient without bitmap star texels (avoids 13x equirectangular magnification blur)

    // Soft warm amber horizon glow from village stalls
    const glow = ctx.createRadialGradient(w * 0.65, h * 0.90, 24, w * 0.65, h * 0.90, 380);
    glow.addColorStop(0.0, "rgba(251, 191, 36, 0.35)");
    glow.addColorStop(1.0, "rgba(251, 191, 36, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Warm cream & deep-amber signboard ("ANGKRINGAN DESA • BUKA MALAM"). */
export function getAngkringanSignTexture(): THREE.CanvasTexture {
  return makeTex("angkringan_desa_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#fef3c7");
    bg.addColorStop(1, "#fde68a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#b45309";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#78350f";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("ANGKRINGAN DESA", w / 2, h * 0.36);

    ctx.fillStyle = "#991b1b";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("KOPI HANGAT & SATE", w / 2, h * 0.66);
  });
}

/** Low-glare CeritaKu social story & debt chat proof UI texture for Episode 11 macro phone insert. */
export function getPhoneUtangTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_utang_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#3b1734");
    grad.addColorStop(0.32, "#241226");
    grad.addColorStop(1, "#111827");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("19:30", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  62%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#fbbf24";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("CeritaKu", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Teman Dekat • 2 jam lalu", 42, 168);

    // Card 1: Chat Quote
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("PESAN TOLAK TAGIHAN • 11:12 WIB", 66, 248);

    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.roundRect(66, 272, w - 148, 130, 14);
    ctx.fill();
    ctx.fillStyle = "#92400e";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("\"Sabar dong Jo! Gue lagi bokek,", 82, 322);
    ctx.fillText("makan aja cuma nasi kecap!\"", 82, 358);

    // Card 2: Villa Check-In Proof
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Unggahan Story (Lupa Hide Paijo)", 64, 504, w - 152);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("CHECK-IN: VILLA WISATA PUNCAK!", 74, 560);

    const rows: Array<[string, string, string]> = [
      ["Kopi & Camilan Hits", "Rp 68.000", "#b45309"],
      ["Oleh-Oleh Kotak VIP", "Rp 240.000", "#b91c1c"],
      ["Status Caption", "\"Healing dulu!\"", "#0f766e"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 632 + idx * 80;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 34, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(val, 64, ry + 30);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Crisp 09:00 sunny sky dome gradient for Episode 12 clinic forecourt scenes. */
export function getMorningClinicSkyTexture(): THREE.CanvasTexture {
  return makeTex("morning_clinic_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#3898d4");
    g.addColorStop(0.45, "#87cef5");
    g.addColorStop(0.78, "#d4effc");
    g.addColorStop(1.0, "#eef8fc");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.24, h * 0.28, 12, w * 0.24, h * 0.28, 175);
    glow.addColorStop(0.0, "rgba(255, 252, 230, 0.78)");
    glow.addColorStop(0.50, "rgba(240, 253, 244, 0.28)");
    glow.addColorStop(1.0, "rgba(240, 253, 244, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Crisp white & emerald village pharmacy signboard ("APOTEK DESA • SEHAT SELALU"). */
export function getApotekSignTexture(): THREE.CanvasTexture {
  return makeTex("apotek_desa_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(1, "#ecfdf5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#059669";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#10b981";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#065f46";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("APOTEK DESA", w / 2, h * 0.36);

    ctx.fillStyle = "#047857";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("SEHAT SELALU", w / 2, h * 0.66);
  });
}

/** Low-glare CariSehat symptom search & sleep log UI texture for Episode 12 macro phone insert. */
export function getPhoneGejalaTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_gejala_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0f3d3e");
    grad.addColorStop(0.32, "#11242b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("09:05", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  88%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#34d399";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("CariSehat", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Riwayat Pencarian & Tidur", 42, 168);

    // Card 1: Search History
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#059669";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("RIWAYAT CARI • 07:40 WIB", 66, 248);

    ctx.fillStyle = "#d1fae5";
    ctx.beginPath();
    ctx.roundRect(66, 272, w - 148, 130, 14);
    ctx.fill();
    ctx.fillStyle = "#065f46";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("\"Kepala pusing + pundak pegal\"", 82, 322, w - 180);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("Hasil Klik: Waspada Penyakit Langka!", 82, 358, w - 180);

    // Card 2: Actual Sleep & Diet Log
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("Catatan Pola Hidup Semalam", 64, 504);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("PENYEBAB ASLI: MASUK ANGIN!", 76, 560);

    const rows: Array<[string, string, string]> = [
      ["Jam Tidur Semalam", "03:45 WIB (Mabar)", "#b91c1c"],
      ["Minum Malam", "3 Gelas Es Kopi", "#b45309"],
      ["Sarapan Pagi Ini", "Kosong (Belum Makan)", "#047857"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 632 + idx * 80;
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(64, ry - 34, w - 144, 2);
      ctx.textAlign = "left";
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry);
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(val, 64, ry + 30);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Crisp 10:30 sunlit cerulean sky dome gradient for Episode 13 parcel pickup scenes. */
export function getMorningParcelSkyTexture(): THREE.CanvasTexture {
  return makeTex("morning_parcel_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#2980d6");
    g.addColorStop(0.45, "#78c2f4");
    g.addColorStop(0.80, "#d2ecfc");
    g.addColorStop(1.0, "#eef7fc");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.25, h * 0.26, 12, w * 0.25, h * 0.26, 175);
    glow.addColorStop(0.0, "rgba(255, 250, 224, 0.80)");
    glow.addColorStop(0.50, "rgba(254, 243, 199, 0.28)");
    glow.addColorStop(1.0, "rgba(254, 243, 199, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Express courier kiosk signboard ("LOKET PAKET • DESA KILAT") for Episode 13. */
export function getLoketPaketSignTexture(): THREE.CanvasTexture {
  return makeTex("loket_paket_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(1, "#fff7ed");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#ea580c";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#c2410c";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("LOKET PAKET", w / 2, h * 0.36);

    ctx.fillStyle = "#1e3a8a";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("DESA KILAT", w / 2, h * 0.66);
  });
}

/** Low-glare BelanjaKilat product detail & 9cm miniature warning UI for Episode 13. */
export function getPhonePaketTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_paket_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#7c2d12");
    grad.addColorStop(0.30, "#1e1b4b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("10:32", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  84%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#fb923c";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("BelanjaKilat", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Detail Produk Flash Sale", 42, 168);

    // Card 1: Product Listing + Tiny Font Warning
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 250, 24);
    ctx.fill();

    ctx.fillStyle = "#ea580c";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 250, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#c2410c";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("FLASH SALE • DISKON 99%", 66, 248, w - 160);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("KURSI LIPAT JUMBO", 66, 286, w - 160);
    ctx.fillStyle = "#15803d";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("Rp 18.500 (Bayar COD)", 66, 322, w - 160);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(66, 348, w - 148, 86, 14);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("UKURAN: 9 cm x 7 cm", 82, 384, w - 180);
    ctx.font = "800 17px sans-serif";
    ctx.fillText("(Miniatur Pajangan Meja)", 82, 414, w - 180);

    // Card 2: Buyer Reviews
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 482, w - 88, 386, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Ulasan Pembeli • 2.1 ★", 64, 528, w - 150);

    ctx.fillStyle = "#fee2e2";
    ctx.beginPath();
    ctx.roundRect(62, 554, w - 140, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("ZONK! INI BUAT BONEKA!", 76, 584, w - 170);

    const rows: Array<[string, string, string]> = [
      ["Material", "Plastik Tipis 50 Gram", "#b91c1c"],
      ["Daya Tahan", "Maksimal Jempol Kaki", "#b45309"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 648 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(val, 64, ry + 32, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Warm 16:30 golden afternoon sky dome gradient for Episode 14 meatball stall scenes. */
export function getGoldenBaksoSkyTexture(): THREE.CanvasTexture {
  return makeTex("golden_bakso_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#2b78b8");
    g.addColorStop(0.45, "#7ab9df");
    g.addColorStop(0.80, "#f9cf8c");
    g.addColorStop(1.0, "#fde7c2");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.24, h * 0.30, 12, w * 0.24, h * 0.30, 185);
    glow.addColorStop(0.0, "rgba(255, 246, 209, 0.82)");
    glow.addColorStop(0.50, "rgba(253, 224, 150, 0.32)");
    glow.addColorStop(1.0, "rgba(253, 224, 150, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Crimson & cream village meatball stall signboard ("BAKSO URAT & MIE AYAM") for Episode 14. */
export function getKedaiBaksoSignTexture(): THREE.CanvasTexture {
  return makeTex("kedai_bakso_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#fffdf8");
    bg.addColorStop(1, "#fef2f2");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#b91c1c";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("BAKSO URAT", w / 2, h * 0.36);

    ctx.fillStyle = "#1e293b";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("& MIE AYAM", w / 2, h * 0.66);
  });
}

/** Low-glare ObrolChat hangout WiFi & screen-time phubbing stats UI for Episode 14. */
export function getPhoneNongkrongTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_nongkrong_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#14532d");
    grad.addColorStop(0.30, "#172554");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("16:35", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("WiFi  79%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#4ade80";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("ObrolChat", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Rekap Aktivitas Nongkrong", 42, 168);

    // Card 1: Group Activity & Video Spam
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#16a34a";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#166534";
    ctx.font = "800 17px sans-serif";
    ctx.fillText("GRUP: NONGKRONG AKRAB (2 ORANG)", 66, 248, w - 160);
    ctx.fillStyle = "#475569";
    ctx.font = "700 18px sans-serif";
    ctx.fillText("WiFi: WiFi_BaksoGratis", 66, 282, w - 160);

    ctx.fillStyle = "#dcfce7";
    ctx.beginPath();
    ctx.roundRect(66, 312, w - 148, 92, 14);
    ctx.fill();
    ctx.fillStyle = "#14532d";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("14 Video Lucu Terkirim!", 82, 348, w - 180);
    ctx.fillStyle = "#15803d";
    ctx.font = "700 17px sans-serif";
    ctx.fillText("Ke: Paijo (Duduk Di Sebelah)", 82, 380, w - 180);

    // Card 2: Hangout Face-to-Face vs Screen Time
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Statistik Kumpul Hari Ini", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("STATUS: BENGONG LIHAT LAYAR!", 76, 560, w - 170);

    const rows: Array<[string, string, string]> = [
      ["Tatap Layar", "48 Menit 30 Detik", "#b91c1c"],
      ["Tatap Muka", "0 Menit 12 Detik", "#b45309"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 632 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(val, 64, ry + 32, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Sunlit 15:45 golden snack-stall sky dome gradient for Episode 15. */
export function getAfternoonSnackSkyTexture(): THREE.CanvasTexture {
  return makeTex("afternoon_snack_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#2476bf");
    g.addColorStop(0.45, "#6cb5e4");
    g.addColorStop(0.80, "#fad698");
    g.addColorStop(1.0, "#feebd2");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.25, h * 0.28, 12, w * 0.25, h * 0.28, 180);
    glow.addColorStop(0.0, "rgba(255, 248, 214, 0.80)");
    glow.addColorStop(0.50, "rgba(253, 224, 150, 0.30)");
    glow.addColorStop(1.0, "rgba(253, 224, 150, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Cheerful amber & purple street snack signboard ("GORENGAN PANAS & ES BOBA DESA"). */
export function getGorenganSignTexture(): THREE.CanvasTexture {
  return makeTex("gorengan_boba_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#fffdf7");
    bg.addColorStop(1, "#fef3c7");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#7c3aed";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#b45309";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("GORENGAN PANAS", w / 2, h * 0.36, w - 40);

    ctx.fillStyle = "#6d28d9";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("& ES BOBA DESA", w / 2, h * 0.66, w - 40);
  });
}

/** Low-glare HitungKalori diet-contradiction tracker UI for Episode 15 macro phone insert. */
export function getPhoneDietTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_diet_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#581c87");
    grad.addColorStop(0.32, "#311042");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("15:48", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  81%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#fbbf24";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("HitungKalori", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Catatan Jajan Sore Ini", 42, 168);

    // Card 1: Logged Snack Items
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#7c3aed";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("MENU DIET KETAT HARI INI", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 18px sans-serif";
    ctx.fillText("Es Boba Less Sugar + Extra Cream", 66, 294, w - 160);
    ctx.fillStyle = "#6d28d9";
    ctx.font = "900 19px sans-serif";
    ctx.fillText("= 680 Kkal (Porsi Jumbo)", 66, 324, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 18px sans-serif";
    ctx.fillText("5 Gorengan Hangat", 66, 368, w - 160);
    ctx.fillStyle = "#b45309";
    ctx.font = "900 19px sans-serif";
    ctx.fillText("= 800 Kkal", 66, 398, w - 160);

    // Card 2: Total Alert & Target
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Evaluasi Harian", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 56, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("TOTAL: 1.480 KKAL (JATAH SEHARI!)", 76, 564, w - 168);

    const rows: Array<[string, string, string]> = [
      ["Olahraga Hari Ini", "0 Menit (Nunggu Mood)", "#b91c1c"],
      ["Target Diet Ketat", "Mulai Senin Depan", "#7c3aed"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 640 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(val, 64, ry + 32, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Crisp 08:30 morning cerulean-ivory sky dome gradient for Episode 16 reading porch scenes. */
export function getMorningLibrarySkyTexture(): THREE.CanvasTexture {
  return makeTex("morning_library_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#2f8bd6");
    g.addColorStop(0.45, "#83caf5");
    g.addColorStop(0.80, "#d7eefc");
    g.addColorStop(1.0, "#f2f8fc");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.25, h * 0.26, 12, w * 0.25, h * 0.26, 175);
    glow.addColorStop(0.0, "rgba(255, 251, 224, 0.80)");
    glow.addColorStop(0.50, "rgba(254, 243, 199, 0.28)");
    glow.addColorStop(1.0, "rgba(254, 243, 199, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Crisp cerulean & navy library signboard ("TAMAN BACA • KAMPUNG PINTAR") for Episode 16. */
export function getPerpusSignTexture(): THREE.CanvasTexture {
  return makeTex("taman_baca_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(1, "#eff6ff");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#0369a1";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#0c4a6e";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("TAMAN BACA", w / 2, h * 0.36, w - 40);

    ctx.fillStyle = "#b45309";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("KAMPUNG PINTAR", w / 2, h * 0.66, w - 40);
  });
}

/** Low-glare CatatBaca book collection & unread shrink-wrap stats UI for Episode 16. */
export function getPhoneBukuTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_buku_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0c4a6e");
    grad.addColorStop(0.32, "#1e293b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("08:35", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  92%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#38bdf8";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("CatatBaca", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Rekap Koleksi Buku", 42, 168);

    // Card 1: Collection Summary
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#0284c7";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#0369a1";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("KOLEKSI BUKU TAHUN INI", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("Total Dibeli: 18 Buku", 66, 294, w - 160);
    ctx.fillStyle = "#b45309";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Total Belanja: Rp 2,1 Juta", 66, 330, w - 160);

    ctx.fillStyle = "#dbeafe";
    ctx.beginPath();
    ctx.roundRect(66, 354, w - 148, 56, 12);
    ctx.fill();
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "800 17px sans-serif";
    ctx.fillText("Genre: Mindset Sukses & Kaya", 80, 388, w - 176);

    // Card 2: Reading Progress Alert
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Progres Membaca Asli", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("SELESAI DIBACA: 0 BUKU!", 76, 563, w - 168);

    const rows: Array<[string, string, string]> = [
      ["Masih Segel Plastik", "15 Buku Utuh Di Rak", "#b91c1c"],
      ["Terakhir Dibaca", "Halaman 4 (Daftar Isi)", "#b45309"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(val, 64, ry + 32, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}


/** Crisp 09:15 sunny blue-cyan morning village laundry sky dome gradient for Episode 17. */
export function getMorningLaundrySkyTexture(): THREE.CanvasTexture {
  return makeTex("morning_laundry_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#0284c7");
    g.addColorStop(0.45, "#38bdf8");
    g.addColorStop(0.82, "#bae6fd");
    g.addColorStop(1.0, "#f0f9ff");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.24, h * 0.26, 12, w * 0.24, h * 0.26, 175);
    glow.addColorStop(0.0, "rgba(255, 252, 232, 0.85)");
    glow.addColorStop(0.50, "rgba(224, 242, 254, 0.30)");
    glow.addColorStop(1.0, "rgba(224, 242, 254, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Crisp cyan & navy laundry signboard ("LAUNDRY KILAT / BUKA JAM 7"). */
export function getLaundrySignTexture(): THREE.CanvasTexture {
  return makeTex("laundry_kilat_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(1, "#ecfeff");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#0891b2";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("LAUNDRY KILAT", w / 2, h * 0.36, w - 40);

    ctx.fillStyle = "#0891b2";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("BUKA JAM 7", w / 2, h * 0.66, w - 40);
  });
}

/** Low-glare JamBangun morning alarm & snooze tracker UI for Episode 17 macro phone insert. */
export function getPhoneAlarmTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_alarm_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0e7490");
    grad.addColorStop(0.32, "#1e293b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("09:18", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  88%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#22d3ee";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("JamBangun", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Riwayat Alarm Pagi Ini", 42, 168);

    // Card 1: 12 Active Morning Alarms
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#0891b2";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#0e7490";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("ALARM HARI INI (12 AKTIF)", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("04:30 Bangun Produktif [Snooze 6x]", 66, 296, w - 160);
    ctx.fillStyle = "#334155";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("04:35 Beneran Bangun [Snooze 5x]", 66, 336, w - 160);

    ctx.fillStyle = "#cffafe";
    ctx.beginPath();
    ctx.roundRect(66, 360, w - 148, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#155e75";
    ctx.font = "800 17px sans-serif";
    ctx.fillText("Total Alarm Dipasang: 12 Jadwal", 80, 392, w - 176);

    // Card 2: Real Wake-Up Summary
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Rekap Pagi Ini", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("BANGUN AKTUAL: 09:12 WIB!", 76, 563, w - 168);

    const rows: Array<[string, string, string]> = [
      ["Total Tombol Tunda", "19 Kali Pencet", "#b91c1c"],
      ["Olahraga Pagi", "0 Menit (Bablas)", "#b45309"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(val, 64, ry + 32, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Cool 16:00 late-afternoon golden-blue village barbershop sky dome gradient for Episode 18. */
export function getAfternoonBarberSkyTexture(): THREE.CanvasTexture {
  return makeTex("afternoon_barber_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#1d4ed8");
    g.addColorStop(0.45, "#60a5fa");
    g.addColorStop(0.82, "#fde68a");
    g.addColorStop(1.0, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.25, h * 0.28, 12, w * 0.25, h * 0.28, 180);
    glow.addColorStop(0.0, "rgba(255, 247, 214, 0.80)");
    glow.addColorStop(0.50, "rgba(253, 224, 150, 0.30)");
    glow.addColorStop(1.0, "rgba(253, 224, 150, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Classic red & navy barbershop signboard ("PANGKAS RAMBUT / RAPI & SEGAR"). */
export function getBarberSignTexture(): THREE.CanvasTexture {
  return makeTex("barber_pangkas_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#fffdf8");
    bg.addColorStop(1, "#fef2f2");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("PANGKAS RAMBUT", w / 2, h * 0.36, w - 40);

    ctx.fillStyle = "#1e3a8a";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("RAPI & SEGAR", w / 2, h * 0.66, w - 40);
  });
}

/** Low-glare DompetCatat savings vs micro-spending tracker UI for Episode 18 macro phone insert. */
export function getPhoneNabungTexture(awake: boolean): THREE.CanvasTexture {
  return makeTex(`phone_nabung_${awake ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!awake) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#991b1b");
    grad.addColorStop(0.32, "#1e293b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("16:04", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  76%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#fbbf24";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("DompetCatat", 42, 134);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Laporan Saldo & Jajan", 42, 168);

    // Card 1: Monthly Savings Target
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#991b1b";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("TARGET TABUNGAN BULAN INI", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Rencana: Nabung Sisa Gaji", 66, 294, w - 160);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("Sisa Rekening (Tgl 10): Rp 14.500", 66, 332, w - 160);

    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.roundRect(66, 358, w - 148, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#92400e";
    ctx.font = "800 17px sans-serif";
    ctx.fillText("Isi Celengan: 2 Koin Seribuan", 80, 390, w - 176);

    // Card 2: Small-Spend Leak Trail
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Jejak Bocor Halus (10 Hari)", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("47 TRANSAKSI JAJAN RECEH!", 76, 563, w - 168);

    const rows: Array<[string, string, string]> = [
      ["Total Jajan Kecil", "Rp 1.840.000", "#b91c1c"],
      ["Disisihkan Di Awal", "Rp 0", "#b45309"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(val, 64, ry + 32, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}


/** Crisp 11:00 bright morning village kelontong sky gradient for Episode 19. */
export function getLateMorningMarketSkyTexture(): THREE.CanvasTexture {
  return makeTex("late_morning_market_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#0284c7");
    g.addColorStop(0.45, "#38bdf8");
    g.addColorStop(0.84, "#bae6fd");
    g.addColorStop(1.0, "#fef9c3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.72, h * 0.22, 14, w * 0.72, h * 0.22, 185);
    glow.addColorStop(0.0, "rgba(255, 252, 224, 0.85)");
    glow.addColorStop(0.50, "rgba(254, 240, 138, 0.32)");
    glow.addColorStop(1.0, "rgba(254, 240, 138, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Authentic emerald & cream kelontong shop signboard ("TOKO KELONTONG / MURAH & LENGKAP"). */
export function getKelontongSignTexture(): THREE.CanvasTexture {
  return makeTex("kelontong_shop_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#fffdf7");
    bg.addColorStop(1, "#ecfdf5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#047857";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#d97706";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.fillStyle = "#064e3b";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("TOKO KELONTONG", w / 2, 108, w - 40);

    ctx.fillStyle = "#b45309";
    ctx.font = "800 32px sans-serif";
    ctx.fillText("MURAH & LENGKAP", w / 2, 162, w - 40);
  });
}

/** Macro phone lockscreen/checkout detail: KeranjangKu gratis-ongkir trap (Episode 19). */
export function getPhoneOngkirTexture(screenOn = true): THREE.CanvasTexture {
  return makeTex(`phone_ongkir_${screenOn ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#042f2e");
    bg.addColorStop(0.45, "#0f3f3c");
    bg.addColorStop(1, "#020617");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (!screenOn) {
      ctx.fillStyle = "rgba(255,255,255,0.03)";
      ctx.fillRect(0, 0, w, h);
      return;
    }

    // Header
    ctx.fillStyle = "#0f766e";
    ctx.beginPath();
    ctx.roundRect(36, 76, w - 88, 102, 22);
    ctx.fill();

    ctx.fillStyle = "#99f6e4";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("KeranjangKu", 64, 118, w - 160);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("Rincian Checkout", 64, 158, w - 160);

    // Card 1: Promo Gratis Ongkir Breakdown
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#b45309";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("PROMO GRATIS ONGKIR RP 100 RB", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Niat Awal: Kabel Data Rp 15.000", 66, 296, w - 160);
    ctx.fillStyle = "#047857";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Ongkir Dihemat: Rp 9.000", 66, 336, w - 160);

    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.roundRect(66, 360, w - 148, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("+5 BARANG RANDOM: Rp 88.000!", 80, 392, w - 176);

    // Card 2: Total Bayar Aktual
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Rekap Belanja Kamu", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 19px sans-serif";
    ctx.fillText("TOTAL BAYAR: Rp 103.000!", 76, 563, w - 168);

    const rows: Array<[string, string, string]> = [
      ["Bebek Karet & Kocokan", "+Rp 88.000", "#b45309"],
      ["Selisih Niat Awal+Ongkir", "Rugi Rp 79.000!", "#b91c1c"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(val, 64, ry + 34, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}


/** Golden 06:45 early-morning sunrise sky dome gradient for Episode 20. */
export function getSunriseBuburSkyTexture(): THREE.CanvasTexture {
  return makeTex("sunrise_bubur_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#1e3a8a");
    g.addColorStop(0.38, "#60a5fa");
    g.addColorStop(0.75, "#fed7aa");
    g.addColorStop(1.0, "#fef08a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.22, h * 0.62, 16, w * 0.22, h * 0.62, 195);
    glow.addColorStop(0.0, "rgba(255, 245, 190, 0.90)");
    glow.addColorStop(0.45, "rgba(253, 186, 116, 0.40)");
    glow.addColorStop(1.0, "rgba(253, 186, 116, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Warm burgundy & amber porridge stall signboard ("BUBUR AYAM DESA / HANGAT PAGI"). */
export function getBuburSignTexture(): THREE.CanvasTexture {
  return makeTex("bubur_ayam_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#fffdf6");
    bg.addColorStop(1, "#fef3c7");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#b45309";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.fillStyle = "#7f1d1d";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("BUBUR AYAM DESA", w / 2, 108, w - 40);

    ctx.fillStyle = "#b45309";
    ctx.font = "800 32px sans-serif";
    ctx.fillText("HANGAT PAGI", w / 2, 162, w - 40);
  });
}

/** Macro phone lockscreen/history detail: NontonYuk binge-watch trap (Episode 20). */
export function getPhoneBegadangTexture(screenOn = true): THREE.CanvasTexture {
  return makeTex(`phone_begadang_${screenOn ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1e1b4b");
    bg.addColorStop(0.45, "#312e81");
    bg.addColorStop(1, "#020617");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (!screenOn) {
      ctx.fillStyle = "rgba(255,255,255,0.03)";
      ctx.fillRect(0, 0, w, h);
      return;
    }

    // Header
    ctx.fillStyle = "#4338ca";
    ctx.beginPath();
    ctx.roundRect(36, 76, w - 88, 102, 22);
    ctx.fill();

    ctx.fillStyle = "#c7d2fe";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("NontonYuk", 64, 118, w - 160);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("Riwayat Tontonan", 64, 158, w - 160);

    // Card 1: Streaming Session Log
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#4f46e5";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#3730a3";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("SERIAL MISTERI DESA — MUSIM 1", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Janji Awal: 1 Episode (22:00 WIB)", 66, 296, w - 160);
    ctx.fillStyle = "#475569";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Auto-Play Aktif Sampai Subuh", 66, 336, w - 160);

    ctx.fillStyle = "#ede9fe";
    ctx.beginPath();
    ctx.roundRect(66, 360, w - 148, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#5b21b6";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("TAMAT 1 MUSIM (8 EPISODE!)", 80, 392, w - 176);

    // Card 2: Actual Sleep Duration Summary
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Rekap Jam Tidur", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 19px sans-serif";
    ctx.fillText("STOP NONTON: 03:40 WIB!", 76, 563, w - 168);

    const rows: Array<[string, string, string]> = [
      ["Total Durasi Tidur", "2 Jam 35 Menit", "#b91c1c"],
      ["Status Mata Pagi Ini", "Sayu Level Berat", "#b45309"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(val, 64, ry + 34, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}


/** Crisp 13:30 bright midday sky dome gradient for Episode 21 mobile counter scenes. */
export function getNoonKonterSkyTexture(): THREE.CanvasTexture {
  return makeTex("noon_konter_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#1d6fd6");
    g.addColorStop(0.45, "#5bb4f2");
    g.addColorStop(0.82, "#bae6fd");
    g.addColorStop(1.0, "#fef9c3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.34, h * 0.22, 16, w * 0.34, h * 0.22, 185);
    glow.addColorStop(0.0, "rgba(255, 252, 224, 0.85)");
    glow.addColorStop(0.50, "rgba(253, 230, 138, 0.28)");
    glow.addColorStop(1.0, "rgba(253, 230, 138, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Cobalt & amber village phone counter signboard ("KONTER PULSA / SERVIS HP DESA"). */
export function getKonterSignTexture(): THREE.CanvasTexture {
  return makeTex("konter_pulsa_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(1, "#eff6ff");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#d97706";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("KONTER PULSA", w / 2, h * 0.36, w - 40);

    ctx.fillStyle = "#b45309";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("SERVIS HP DESA", w / 2, h * 0.66, w - 40);
  });
}

/** Macro phone screen: DompetAuto 7 active auto-debit subscriptions trap (Episode 21). */
export function getPhoneLanggananTexture(screenOn = true): THREE.CanvasTexture {
  return makeTex(`phone_langganan_${screenOn ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1e3a8a");
    bg.addColorStop(0.36, "#172554");
    bg.addColorStop(1, "#020617");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("13:34", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  76%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#38bdf8";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("DompetAuto", 42, 134, w - 120);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Potongan Otomatis Bulan Ini", 42, 168, w - 120);

    // Card 1: 7 Active Subscriptions
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#1e40af";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("7 LANGGANAN AKTIF (AUTO-DEBIT)", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("MusikPro, FilmPlus, AwanFoto", 66, 294, w - 160);
    ctx.fillStyle = "#475569";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("EditVIP + 3 Aplikasi Uji Coba", 66, 332, w - 160);

    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.roundRect(66, 358, w - 148, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#92400e";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("TERPOTONG: Rp 428.000 / BULAN", 80, 390, w - 176);

    // Card 2: 30-Day Usage Audit
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Aktivitas 30 Hari Terakhir", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("JARANG DIBUKA: 6 DARI 7 APLIKASI!", 74, 563, w - 164);

    const rows: Array<[string, string, string]> = [
      ["Dipakai Rutin", "1 Aplikasi Saja", "#15803d"],
      ["Rugi Langganan Tidur", "Rp 379.000 / Bulan", "#b91c1c"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(val, 64, ry + 34, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}


/** Crisp 07:45 morning market cerulean-warm-cream sky dome gradient for Episode 22. */
export function getMorningMarketSkyTexture(): THREE.CanvasTexture {
  return makeTex("morning_market_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#1d74c8");
    g.addColorStop(0.42, "#6ec1f0");
    g.addColorStop(0.80, "#fde68a");
    g.addColorStop(1.0, "#fef9c3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.24, h * 0.36, 14, w * 0.24, h * 0.36, 185);
    glow.addColorStop(0.0, "rgba(255, 249, 212, 0.85)");
    glow.addColorStop(0.50, "rgba(253, 224, 150, 0.32)");
    glow.addColorStop(1.0, "rgba(253, 224, 150, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Emerald & terracotta morning market signboard ("PASAR PAGI DESA / SAYUR SEGAR"). */
export function getPasarSignTexture(): THREE.CanvasTexture {
  return makeTex("pasar_pagi_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(1, "#ecfdf5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#c2410c";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#14532d";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("PASAR PAGI DESA", w / 2, h * 0.36, w - 40);

    ctx.fillStyle = "#c2410c";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("SAYUR SEGAR", w / 2, h * 0.66, w - 40);
  });
}

/** Macro phone screen: StrukKu market bargaining vs mall cafe receipt contrast (Episode 22). */
export function getPhoneNawarTexture(screenOn = true): THREE.CanvasTexture {
  return makeTex(`phone_nawar_${screenOn ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#14532d");
    bg.addColorStop(0.36, "#1f2937");
    bg.addColorStop(1, "#020617");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("07:49", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  88%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#4ade80";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("StrukKu", 42, 134, w - 120);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Perbandingan Belanja Tole", 42, 168, w - 120);

    // Card 1: Market Bargain
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#16a34a";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#166534";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("PASAR PAGI • LAPAK BU SITI", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Sayur + Tomat + Cabai: Rp 14.000", 66, 296, w - 160);
    ctx.fillStyle = "#475569";
    ctx.font = "700 18px sans-serif";
    ctx.fillText("Debat Tawar Harga: 10 Menit", 66, 332, w - 160);

    ctx.fillStyle = "#fee2e2";
    ctx.beginPath();
    ctx.roundRect(66, 358, w - 148, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("DITAWAR SADIS: Rp 11.000 (HEMAT Rp 3 RB)", 78, 390, w - 172);

    // Card 2: Mall Cafe Receipt
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("KAFE MAL • KEMARIN SORE", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("BAYAR TANPA NAWAR: Rp 96.760!", 74, 563, w - 164);

    const rows: Array<[string, string, string]> = [
      ["Pajak & Layanan Kafe", "Rp 14.760 (5x Lipat!)", "#b91c1c"],
      ["Sikap ke Kasir Mal", "Senyum & Bilang Makasih", "#b45309"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(val, 64, ry + 34, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

/** Golden 16:15 late-afternoon sky dome gradient for Episode 23 Balai Desa scenes. */
export function getGoldenBalaiSkyTexture(): THREE.CanvasTexture {
  return makeTex("golden_balai_sky", 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#1e6bb8");
    g.addColorStop(0.42, "#6ab3e8");
    g.addColorStop(0.78, "#fed7aa");
    g.addColorStop(1.0, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.24, h * 0.34, 14, w * 0.24, h * 0.34, 190);
    glow.addColorStop(0.0, "rgba(255, 245, 196, 0.86)");
    glow.addColorStop(0.48, "rgba(253, 186, 116, 0.34)");
    glow.addColorStop(1.0, "rgba(253, 186, 116, 0.0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Deep teal & amber civic signboard ("BALAI DESA / RUANG WARGA") for Episode 23. */
export function getBalaiDesaSignTexture(): THREE.CanvasTexture {
  return makeTex("balai_desa_sign", 512, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#fffdf8");
    bg.addColorStop(1, "#f0fdfa");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = "#b45309";
    ctx.fillRect(14, h - 32, w - 28, 16);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#134e4a";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("BALAI DESA", w / 2, h * 0.36, w - 40);

    ctx.fillStyle = "#b45309";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("RUANG WARGA", w / 2, h * 0.66, w - 40);
  });
}

/** Macro phone screen: CekBiaya civic policy vs daily cost breakdown (Episode 23). */
export function getPhonePolitikTexture(screenOn = true): THREE.CanvasTexture {
  return makeTex(`phone_politik_${screenOn ? "on" : "off"}`, 512, 1024, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#141926";
      ctx.fillRect(w * 0.36, h * 0.94, w * 0.28, 10);
      return;
    }

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#134e4a");
    bg.addColorStop(0.38, "#1e293b");
    bg.addColorStop(1, "#020617");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("16:18", 42, 68);
    ctx.textAlign = "right";
    ctx.fillText("5G  82%", w - 68, 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#2dd4bf";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("CekBiaya", 42, 134, w - 120);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 21px sans-serif";
    ctx.fillText("Hidup Harian & Kebijakan", 42, 168, w - 120);

    // Card 1: Daily Bills Tied to Policy
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 206, w - 88, 224, 24);
    ctx.fill();

    ctx.fillStyle = "#0f766e";
    ctx.beginPath();
    ctx.roundRect(36, 206, 16, 224, [24, 0, 0, 24]);
    ctx.fill();

    ctx.fillStyle = "#115e59";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("PENGELUARAN SEHARI-HARI", 66, 248, w - 160);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("BBM & Listrik  -> Aturan Subsidi", 66, 296, w - 160);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("Beras & Pajak  -> Pangan & PPN", 66, 332, w - 160);

    ctx.fillStyle = "#ccfbf1";
    ctx.beginPath();
    ctx.roundRect(66, 358, w - 148, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#115e59";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("Jalan Desa -> Anggaran Daerah", 80, 390, w - 176);

    // Card 2: Wallet Reality Check
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(36, 456, w - 88, 412, 24);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Fakta Dompet Harian", 64, 504, w - 150);

    ctx.fillStyle = "#fecaca";
    ctx.beginPath();
    ctx.roundRect(62, 530, w - 140, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 17px sans-serif";
    ctx.fillText("100% TERKAIT KEBIJAKAN PUBLIK!", 74, 563, w - 164);

    const rows: Array<[string, string, string]> = [
      ["Sikap Kamu", "Bilang Nggak Peduli Politik", "#b45309"],
      ["Realita Dompet", "Tiap Hari Kena Dampaknya", "#b91c1c"],
    ];
    rows.forEach(([label, val, col], idx) => {
      const ry = 638 + idx * 96;
      ctx.fillStyle = "#475569";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(label, 64, ry, w - 150);
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(val, 64, ry + 34, w - 150);
    });

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.fillRect(w * 0.34, h * 0.94, w * 0.32, 10);
  });
}

function drawRoundedPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Bright late-morning (10:45) village sky gradient for Ep 24 Salon terrace. */
export function getSalonMorningSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep24_salon_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#4ea8de");
    g.addColorStop(0.55, "#9fd8f5");
    g.addColorStop(1, "#fff1db");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    [
      [110, 125, 58],
      [158, 118, 46],
      [365, 165, 64],
      [415, 158, 48],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Witty barber/salon signboard: SALON "CUKUR AJA DULU" — GANTENGNYA MENYUSUL. */
export function getSalonSignTexture(): THREE.CanvasTexture {
  return makeTex("ep24_salon_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    const stripeColors = ["#ef4444", "#ffffff", "#2563eb"];
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = stripeColors[i % 3];
      ctx.fillRect(0, i * 29, 28, 22);
      ctx.fillRect(w - 28, i * 29, 28, 22);
    }
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 8;
    ctx.strokeRect(32, 12, w - 64, h - 24);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(42, 22, w - 84, 72);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('SALON "CUKUR AJA DULU"', w / 2, 70, w - 104);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("GANTENGNYA MENYUSUL!", w / 2, 146, w - 104);
    ctx.fillStyle = "#334155";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Potong Poni Rp 25rb • Konsultasi Galau Gratis", w / 2, 206, w - 104);
  });
}

/** High-contrast PROMO SALON window poster with Indonesian village satire jokes. */
export function getSalonPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep24_salon_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(22, 22, w - 44, 62);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("PROMO SALON HARI INI", w / 2, 65, w - 60);
    ctx.textAlign = "left";
    const items = [
      ["• Rapihin Dikit = Botak Tipis", "#1e293b"],
      ["• Creambath Anti-Overthinking", "#0f766e"],
      ["• Utang? Rambut Ditempel Lagi!", "#dc2626"],
    ];
    items.forEach(([line, col], i) => {
      const y = 136 + i * 64;
      drawRoundedPanel(ctx, 26, y - 34, w - 52, 48, 10);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#f1f5f9";
      ctx.fill();
      ctx.fillStyle = col;
      ctx.font = "900 25px sans-serif";
      ctx.fillText(line, 40, y - 2, w - 80);
    });
  });
}

/** Macro phone UI NotaCakep for Ep 24 salon bill surprise. */
export function getPhoneSalonTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep24_phone_salon_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(0, 0, w, 134);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("NotaCakep — Struk Salon", 34, 72, w - 68);
    ctx.fillStyle = "#ccfbf1";
    ctx.font = "700 21px sans-serif";
    ctx.fillText("Kasir: Salon Cukur Aja Dulu", 34, 110, w - 68);
    drawRoundedPanel(ctx, 28, 160, w - 56, 175, 22);
    ctx.fillStyle = "#fef2f2";
    ctx.fill();
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#991b1b";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("TOTAL NGGAK ENAKAN:", 50, 210, w - 100);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 50px sans-serif";
    ctx.fillText("Rp 385.000!", 50, 282, w - 100);
    const rows: [string, string, string][] = [
      ["Rapihin Poni (Niat Awal)", "Rp 25.000", "#0f766e"],
      ["Serum Akar Anti-Galau", "Rp 180.000", "#dc2626"],
      ["Spa Kulit Kepala Sultan", "Rp 180.000", "#dc2626"],
    ];
    rows.forEach(([lbl, amt, col], idx) => {
      const y = 368 + idx * 108;
      drawRoundedPanel(ctx, 28, y, w - 56, 88, 16);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(lbl, 48, y + 34, w - 96);
      ctx.fillStyle = col;
      ctx.font = "900 26px sans-serif";
      ctx.fillText(amt, 48, y + 68, w - 96);
    });
    drawRoundedPanel(ctx, 28, 718, w - 56, 102, 18);
    ctx.fillStyle = "#fef08a";
    ctx.fill();
    ctx.fillStyle = "#78350f";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("RAMBUT KEPOTONG: 2 MILIMETER!", 48, 779, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Warm 15:30 kampung afternoon sky for Ep 25 Bengkel Sabar Motor. */
export function getBengkelAfternoonSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep25_bengkel_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#3b82f6");
    g.addColorStop(0.48, "#93c5fd");
    g.addColorStop(0.82, "#fde68a");
    g.addColorStop(1, "#fdba74");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 250, 235, 0.65)";
    [
      [130, 145, 62],
      [182, 138, 48],
      [355, 118, 56],
      [405, 115, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Bold garage signboard: BENGKEL "SABAR MOTOR" — MOGOK? DORONG AJA DULU. */
export function getBengkelSignTexture(): THREE.CanvasTexture {
  return makeTex("ep25_bengkel_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#facc15";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(22, 22, w - 44, 78);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('BENGKEL "SABAR MOTOR"', w / 2, 74, w - 70);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("MOGOK? DORONG AJA DULU!", w / 2, 150, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("Servis • Ganti Oli • Dengarkan Curhat Mesin", w / 2, 210, w - 70);
  });
}

/** High-contrast TARIF RESMI BENGKEL satirical poster with witty mechanic surcharge tiers. */
export function getBengkelPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep25_bengkel_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fef9c3";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#b91c1c";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("TARIF RESMI BENGKEL", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Servis Biasa", "Rp 45.000", "#0f172a"],
      ["• Nontonin Mekanik", "+Rp 10.000", "#1d4ed8"],
      ["• Ikut Ngarahin", "+Rp 50.000", "#c2410c"],
      ['• "Tadi Nggak Papa"', "+Rp 100.000", "#dc2626"],
    ];
    tiers.forEach(([label, price, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 3 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 22px sans-serif";
      ctx.fillText(label, 38, y + 12, 280);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 22px sans-serif";
      ctx.fillText(price, w - 38, y + 12, 160);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI CatatMotor for Ep 25 motorbike mod vs oil neglect joke. */
export function getPhoneBengkelTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep25_phone_bengkel_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#111827";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("CatatMotor — Log Servis", 32, 72, w - 64);
    ctx.fillStyle = "#78350f";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Unit: Matic Modif Tongkrongan", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("TOTAL GAYA LUAR (MODIF):", 48, 204, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("Rp 1.370.000!", 48, 266, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Spion Mini • Stiker Karbon • Lampu Kedip", 48, 322, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 175, 20);
    ctx.fillStyle = "#fff7ed";
    ctx.fill();
    ctx.fillStyle = "#c2410c";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("GANTI OLI TERAKHIR:", 48, 434, w - 96);
    ctx.fillStyle = "#9a3412";
    ctx.font = "900 40px sans-serif";
    ctx.fillText("8 BULAN LALU!", 48, 492, w - 96);
    ctx.fillStyle = "#7c2d12";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Bensin: Selalu Rp 10.000 eceran", 48, 536, w - 96);
    drawRoundedPanel(ctx, 28, 592, w - 56, 215, 22);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("ESTIMASI TURUN MESIN:", 48, 646, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("Rp 1.850.000", 48, 718, w - 96);
    ctx.fillStyle = "#fee2e2";
    ctx.font = "800 24px sans-serif";
    ctx.fillText("(Auto Pusing + Menginap di Bengkel)", 48, 772, w - 96);
    ctx.fillStyle = "rgba(226, 232, 240, 0.45)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Bright sunny 12:15 midday sky for Ep 26 Warteg Makan Dulu. */
export function getWartegNoonSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep26_warteg_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0284c7");
    g.addColorStop(0.56, "#7dd3fc");
    g.addColorStop(1, "#fef9c3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.80)";
    [
      [115, 110, 56],
      [165, 104, 44],
      [350, 148, 66],
      [405, 142, 46],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Classic green-and-cream Indonesian warteg signboard: WARTEG "MAKAN DULU" — DIETNYA BESOK AJA. */
export function getWartegSignTexture(): THREE.CanvasTexture {
  return makeTex("ep26_warteg_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#15803d";
    ctx.fillRect(22, 22, w - 44, 78);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 34px sans-serif";
    ctx.fillText('WARTEG "MAKAN DULU"', w / 2, 74, w - 70);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("DIETNYA BESOK AJA!", w / 2, 152, w - 70);
    ctx.fillStyle = "#166534";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("Lauk Lengkap • Sambal Nendang • Harga Sahabat", w / 2, 210, w - 70);
  });
}

/** High-contrast INFO KASIR WARTEG poster satirizing "bayar pakai exposure". */
export function getWartegPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep26_warteg_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#15803d";
    ctx.fillRect(22, 22, w - 44, 58);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 31px sans-serif";
    ctx.fillText("INFO KASIR WARTEG", w / 2, 62, w - 60);
    ctx.textAlign = "left";
    const rules = [
      ["• Nasi Setengah = Harga Utuh", "#1e293b"],
      ["• Utang Besok = Hari Ini Bayar", "#15803d"],
      ["• Bayar Exposure = Cuci Piring!", "#dc2626"],
    ];
    rules.forEach(([line, col], i) => {
      const y = 136 + i * 64;
      drawRoundedPanel(ctx, 26, y - 34, w - 52, 48, 10);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#f0fdf4";
      ctx.fill();
      ctx.fillStyle = col;
      ctx.font = "900 25px sans-serif";
      ctx.fillText(line, 40, y - 2, w - 80);
    });
  });
}

/** Macro phone UI ProfilKreator for Ep 26 exposure-payment roast. */
export function getPhoneExposureTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep26_phone_exposure_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(0, 0, w, 134);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("ProfilKreator — Statistik", 32, 72, w - 64);
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "700 21px sans-serif";
    ctx.fillText("@ToleLifestyle • Kreator Gaya Hidup", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 162, w - 56, 182, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#0369a1";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PENGIKUT AKUN SAAT INI:", 48, 210, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("412 PENGIKUT", 48, 272, w - 96);
    ctx.fillStyle = "#dc2626";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("(300 Akun Jualan Online & Olshop!)", 48, 318, w - 96);
    drawRoundedPanel(ctx, 28, 372, w - 56, 180, 22);
    ctx.fillStyle = "#fff7ed";
    ctx.fill();
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#c2410c";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PENONTON STORY KEMARIN:", 48, 422, w - 96);
    ctx.fillStyle = "#9a3412";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("17 ORANG (ADA IBU!)", 48, 482, w - 96);
    ctx.fillStyle = "#7c2d12";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Status: Mbak Warteg Minta Bukti Transfer", 48, 526, w - 96);
    drawRoundedPanel(ctx, 28, 584, w - 56, 220, 22);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("TAGIHAN MAKAN TOLE:", 48, 638, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("Rp 34.000", 48, 708, w - 96);
    ctx.fillStyle = "#fee2e2";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("(BAYAR TUNAI — BUKAN STORY!)", 48, 766, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 08:15 morning sky for Ep 27 Fotokopi Mepet Deadline. */
export function getFotokopiMorningSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep27_fotokopi_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#2563eb");
    g.addColorStop(0.55, "#7dd3fc");
    g.addColorStop(1, "#fef08a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    [
      [115, 130, 56],
      [165, 122, 44],
      [360, 150, 62],
      [410, 144, 46],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** High-contrast signboard: FOTOKOPI "MEPET DEADLINE" — PANIKNYA KAMI LAYANI!. */
export function getFotokopiSignTexture(): THREE.CanvasTexture {
  return makeTex("ep27_fotokopi_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#facc15";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 31px sans-serif";
    ctx.fillText('FOTOKOPI "MEPET DEADLINE"', w / 2, 72, w - 70);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("PANIKNYA KAMI LAYANI!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Jilid Kilat • Print 02 Pagi • Kertas Nyangkut Gratis Doa", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: TARIF PRINT & JILID for Ep 27. */
export function getFotokopiPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep27_fotokopi_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("TARIF PRINT & JILID", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Santai H-7", "Rp 15.000", "#1e293b"],
      ["• Mepet Tengah Malam", "Rp 55.000", "#1d4ed8"],
      ["• Jam 02.00 + Nangis", "Rp 95.000", "#dc2626"],
      ["• File Belum Disave", "SENYUM IKHLAS", "#b45309"],
    ];
    tiers.forEach(([label, price, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#f8fafc";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 21px sans-serif";
      ctx.fillText(label, 38, y + 12, 265);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 21px sans-serif";
      ctx.fillText(price, w - 38, y + 12, 175);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI KalenderKerja for Ep 27 deadline procrastination joke. */
export function getPhoneDeadlineTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep27_phone_deadline_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("KalenderKerja — Sprint", 32, 72, w - 64);
    ctx.fillStyle = "#dbeafe";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Tugas: Proposal Proyek Desa (2 Minggu)", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#fee2e2";
    ctx.fill();
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#991b1b";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PROGRES HARI 1 SAMPAI HARI 13:", 48, 204, w - 96);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("0% — GESER BESOK!", 48, 264, w - 96);
    ctx.fillStyle = "#7f1d1d";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Rebahan • Cari Font • Buka Tab Referensi", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PANIK JAM 01.45 PAGI (H-4 JAM):", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("HABIS Rp 95.000!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Jilid Ekspres + Kopi 3 Gelas + Ojek Ngebut", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#facc15";
    ctx.fill();
    ctx.fillStyle = "#713f12";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("SISA WAKTU KUMPUL:", 48, 672, w - 96);
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 36px sans-serif";
    ctx.fillText("15 MENIT — MATA MERAH!", 48, 736, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 16:40 golden afternoon sky for Ep 28 Toko Hobi Sebentar. */
export function getOlahragaAfternoonSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep28_olahraga_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#1e40af");
    g.addColorStop(0.5, "#60a5fa");
    g.addColorStop(0.84, "#fde68a");
    g.addColorStop(1, "#fdba74");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 250, 235, 0.72)";
    [
      [125, 138, 60],
      [176, 130, 46],
      [350, 122, 54],
      [398, 118, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Sporty navy/orange signboard: TOKO "HOBI SEBENTAR" — ALAT PRO, SEMANGAT SEMINGGU!. */
export function getOlahragaSignTexture(): THREE.CanvasTexture {
  return makeTex("ep28_olahraga_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('TOKO "HOBI SEBENTAR"', w / 2, 72, w - 70);
    ctx.fillStyle = "#ea580c";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("ALAT PRO, SEMANGAT SEMINGGU!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Raket Sultan • Sepatu Suci • Jadi Pajangan Kamar", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: PROMO HOBI MUSIMAN for Ep 28. */
export function getOlahragaPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep28_olahraga_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#ea580c";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("PROMO HOBI MUSIMAN", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Hari 1: Beli Raket Pro", "Rp 1.450.000", "#1e3a8a"],
      ["• Hari 2: Foto Story", "15 MENIT AJA", "#ea580c"],
      ["• Hari 7: Mager Rebahan", "JADI PAJANGAN", "#b91c1c"],
      ["• Bulan 2: Jual Rugi", "NEGO SADIS", "#0f172a"],
    ];
    tiers.forEach(([label, price, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 0 ? "#ffedd5" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 240);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(price, w - 38, y + 12, 165);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI CatatHobi for Ep 28 seasonal hobby gear joke. */
export function getPhoneHobiTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep28_phone_hobi_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("CatatHobi — Arsip Pro", 32, 72, w - 64);
    ctx.fillStyle = "#fed7aa";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Kolektor: Hobi Ganti Tiap Bulan", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#fff7ed";
    ctx.fill();
    ctx.strokeStyle = "#ea580c";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#9a3412";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("RAKET PADEL PRO BARU BELI:", 48, 204, w - 96);
    ctx.fillStyle = "#ea580c";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("Rp 1.450.000!", 48, 266, w - 96);
    ctx.fillStyle = "#7c2d12";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Dipakai Foto Story: 15 Menit — Belum Berkeringat", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("HOBI LAMA MENGANGGUR DI KAMAR:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("Rp 4.200.000!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Sepatu Lari • Matras Yoga • Lensa Kamera", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("PREDIKSI PEMAKAIAN RAKET:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("BERTAPA DI BAWAH KASUR!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 09:30 sunny morning sky for Ep 29 Toko Kue Manis Janji. */
export function getTokoKueMorningSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep29_tokokue_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#2563eb");
    g.addColorStop(0.55, "#93c5fd");
    g.addColorStop(1, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    [
      [118, 128, 56],
      [168, 120, 44],
      [355, 145, 60],
      [405, 138, 44],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Warm berry/butter signboard: TOKO KUE "MANIS JANJI" — HARGA TEMEN? TETEP BAYAR!. */
export function getTokoKueSignTexture(): THREE.CanvasTexture {
  return makeTex("ep29_tokokue_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fde68a";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#be185d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#be185d";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('TOKO KUE "MANIS JANJI"', w / 2, 72, w - 70);
    ctx.fillStyle = "#9f1239";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("HARGA TEMEN? TETEP BAYAR!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Tepung & Mentega Beli Tunai • Bukan Pakai Doa", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: ATURAN HARGA TEMEN for Ep 29. */
export function getTokoKuePosterTexture(): THREE.CanvasTexture {
  return makeTex("ep29_tokokue_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fff1f2";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#be185d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#be185d";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde68a";
    ctx.textAlign = "center";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("ATURAN HARGA TEMEN", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Harga Normal", "Rp 250.000", "#0f172a"],
      ["• Teman Hilang 7 Tahun", "Rp 300.000", "#be185d"],
      ["• Minta Gratis + Ongkir", "BLOKIR HALUS", "#dc2626"],
      ["• Dukung Usaha Teman", "BAYAR PENUH!", "#15803d"],
    ];
    tiers.forEach(([label, price, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#ffe4e6" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 240);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(price, w - 38, y + 12, 165);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI ObrolPesan for Ep 29 harga teman vs cost of goods joke. */
export function getPhoneHargaTemenTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep29_phone_hargatemen_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#fff1f2";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#be185d";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("ObrolPesan — Chat Kue", 32, 72, w - 64);
    ctx.fillStyle = "#fde68a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Pemesan: Teman SMP (Hilang 7 Tahun)", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("MODAL BAHAN + LISTRIK OVEN:", 48, 204, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("Rp 185.000!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Telur • Mentega • Cokelat • Tenaga 4 Jam", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#f43f5e";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fda4af";
    ctx.font = "800 22px sans-serif";
    ctx.fillText('TAWARAN "HARGA TEMEN" DIA:', 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 48px sans-serif";
    ctx.fillText("CUMA Rp 50.000!", 48, 496, w - 96);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 20px sans-serif";
    ctx.fillText('Plus Bonus: "Nanti Aku Bantu Doa & Share!"', 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fde68a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("KUE Rp 250.000 DITAWAR Rp 50.000:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("NOMBOK Rp 135.000 SENDIRI!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Bright 11:15 sunny midday sky for Ep 30 Kedai Antre Dulu. */
export function getKedaiViralSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep30_kedaiviral_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#1d4ed8");
    g.addColorStop(0.55, "#7dd3fc");
    g.addColorStop(1, "#fef9c3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    [
      [110, 118, 52],
      [162, 110, 42],
      [350, 134, 58],
      [402, 128, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Strawberry-cream signboard: KEDAI "ANTRE DULU" — ENAKNYA NANTI MIKIR!. */
export function getKedaiViralSignTexture(): THREE.CanvasTexture {
  return makeTex("ep30_kedaiviral_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#e11d48";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KEDAI "ANTRE DULU"', w / 2, 72, w - 70);
    ctx.fillStyle = "#9f1239";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("ENAKNYA NANTI MIKIR!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Antre 2 Jam Gratis Pegel • Foto Wajib Keren", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: ATURAN ANTRE VIRAL for Ep 30. */
export function getKedaiViralPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep30_kedaiviral_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fff1f2";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#e11d48";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("ATURAN ANTRE VIRAL", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Durasi Berdiri", "2 JAM 18 MENIT", "#0f172a"],
      ["• Rasa Asli", "BIASA (5,5 / 10)", "#b45309"],
      ["• Wajib Posting", '"10/10 WAJIB COBA!"', "#dc2626"],
      ["• Jujur Nggak Enak", "MALU SAMA ANTRE", "#15803d"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#ffe4e6" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 225);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 185);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI UlasanKu for Ep 30 viral queue vs honest review joke. */
export function getPhoneAntreViralTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep30_phone_antreviral_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#e11d48";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("UlasanKu — Camilan Viral", 32, 72, w - 64);
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText('Kedai "Antre Dulu" • Gelas Kecil Viral', 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("WAKTU ANTRE & HARGA GELAS:", 48, 204, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("2 JAM • Rp 68.000!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Berdiri Panas-Panasan • Kaki Pegel", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("CATATAN NILAI JUJUR TOLE:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("5,5 / 10 (BIASA!)", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Cuma Manis Doang • Nggak Spesial", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("POSTINGAN STORY HARI INI:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 36px sans-serif";
    ctx.fillText('"WAJIB COBA 10/10!"', 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 14:20 bright afternoon sky for Ep 31 Butik Rapi Sebentar. */
export function getButikAfternoonSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep31_butik_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0284c7");
    g.addColorStop(0.58, "#bae6fd");
    g.addColorStop(1, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    [
      [130, 122, 54],
      [182, 114, 42],
      [340, 146, 56],
      [392, 138, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Emerald-champagne signboard: BUTIK "RAPI SEBENTAR" — DIPAKAI SEKALI, FOTO SERIBU!. */
export function getButikSignTexture(): THREE.CanvasTexture {
  return makeTex("ep31_butik_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fef9c3";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#065f46";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#065f46";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('BUTIK "RAPI SEBENTAR"', w / 2, 72, w - 70);
    ctx.fillStyle = "#064e3b";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("DIPAKAI SEKALI, FOTO SERIBU!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Tampil Sultan 2 Jam • Amplop Tetap Irit", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: PAKET GENGSI KONDANGAN for Ep 31. */
export function getButikPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep31_butik_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#ecfdf5";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#065f46";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#065f46";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde68a";
    ctx.textAlign = "center";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("PAKET GENGSI KONDANGAN", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Kemeja Butik 2 Jam", "Rp 480.000", "#0f172a"],
      ["• Ongkos + Parkir", "Rp 65.000", "#065f46"],
      ["• Amplop Pengantin", "CUMA Rp 50.000", "#dc2626"],
      ["• Target Prasmanan", "3 PIRING RENDANG", "#b45309"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 225);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 185);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI CatatAcara for Ep 31 wedding outfit vs envelope joke. */
export function getPhoneKondanganTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep31_phone_kondangan_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#ecfdf5";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#065f46";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("CatatAcara — Kondangan", 32, 72, w - 64);
    ctx.fillStyle = "#fde68a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Acara: Teman Sekelas • Durasi 2 Jam", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("MODAL TAMPIL & ONGKOS:", 48, 204, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("Rp 545.000!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Kemeja Rp 480.000 + Ongkos Rp 65.000", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("ISI AMPLOP BUAT PENGANTIN:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("CUMA Rp 50.000!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Baju 10x Lebih Mahal dari Amplopnya", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("TARGET BALIK MODAL DI GEDUNG:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("3 PIRING RENDANG + ES!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Warm 16:25 golden-hour afternoon sky for Ep 32 Travel Jalan Terus. */
export function getTravelGoldenSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep32_travel_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0369a1");
    g.addColorStop(0.55, "#fdba74");
    g.addColorStop(1, "#fef08a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 247, 237, 0.72)";
    [
      [115, 132, 54],
      [168, 124, 42],
      [352, 148, 58],
      [404, 140, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Ocean-orange signboard: TRAVEL "JALAN TERUS" — PULANGNYA BUTUH PIJAT!. */
export function getTravelSignTexture(): THREE.CanvasTexture {
  return makeTex("ep32_travel_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#ffedd5";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0369a1";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('TRAVEL "JALAN TERUS"', w / 2, 72, w - 70);
    ctx.fillStyle = "#c2410c";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("PULANGNYA BUTUH PIJAT!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Cuti 3 Hari Rasa Wamil • Koyo Dijual Terpisah", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: PAKET HEALING KILAT 3H2M for Ep 32. */
export function getTravelPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep32_travel_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f0f9ff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0369a1";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("PAKET HEALING KILAT 3H2M", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Kejar Matahari", "JAM 04.30 SUBUH", "#0f172a"],
      ["• Keliling 9 Spot", "26.000 LANGKAH!", "#c2410c"],
      ["• Jatah Tidur", "CUMA 3 JAM/HARI", "#dc2626"],
      ["• Bonus Pulang", "BUTUH CUTI LAGI!", "#0369a1"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 220);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 190);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI JadwalWisata for Ep 32 exhausting vacation vs boot camp joke. */
export function getPhoneLiburanTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep32_phone_liburan_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f0f9ff";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("JadwalWisata — 3H2M", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Paket Healing Kilat • 9 Spot Foto", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("BANGUN SUBUH & KENA MACET:", 48, 204, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("04.30 • MACET 2 JAM!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Keliling 9 Tempat Foto Sampai Malam", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fdba74";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("TOTAL JALAN KAKI & TIDUR:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("26.000 LANGKAH!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Jatah Tidur Cuma 3 Jam • Betis Kaku", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("STATUS LIBURAN 3 HARI:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("LEMBUR 16 JAM TANPA GAJI!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 09:45 fresh morning sky for Ep 33 Klinik Glowing Besok. */
export function getSkincareSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep33_skincare_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#38bdf8");
    g.addColorStop(0.58, "#e0f2fe");
    g.addColorStop(1, "#fdf2f8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    [
      [110, 128, 52],
      [162, 122, 40],
      [356, 142, 56],
      [410, 136, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Teal-rose boutique signboard: KLINIK "GLOWING BESOK" — SERUM MAHAL, TIDUR JAM 3!. */
export function getSkincareSignTexture(): THREE.CanvasTexture {
  return makeTex("ep33_skincare_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fff1f2";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KLINIK "GLOWING BESOK"', w / 2, 72, w - 70);
    ctx.fillStyle = "#be123c";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("SERUM MAHAL, TIDUR JAM 3!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("9 Botol Skincare • Air Putih Cuma Segelas", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: RESEP GLOWING INSTAN for Ep 33. */
export function getSkincarePosterTexture(): THREE.CanvasTexture {
  return makeTex("ep33_skincare_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdfa";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("RESEP GLOWING INSTAN", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Paket 9 Botol", "RP 1,42 JUTA", "#0f172a"],
      ["• Jam Tidur", "03.15 PAGI!", "#be123c"],
      ["• Camilan Malam", "SEBLAK + GORENGAN", "#dc2626"],
      ["• Cuci Muka", "LUPA 4 MALAM!", "#0f766e"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 215);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 200);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI CatatKulit for Ep 33 expensive skincare vs late-night habits joke. */
export function getPhoneSkincareTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep33_phone_skincare_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f0fdfa";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("CatatKulit — Evaluasi", 32, 72, w - 64);
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Skincare 9 Langkah • Rp 1.420.000", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("JAM TIDUR & MENU MALAM:", 48, 204, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("TIDUR 03.15 WIB!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Seblak + 4 Gorengan • Air 1 Gelas", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#fb7185";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fda4af";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("KEPATUHAN CUCI MUKA:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("LUPA 4 MALAM!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("9 Botol Serum Cuma Jadi Pajangan", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("DIAGNOSA KULIT KUSAM:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("SERUM MAHAL, HIDUP REBAH!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Warm 15:10 afternoon sky for Ep 34 Kafe Kerja Santai. */
export function getKafeKerjaSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep34_kafe_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0284c7");
    g.addColorStop(0.56, "#bae6fd");
    g.addColorStop(1, "#fde68a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 251, 235, 0.78)";
    [
      [120, 134, 54],
      [172, 128, 42],
      [348, 146, 56],
      [402, 138, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Espresso-mustard signboard: KAFE "KERJA SANTAI" — BELI SATU KOPI, DUDUK SEHARIAN!. */
export function getKafeKerjaSignTexture(): THREE.CanvasTexture {
  return makeTex("ep34_kafe_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KAFE "KERJA SANTAI"', w / 2, 72, w - 70);
    ctx.fillStyle = "#b45309";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("BELI SATU KOPI, DUDUK SEHARIAN!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("WiFi Kenceng • Colokan Bukan Hak Milik", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: ATURAN WFC KAFE INI for Ep 34. */
export function getKafeKerjaPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep34_kafe_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("ATURAN WFC KAFE INI", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• 1 Es Kopi", "MAKSIMAL 2 JAM", "#0f172a"],
      ["• Colokan Meja", "BUKAN HAK MILIK", "#b45309"],
      ["• Es Sudah Cair", "HARAP PULANG!", "#dc2626"],
      ["• Foto Laptop", "GRATIS, KERJA WAJIB!", "#78350f"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 205);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 210);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI KerjaKilat for Ep 34 one-coffee 7-hour WFC joke. */
export function getPhoneWfcTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep34_phone_wfc_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("KerjaKilat — Laporan WFC", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Kafe Kerja Santai • 1 Es Kopi Rp 45.000", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("DURASI NONGKRONG & STORY:", 48, 204, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("DUDUK 7 JAM 12 MNT!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Es Kopi Sudah Cair • 28 Foto Meja", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fcd34d";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PROGRES DOKUMEN KERJA:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 42px sans-serif";
    ctx.fillText('BARU KETIK "BAB 1"!', 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Nonton Video WiFi Gratis: 5 Jam", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("STATUS PRODUKTIVITAS:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 31px sans-serif";
    ctx.fillText("WISATA COLOKAN BERKEDOK WFC!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 17:05 early-evening sky for Ep 35 Toko Upgrade Terus. */
export function getTokoGadgetSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep35_gadget_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#1d4ed8");
    g.addColorStop(0.54, "#93c5fd");
    g.addColorStop(1, "#fed7aa");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 247, 237, 0.72)";
    [
      [112, 136, 54],
      [164, 128, 40],
      [356, 146, 56],
      [408, 138, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Cobalt-white signboard: TOKO "UPGRADE TERUS" — HAPE BARU, SALDO LAMA!. */
export function getTokoGadgetSignTexture(): THREE.CanvasTexture {
  return makeTex("ep35_gadget_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('TOKO "UPGRADE TERUS"', w / 2, 72, w - 70);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("HAPE BARU, SALDO LAMA!", w / 2, 148, w - 70);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Spek Dewa Cicil 18x • Dipakai Cuma Buat WA", w / 2, 208, w - 70);
  });
}

/** High-contrast window poster: PROMO TUKAR TAMBAH for Ep 35. */
export function getTokoGadgetPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep35_gadget_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#eff6ff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("PROMO TUKAR TAMBAH", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Hape Lama", "MASIH SEHAT 93%", "#0f172a"],
      ["• Kamera Pro", "TETEP PAKAI FILTER", "#1d4ed8"],
      ["• Chip Kenceng", "CUMA BUKA CHAT WA!", "#dc2626"],
      ["• Harga Baru", "RP 14,5 JT CICIL 18X", "#1e3a8a"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 205);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 210);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI InfoGawai for Ep 35 yearly flagship upgrade vs WA-only usage joke. */
export function getPhoneGadgetTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep35_phone_gadget_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#eff6ff";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("InfoGawai — Statistik", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Flagship Rp 14.500.000 • Cicil 18x", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PEMAKAIAN MESIN KENCENG:", 48, 204, w - 96);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 40px sans-serif";
    ctx.fillText("CHAT WA & SCROLL 92%!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Hape Lama Padahal Masih Sehat 93%", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PENGGUNAAN KAMERA PRO:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("100% PAKAI FILTER!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Bentuk Kamera Baru Demi Gengsi", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("KESIMPULAN GANTI HAPE:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("NAIK GENGSINYA, BUKAN FUNGSI!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Fiery golden-orange 16:15 afternoon sky for Ep 36 Warung Pedas Nekat. */
export function getWarungPedasSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep36_pedas_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ea580c");
    g.addColorStop(0.52, "#fdba74");
    g.addColorStop(1, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 251, 235, 0.72)";
    [
      [118, 128, 52],
      [172, 120, 40],
      [352, 140, 56],
      [406, 132, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Chili-red & mustard signboard: WARUNG "PEDAS NEKAT" — MULUT BERANI, LAMBUNG MENANGIS!. */
export function getWarungPedasSignTexture(): THREE.CanvasTexture {
  return makeTex("ep36_pedas_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#b91c1c";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('WARUNG "PEDAS NEKAT"', w / 2, 72, w - 70);
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("MULUT BERANI, LAMBUNG MENANGIS!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Level 10 (65 Cabai) • Es Teh & Susu Jual Terpisah", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: LEVEL PEDAS & RISIKO for Ep 36. */
export function getWarungPedasPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep36_pedas_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("LEVEL PEDAS & RISIKO", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• LV 1-3 Santai", "ENAK, AMAN SENYUM", "#15803d"],
      ["• LV 5-7 Nekat", "KERINGAT DINGIN!", "#c2410c"],
      ["• LV 10 (65 Cabai)", "CARI SUSU & MAAG!", "#dc2626"],
      ["• Es Teh & Obat", "BAYAR TERPISAH YA", "#7c2d12"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#1c1917";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 208);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 210);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI REKAP TANTANGAN PEDAS for Ep 36 spicy bravado vs stomach surrender joke. */
export function getPhonePedasTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep36_phone_pedas_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("REKAP TANTANGAN PEDAS", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Mie Level 10 • 65 Cabai Rawit", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#7c2d12";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PROGRES MAKAN DI MEJA:", 48, 204, w - 96);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("BARU 3 SUAP MENYERAH!", 48, 266, w - 96);
    ctx.fillStyle = "#44403c";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Sisa 90% Langsung Minta Bungkus", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#1c1917";
    ctx.fill();
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fdba74";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("BELANJA DARURAT LAMBUNG:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 36px sans-serif";
    ctx.fillText("3 ES TEH + SUSU + MAAG!", 48, 496, w - 96);
    ctx.fillStyle = "#fed7aa";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Biaya Minum Lebih Mahal dari Mienya", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("VONIS LAMBUNG HARI INI:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("SOK KUAT DI MEJA, KALAH DI PERUT!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(28, 25, 23, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 10:15 morning sky for Ep 37 Laundry Cuci Mager. */
export function getLaundryMagerSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep37_laundry_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0284c7");
    g.addColorStop(0.55, "#7dd3fc");
    g.addColorStop(1, "#f0f9ff");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.80)";
    [
      [104, 120, 50],
      [158, 114, 42],
      [344, 134, 54],
      [402, 126, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Sky-blue & navy signboard: LAUNDRY "CUCI MAGER" — SOLUSI SAHABAT KAUM REBAHAN!. */
export function getLaundryMagerSignTexture(): THREE.CanvasTexture {
  return makeTex("ep37_laundry_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f0f9ff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0369a1";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('LAUNDRY "CUCI MAGER"', w / 2, 72, w - 70);
    ctx.fillStyle = "#0284c7";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("SOLUSI SAHABAT KAUM REBAHAN!", w / 2, 148, w - 64);
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Ekspres 6 Jam • Kaos Kaki Hilang Sebelah Gratis", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: TARIF LAUNDRY MAGER for Ep 37. */
export function getLaundryMagerPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep37_laundry_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f0f9ff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0c4a6e";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0c4a6e";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("TARIF LAUNDRY MAGER", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Reguler 3 Hari", "RP 8 RB / KG", "#0369a1"],
      ["• Ekspres Panik", "RP 25 RB / KG!", "#dc2626"],
      ["• Kaos Kaki Hilang", "SEBELAH GRATIS!", "#0f766e"],
      ["• Baju Bersih", "NUMPUK DI KURSI", "#1e3a8a"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 1 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 210);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 206);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI NOTA LAUNDRY BULAN INI for Ep 37 express laundry vs unfolded bags joke. */
export function getPhoneLaundryTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep37_phone_laundry_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f0f9ff";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("NOTA LAUNDRY BULAN INI", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Pelanggan VIP — Paket Ekspres 6 Jam", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0369a1";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#0c4a6e";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("TOTAL BAYAR EKSPRES 8X:", 48, 204, w - 96);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 40px sans-serif";
    ctx.fillText("RP 460.000 / BULAN!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Lebih Mahal dari Beli Baju Baru", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("STATUS BAJU BERSIH DI KAMAR:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 36px sans-serif";
    ctx.fillText("3 KANTONG DI KURSI!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Belum Dibongkar, Lemari Tetap Kosong", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#0284c7";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("CATATAN KASIR LAUNDRY:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("CUCI CEPAT, MALAS BUKA PLASTIK!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Bright 13:30 terracotta-cream & sage midday sky for Ep 38 Agen Kosan Estetik. */
export function getKosanEstetikSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep38_kosan_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#38bdf8");
    g.addColorStop(0.55, "#bae6fd");
    g.addColorStop(1, "#fef9c3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 251, 235, 0.78)";
    [
      [110, 126, 52],
      [164, 118, 40],
      [350, 138, 56],
      [406, 130, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Sage & terracotta signboard: AGEN "KOSAN ESTETIK" — KAMAR SEMPIT, FOTO HARUS LUAS!. */
export function getKosanEstetikSignTexture(): THREE.CanvasTexture {
  return makeTex("ep38_kosan_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#faf5eb";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#365314";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#365314";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('AGEN "KOSAN ESTETIK"', w / 2, 72, w - 70);
    ctx.fillStyle = "#c2410c";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("KAMAR SEMPIT, FOTO HARUS LUAS!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Sewa 2,6 Juta • Jendela Hadap Tembok Tetangga", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: SPESIFIKASI KOSAN SULTAN for Ep 38. */
export function getKosanEstetikPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep38_kosan_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#365314";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#365314";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("SPESIFIKASI KOSAN SULTAN", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Luas Asli", "2X2M (FOTO 6X6M)", "#365314"],
      ["• View Jendela", "TEMBOK TETANGGA!", "#dc2626"],
      ["• Listrik & Parkir", "BAYAR TERPISAH YA", "#c2410c"],
      ["• Buka Pintu", "HARUS ANGKAT KAKI", "#7c2d12"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 1 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#1c1917";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 206);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 212);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI RINCIAN KOSAN ESTETIK for Ep 38 wide-angle photo vs cramped room joke. */
export function getPhoneKosanTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep38_phone_kosan_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#365314";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("RINCIAN KOSAN ESTETIK", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Kamar 04 • Konsep Kompak Modern", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#365314";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#3f6212";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("SEWA PER BULAN (POLOSAN):", 48, 204, w - 96);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 40px sans-serif";
    ctx.fillText("RP 2.600.000 / BLN!", 48, 266, w - 96);
    ctx.fillStyle = "#44403c";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Belum Termasuk Listrik & Parkir Motor", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#1c1917";
    ctx.fill();
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("UKURAN & PEMANDANGAN ASLI:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("2X2M + VIEW TEMBOK!", 48, 496, w - 96);
    ctx.fillStyle = "#d6d3d1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Foto Iklan Pakai Lensa Lebar 0.5x", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#c2410c";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("CATATAN PENGHUNI BARU:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("ESTETIK DI IKLAN, SESAK DI KASUR!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(28, 25, 23, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Bright 08:30 sunny village morning sky for Ep 39 Kios Belanja Rupiah. */
export function getKiosSembakoSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep39_sembako_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0284c7");
    g.addColorStop(0.55, "#bae6fd");
    g.addColorStop(1, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    [
      [112, 122, 52],
      [164, 114, 42],
      [348, 134, 56],
      [402, 126, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Forest-green & amber signboard: KIOS "BELANJA RUPIAH" — KEDELAINYA TETAP IMPOR!. */
export function getKiosSembakoSignTexture(): THREE.CanvasTexture {
  return makeTex("ep39_sembako_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KIOS "BELANJA RUPIAH"', w / 2, 72, w - 70);
    ctx.fillStyle = "#b45309";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("KEDELAINYA TETAP IMPOR!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Tahu Tempe • Terigu • Minyak • Ikut Kurs Dunia", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: DAFTAR DAPUR KENA KURS for Ep 39. */
export function getKiosSembakoPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep39_sembako_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("DAFTAR DAPUR KENA KURS", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Tahu & Tempe", "KEDELAI IMPOR!", "#b45309"],
      ["• Gorengan & Mi", "GANDUM IMPOR!", "#c2410c"],
      ["• Telur & Sayur", "PAKAN & ONGKIR!", "#dc2626"],
      ["• Bayar Rupiah", "TETAP KENA EFEK!", "#14532d"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 2 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#1c1917";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 210);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 208);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI RINCIAN DAPUR KAMPUNG for Ep 39 currency exchange supply-chain satire. */
export function getPhoneDolarTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep39_phone_dolar_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("RINCIAN DAPUR KAMPUNG", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Bayar Rupiah • Rantai Bahan Impor", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#14532d";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("LAUK & JAJAN HARIAN:", 48, 204, w - 96);
    ctx.fillStyle = "#b45309";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("TEMPE, TAHU & GORENGAN!", 48, 266, w - 96);
    ctx.fillStyle = "#44403c";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Kedelai & Tepung Terigu Bahan Impor", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#1c1917";
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("BIAYA DAPUR & GAWAI:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("PAKAN, ONGKIR & HAPE!", 48, 496, w - 96);
    ctx.fillStyle = "#d6d3d1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Telur, Bensin, Kuota Sampai Suku Cadang", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("FAKTA EKONOMI WARUNG:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("DOMPET RUPIAH, HARGA IKUT KURS!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(28, 25, 23, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Bright 11:30 sunny midday sky for Ep 40 Agen Jajan Kembung. */
export function getAgenCamilanSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep40_camilan_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#2563eb");
    g.addColorStop(0.55, "#93c5fd");
    g.addColorStop(1, "#fef9c3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.80)";
    [
      [114, 120, 52],
      [166, 114, 42],
      [352, 134, 56],
      [404, 126, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Purple & gold signboard: AGEN "JAJAN KEMBUNG" — HARGA TETAP, BERATNYA DIET!. */
export function getAgenCamilanSignTexture(): THREE.CanvasTexture {
  return makeTex("ep40_camilan_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#faf5ff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#581c87";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#581c87";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('AGEN "JAJAN KEMBUNG"', w / 2, 72, w - 70);
    ctx.fillStyle = "#be123c";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("HARGA TETAP, BERATNYA DIET!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1e1b4b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Keripik 70% Angin • Biskuit Tipis • Tetap Renyah", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: INFO KEMASAN HEMAT BARU for Ep 40. */
export function getAgenCamilanPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep40_camilan_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#faf5ff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#581c87";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#581c87";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("INFO KEMASAN HEMAT BARU", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Harga Jajanan", "TETAP RP 10.000", "#15803d"],
      ["• Berat Keripik", "120G JADI 75G!", "#dc2626"],
      ["• Isi Bungkus", "70% ANGIN SEGAR!", "#7e22ce"],
      ["• Botol Minuman", "MAKIN RAMPING!", "#c2410c"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 1 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#1e1b4b";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 210);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 208);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI BANDING GRAMASI JAJAN for Ep 40 shrinkflation satire. */
export function getPhoneShrinkflationTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep40_phone_shrinkflation_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#faf5ff";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#581c87";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("BANDING GRAMASI JAJAN", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Harga Sama Rp 10.000 • Cek Berat Bersih", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#581c87";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#581c87";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("TAHUN LALU VS SEKARANG:", 48, 204, w - 96);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("120 GRAM -> 75 GRAM!", 48, 266, w - 96);
    ctx.fillStyle = "#44403c";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Berat Susut 37% • Harga Tetap Rp 10.000", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#1e1b4b";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("KOMPOSISI BUNGKUS BARU:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 36px sans-serif";
    ctx.fillText("70% ANGIN + 30% KERIPIK!", 48, 496, w - 96);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Biskuit Makin Tipis • Botol Makin Ramping", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("KESIMPULAN BELANJA:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("HARGA TETAP, ISINYA DIET KETAT!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(30, 27, 75, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 16:30 warm late-afternoon sky for Ep 41 Cuci Mobil Kinclong Gang. */
export function getCuciMobilSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep41_cucimobil_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#1e3a8a");
    g.addColorStop(0.55, "#93c5fd");
    g.addColorStop(1, "#fed7aa");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 248, 235, 0.76)";
    [
      [118, 124, 52],
      [172, 116, 40],
      [350, 138, 56],
      [404, 130, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Navy & safety-yellow signboard: CUCI MOBIL "KINCLONG GANG" — CICILAN LANCAR, GARASI MENYUSUL!. */
export function getCuciMobilSignTexture(): THREE.CanvasTexture {
  return makeTex("ep41_cucimobil_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#facc15";
    ctx.textAlign = "center";
    ctx.font = "900 30px sans-serif";
    ctx.fillText('CUCI MOBIL "KINCLONG GANG"', w / 2, 72, w - 64);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("CICILAN LANCAR, GARASI MENYUSUL!", w / 2, 148, w - 60);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Cuci Salju • Semir Ban • Jangan Parkir di Gang", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: ATURAN PARKIR GANG WARGA for Ep 41. */
export function getCuciMobilPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep41_cucimobil_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#facc15";
    ctx.textAlign = "center";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("ATURAN PARKIR GANG WARGA", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Beli Mobil Baru", "SIAPKAN GARASI!", "#15803d"],
      ["• Parkir di Gang", "MOTOR SUSAH LEWAT", "#dc2626"],
      ["• Ditegur Warga", "JANGAN GALAK YA!", "#b45309"],
      ["• Badan Jalan", "MILIK UMUM BERSAMA", "#1e3a8a"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 1 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 206);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 212);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI GRUP WA WARGA GANG 04 for Ep 41 financed-car without garage satire. */
export function getPhoneParkirTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep41_phone_parkir_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("GRUP WA WARGA GANG 04", 32, 72, w - 64);
    ctx.fillStyle = "#facc15";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Keluhan Parkir Badan Jalan • 24 Pesan", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("KELUHAN TETANGGA PAGI INI:", 48, 204, w - 96);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("MOTOR NGGAK BISA LEWAT!", 48, 266, w - 96);
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Mobil Baru Parkir Nutup Separuh Gang", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("HITUNGAN PEMILIK MOBIL:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("CICILAN Rp 5,2 JT • GARASI 0!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Beli Demi Gengsi • Parkir Numpang Jalan", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("PESAN PAK RT DI GRUP:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("BISA NYICIL MOBIL, SIAPKAN GARASI!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Crisp 09:30 sunny rose-tinted morning sky for Ep 42 Toko Apresiasi Diri. */
export function getTokoKadoSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep42_kado_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0284c7");
    g.addColorStop(0.55, "#bae6fd");
    g.addColorStop(1, "#ffe4e6");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.80)";
    [
      [110, 118, 52],
      [162, 112, 42],
      [348, 132, 56],
      [402, 124, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Berry-rose & gold signboard: TOKO "APRESIASI DIRI" — KERJA SEBENTAR, HADIAH SEBULAN!. */
export function getTokoKadoSignTexture(): THREE.CanvasTexture {
  return makeTex("ep42_kado_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fff1f2";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#831843";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#831843";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('TOKO "APRESIASI DIRI"', w / 2, 72, w - 70);
    ctx.fillStyle = "#be185d";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("KERJA SEBENTAR, HADIAH SEBULAN!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Kopi Kekinian • Parfum • Kaus Lucu • Dompet Kaget", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: JADWAL SELF-REWARD KOTA for Ep 42. */
export function getTokoKadoPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep42_kado_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fff1f2";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#831843";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#831843";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("JADWAL SELF-REWARD KOTA", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Kerja Harian", "BALAS 3 CHAT!", "#0369a1"],
      ["• Rapat Online", "CUMA 1 JAM!", "#6d28d9"],
      ["• Alasan Capek", "BUTUH HEALING!", "#be185d"],
      ["• Tagihan Jajan", "RP 875 RIBU!", "#dc2626"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 3 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#1c1917";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 210);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 208);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI REKAP APRESIASI DIRI for Ep 42 Self-Reward / In This Economy satire. */
export function getPhoneSelfRewardTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep42_phone_selfreward_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#fff1f2";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#831843";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("REKAP APRESIASI DIRI", 32, 72, w - 64);
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Gaya Hidup Kota • Catatan Pengeluaran", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#831843";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#831843";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("HASIL KERJA HARI INI:", 48, 204, w - 96);
    ctx.fillStyle = "#0369a1";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("BALAS 3 CHAT + RAPAT 1 JAM!", 48, 266, w - 96);
    ctx.fillStyle = "#44403c";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Merasa Capek Mikir • Langsung Check-Out", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#1e1b4b";
    ctx.fill();
    ctx.strokeStyle = "#f472b6";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fbcfe8";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("TOTAL BELANJA SELF-REWARD:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("RP 875.000 SEKALI JALAN!", 48, 496, w - 96);
    ctx.fillStyle = "#d1d5db";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Kopi, Kaus, Parfum • Setara Gaji Seminggu", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("PERINGATAN DOMPET:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("HADIAHNYA LEBIH GEDE DARI GAJINYA!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Fresh 06:30 teal-and-gold dawn sky for Ep 43 Toko Lari Estetik. */
export function getTokoLariSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep43_lari_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0f766e");
    g.addColorStop(0.55, "#7dd3fc");
    g.addColorStop(1, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    [
      [112, 120, 50],
      [166, 114, 42],
      [352, 134, 54],
      [404, 126, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Teal & bright-orange signboard: TOKO "LARI ESTETIK" — PACE SANTAI, FOTO HARUS PRO!. */
export function getTokoLariSignTexture(): THREE.CanvasTexture {
  return makeTex("ep43_lari_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdfa";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#115e59";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#115e59";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('TOKO "LARI ESTETIK"', w / 2, 72, w - 70);
    ctx.fillStyle = "#ea580c";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("PACE SANTAI, FOTO HARUS PRO!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Sepatu Neon • Medali Finisher • Foto • Bubur Ayam", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: RINCIAN ACARA LARI PAGI for Ep 43. */
export function getTokoLariPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep43_lari_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdfa";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#115e59";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#115e59";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("RINCIAN ACARA LARI PAGI", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Tiket + Sepatu", "RP 1,8 JUTA!", "#0f766e"],
      ["• Jarak Tempuh", "CUMA 2,1 KM!", "#0284c7"],
      ["• Lari vs Foto", "19M VS 40M!", "#d97706"],
      ["• Bubur & Kopi", "NONGKRONG 1 JAM!", "#dc2626"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 3 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#1c1917";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 210);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 208);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI JEJAK LARI — ACARA PAGI for Ep 43 Fun Run & Strava satire. */
export function getPhoneFunRunTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep43_phone_funrun_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f0fdfa";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#115e59";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("JEJAK LARI — ACARA PAGI", 32, 72, w - 64);
    ctx.fillStyle = "#fed7aa";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Aplikasi Pelari • Catatan Lari Santai", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#115e59";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#115e59";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("MODAL TIKET & SEPATU BARU:", 48, 204, w - 96);
    ctx.fillStyle = "#ea580c";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("RP 1.800.000 SEKALI LARI!", 48, 266, w - 96);
    ctx.fillStyle = "#44403c";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Demi Medali Finisher & Konten Garis Finis", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#2dd4bf";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#5eead4";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("JARAK LARI VS WAKTU FOTO:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("2,1 KM LARI • 40 MENIT FOTO!", 48, 496, w - 96);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Lari 19 Menit • Foto Taman 40 Menit • Bubur 1 Jam", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("KESIMPULAN LARI PAGI:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("SEPATU LARI JADI PAJANGAN KONTEN!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Warm 16:45 sunlit-emerald afternoon forest sky for Ep 44 Pos Jaga Hutan. */
export function getPosKonservasiSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep44_konservasi_sky", 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#15803d");
    g.addColorStop(0.55, "#86efac");
    g.addColorStop(1, "#fef3c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    [
      [112, 122, 52],
      [164, 114, 42],
      [350, 134, 56],
      [404, 126, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Forest-moss & warm-ochre signboard: POS "JAGA HUTAN" — BADAKNYA BETAH, HUTANNYA JAGA!. */
export function getPosKonservasiSignTexture(): THREE.CanvasTexture {
  return makeTex("ep44_konservasi_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f7fee7";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('POS "JAGA HUTAN"', w / 2, 72, w - 70);
    ctx.fillStyle = "#15803d";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("BADAKNYA BETAH, HUTANNYA JAGA!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Satwa Endemik • Ujung Kulon • Lawan Perburuan • Lestari", w / 2, 208, w - 64);
  });
}

/** High-contrast window poster: FAKTA BADAK JAWA ASLI for Ep 44. */
export function getPosKonservasiPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep44_konservasi_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f7fee7";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(22, 22, w - 44, 56);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("FAKTA BADAK JAWA ASLI", w / 2, 61, w - 60);
    ctx.textAlign = "left";
    const tiers = [
      ["• Habitat Asli", "UJUNG KULON!", "#15803d"],
      ["• Sejarah Alam", "LOLOS KRAKATAU!", "#b45309"],
      ["• Pindah Jauh", "SATWA STRES!", "#c2410c"],
      ["• Musuh Nyata", "PERBURUAN LIAR!", "#dc2626"],
    ];
    tiers.forEach(([label, val, col], i) => {
      const y = 106 + i * 50;
      drawRoundedPanel(ctx, 26, y - 16, w - 52, 42, 8);
      ctx.fillStyle = i === 3 ? "#fee2e2" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#1c1917";
      ctx.font = "800 20px sans-serif";
      ctx.fillText(label, 38, y + 12, 210);
      ctx.textAlign = "right";
      ctx.fillStyle = col;
      ctx.font = "900 20px sans-serif";
      ctx.fillText(val, w - 38, y + 12, 208);
      ctx.textAlign = "left";
    });
  });
}

/** Macro phone UI FAKTA BADAK UJUNG KULON for Ep 44 neutral conservation satire. */
export function getPhoneBadakTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep44_phone_badak_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      ctx.fillStyle = "#0b0f19";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = "#f7fee7";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 132);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("FAKTA BADAK UJUNG KULON", 32, 72, w - 64);
    ctx.fillStyle = "#fde047";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("Catatan Konservasi • Satwa Langka Asli", 32, 110, w - 64);
    drawRoundedPanel(ctx, 28, 158, w - 56, 200, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#15803d";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("KECOCOKAN HABITAT ASLI:", 48, 204, w - 96);
    ctx.fillStyle = "#14532d";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("RATUSAN TAHUN BETAH!", 48, 266, w - 96);
    ctx.fillStyle = "#44403c";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Lolos Letusan Krakatau • Pakan Alami Lengkap", 48, 320, w - 96);
    drawRoundedPanel(ctx, 28, 386, w - 56, 200, 22);
    ctx.fillStyle = "#1c1917";
    ctx.fill();
    ctx.strokeStyle = "#84cc16";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#bef264";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("PERINGATAN AHLI KONSERVASI:", 48, 434, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 35px sans-serif";
    ctx.fillText("PINDAH JAUH BIKIN STRES!", 48, 496, w - 96);
    ctx.fillStyle = "#d6d3d1";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("Risiko Adaptasi Tinggi • Utamakan Ronda Hutan", 48, 548, w - 96);
    drawRoundedPanel(ctx, 28, 616, w - 56, 175, 20);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("PESAN AKAL SEHAT:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("JAGA HUTANNYA, BUKAN USIR BADAKNYA!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getKonterCekDuluSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep45_cekdulu_sky", 1024, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#7dd3fc");
    grad.addColorStop(0.55, "#e0f2fe");
    grad.addColorStop(1, "#fef9c3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.8, h * 0.24, 10, w * 0.8, h * 0.24, 180);
    sun.addColorStop(0, "rgba(254, 240, 138, 0.92)");
    sun.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
    [
      [180, 125, 58],
      [230, 118, 48],
      [620, 104, 62],
      [675, 112, 46],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#86efac";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.25, h * 0.72, w * 0.55, h * 0.84);
    ctx.quadraticCurveTo(w * 0.82, h * 0.74, w, h * 0.86);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getKonterCekDuluSignTexture(): THREE.CanvasTexture {
  return makeTex("ep45_cekdulu_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f0f9ff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#facc15";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KONTER "CEK DULU"', w / 2, 72, w - 70);
    ctx.fillStyle = "#0284c7";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("VIDEONYA MULUS, OTAK TETAP HARUS!", w / 2, 148, w - 64);
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Pulsa • Literasi Digital • Gratis Nanya Sebelum Transfer", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getKonterCekDuluPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep45_cekdulu_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.fillStyle = "#facc15";
    ctx.textAlign = "center";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("CIRI VIDEO EDITAN AI PALSU", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("1. Jari tangan aneh & muka kilap", 34, 120, w - 68);
    ctx.fillText("2. Suara datar mirip pengumuman", 34, 166, w - 68);
    ctx.fillText("3. Ujungnya minta BIAYA ADMIN!", 34, 212, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("JANGAN TRANSFER KE REKENING PRIBADI!", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneVideoAiTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep45_phone_videoai_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#991b1b";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("CEK VIDEO VIRAL", 28, 56, w - 56);

    drawRoundedPanel(ctx, 28, 112, w - 56, 224, 20);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    drawRoundedPanel(ctx, 46, 130, 152, 42, 10);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("INDIKASI AI", 62, 158, 124);

    ctx.fillStyle = "#facc15";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("\"BAGI-BAGI RP 50 JUTA!\"", 46, 218, w - 92);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 23px sans-serif";
    ctx.fillText("Syarat: Transfer Admin Rp 300.000", 46, 260, w - 92);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("Akun baru bikin 2 hari • Komen dikunci", 46, 304, w - 92);

    const flags = [
      ["KEJANGGALAN 1", "Bibir kaku & mata jarang berkedip"],
      ["KEJANGGALAN 2", "Jumlah jari tangan mendadak enam"],
      ["POLA PENIPUAN", "Minta uang di muka = 100% Jebakan"],
    ];
    flags.forEach(([label, desc], i) => {
      const y = 356 + i * 86;
      drawRoundedPanel(ctx, 28, y, w - 56, 74, 14);
      ctx.fillStyle = "#fee2e2";
      ctx.fill();
      ctx.fillStyle = "#991b1b";
      ctx.font = "900 20px sans-serif";
      ctx.fillText(label, 46, y + 29, w - 92);
      ctx.fillStyle = "#1e293b";
      ctx.font = "700 22px sans-serif";
      ctx.fillText(desc, 46, y + 58, w - 92);
    });

    drawRoundedPanel(ctx, 28, 628, w - 56, 180, 20);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("RUMUS AMAN KAMPUNG:", 48, 682, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("HADIAH ASLI TIDAK MINTA ADMIN!", 48, 744, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getPoskoLimaTahunanSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep46_posko_sky", 1024, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#fb923c");
    grad.addColorStop(0.5, "#fed7aa");
    grad.addColorStop(1, "#fef3c7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.72, h * 0.32, 12, w * 0.72, h * 0.32, 210);
    sun.addColorStop(0, "rgba(255, 237, 213, 0.95)");
    sun.addColorStop(1, "rgba(255, 237, 213, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 247, 237, 0.72)";
    [
      [210, 140, 66],
      [268, 146, 52],
      [760, 118, 58],
      [815, 124, 44],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#57534e";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.28, h * 0.74, w * 0.56, h * 0.85);
    ctx.quadraticCurveTo(w * 0.84, h * 0.76, w, h * 0.87);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getPoskoLimaTahunanSignTexture(): THREE.CanvasTexture {
  return makeTex("ep46_posko_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fafaf9";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#292524";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fef3c7";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('POSKO "LIMA TAHUNAN"', w / 2, 72, w - 70);
    ctx.fillStyle = "#b45309";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("MERAKYATNYA MUSIMAN, GAJINYA BULANAN!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Posko Aspirasi • Buka Pas Cari Suara • Sisanya Rapat Luar", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getPoskoLimaTahunanPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep46_posko_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fafaf9";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#292524";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#0f766e";
    ctx.fill();
    ctx.fillStyle = "#fef3c7";
    ctx.textAlign = "center";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("JADWAL RAMAH LIMA TAHUNAN", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1c1917";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("• Tahun Ke-0: Makan di pos ronda", 34, 118, w - 68);
    ctx.fillText("• Tahun Ke-1: Nomor WA ganti baru", 34, 164, w - 68);
    ctx.fillText("• Tahun Ke-5: Datang bawa kaus lagi", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b45309";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("KOTAK ADUAN BUKA — KUNCI HILANG", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneWakilTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep46_phone_wakil_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#fafaf9" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#292524";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde68a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("CATATAN MUSIM SUARA", 28, 56, w - 56);

    drawRoundedPanel(ctx, 28, 112, w - 56, 224, 20);
    ctx.fillStyle = "#f5f5f4";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#d6d3d1";
    ctx.stroke();

    ctx.fillStyle = "#0f766e";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("SEBELUM TERPILIH (BULAN PROMO)", 48, 156, w - 96);
    ctx.fillStyle = "#1c1917";
    ctx.font = "700 23px sans-serif";
    ctx.fillText("1. Makan di warung, foto 18 sudut", 48, 200, w - 96);
    ctx.fillText("2. Salaman akrab semua warga gang", 48, 240, w - 96);
    ctx.fillText("3. Bagi kalender & kaus sablon tipis", 48, 280, w - 96);

    drawRoundedPanel(ctx, 28, 356, w - 56, 236, 20);
    ctx.fillStyle = "#fef3c7";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#d97706";
    ctx.stroke();

    ctx.fillStyle = "#b45309";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("SESUDAH DUDUK (4,5 TAHUN SISANYA)", 48, 400, w - 96);
    ctx.fillStyle = "#1c1917";
    ctx.font = "700 23px sans-serif";
    ctx.fillText("1. Jalan berlubang: \"Belum dianggarkan\"", 48, 444, w - 96);
    ctx.fillText("2. Posko digembok: \"Lagi rapat luar\"", 48, 484, w - 96);
    ctx.fillText("3. Rame lagi: H-3 bulan periode depan!", 48, 524, w - 96);

    drawRoundedPanel(ctx, 28, 616, w - 56, 190, 20);
    ctx.fillStyle = "#0f766e";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("SATIR WARGA WARAS:", 48, 670, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("MERAKYATNYA MUSIMAN, GAJINYA BULANAN!", 48, 734, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getTokoAgendaBaruSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep47_agenda_sky", 1024, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#67e8f9");
    grad.addColorStop(0.55, "#ecfeff");
    grad.addColorStop(1, "#fef9c3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.78, h * 0.22, 10, w * 0.78, h * 0.22, 175);
    sun.addColorStop(0, "rgba(254, 240, 138, 0.94)");
    sun.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    [
      [165, 118, 56],
      [216, 112, 46],
      [590, 96, 62],
      [646, 104, 48],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#6ee7b7";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.26, h * 0.72, w * 0.56, h * 0.84);
    ctx.quadraticCurveTo(w * 0.84, h * 0.74, w, h * 0.85);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getTokoAgendaBaruSignTexture(): THREE.CanvasTexture {
  return makeTex("ep47_agenda_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fffef5";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#064e3b";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#064e3b";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('TOKO "AGENDA BARU"', w / 2, 72, w - 70);
    ctx.fillStyle = "#065f46";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("NIATNYA SETAHUN, JALANNYA SEMINGGU!", w / 2, 148, w - 64);
    ctx.fillStyle = "#92400e";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("Buku Agenda • Stabilo • Semangat 1 Januari, Lupa 8 Januari", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getTokoAgendaBaruPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep47_agenda_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffef5";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#065f46";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#065f46";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("UMUR RATA-RATA RESOLUSI", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#064e3b";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("• 1 Jan: Beli agenda kulit & pulpen", 34, 118, w - 68);
    ctx.fillText("• 5 Jan: Baru nulis judul halaman 1", 34, 164, w - 68);
    ctx.fillText("• 12 Jan: Agenda jadi ganjal mouse!", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#d97706";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("YANG KERJA HARUSNYA KITA, BUKAN BUKUNYA!", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneResolusiTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep47_phone_resolusi_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#065f46";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("AUDIT RESOLUSI HARIAN", 28, 56, w - 56);

    const rows = [
      { title: "1. Beli Paket Agenda & Stabilo", sub: "Lunas Rp 185.000 (baru kepakai 3 halaman)", done: true },
      { title: "2. Lari Pagi Tiap Jam 05.30", sub: "Terakhir jalan: 4 Januari (kesiangan)", done: false },
      { title: "3. Masak Sendiri Biar Hemat", sub: "Minggu ke-2 pesan gorengan lagi", done: false },
      { title: "4. Kurangi Begadang Scroll HP", sub: "Jam 01.15 masih nonton video kucing", done: false },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.done ? "#dcfce7" : "#fee2e2";
      ctx.fill();
      ctx.fillStyle = row.done ? "#166534" : "#991b1b";
      ctx.font = "900 22px sans-serif";
      ctx.fillText((row.done ? "[SUDAH] " : "[MACET] ") + row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#0f766e";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("ATURAN REALISTIS:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("KECIL TAPI JALAN, BUKAN BESAR TAPI ANGAN!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getAtmParkirSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep48_atm_parkir_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#1e3a8a");
    sky.addColorStop(0.54, "#0284c7");
    sky.addColorStop(1, "#fde68a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.78, h * 0.32, 12, w * 0.78, h * 0.32, 210);
    sun.addColorStop(0, "rgba(253, 224, 71, 0.92)");
    sun.addColorStop(1, "rgba(253, 224, 71, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 250, 235, 0.76)";
    [
      [190, 128, 52],
      [240, 122, 42],
      [640, 114, 58],
      [698, 122, 44],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#4d7c0f";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.28, h * 0.74, w * 0.56, h * 0.86);
    ctx.quadraticCurveTo(w * 0.84, h * 0.76, w, h * 0.87);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getAtmParkirSignTexture(): THREE.CanvasTexture {
  return makeTex("ep48_atm_parkir_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 30px sans-serif";
    ctx.fillText('AREA ATM "MUNCUL TIBA-TIBA"', w / 2, 72, w - 68);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("DATANG SEPI, PULANG ADA PELUIT!", w / 2, 148, w - 64);
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("Parkir Gratis* (*Jika Mata Jukir Sedang Libur)", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getAtmParkirPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep48_atm_parkir_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#1e3a8a";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#1e3a8a";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("ATURAN JUKIR BAYANGAN", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("• Pas datang: Pos kosong melompong", 34, 118, w - 68);
    ctx.fillText("• Pas keluar: Tiba-tiba tiup peluit", 34, 164, w - 68);
    ctx.fillText("• Pas macet: Jasa nyebrangin angin!", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("PARKIR GRATIS* (*SYARAT MATA MEREM)", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneParkirLiarTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep48_phone_parkirliar_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("CATATAN RECEH PARKIR", 28, 56, w - 56);

    const rows = [
      { title: "1. Bilik ATM (40 Detik)", sub: "-Rp 2.000 (Datang sepi, pulang dicegat)", warn: true },
      { title: "2. Beli Token Listrik", sub: "-Rp 2.000 (Nongol dari balik tiang)", warn: true },
      { title: "3. Beli Es Teh (5 Menit)", sub: "-Rp 2.000 (Padahal spanduk tulis GRATIS!)", warn: true },
      { title: "4. Frekuensi Bulan Ini", sub: "74x transaksi parkir dadakan 'AMAN!'", warn: false },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("TOTAL BOCOR HALUS SEBULAN:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("Rp 148.000 MELAYANG!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getWarungQrisSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep49_warung_qris_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#0369a1");
    sky.addColorStop(0.55, "#38bdf8");
    sky.addColorStop(1, "#fef3c7");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.82, h * 0.24, 10, w * 0.82, h * 0.24, 180);
    sun.addColorStop(0, "rgba(254, 240, 138, 0.92)");
    sun.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    [
      [170, 122, 56],
      [226, 114, 46],
      [625, 108, 60],
      [682, 116, 44],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#86efac";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.26, h * 0.72, w * 0.56, h * 0.84);
    ctx.quadraticCurveTo(w * 0.84, h * 0.75, w, h * 0.86);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getWarungQrisSignTexture(): THREE.CanvasTexture {
  return makeTex("ep49_warung_qris_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdfa";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KEDAI "PINDAI DULU"', w / 2, 72, w - 68);
    ctx.fillStyle = "#b45309";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("GAYA TANPA TUNAI, SINYAL 1 BAR!", w / 2, 148, w - 64);
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("Terima Tunai & Dompet Digital (Kalau Tidak Muter)", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getWarungQrisPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep49_warung_qris_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#0f766e";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#0f766e";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("TATA TERTIB KASIR KILAT", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#134e4a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("1. Cek sinyal sebelum gaya modern", 34, 118, w - 68);
    ctx.fillText("2. Siapkan saldo (+biaya admin)", 34, 164, w - 68);
    ctx.fillText("3. Antrean 8 orang jangan diuji!", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#d97706";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("UANG TUNAI TETAP SAH & ANTI MUTER!", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneCashlessTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep49_phone_cashless_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#0f766e";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("STATUS PEMBAYARAN DIGITAL", 28, 56, w - 56);

    const rows = [
      { title: "1. Total Belanja Kasir", sub: "Rp 18.000 (Antrean belakang: 8 orang)", warn: false },
      { title: "2. Saldo Dompet Aplikasi", sub: "Rp 16.500 (Kurang Rp 1.500 lagi!)", warn: true },
      { title: "3. Biaya Admin Top Up", sub: "+Rp 2.500 (Beli receh kena tarif)", warn: true },
      { title: "4. Sinyal Internet Kasir", sub: "1 BAR • LOADING MUTER TERUS...", warn: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#dcfce7";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#166534";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#b45309";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("HASIL AKHIR DI DEPAN KASIR:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("PINJAM TUNAI KE PAIJO RP 20.000!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getBoothViralSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep50_booth_viral_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#7c2d12");
    sky.addColorStop(0.54, "#ea580c");
    sky.addColorStop(1, "#fde047");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.78, h * 0.38, 14, w * 0.78, h * 0.38, 220);
    sun.addColorStop(0, "rgba(254, 240, 138, 0.96)");
    sun.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 244, 214, 0.72)";
    [
      [185, 132, 54],
      [238, 126, 42],
      [635, 118, 56],
      [690, 126, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#3f6212";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.25, h * 0.74, w * 0.54, h * 0.85);
    ctx.quadraticCurveTo(w * 0.82, h * 0.75, w, h * 0.87);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getBoothViralSignTexture(): THREE.CanvasTexture {
  return makeTex("ep50_booth_viral_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('LAPAK "IKUT VIRAL"', w / 2, 72, w - 68);
    ctx.fillStyle = "#dc2626";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("MODAL NYUSUL, RUKO KEMBAR ENAM!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("Minuman Tren Musiman • Antre Pas Pembukaan Doang", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getBoothViralPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep50_booth_viral_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#7c2d12";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#7c2d12";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("SIKLUS BISNIS IKUT VIRAL", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#431407";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("• Bln 1: Cair 18,5 jt + spanduk heboh", 34, 118, w - 68);
    ctx.fillText("• Bln 2: 6 lapak kembar satu jalan!", 34, 164, w - 68);
    ctx.fillText("• Bln 3: Kasir ngelamun pegang HP", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("IKUT TREN BOLEH, ASAL HITUNG BEP!", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneUsahaFomoTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep50_phone_usahafomo_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("KALKULATOR LAPAK VIRAL", 28, 56, w - 56);

    const rows = [
      { title: "1. Modal Booth & Mesin Tren", sub: "Rp 18.500.000 (Tabungan cair habis!)", warn: true },
      { title: "2. Saingan Satu Ruas Jalan", sub: "6 Lapak Kembar (Menu & warna sama)", warn: true },
      { title: "3. Omzet Bulan Ke-3", sub: "Laku 6 gelas/hari (sepi antrean)", warn: true },
      { title: "4. Tren Video FOMO", sub: "Penonton sudah pindah jajan baru", warn: false },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#ffedd5";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#9a3412";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("ESTIMASI BALIK MODAL:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("LUNAS TAHUN 2049 MUNGKIN!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getAulaSeminarSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep51_aula_seminar_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#1d4ed8");
    sky.addColorStop(0.55, "#60a5fa");
    sky.addColorStop(1, "#fefce8");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.76, h * 0.28, 14, w * 0.76, h * 0.28, 200);
    sun.addColorStop(0, "rgba(254, 249, 195, 0.96)");
    sun.addColorStop(1, "rgba(254, 249, 195, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
    [
      [190, 126, 54],
      [246, 120, 42],
      [660, 110, 56],
      [718, 120, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#3f6212";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.25, h * 0.75, w * 0.54, h * 0.86);
    ctx.quadraticCurveTo(w * 0.82, h * 0.76, w, h * 0.88);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getAulaSeminarSignTexture(): THREE.CanvasTexture {
  return makeTex("ep51_aula_seminar_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#eab308";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KELAS "CUAN KILAT"', w / 2, 72, w - 68);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("MENTORNYA KAYA, PESERTA NYICIL!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("Seminar Pola Pikir • Bonus Sertifikat Kertas HVS", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getAulaSeminarPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep51_aula_seminar_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#1e3a8a";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#1e3a8a";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("KURIKULUM KAYA MENDADAK", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("• Modul 1: Bangun pagi, jangan malas", 34, 118, w - 68);
    ctx.fillText("• Modul 2: Foto pakai mobil sewaan", 34, 164, w - 68);
    ctx.fillText("• Modul 3: Beli kelas lanjutan Rp 7,5 jt", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("YANG KAYA DULUAN: PANITIANYA!", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneKelasCuanTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep51_phone_kelascuan_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("RINCIAN KELAS CUAN KILAT", 28, 56, w - 56);

    const rows = [
      { title: '1. Tiket Kelas "Rahasia"', sub: "Rp 2.900.000 (Katanya diskon dari 15 jt)", warn: true },
      { title: "2. Isi 12 Video Materi", sub: 'Slide "Ubah Pola Pikir & Jangan Nyerah"', warn: true },
      { title: "3. Pemasukan Si Mentor", sub: "1.500 peserta x Rp 2,9 jt = Rp 4,35 M!", warn: true },
      { title: "4. Mobil Mewah di Iklan", sub: "Sewa 4 jam khusus syuting promosi", warn: false },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#eff6ff";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#1e3a8a";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("HASIL PESERTA HARI KE-30:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("SALDO TIPIS, MOTIVASI TEBAL!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getBursaKerjaSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep52_bursa_kerja_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#0284c7");
    sky.addColorStop(0.54, "#7dd3fc");
    sky.addColorStop(1, "#f0fdf4");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.65, h * 0.22, 14, w * 0.65, h * 0.22, 210);
    sun.addColorStop(0, "rgba(255, 255, 255, 0.96)");
    sun.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    [
      [180, 128, 52],
      [234, 122, 42],
      [760, 118, 56],
      [818, 126, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#3f6212";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.25, h * 0.75, w * 0.54, h * 0.86);
    ctx.quadraticCurveTo(w * 0.82, h * 0.76, w, h * 0.88);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getBursaKerjaSignTexture(): THREE.CanvasTexture {
  return makeTex("ep52_bursa_kerja_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdf4";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('LOKER "SERBA BISA"', w / 2, 72, w - 68);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("SYARAT DEWA, GAJI KEKELUARGAAN!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("Dicari Satu Orang • Kerjaan Enam Divisi", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getBursaKerjaPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep52_bursa_kerja_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdf4";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#0f766e";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#0f766e";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("SYARAT LOWONGAN HARI INI", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("• Umur maks 23 th, pengalaman 5 th!", 34, 118, w - 68);
    ctx.fillText("• Desain, video, kasir & angkat galon", 34, 164, w - 68);
    ctx.fillText('• Gaji: "Kompetitif & Kekeluargaan"', 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("CARI STAF ATAU SUPERHERO?!", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneLokerSyaratTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep52_phone_lokersyarat_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#0f766e";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("INFO LOWONGAN SERBA BISA", 28, 56, w - 56);

    const rows = [
      { title: "1. Batas Usia & Pengalaman", sub: "Maks 23 tahun, wajib pengalaman 5 tahun", warn: true },
      { title: "2. Tugas Harian (1 Orang)", sub: "Admin, desain, edit video, kasir & kurir", warn: true },
      { title: "3. Jam Kerja & Lembur", sub: "Siap dipanggil Minggu (suasana keluarga)", warn: true },
      { title: "4. Kisaran Gaji Bulanan", sub: '"Kompetitif" (bawah standar, bonus doa)', warn: false },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#ecfeff";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#0f766e";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("KESIMPULAN LOWONGAN INI:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("BUTUH 1 TIM, DIBAYAR 1 ORANG!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getRestoPatunganSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep53_resto_patungan_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#881337");
    sky.addColorStop(0.55, "#f59e0b");
    sky.addColorStop(1, "#fef3c7");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.78, h * 0.36, 14, w * 0.78, h * 0.36, 220);
    sun.addColorStop(0, "rgba(254, 240, 138, 0.96)");
    sun.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 244, 214, 0.72)";
    [
      [185, 132, 54],
      [238, 126, 42],
      [635, 118, 56],
      [690, 126, 42],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#3f6212";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.25, h * 0.74, w * 0.54, h * 0.85);
    ctx.quadraticCurveTo(w * 0.82, h * 0.75, w, h * 0.87);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getRestoPatunganSignTexture(): THREE.CanvasTexture {
  return makeTex("ep53_resto_patungan_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#881337";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#881337";
    ctx.fillRect(22, 22, w - 44, 76);
    ctx.fillStyle = "#fde68a";
    ctx.textAlign = "center";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('RESTO "BAGI RATA"', w / 2, 72, w - 68);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("PESAN ES TEH, BAYAR STEAK TEMAN!", w / 2, 148, w - 64);
    ctx.fillStyle = "#1c1917";
    ctx.font = "800 18px sans-serif";
    ctx.fillText("Patungan Cepat • Yang Nggak Enakan Jadi Donatur", w / 2, 208, w - 64);
    ctx.textAlign = "left";
  });
}

export function getRestoPatunganPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep53_resto_patungan_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#881337";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#881337";
    ctx.fill();
    ctx.fillStyle = "#fde68a";
    ctx.textAlign = "center";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("ATURAN PATUNGAN MEJA RAME", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#450a0a";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("• Si hemat: nasi goreng + es teh (28 rb)", 34, 118, w - 68);
    ctx.fillText("• Si sultan: steak + 2 jus + bungkus!", 34, 164, w - 68);
    ctx.fillText('• Akhir sesi: "Bagi rata biar gampang!"', 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("DOMPET TEMAN JADI SUBSIDI SILANG!", w / 2, 275, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhoneSplitBillTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep53_phone_splitbill_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#881337";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde68a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("NOTA PATUNGAN MAKAN RAME", 28, 56, w - 56);

    const rows = [
      { title: "1. Pesanan Asli Tole", sub: "Nasi goreng + es teh = Rp 28.000", warn: false },
      { title: '2. Pesanan Teman "Sultan"', sub: "Steak + 2 minuman + bungkus = Rp 310.000", warn: true },
      { title: "3. Alasan Pas Nota Keluar", sub: '"Bagi rata aja biar nggak ribet ya!"', warn: true },
      { title: "4. Tagihan Wajib Tole", sub: "Rp 169.000 (Nombok Rp 141.000!)", warn: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#fef3c7";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#92400e";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("STATUS DOMPET HARI INI:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 27px sans-serif";
    ctx.fillText("MAKAN KECIL, BAYAR ALA SULTAN!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getAgenUlasanSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep54_agen_ulasan_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#0284c7");
    sky.addColorStop(0.55, "#38bdf8");
    sky.addColorStop(1, "#fef3c7");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.72, h * 0.24, 16, w * 0.72, h * 0.24, 220);
    sun.addColorStop(0, "rgba(255, 252, 235, 0.96)");
    sun.addColorStop(1, "rgba(255, 252, 235, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    [
      [190, 128, 52],
      [246, 120, 42],
      [810, 134, 48],
      [866, 140, 36],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

export function getAgenUlasanSignTexture(): THREE.CanvasTexture {
  return makeTex("ep54_agen_ulasan_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#1d4ed8";
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(12, 12, w - 24, 60);
    ctx.fillStyle = "#d97706";
    ctx.fillRect(12, 72, w - 24, 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("★ 4,9 • REVIEW ONLINE KILAT ★", w / 2, 50, w - 44);

    ctx.fillStyle = "#1e3a8a";
    ctx.font = "900 44px sans-serif";
    ctx.fillText('AGEN "ULASAN KILAT"', w / 2, 144, w - 40);

    drawRoundedPanel(ctx, 28, 174, w - 56, 54, 12);
    ctx.fillStyle = "#fef3c7";
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("BARANG BELUM DICOBA, BINTANG LIMA!", w / 2, 209, w - 76);
    ctx.textAlign = "left";
  });
}

export function getAgenUlasanPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep54_agen_ulasan_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffef5";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#1d4ed8";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#1d4ed8";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("KAMUS ULASAN BINTANG 5", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 23px sans-serif";
    ctx.fillText('• "Belum dibuka, kurir ramah" (★5)', 34, 118, w - 68);
    ctx.fillText('• "Kardus penyok dikit, gapapa" (★5)', 34, 164, w - 68);
    ctx.fillText('• "Warna salah, semoga awet" (★5)', 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("YANG DIPUJI KURIRNYA, BUKAN BARANGNYA!", w / 2, 274, w - 74);
    ctx.textAlign = "left";
  });
}

export function getPhoneUlasanLimaTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep54_phone_ulasanlima_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("ULASAN ★ 4,9 (11 RIBU PEMBELI)", 26, 56, w - 52);

    const rows = [
      { title: "1. Pembeli_01 (★★★★★)", sub: '"Belum dibuka & belum dicoba, bintang 5!"', warn: true },
      { title: "2. Pembeli_02 (★★★★★)", sub: '"Pengiriman kilat, abang kurirnya ramah"', warn: true },
      { title: "3. Pembeli_03 (★★★★★)", sub: '"Warna salah, kardus aman, semoga awet"', warn: false },
      { title: "4. Kipas Portabel Kamu", sub: "Baru nyala 5 menit langsung mati total!", warn: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#eff6ff";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#1d4ed8";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("FAKTA KOLOM BINTANG LIMA:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("90% PUJI KURIR — NOL YANG TES AWET!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getWarungMagerSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep55_warung_mager_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#0369a1");
    sky.addColorStop(0.54, "#60a5fa");
    sky.addColorStop(1, "#ecfeff");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.58, h * 0.2, 18, w * 0.58, h * 0.2, 230);
    sun.addColorStop(0, "rgba(255, 255, 255, 0.96)");
    sun.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
    [
      [165, 118, 56],
      [226, 114, 44],
      [755, 132, 54],
      [818, 136, 40],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

export function getWarungMagerSignTexture(): THREE.CanvasTexture {
  return makeTex("ep55_warung_mager_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdf4";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#15803d";
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = "#15803d";
    ctx.fillRect(12, 12, w - 24, 60);
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(12, 72, w - 24, 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("LAYANAN ANTAR SUPER DEKAT", w / 2, 50, w - 44);

    ctx.fillStyle = "#14532d";
    ctx.font = "900 42px sans-serif";
    ctx.fillText('WARUNG "PESAN MAGER"', w / 2, 144, w - 40);

    drawRoundedPanel(ctx, 28, 174, w - 56, 54, 12);
    ctx.fillStyle = "#ffedd5";
    ctx.fill();
    ctx.fillStyle = "#c2410c";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("JARAK 180 METER, BAYAR 2,5 KALI!", w / 2, 209, w - 76);
    ctx.textAlign = "left";
  });
}

export function getWarungMagerPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep55_warung_mager_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffaf0";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#15803d";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("TARIF MAGER ANTAR DEKAT", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("• Harga Ayam Geprek Warung: Rp 18.000", 34, 118, w - 68);
    ctx.fillText("• Harga Aplikasi + Ongkir: Rp 37.500", 34, 164, w - 68);
    ctx.fillText("• Layanan + Bungkus + Gerimis: +Rp 10 rb", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("TOTAL RP 47.500 — JARAK 180 METER!", w / 2, 274, w - 76);
    ctx.textAlign = "left";
  });
}

export function getPhonePesanMagerTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep55_phone_pesanmager_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#15803d";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("RINCIAN PESAN ANTAR MAKAN", 28, 56, w - 56);

    const rows = [
      { title: "1. Geprek + Es Teh (Aplikasi)", sub: "Rp 26.000 (Harga langsung warung 18 rb)", warn: true },
      { title: "2. Ongkos Kirim (180 Meter)", sub: "Rp 11.500 (Cuma 3 menit jalan kaki)", warn: false },
      { title: "3. Layanan & Bungkus", sub: "Rp 6.000 (Biaya platform & kemasan)", warn: false },
      { title: "4. Biaya Hujan Gerimis", sub: "Rp 4.000 (Gerimis tipis bikin tarif naik)", warn: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#f0fdf4";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#15803d";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("TOTAL BAYAR: RP 47.500 (SELISIH 29,5 RB)", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("YANG MAHAL: PAJAK MALAS JALANNYA!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getLoketKonserSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep56_loket_konser_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#2e1065");
    sky.addColorStop(0.45, "#7e22ce");
    sky.addColorStop(0.78, "#db2777");
    sky.addColorStop(1, "#fb923c");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.45, h * 0.72, 20, w * 0.45, h * 0.72, 290);
    glow.addColorStop(0, "rgba(253, 224, 71, 0.72)");
    glow.addColorStop(1, "rgba(253, 224, 71, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(254, 240, 138, 0.75)";
    [
      [140, 82, 3],
      [285, 64, 2.5],
      [490, 96, 3],
      [710, 74, 2.5],
      [880, 108, 3],
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

export function getLoketKonserSignTexture(): THREE.CanvasTexture {
  return makeTex("ep56_loket_konser_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fdf4ff";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#581c87";
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = "#581c87";
    ctx.fillRect(12, 12, w - 24, 60);
    ctx.fillStyle = "#be185d";
    ctx.fillRect(12, 72, w - 24, 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("PANGGUNG AKBAR • ZONA KAMERA", w / 2, 50, w - 44);

    ctx.fillStyle = "#4c1d95";
    ctx.font = "900 44px sans-serif";
    ctx.fillText('LOKET "REKAM TERUS"', w / 2, 144, w - 40);

    drawRoundedPanel(ctx, 28, 174, w - 56, 54, 12);
    ctx.fillStyle = "#fce7f3";
    ctx.fill();
    ctx.fillStyle = "#be185d";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("TIKET 1,8 JUTA, NONTON LEWAT HAPE!", w / 2, 209, w - 76);
    ctx.textAlign = "left";
  });
}

export function getLoketKonserPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep56_loket_konser_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#faf5ff";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#581c87";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#581c87";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("ATURAN KONSER ZAMAN NOW", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("• Harga Tiket Berdiri 4 Jam: Rp 1.800.000", 34, 118, w - 68);
    ctx.fillText("• Tugas Utama: Angkat Hape Rekam 2 Jam", 34, 164, w - 68);
    ctx.fillText("• Hasil: 48 Video Goyang & Suara Fals", 34, 210, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("BAYAR MAHAL JADI KAMERAMEN GRATISAN!", w / 2, 274, w - 74);
    ctx.textAlign = "left";
  });
}

export function getPhoneKonserHpTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep56_phone_konserhp_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#581c87";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("REKAP GALERI KONSER TADI", 28, 56, w - 56);

    const rows = [
      { title: "1. Tiket + Antre Panggung", sub: "Rp 1.800.000 (Berdiri pegal 4 jam)", warn: false },
      { title: "2. Rekaman Layar Hape", sub: "48 Video (Durasi hampir 2 jam penuh!)", warn: true },
      { title: "3. Isi Video & Suara", sub: "Goyang, ketutup kepala, teriakan fals", warn: true },
      { title: "4. Memori & Ditonton Ulang", sub: "Memori HP penuh — Ditonton 0 kali besok!", warn: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#f3e8ff";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#581c87";
      ctx.font = "900 23px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 21px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("STATUS PENONTON KONSER TADI:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("BAYAR 1,8 JT JADI KAMERAMEN GRATISAN!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getTokoEmasSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep57_toko_emas_sky", 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#38bdf8");
    sky.addColorStop(0.42, "#bae6fd");
    sky.addColorStop(0.76, "#fef9c3");
    sky.addColorStop(1, "#fde68a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.72, h * 0.34, 24, w * 0.72, h * 0.34, 280);
    glow.addColorStop(0, "rgba(255, 251, 235, 0.85)");
    glow.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    [
      [180, 128, 96, 22],
      [230, 118, 62, 18],
      [510, 96, 110, 20],
      [810, 152, 88, 18],
    ].forEach(([cx, cy, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

export function getTokoEmasSignTexture(): THREE.CanvasTexture {
  return makeTex("ep57_toko_emas_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#065f46";
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = "#065f46";
    ctx.fillRect(12, 12, w - 24, 60);
    ctx.fillStyle = "#d97706";
    ctx.fillRect(12, 72, w - 24, 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#facc15";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("TOKO LOGAM MULIA • ANTRE SUBUH", w / 2, 50, w - 44);

    ctx.fillStyle = "#064e3b";
    ctx.font = "900 44px sans-serif";
    ctx.fillText('TOKO "BELI PUCUK"', w / 2, 144, w - 40);

    drawRoundedPanel(ctx, 24, 174, w - 48, 54, 12);
    ctx.fillStyle = "#fef3c7";
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("HARGA MURAH DILEWATI, MAHAL DIANTRE!", w / 2, 209, w - 66);
    ctx.textAlign = "left";
  });
}

export function getTokoEmasPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep57_toko_emas_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#065f46";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#065f46";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("ATURAN INVESTOR FOMO EMAS", w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 22px sans-serif";
    ctx.fillText('• Harga Turun: "Tunggu Turun Lagi Deh"', 32, 118, w - 64);
    ctx.fillText("• Harga Rekor: Antre dari Subuh 3 Jam!", 32, 164, w - 64);
    ctx.fillText("• Butuh Uang Besok: Kaget Harga Jual Kembali!", 32, 210, w - 64);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("NIAT INVESTASI, MALAH RUGI SELISIH!", w / 2, 274, w - 74);
    ctx.textAlign = "left";
  });
}

export function getPhoneFomoEmasTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep57_phone_fomoemas_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#065f46";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#facc15";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("CATATAN BELI EMAS HARI INI", 28, 56, w - 56);

    const rows = [
      { title: "1. Beli 1 Gram (Pas Rekor)", sub: "Rp 3.100.000 (Antre 3 jam dari subuh)", warn: false },
      { title: "2. Sumber Dana Belanja", sub: "Uang kos & jatah makan bulan ini!", warn: true },
      { title: "3. Harga Jual Kembali Hari Ini", sub: "Rp 2.820.000 (Selisih minus Rp 280 rb!)", warn: true },
      { title: "4. Rencana Tahan Emas", sub: "Cuma kuat 2 minggu, langsung kepepet!", warn: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.warn ? "#fee2e2" : "#ecfdf5";
      ctx.fill();
      ctx.fillStyle = row.warn ? "#991b1b" : "#065f46";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 23px sans-serif";
    ctx.fillText("STATUS INVESTOR FOMO EMAS:", 48, 666, w - 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("BELI DI PUCUK, JUAL PAS KEPEPET!", 48, 728, w - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

// ============================================================================
// Episode 58 — Wisata "Slow Living" Desa vs Kota (Midday 11:45, 3 Locations)
// ============================================================================

export function getDesaMiddaySkyTexture(): THREE.CanvasTexture {
  return makeTex("ep58_desa_midday_sky", 1024, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#1d8fe1");
    grad.addColorStop(0.32, "#5ec4f8");
    grad.addColorStop(0.56, "#bae6fd");
    grad.addColorStop(0.72, "#fef9c3");
    grad.addColorStop(1.0, "#d9f99d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Warm crisp midday sun high upper-right
    const sunGrad = ctx.createRadialGradient(w * 0.72, h * 0.22, 8, w * 0.72, h * 0.22, 150);
    sunGrad.addColorStop(0, "rgba(255, 255, 240, 1)");
    sunGrad.addColorStop(0.22, "rgba(254, 240, 138, 0.85)");
    sunGrad.addColorStop(1, "rgba(254, 249, 195, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Fluffy Pixar cumulus clouds
    const drawCloud = (cx: number, cy: number, s: number) => {
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      [
        [0, 0, 44 * s],
        [-38 * s, 8 * s, 32 * s],
        [40 * s, 10 * s, 34 * s],
        [-18 * s, -18 * s, 28 * s],
        [18 * s, -16 * s, 30 * s],
      ].forEach(([dx, dy, r]) => {
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "rgba(186,230,253,0.45)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 20 * s, 68 * s, 14 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(w * 0.16, h * 0.28, 1.0);
    drawCloud(w * 0.44, h * 0.22, 1.15);
    drawCloud(w * 0.84, h * 0.34, 0.92);
    drawCloud(w * 0.62, h * 0.38, 0.68);

    // Soft distant tropical mountain silhouettes along horizon
    ctx.fillStyle = "rgba(92, 158, 132, 0.55)";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.66);
    ctx.quadraticCurveTo(w * 0.15, h * 0.46, w * 0.30, h * 0.62);
    ctx.quadraticCurveTo(w * 0.48, h * 0.44, w * 0.66, h * 0.60);
    ctx.quadraticCurveTo(w * 0.84, h * 0.42, w, h * 0.60);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(74, 138, 92, 0.65)";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72);
    ctx.quadraticCurveTo(w * 0.22, h * 0.58, w * 0.44, h * 0.68);
    ctx.quadraticCurveTo(w * 0.70, h * 0.56, w, h * 0.68);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
  });
}

export function getSuvPlateTexture(): THREE.CanvasTexture {
  return makeTex("ep58_suv_plate", 256, 96, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.textAlign = "center";
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("B 510W LV", w / 2, 56, w - 22);
    ctx.font = "800 18px sans-serif";
    ctx.fillStyle = "#334155";
    ctx.fillText("12 • 29", w / 2, 82);
    ctx.textAlign = "left";
  });
}

export function getSuvDoorDecalTexture(): THREE.CanvasTexture {
  return makeTex("ep58_suv_decal", 256, 128, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    drawRoundedPanel(ctx, 10, 12, w - 20, h - 24, 18);
    ctx.fillStyle = "#14532d";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#facc15";
    ctx.stroke();

    // Stylized leaf emblem
    ctx.fillStyle = "#4ade80";
    ctx.beginPath();
    ctx.ellipse(38, 64, 16, 26, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(30, 82);
    ctx.lineTo(44, 46);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("WISATA", 148, 52, 164);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("SLOW LIVING", 148, 86, 174);
    ctx.textAlign = "left";
  });
}

export function getDesaWelcomeSignTexture(): THREE.CanvasTexture {
  return makeTex("ep58_desa_welcome_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#14532d";
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = "#14532d";
    ctx.fillRect(12, 12, w - 24, 60);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(12, 72, w - 24, 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("DESA HIJAU • SAUNG SAWAH", w / 2, 50, w - 44);

    ctx.fillStyle = "#14532d";
    ctx.font = "900 40px sans-serif";
    ctx.fillText('SAUNG "SLOW LIVING"', w / 2, 144, w - 40);

    drawRoundedPanel(ctx, 24, 174, w - 48, 54, 12);
    ctx.fillStyle = "#fef3c7";
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("KOTA BAYAR 2,5 JT, WARGA GRATIS!", w / 2, 209, w - 66);
    ctx.textAlign = "left";
  });
}

export function getKolamMancingSignTexture(): THREE.CanvasTexture {
  return makeTex("ep58_kolam_mancing_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f0fdfa";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#0f766e";
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = "#0f766e";
    ctx.fillRect(12, 12, w - 24, 60);
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(12, 72, w - 24, 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("TEPI KALI • SPOT MANCING", w / 2, 50, w - 44);

    ctx.fillStyle = "#134e4a";
    ctx.font = "900 42px sans-serif";
    ctx.fillText('KOLAM "SANTAI DESA"', w / 2, 144, w - 40);

    drawRoundedPanel(ctx, 24, 174, w - 48, 54, 12);
    ctx.fillStyle = "#ccfbf1";
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("WARGA LOKAL: GRATIS! • SEWA KOTA: 250 RB", w / 2, 209, w - 62);
    ctx.textAlign = "left";
  });
}

export function getSlowLivingPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep58_slowliving_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#14532d";
    ctx.strokeRect(8, 8, w - 16, h - 16);

    drawRoundedPanel(ctx, 22, 20, w - 44, 58, 12);
    ctx.fillStyle = "#14532d";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "center";
    ctx.font = "900 24px sans-serif";
    ctx.fillText('TARIF "SLOW LIVING" KOTA', w / 2, 58, w - 68);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("• Vila Sawah Estetik: Rp 1.800.000", 30, 118, w - 60);
    ctx.fillText("• Sewa Joran + Umpan: Rp 250.000", 30, 164, w - 60);
    ctx.fillText("• Nasi Liwet Saung: Rp 450.000", 30, 210, w - 60);

    drawRoundedPanel(ctx, 26, 236, w - 52, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("WARGA KAMPUNG TIAP HARI: GRATIS!", w / 2, 274, w - 74);
    ctx.textAlign = "left";
  });
}

export function getPhoneSlowLivingTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep58_phone_slowliving_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 25px sans-serif";
    ctx.fillText('NOTA "WISATA SLOW LIVING"', 28, 56, w - 56);

    const rows = [
      { title: "1. Vila Sawah Estetik (1 Malam)", sub: "Rp 1.800.000 (Macet 4 jam dari kota)", warn: false, free: false },
      { title: "2. Sewa Joran + Umpan Kali", sub: "Rp 250.000 (Padahal kali pinggir jalan)", warn: true, free: false },
      { title: "3. Nasi Liwet Saung Bambu", sub: "Rp 450.000 (Porsi tipis, foto estetik)", warn: true, free: false },
      { title: "4. Warga Kampung Tiap Hari", sub: "Rp 0 — Gratis + Ember Penuh Ikan!", warn: false, free: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#ecfdf5";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#065f46";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("TOTAL KOTA: Rp 2.500.000 / HARI", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("NYICIP SANTAI DI HALAMAN SENDIRI!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

export function getSawahTerraceTexture(): THREE.CanvasTexture {
  const tex = makeTex("ep58_sawah_terrace", 512, 512, (ctx, w, h) => {
    // Deep moist emerald-olive paddy base (zero cyan/blue, zero harsh bright stripes)
    const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0, "#355d20");
    baseGrad.addColorStop(0.5, "#3f6e25");
    baseGrad.addColorStop(1, "#355d20");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Organic mottled foliage depth underneath rice stalks
    for (let i = 0; i < 620; i++) {
      const px = (i * 73) % w;
      const py = (i * 137) % h;
      const rw = 14 + (i % 18);
      const rh = 10 + (i % 14);
      ctx.fillStyle = i % 3 === 0 ? "rgba(42, 74, 22, 0.34)" : "rgba(77, 134, 38, 0.24)";
      ctx.fillRect(px, py, rw, rh);
    }

    // Soft dense swaying rice-stalk blades covering the entire terrace
    const bladePalette = ["#3d7e24", "#4d912a", "#5ca330", "#468927"];
    const rows = 18;
    for (let r = 0; r < rows; r++) {
      const rowY = (r + 0.5) * (h / rows);
      ctx.fillStyle = r % 2 === 0 ? "rgba(62, 118, 32, 0.26)" : "rgba(78, 140, 38, 0.22)";
      ctx.fillRect(0, rowY - 11, w, 22);

      for (let x = 0; x < w; x += 5) {
        const seed = (r * 97 + x * 13) % 101;
        const lean = ((seed % 11) - 5) * 1.25;
        const bh = 18 + (seed % 14);
        const col = bladePalette[(r + x) % bladePalette.length];

        ctx.strokeStyle = col;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x, rowY + 9);
        ctx.quadraticCurveTo(x + lean * 0.55, rowY - bh * 0.45, x + lean, rowY - bh);
        ctx.stroke();

        // Subtle sunlit leaf highlight
        if (seed % 4 === 0) {
          ctx.strokeStyle = "#86c43a";
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(x + lean * 0.6, rowY - bh * 0.6);
          ctx.lineTo(x + lean, rowY - bh);
          ctx.stroke();
        }
      }
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 2);
  return tex;
}

/* ==================== EPISODE 59: GOLDEN AFTERNOON MATCHA KALCER VS TEH POCI ==================== */

export function getGoldenAfternoonSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep59_golden_afternoon_sky", 1024, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#38bdf8");
    grad.addColorStop(0.32, "#7dd3fc");
    grad.addColorStop(0.58, "#fde68a");
    grad.addColorStop(0.8, "#fdba74");
    grad.addColorStop(1.0, "#f59e0b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Warm glowing 16:15 golden sun disc
    const sunGrad = ctx.createRadialGradient(w * 0.72, h * 0.44, 10, w * 0.72, h * 0.44, 165);
    sunGrad.addColorStop(0, "rgba(255, 251, 235, 0.96)");
    sunGrad.addColorStop(0.28, "rgba(254, 240, 138, 0.58)");
    sunGrad.addColorStop(1, "rgba(253, 186, 116, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Soft sunlit afternoon clouds
    const drawCloud = (cx: number, cy: number, s: number) => {
      ctx.fillStyle = "rgba(255, 247, 237, 0.72)";
      [
        [-38, 4, 24],
        [-10, -10, 32],
        [22, -4, 26],
        [44, 6, 18],
      ].forEach(([dx, dy, r]) => {
        ctx.beginPath();
        ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    drawCloud(190, 128, 1.1);
    drawCloud(480, 96, 0.92);
    drawCloud(835, 148, 1.05);
    drawCloud(310, 188, 0.76);
  });
}

export function getScooterPlateTexture(): THREE.CanvasTexture {
  return makeTex("ep59_scooter_plate", 256, 128, (ctx, w, h) => {
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 44px sans-serif";
    ctx.fillText("B 470H MC", w / 2, 68, w - 26);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 22px sans-serif";
    ctx.fillText("08 • 29", w / 2, 104);
    ctx.textAlign = "left";
  });
}

export function getKedaiMatchaSignTexture(): THREE.CanvasTexture {
  return makeTex("ep59_kedai_matcha_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 78);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('KEDAI "HIJAU KALCER"', w / 2, 52, w - 34);

    ctx.fillStyle = "#14532d";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("DAUN TEH 98 RIBU,", w / 2, 128, w - 36);
    ctx.fillStyle = "#991b1b";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("ES BATU 70%!", w / 2, 168, w - 36);

    ctx.fillStyle = "#d97706";
    ctx.fillRect(18, 194, w - 36, 42);
    ctx.fillStyle = "#fffbeb";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("CEREMONIAL GRADE • WAJIB FOTO DULU!", w / 2, 222, w - 52);
    ctx.textAlign = "left";
  });
}

export function getGerobakTehPociSignTexture(): THREE.CanvasTexture {
  return makeTex("ep59_gerobak_tehpoci_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#451a03";
    ctx.fillRect(0, 0, w, 78);
    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde68a";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('GEROBAK "TEH POCI ASLI"', w / 2, 52, w - 30);

    ctx.fillStyle = "#7c2d12";
    ctx.font = "900 40px sans-serif";
    ctx.fillText("Rp 3.000", w / 2, 134, w - 36);
    ctx.fillStyle = "#451a03";
    ctx.font = "800 27px sans-serif";
    ctx.fillText("ANGET & WANGI!", w / 2, 172, w - 36);

    ctx.fillStyle = "#b45309";
    ctx.fillRect(18, 194, w - 36, 42);
    ctx.fillStyle = "#fefce8";
    ctx.font = "800 19px sans-serif";
    ctx.fillText("REFILL CERITA GRATIS • GULA BATU ASLI", w / 2, 222, w - 50);
    ctx.textAlign = "left";
  });
}

export function getAlunAlunSignTexture(): THREE.CanvasTexture {
  return makeTex("ep59_alun_alun_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#166534";
    ctx.fillRect(0, 0, w, 76);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 76, w, 10);
    ctx.strokeStyle = "#166534";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef9c3";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("KAMPUNG ASRI • SORE SANTAI", w / 2, 50, w - 32);

    ctx.fillStyle = "#14532d";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("TEH POCI 3 RIBU,", w / 2, 138, w - 36);
    ctx.fillStyle = "#b45309";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("HATI ADEM!", w / 2, 178, w - 36);

    ctx.fillStyle = "#334155";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("DAUN TEH SAMA, TANPA PAJAK GENGSI!", w / 2, 222, w - 42);
    ctx.textAlign = "left";
  });
}

export function getMatchaPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep59_matcha_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 66);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 28px sans-serif";
    ctx.fillText('TARIF "TEH HIJAU" KOTA', w / 2, 44, w - 32);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1f2937";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("• Matcha Ceremonial (Es 70%): Rp 68.000", 26, 118, w - 52);
    ctx.fillText("• Ganti Susu Oat Estetik: Rp 18.000", 26, 162, w - 52);
    ctx.fillText("• Krim Atas + Gelas Foto: Rp 12.000", 26, 206, w - 52);

    drawRoundedPanel(ctx, 22, 236, w - 44, 58, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("TEH POCI KAMPUNG: Rp 3.000 ANGET!", w / 2, 273, w - 66);
    ctx.textAlign = "left";
  });
}

export function getPhoneMatchaTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex("ep59_phone_matcha_" + (screenOn ? "on" : "off"), 512, 896, (ctx, w, h) => {
    ctx.fillStyle = screenOn ? "#f8fafc" : "#0f172a";
    ctx.fillRect(0, 0, w, h);
    if (!screenOn) return;

    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 27px sans-serif";
    ctx.fillText('NOTA "MATCHA KALCER"', 28, 56, w - 56);

    const rows = [
      { title: "1. Matcha Ceremonial (Es 70%)", sub: "Rp 68.000 (3 sedot tinggal es batu)", warn: false, free: false },
      { title: "2. Ganti Susu Oat Estetik", sub: "Rp 18.000 (Biar nggak kerasa pahit)", warn: true, free: false },
      { title: "3. Krim Atas + Gelas Foto", sub: "Rp 12.000 (Wajib foto sebelum aduk)", warn: true, free: false },
      { title: "4. Teh Poci Kampung Hangat", sub: "Rp 3.000 (Daun teh asli, wangi!)", warn: false, free: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#ecfdf5";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#065f46";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("TOTAL 1 GELAS: Rp 98.000", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("DAUN TEH SAMA, BEDA BAHASA & GENGSI!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

// =========================================================================
// EP 60 — Pejuang Komuter "Tua di Jalan" vs Sepeda Kampung (Twilight 17:50)
// =========================================================================

/** Warm amber-peach-rose-to-indigo Indonesian twilight sky dome (17:50), smooth 2048x1024 with soft clouds & subtle stars. */
export function getTwilightKomuterSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep60_twilight_sky_v2", 2048, 1024, (ctx, w, h) => {
    // Equirectangular horizon sits at y=512 (0.50); camera vertical sky spans ~y=344..512 (0.34..0.50)
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#0f172a");
    grad.addColorStop(0.28, "#1e1b4b");
    grad.addColorStop(0.37, "#3730a3");
    grad.addColorStop(0.425, "#6d28d9");
    grad.addColorStop(0.465, "#c2410c");
    grad.addColorStop(0.50, "#fb923c");
    grad.addColorStop(0.54, "#fdba74");
    grad.addColorStop(0.60, "#fde68a");
    grad.addColorStop(1.0, "#fef3c7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Delicate 1.5–2.2px distant dusk stars across upper twilight band (zero blocky halos)
    ctx.fillStyle = "rgba(255, 251, 235, 0.72)";
    const stars = [
      [180, 356, 1.8], [340, 384, 1.4], [520, 348, 1.9], [710, 376, 1.5], [900, 354, 1.8],
      [1120, 386, 1.4], [1280, 360, 1.7], [1390, 392, 1.4], [1465, 362, 1.9], [1518, 404, 1.3],
      [1580, 348, 2.0], [1645, 382, 1.5], [1710, 364, 1.7], [1810, 394, 1.4], [1930, 352, 1.8],
      [1428, 412, 1.2], [1546, 408, 1.3], [1692, 410, 1.2], [1495, 342, 1.6], [1612, 340, 1.5],
    ];
    stars.forEach(([sx, sy, sr]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });

    // Silky backlit warm magrib sunset clouds along horizon (y = 436..494)
    const cloudLayers: Array<[number, number, number, number, string]> = [
      [260, 466, 240, 26, "rgba(254, 215, 170, 0.30)"],
      [620, 452, 200, 22, "rgba(253, 186, 116, 0.28)"],
      [1040, 472, 260, 28, "rgba(254, 215, 170, 0.32)"],
      [1390, 456, 190, 20, "rgba(254, 215, 170, 0.30)"],
      [1580, 476, 220, 24, "rgba(253, 186, 116, 0.30)"],
      [1820, 454, 195, 22, "rgba(254, 215, 170, 0.28)"],
      [1490, 488, 155, 16, "rgba(254, 243, 199, 0.28)"],
    ];
    cloudLayers.forEach(([cx, cy, rx, ry, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/** Indonesian commuter angkot license plate ("B 741N KJ"). */
export function getAngkotPlateTexture(): THREE.CanvasTexture {
  return makeTex("ep60_angkot_plate", 256, 96, (ctx, w, h) => {
    ctx.fillStyle = "#facc15";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = "#111827";
    ctx.textAlign = "center";
    ctx.font = "900 42px sans-serif";
    ctx.fillText("B 741N KJ", w / 2, 54);
    ctx.font = "800 20px sans-serif";
    ctx.fillText("09 • 29", w / 2, 81);
  });
}

/** Loc 1 cantilever signboard: HALTE "TUA DI JALAN". */
export function getHalteKomuterSignTexture(): THREE.CanvasTexture {
  return makeTex("ep60_halte_komuter_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(0, 0, w, 74);
    ctx.strokeStyle = "#0c4a6e";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('POS "TUA DI JALAN"', w / 2, 48);

    ctx.fillStyle = "#0c4a6e";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("BERANGKAT 05.30,", w / 2, 126);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("PULANG 20.30!", w / 2, 166);

    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(22, 188, w - 44, 46);
    ctx.fillStyle = "#1e293b";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("4 JAM DI JALAN • 44 HARI/TAHUN", w / 2, 218);
  });
}

/** Loc 2 cantilever signboard: JALUR "SEPEDA KAMPUNG". */
export function getJalurSepedaSignTexture(): THREE.CanvasTexture {
  return makeTex("ep60_jalur_sepeda_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#166534";
    ctx.fillRect(0, 0, w, 74);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 30px sans-serif";
    ctx.fillText('JALUR "SEPEDA KAMPUNG"', w / 2, 48);

    ctx.fillStyle = "#14532d";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("7 MENIT SAMPAI RUMAH!", w / 2, 134);
    ctx.fillStyle = "#92400e";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("TANPA MACET • TANPA KLAKSON", w / 2, 168);

    ctx.fillStyle = "#d97706";
    ctx.fillRect(22, 188, w - 44, 46);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("NOL MACET • JAM 5 UDAH NGOPI SANTAI", w / 2, 218);
  });
}

/** Loc 3 overhead gazebo signboard: RUMAH KAMPUNG • JAM 5 SANTAI. */
export function getTerasSenjaSignTexture(): THREE.CanvasTexture {
  return makeTex("ep60_teras_senja_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#312e81";
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 68, w, 12);
    ctx.strokeStyle = "#1e1b4b";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("RUMAH KAMPUNG • JAM 5 SANTAI", w / 2, 44);
    ctx.fillStyle = "#1e1b4b";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("KARIER BUKAN", w / 2, 126);
    ctx.fillStyle = "#c2410c";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("LOMBA MACET!", w / 2, 168);
    ctx.fillStyle = "#334155";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("DOMPET UTUH • PULANG SEBELUM MAGRIB", w / 2, 218);
  });
}

/** Loc 3 freestanding tariff poster: HITUNGAN "TUA DI JALAN". */
export function getKomuterPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep60_komuter_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#0c4a6e";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 28px sans-serif";
    ctx.fillText('HITUNGAN "TUA DI JALAN"', w / 2, 44);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("• 4 Jam/Hari = 44 Hari/Tahun di Macet", 28, 118);
    ctx.fillText("• Kereta + Ojek + Parkir: Rp 1,35 Jt", 28, 162);
    ctx.fillText("• Kopi Tahan Ngantuk: Rp 650 Ribu", 28, 206);

    drawRoundedPanel(ctx, 24, 232, w - 48, 60, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("DI KAMPUNG: 7 MENIT SEPEDA, Rp 0!", w / 2, 270);
  });
}

/** Macro phone UI ("komuter"): REKAP "TUA DI JALAN" (numbers synced 1:1 with Ep 60 dialogue). */
export function getPhoneKomuterTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep60_phone_komuter_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#0f172a");
      grad.addColorStop(1, "#1e1b4b");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("17:50", w / 2, 160);
      return;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 27px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText('REKAP "TUA DI JALAN"', 28, 56, w - 56);

    const rows = [
      { title: "1. Berangkat 05.30 - Pulang 20.30", sub: "4 jam/hari (88 jam/bulan di jalan)", warn: false, free: false },
      { title: "2. Kereta + Ojek + Parkir Stasiun", sub: "Rp 1.350.000 / bulan", warn: true, free: false },
      { title: "3. Kopi & Jajan Tahan Ngantuk", sub: "Rp 650.000 / bulan (Total Rp 2 Juta!)", warn: true, free: false },
      { title: "4. Di Kampung: Sepeda 7 Menit", sub: "Rp 0 ongkos, jam 5 sore udah santai!", warn: false, free: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("44 HARI/TAHUN HABIS DI MACET!", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("GAJI NAIK, UMURNYA TUA DI JALAN!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Loc 1 shelter route map strip ("PETA RUTE KOMUTER") — environmental comedy Easter egg. */
export function getHalteRouteMapTexture(): THREE.CanvasTexture {
  return makeTex("ep60_halte_route_map", 512, 192, (ctx, w, h) => {
    ctx.fillStyle = "#fef9c3";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(0, 0, w, 44);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("PETA RUTE KOMUTER HARIAN", w / 2, 29, w - 32);

    // Transit line
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(56, 104);
    ctx.lineTo(w - 56, 104);
    ctx.stroke();

    const stops = [
      { x: 56, label: "RUMAH", sub: "05.30" },
      { x: 184, label: "STASIUN", sub: "DESAK" },
      { x: 326, label: "MACET", sub: "2 JAM" },
      { x: 456, label: "KANTOR", sub: "LELAH" },
    ];
    stops.forEach((s, i) => {
      ctx.fillStyle = i === 2 ? "#dc2626" : "#0369a1";
      ctx.beginPath();
      ctx.arc(s.x, 104, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(s.x, 104, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "900 17px sans-serif";
      ctx.fillText(s.label, s.x, 144);
      ctx.fillStyle = i === 2 ? "#b91c1c" : "#475569";
      ctx.font = "800 15px sans-serif";
      ctx.fillText(s.sub, s.x, 166);
    });
  });
}

// =========================================================================
// EP 61 — 6 Rapat Sehari vs Rembug Kampung 10 Menit (GoldenEvening 17:10)
// =========================================================================

/** Smooth 2048x1024 GoldenEvening (17:10) honey-apricot-to-rose-to-cerulean dusk sky dome (calibrated to camera pitch band). */
export function getGoldenEveningRapatSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep61_golden_evening_sky", 2048, 1024, (ctx, w, h) => {
    // Equirectangular horizon sits at y=512 (0.50); camera vertical sky spans ~y=344..512 (0.34..0.50)
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#1e3a8a");
    grad.addColorStop(0.32, "#3b82f6");
    grad.addColorStop(0.38, "#818cf8");
    grad.addColorStop(0.43, "#f472b6");
    grad.addColorStop(0.47, "#fb923c");
    grad.addColorStop(0.50, "#fbbf24");
    grad.addColorStop(0.56, "#fde68a");
    grad.addColorStop(1.0, "#fef9c3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Silky feathered backlit dusk clouds along y=428..495 (zero crisp oval cutouts)
    const clouds: Array<[number, number, number, number, string]> = [
      [220, 456, 320, 34, "rgba(255, 247, 237, 0.34)"],
      [600, 444, 280, 30, "rgba(254, 215, 170, 0.30)"],
      [980, 466, 340, 36, "rgba(255, 237, 213, 0.32)"],
      [1360, 448, 290, 32, "rgba(254, 243, 199, 0.34)"],
      [1580, 468, 310, 34, "rgba(255, 237, 213, 0.30)"],
      [1820, 452, 270, 28, "rgba(254, 215, 170, 0.28)"],
      [1480, 486, 240, 26, "rgba(254, 249, 195, 0.32)"],
    ];
    clouds.forEach(([cx, cy, rx, ry, col]) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(rx, ry);
      const rg = ctx.createRadialGradient(0, 0, 0.08, 0, 0, 1.0);
      rg.addColorStop(0.0, col);
      rg.addColorStop(0.55, col.replace(/[\d.]+\)$/, "0.14)"));
      rg.addColorStop(1.0, col.replace(/[\d.]+\)$/, "0.0)"));
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  });
}

/** Indonesian white-on-black executive sedan license plate ("B 124P AT"). */
export function getSedanPlateTexture(): THREE.CanvasTexture {
  return makeTex("ep61_sedan_plate", 256, 96, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "center";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("B 124P AT", w / 2, 54, w - 24);
    ctx.font = "800 18px sans-serif";
    ctx.fillText("08 • 29", w / 2, 79, w - 24);
  });
}

/** Indonesian rural pickup license plate ("D 9070 GR"). */
export function getPickupPlateTexture(): THREE.CanvasTexture {
  return makeTex("ep61_pickup_plate", 256, 96, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "center";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("D 9070 GR", w / 2, 54, w - 24);
    ctx.font = "800 18px sans-serif";
    ctx.fillText("06 • 29", w / 2, 79, w - 24);
  });
}

/** Loc 1 cantilever signboard: GEDUNG "RAPAT TERUS". */
export function getKantorRapatSignTexture(): THREE.CanvasTexture {
  return makeTex("ep61_kantor_rapat_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 74);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 33px sans-serif";
    ctx.fillText('GEDUNG "RAPAT TERUS"', w / 2, 49, w - 40);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("6 RAPAT SEHARI, KERJA NYUSUL!", w / 2, 134, w - 44);

    drawRoundedPanel(ctx, 28, 174, w - 56, 52, 10);
    ctx.fillStyle = "#0284c7";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("VISI SELARAS • HASILNYA RAPAT LAGI", w / 2, 207, w - 76);
  });
}

/** Loc 1 interior lobby whiteboard Easter egg: AGENDA RAPAT HARI INI. */
export function getWhiteboardRapatTexture(): THREE.CanvasTexture {
  return makeTex("ep61_whiteboard_rapat", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(0, 0, w, 58);
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("AGENDA RAPAT HARI INI", w / 2, 39, w - 36);

    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("1. 09.00: Rapat Siapkan Rapat", 26, 106, w - 52);
    ctx.fillStyle = "#b91c1c";
    ctx.fillText("2. 11.00: Pilih Warna Slide", 26, 156, w - 52);
    ctx.fillStyle = "#1d4ed8";
    ctx.fillText("3. 14.00: Bikin Jadwal Rapat Besok", 26, 206, w - 52);
  });
}

/** Loc 2 cantilever signboard: BALAI "REMBUG KILAT". */
export function getBalaiRembugSignTexture(): THREE.CanvasTexture {
  return makeTex("ep61_balai_rembug_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#166534";
    ctx.fillRect(0, 0, w, 74);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 32px sans-serif";
    ctx.fillText('BALAI "REMBUG KILAT"', w / 2, 49, w - 40);

    ctx.fillStyle = "#14532d";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("10 MENIT REMBUG, LANGSUNG KERJA!", w / 2, 134, w - 40);

    drawRoundedPanel(ctx, 28, 174, w - 56, 52, 10);
    ctx.fillStyle = "#d97706";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("TANPA SLIDE • BERES SEBELUM SORE", w / 2, 207, w - 76);
  });
}

/** Loc 3 overhead pendopo signboard: PENDOPO DESA • KERJA NYATA. */
export function getPendopoDesaSignTexture(): THREE.CanvasTexture {
  return makeTex("ep61_pendopo_desa_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(0, 0, w, 72);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 72, w, 10);
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("PENDOPO DESA • KERJA NYATA", w / 2, 47, w - 36);

    ctx.fillStyle = "#1e293b";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("BANYAK RAPAT BUKAN", w / 2, 132, w - 44);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("BANYAK HASIL!", w / 2, 170, w - 44);
    ctx.fillStyle = "#334155";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("REMBUG CEPAT • PULANG BERSAMA", w / 2, 218, w - 44);
  });
}

/** Loc 3 freestanding poster: REKAP "RAPAT TERUS". */
export function getRapatPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep61_rapat_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 30px sans-serif";
    ctx.fillText('REKAP "RAPAT TERUS"', w / 2, 45, w - 40);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("• 6 Rapat Sehari = 6 Jam Duduk Doang", 26, 118, w - 52);
    ctx.fillText("• Hasil Rapat: Bikin Rapat Besok Lagi", 26, 162, w - 52);
    ctx.fillText("• Kerja Asli: Baru Mulai Lembur Jam 7!", 26, 206, w - 52);

    drawRoundedPanel(ctx, 22, 234, w - 44, 58, 12);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("KAMPUNG: REMBUG 10 MENIT, BERES!", w / 2, 271, w - 72);
  });
}

/** Macro phone UI ("rapat"): REKAP "RAPAT TERUS" (numbers synced 1:1 with Ep 61 dialogue). */
export function getPhoneRapatTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep61_phone_rapat_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#1e293b");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("17:10", w / 2, 160);
      return;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 28px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText('REKAP "RAPAT TERUS"', 28, 56, w - 56);

    const rows = [
      { title: "1. 09.00 - 17.00: 6 Rapat Sehari", sub: "6 jam duduk penuh tanpa jeda kerja", warn: false, free: false },
      { title: "2. Bahas Warna Slide & Visi", sub: "Keputusan akhir: rapat lagi besok!", warn: true, free: false },
      { title: "3. Kerja Asli Baru Mulai Jam 19.00", sub: "Lembur sendirian pas gedung sepi", warn: true, free: false },
      { title: "4. Kampung: Rembug 10 Menit", sub: "Langsung kerja bareng, sore beres!", warn: false, free: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("6 JAM RAPAT, KERJAAN NOL!", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("LEMBUR BARU MULAI JAM 7 MALAM!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

// ---------------------------------------------------------------------------
// Episode 62: Cicilan KPR 25 Tahun Tipe 30 vs Rumah Kampung Berhalaman Kebun
// ---------------------------------------------------------------------------

/** Crisp Morning (08:00) 2048x1024 equirectangular sky dome with soft radial-gradient white clouds. */
export function getMorningKlasterSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep62_morning_klaster_sky", 2048, 1024, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#0284c7");
    grad.addColorStop(0.28, "#38bdf8");
    grad.addColorStop(0.46, "#bae6fd");
    grad.addColorStop(0.56, "#fef3c7");
    grad.addColorStop(0.64, "#fde68a");
    grad.addColorStop(0.75, "#93c5fd");
    grad.addColorStop(1.0, "#64748b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Gentle morning sun glow low-east on the horizon
    const sunX = w * 0.24;
    const sunY = h * 0.43;
    const sunHalo = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 320);
    sunHalo.addColorStop(0.0, "rgba(255, 251, 235, 0.96)");
    sunHalo.addColorStop(0.18, "rgba(254, 240, 138, 0.65)");
    sunHalo.addColorStop(0.48, "rgba(253, 224, 71, 0.16)");
    sunHalo.addColorStop(1.0, "rgba(254, 243, 199, 0)");
    ctx.fillStyle = sunHalo;
    ctx.fillRect(0, 0, w, h);

    // Silky layered radial-gradient clouds (zero hard ellipses!)
    const drawSoftCloud = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      cg.addColorStop(0.0, `rgba(255, 255, 255, ${alpha})`);
      cg.addColorStop(0.42, `rgba(248, 250, 252, ${alpha * 0.68})`);
      cg.addColorStop(0.75, `rgba(224, 242, 254, ${alpha * 0.22})`);
      cg.addColorStop(1.0, "rgba(224, 242, 254, 0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const clouds: Array<[number, number, number, number, number]> = [
      [260, 220, 210, 62, 0.56],
      [410, 200, 165, 50, 0.48],
      [780, 250, 240, 66, 0.54],
      [940, 232, 160, 48, 0.44],
      [1320, 210, 220, 60, 0.5],
      [1490, 235, 175, 52, 0.46],
      [1810, 200, 205, 58, 0.52],
      [110, 310, 190, 54, 0.36],
      [610, 330, 220, 56, 0.34],
      [1140, 318, 230, 58, 0.36],
      [1660, 326, 210, 54, 0.34],
    ];
    for (const [cx, cy, rx, ry, a] of clouds) {
      drawSoftCloud(cx, cy, rx, ry, a);
    }
  });
}

/** Moving box van license plate (fictional Indonesian plate: B 257H KP). */
export function getBoxVanPlateTexture(): THREE.CanvasTexture {
  return makeTex("ep62_box_van_plate", 256, 96, (ctx, w, h) => {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.textAlign = "center";
    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 34px sans-serif";
    ctx.fillText("B 257H KP", w / 2, 49, w - 24);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 18px sans-serif";
    ctx.fillText("04 • 30", w / 2, 79, w - 24);
  });
}

/** Moving box van side decal: ANGKUT PINDAHAN / MUAT MEBEL KLASTER! */
export function getMovingVanDecalTexture(): THREE.CanvasTexture {
  return makeTex("ep62_moving_van_decal", 512, 220, (ctx, w, h) => {
    ctx.fillStyle = "#fef9c3";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(0, 0, w, 64);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, h - 34, w, 34);
    ctx.strokeStyle = "#c2410c";
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("ANGKUT PINDAHAN", w / 2, 45, w - 32);

    ctx.fillStyle = "#9a3412";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("MUAT MEBEL KLASTER!", w / 2, 118, w - 38);
    ctx.fillStyle = "#334155";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("AWAS: JANGAN LUPA BAYAR IPL", w / 2, 158, w - 38);

    ctx.fillStyle = "#fde047";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("TIPE 30 • MUAT SOFA + ANGAN-ANGAN", w / 2, h - 10, w - 28);
  });
}

/** Loc 1 cantilever signboard: KLASTER "CICIL 25 TAHUN". */
export function getKlasterSignTexture(): THREE.CanvasTexture {
  return makeTex("ep62_klaster_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0c4a6e";
    ctx.fillRect(0, 0, w, 78);
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(0, 78, w, 10);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 31px sans-serif";
    ctx.fillText('KLASTER "CICIL 25 TAHUN"', w / 2, 51, w - 34);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("TIPE 30 • SEMPIT TAPI GENGSI!", w / 2, 140, w - 40);

    drawRoundedPanel(ctx, 28, 178, w - 56, 50, 10);
    ctx.fillStyle = "#0284c7";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("DEKORASI MINIMALIS • CICILAN MAKSIMAL", w / 2, 210, w - 74);
  });
}

/** Loc 1 marketing gallery wall board Easter egg: SPEK RUMAH KLASTER. */
export function getKlasterSpecsBoardTexture(): THREE.CanvasTexture {
  return makeTex("ep62_klaster_specs_board", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(0, 0, w, 58);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("SPEK RUMAH KLASTER", w / 2, 39, w - 36);

    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("1. Harga Asli: Rp 480 Jt (Tipe 30)", 32, 106, w - 60);
    ctx.fillStyle = "#b91c1c";
    ctx.fillText("2. Cicilan: Rp 4 Jt x 300 Bln = 1,2 M", 32, 156, w - 60);
    ctx.fillStyle = "#0369a1";
    ctx.fillText("3. IPL Rp 350 Rb • Lunas Umur 55!", 32, 206, w - 60);
  });
}

/** Loc 2 cantilever signboard: RUMAH KAMPUNG • LUNAS! */
export function getRumahKampungSignTexture(): THREE.CanvasTexture {
  return makeTex("ep62_rumah_kampung_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#166534";
    ctx.fillRect(0, 0, w, 74);
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 31px sans-serif";
    ctx.fillText("RUMAH KAMPUNG • LUNAS!", w / 2, 49, w - 38);

    ctx.fillStyle = "#14532d";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("HALAMAN LUAS • KEBUN SENDIRI", w / 2, 134, w - 40);

    drawRoundedPanel(ctx, 28, 174, w - 56, 52, 10);
    ctx.fillStyle = "#d97706";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("IURAN WARGA Rp 10 RB • HATI TENANG", w / 2, 207, w - 76);
  });
}

/** Loc 3 overhead pendopo signboard: TERAS KEBUN • HIDUP TENANG. */
export function getTerasKebunSignTexture(): THREE.CanvasTexture {
  return makeTex("ep62_teras_kebun_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(0, 0, w, 72);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 72, w, 10);
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("TERAS KEBUN • HIDUP TENANG", w / 2, 47, w - 36);

    ctx.fillStyle = "#1e293b";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("BELI RUMAH SEKALI,", w / 2, 132, w - 44);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("JANGAN BAYAR 2,5 KALI!", w / 2, 170, w - 44);
    ctx.fillStyle = "#166534";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("PANEN MANGGA • BEBAS CICILAN", w / 2, 218, w - 44);
  });
}

/** Loc 3 freestanding poster: REKAP "KLASTER CICIL" (generous left padding x = 34 so bullets never clip). */
export function getKprPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep62_kpr_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 30px sans-serif";
    ctx.fillText('REKAP "KLASTER CICIL"', w / 2, 45, w - 44);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 20px sans-serif";
    ctx.fillText("• Harga Rp 480 Jt • Bayar Rp 1,2 M (2,5x!)", 34, 118, w - 68);
    ctx.fillText("• Bunga Rp 720 Jt + IPL Rp 350 Rb/Bln", 34, 162, w - 68);
    ctx.fillText("• Lunas Umur 55 • Pas Rambut Memutih", 34, 206, w - 68);

    drawRoundedPanel(ctx, 28, 234, w - 56, 58, 12);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("TERAS SEUKURAN PARKIR 1 MOTOR!", w / 2, 271, w - 72);
  });
}

/** Macro phone UI ("kpr"): exact-math breakdown synced 1:1 with Ep 62 dialogue. */
export function getPhoneKprTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep62_phone_kpr_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#1e293b");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("08:00", w / 2, 160);
      return;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0c4a6e";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 27px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText('HITUNGAN "KPR 25 TAHUN"', 28, 56, w - 56);

    const rows = [
      { title: "1. Harga Asli Tipe 30: Rp 480 Jt", sub: "Cicilan Rp 4 Jt × 300 bulan", warn: false, free: false },
      { title: "2. Total Bayar: Rp 1,2 Miliar!", sub: "Total bunga: Rp 720 Jt (1,5× pokok)", warn: true, free: false },
      { title: "3. IPL Bulanan: Rp 350 Rb/Bln", sub: "Lunas baru umur 55 tahun!", warn: true, free: false },
      { title: "4. Teras Tipe 30 Kompak", sub: "Cuma cukup parkir 1 motor di depan!", warn: false, free: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("BAYAR 2,5X LIPAT, BUNGA Rp 720 JT!", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("LUNAS PAS RAMBUT MEMUTIH!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

// ============================================================================
// Episode 63 — v5.0 Living Kampung Cinema (Jalan Sawah & Saung Kali, Midday)
// ============================================================================

/** Bright tropical 12:15 Midday sky dome for Ep 63 Jalan Sawah & Saung Kali. */
export function getMiddaySawahRoadSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep63_midday_sawah_sky", 2048, 1024, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#1d74c9");
    grad.addColorStop(0.28, "#4ba6ec");
    grad.addColorStop(0.52, "#9bd5f7");
    grad.addColorStop(0.66, "#d9f0fc");
    grad.addColorStop(0.74, "#eef7e6");
    grad.addColorStop(1.0, "#c8dfb3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // High midday sun halo
    const sunGrad = ctx.createRadialGradient(w * 0.24, h * 0.16, 12, w * 0.24, h * 0.16, 220);
    sunGrad.addColorStop(0, "rgba(255, 253, 232, 0.95)");
    sunGrad.addColorStop(0.32, "rgba(255, 248, 210, 0.42)");
    sunGrad.addColorStop(1, "rgba(255, 248, 210, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Soft puffy cumulus clouds drifting across horizon
    const clouds = [
      { x: 340, y: 260, s: 1.05 },
      { x: 760, y: 210, s: 1.25 },
      { x: 1210, y: 280, s: 1.1 },
      { x: 1680, y: 230, s: 1.3 },
      { x: 540, y: 390, s: 0.85 },
      { x: 1470, y: 380, s: 0.9 },
    ];
    for (const c of clouds) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      const puffs = [
        [-68, 12, 48],
        [-22, -10, 62],
        [36, -6, 56],
        [82, 14, 42],
      ];
      for (const [dx, dy, r] of puffs) {
        ctx.beginPath();
        ctx.arc(c.x + dx * c.s, c.y + dy * c.s, r * c.s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

/** Act 1 cantilever road signboard: JALAN SAWAH • MUSIM PANEN. */
export function getJalanSawahSignTexture(): THREE.CanvasTexture {
  return makeTex("ep63_jalan_sawah_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fefce8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = "#eab308";
    ctx.fillRect(0, 74, w, 10);
    ctx.strokeStyle = "#166534";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("JALAN SAWAH • MUSIM PANEN", w / 2, 49, w - 36);

    ctx.fillStyle = "#1e293b";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("PANENNYA SEMINGGU,", w / 2, 134, w - 44);
    ctx.fillStyle = "#b91c1c";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("CICILANNYA BERTAHUN-TAHUN!", w / 2, 174, w - 40);

    drawRoundedPanel(ctx, 36, 194, w - 72, 42, 10);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("KREDIT CEPAT • DOMPET LAMBAT", w / 2, 222, w - 88);
  });
}

/** Act 2 saung fascia signboard: SAUNG KALI "SANTAI AJA". */
export function getSaungKaliSignTexture(): THREE.CanvasTexture {
  return makeTex("ep63_saung_kali_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0c4a6e";
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 74, w, 10);
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 30px sans-serif";
    ctx.fillText('SAUNG KALI "SANTAI AJA"', w / 2, 49, w - 36);

    ctx.fillStyle = "#0f172a";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("NGEBUT GENGSI, REMNYA DOMPET!", w / 2, 140, w - 40);

    drawRoundedPanel(ctx, 32, 176, w - 64, 52, 10);
    ctx.fillStyle = "#0369a1";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("MANCING TENANG • BEBAS TAGIHAN", w / 2, 209, w - 80);
  });
}

/** Shared village notice board & saung poster: REKAP "GENGSI RODA" (spoiler-free). */
export function getGengsiRodaPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep63_gengsi_roda_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 30px sans-serif";
    ctx.fillText('REKAP "GENGSI RODA"', w / 2, 45, w - 44);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("• Motor Panen: Rp 1,3 Jt × 36 Bln", 34, 118, w - 68);
    ctx.fillText("• Mobil Mudik: Rp 5,8 Jt × 60 Bln", 34, 162, w - 68);
    ctx.fillText("• Servis + Pajak + Bensin Jalan Terus!", 34, 206, w - 68);

    drawRoundedPanel(ctx, 28, 234, w - 56, 58, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("KENDARAAN KINCLONG, DOMPET TIPIS!", w / 2, 271, w - 72);
  });
}

/** Macro phone UI ("gengsiroda"): exact-math breakdown synced 1:1 with Ep 63 dialogue (spoiler-free). */
export function getPhoneGengsiRodaTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep63_phone_gengsiroda_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#1e293b");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("12:15", w / 2, 160);
      return;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 27px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText('RINCIAN "GENGSI RODA"', 28, 56, w - 56);

    const rows = [
      { title: "1. Motor Kredit Panen: Rp 1,3 Jt/Bln", sub: "Tenor 36 bulan • Total ± Rp 46,8 Jt!", warn: false, free: false },
      { title: "2. Mobil Kredit Mudik: Rp 5,8 Jt/Bln", sub: "Tenor 60 bulan • Total ± Rp 348 Jt!", warn: true, free: false },
      { title: "3. Biaya Rutin: Servis, Pajak & Bensin", sub: "Belum termasuk asuransi & ganti ban!", warn: true, free: false },
      { title: "4. Cicilan Tetap Jalan Tiap Bulan", sub: "Biar gagah diparkir pas dilihat orang!", warn: false, free: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("BEDA HARGA & JUMLAH RODA,", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("DOMPET SAMA-SAMA MASUK UGD!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

// ============================================================================
// Episode 64 Special — v5.1 Living Kampung Cinema (Outdoor 24H Cinema Plaza)
// ============================================================================

/** Warm 16:30 Golden Afternoon sky dome for Ep 64 Outdoor 24-Hour Cinema Plaza. */
export function getGoldenBioskopSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep64_golden_bioskop_sky", 2048, 1024, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#1d4ed8");
    grad.addColorStop(0.26, "#4f86d8");
    grad.addColorStop(0.48, "#eab07b");
    grad.addColorStop(0.64, "#fdba74");
    grad.addColorStop(0.75, "#fed7aa");
    grad.addColorStop(1.0, "#d6b898");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Warm golden low afternoon sun glow
    const sunGrad = ctx.createRadialGradient(w * 0.22, h * 0.42, 18, w * 0.22, h * 0.42, 290);
    sunGrad.addColorStop(0, "rgba(255, 251, 220, 0.96)");
    sunGrad.addColorStop(0.32, "rgba(253, 186, 116, 0.55)");
    sunGrad.addColorStop(1, "rgba(253, 186, 116, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Soft warm backlit afternoon clouds
    const clouds = [
      { x: 420, y: 270, s: 1.1 },
      { x: 920, y: 230, s: 1.3 },
      { x: 1440, y: 290, s: 1.15 },
      { x: 1790, y: 245, s: 1.0 },
    ];
    for (const c of clouds) {
      ctx.fillStyle = "rgba(255, 237, 213, 0.72)";
      for (const [dx, dy, r] of [
        [-68, 12, 46],
        [-20, -10, 60],
        [36, -6, 54],
        [80, 14, 40],
      ]) {
        ctx.beginPath();
        ctx.arc(c.x + dx * c.s, c.y + dy * c.s, r * c.s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

/** Overhead cinema fascia signboard: BIOSKOP 24 JAM • ANTRE SUBUH. */
export function getBioskop24JamSignTexture(): THREE.CanvasTexture {
  return makeTex("ep64_bioskop_24jam_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(0, 74, w, 8);
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("BIOSKOP 24 JAM • ANTRE SUBUH", w / 2, 49, w - 34);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25px sans-serif";
    ctx.fillText("FILMNYA 3 JAM, ANTRENYA SEMALAMAN!", w / 2, 138, w - 38);

    drawRoundedPanel(ctx, 32, 174, w - 64, 52, 10);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("JADWAL 02.00 • KLUB ANTI-SPOILER", w / 2, 207, w - 76);
  });
}

/** Original 100% copyright-safe parody movie poster drawn procedurally on Canvas! */
export function getDoomsdayParodyPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep64_doomsday_parody_poster", 512, 320, (ctx, w, h) => {
    // Deep emerald-cosmic parody backdrop
    const bg = ctx.createRadialGradient(w * 0.25, h * 0.48, 12, w * 0.28, h * 0.5, 320);
    bg.addColorStop(0, "#15803d");
    bg.addColorStop(0.55, "#052e16");
    bg.addColorStop(1, "#020617");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    // Stylized original vector emerald hood & metallic parody Doom mask on left side
    const cx = 108;
    const cy = 148;
    ctx.fillStyle = "#166534";
    ctx.beginPath();
    ctx.moveTo(cx, cy - 86);
    ctx.quadraticCurveTo(cx + 82, cy - 30, cx + 68, cy + 84);
    ctx.lineTo(cx - 68, cy + 84);
    ctx.quadraticCurveTo(cx - 82, cy - 30, cx, cy - 86);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Brushed metallic faceplate silhouette
    const maskGrad = ctx.createLinearGradient(cx - 42, cy - 55, cx + 42, cy + 55);
    maskGrad.addColorStop(0, "#e2e8f0");
    maskGrad.addColorStop(0.5, "#94a3b8");
    maskGrad.addColorStop(1, "#cbd5e1");
    ctx.fillStyle = maskGrad;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 54);
    ctx.lineTo(cx + 44, cy - 36);
    ctx.lineTo(cx + 40, cy + 28);
    ctx.lineTo(cx, cy + 58);
    ctx.lineTo(cx - 40, cy + 28);
    ctx.lineTo(cx - 44, cy - 36);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Glowing stern eye slits + mouth grille lines
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(cx - 30, cy - 16, 22, 11);
    ctx.fillRect(cx + 8, cy - 16, 22, 11);
    ctx.fillStyle = "#fde047";
    ctx.fillRect(cx - 24, cy - 13, 10, 5);
    ctx.fillRect(cx + 14, cy - 13, 10, 5);
    ctx.fillStyle = "#1e293b";
    for (let gx = -18; gx <= 18; gx += 9) {
      ctx.fillRect(cx + gx - 2, cy + 16, 4, 24);
    }

    // Parody title copy on right side
    ctx.textAlign = "left";
    ctx.fillStyle = "#86efac";
    ctx.font = "900 18px sans-serif";
    ctx.fillText("PARODI SPESIAL AKHIR TAHUN", 192, 56, w - 212);

    ctx.fillStyle = "#fef08a";
    ctx.font = "900 32px sans-serif";
    ctx.fillText("DOOMSDAY?!", 192, 104, w - 212);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("VERSI DOMPET:", 192, 146, w - 212);
    ctx.fillStyle = "#f87171";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("KIAMAT SALDO!", 192, 184, w - 212);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 17px sans-serif";
    ctx.fillText("Tiket 02.00 + Ember Kolektor", 192, 218, w - 212);

    drawRoundedPanel(ctx, 24, 246, w - 48, 48, 10);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("TAYANG 24 JAM • SALDO LANGSUNG TAMAT!", w / 2, 277, w - 64);
  });
}

/** Right-side cinema promo tariff board: PAKET "ANTI-SPOILER" 02.00. */
export function getPaketAntiSpoilerPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep64_paket_anti_spoiler_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "900 28px sans-serif";
    ctx.fillText('PAKET "ANTI-SPOILER" 02.00', w / 2, 45, w - 40);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("• Tiket Layar Jumbo: Rp 165 Rb", 34, 118, w - 68);
    ctx.fillText("• Ember Popcorn Kolektor: Rp 195 Rb", 34, 162, w - 68);
    ctx.fillText("• Kopi Begadang + Parkir: Rp 90 Rb", 34, 206, w - 68);

    drawRoundedPanel(ctx, 28, 234, w - 56, 58, 12);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("TOTAL SEKALI NONTON: Rp 450 RB!", w / 2, 271, w - 72);
  });
}

/** Macro phone UI ("doomsday"): exact-math breakdown synced 1:1 with Ep 64 dialogue (spoiler-free). */
export function getPhoneDoomsdayTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep64_phone_doomsday_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#1e293b");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("16:30", w / 2, 160);
      return;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#052e16";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 27px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText('NOTA "DOOMSDAY 24 JAM"', 28, 56, w - 56);

    const rows = [
      { title: "1. Tiket Layar Jumbo 02.00: Rp 165 Rb", sub: "Antre subuh demi bebas spoiler medsos!", warn: false, free: false },
      { title: "2. Ember Popcorn Kolektor: Rp 195 Rb", sub: "Wajib foto story bareng tiket bioskop!", warn: true, free: false },
      { title: "3. Kopi Begadang + Parkir: Rp 90 Rb", sub: "Biar mata kuat melek sampai pagi!", warn: false, free: false },
      { title: "4. Total Sekali Nonton: Rp 450 Ribu!", sub: "Layar tancap kampung: Rp 0 (masuk angin)!", warn: true, free: false },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("TIKET 02.00 + POPCORN = Rp 450 RB!", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("DOMPET LANGSUNG MASUK MULTIVERSE!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Smooth 2048x1024 Twilight (17:45) village dusk sky for Ep 65 Lapangan Layar Tancap Kampung. */
export function getTwilightLayarTancapSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep65_twilight_layar_tancap_sky", 2048, 1024, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#1e1b4b");
    grad.addColorStop(0.28, "#4c1d95");
    grad.addColorStop(0.50, "#9a3412");
    grad.addColorStop(0.68, "#ea580c");
    grad.addColorStop(0.84, "#fdba74");
    grad.addColorStop(1.0, "#fef3c7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft warm sunset glow along horizon band
    const glow = ctx.createRadialGradient(w * 0.52, h * 0.72, 20, w * 0.52, h * 0.72, w * 0.42);
    glow.addColorStop(0, "rgba(254, 240, 138, 0.58)");
    glow.addColorStop(0.5, "rgba(251, 146, 60, 0.24)");
    glow.addColorStop(1, "rgba(251, 146, 60, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Soft dusk cloud wisps (radial alpha — zero blocky oval artifacts)
    for (const [cx, cy, rx, ry] of [
      [380, 440, 260, 44],
      [980, 390, 320, 48],
      [1580, 460, 290, 46],
      [640, 560, 240, 36],
      [1320, 550, 260, 38],
    ]) {
      const cg = ctx.createRadialGradient(cx, cy, 10, cx, cy, rx);
      cg.addColorStop(0, "rgba(254, 215, 170, 0.36)");
      cg.addColorStop(1, "rgba(254, 215, 170, 0)");
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

/** Glowing village Layar Tancap projected cloth screen banner for Ep 65. */
export function getLayarTancapScreenTexture(): THREE.CanvasTexture {
  return makeTex("ep65_layar_tancap_screen", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1e1b4b";
    ctx.fillRect(0, 0, w, 72);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 72, w, 8);
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("LAYAR TANCAP KAMPUNG • GRATIS!", w / 2, 48, w - 32);

    ctx.fillStyle = "#991b1b";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("NOL PR • NOL MULTIVERSE!", w / 2, 140, w - 36);

    drawRoundedPanel(ctx, 30, 174, w - 60, 52, 10);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("TINGGAL DUDUK + ES TEH • LANGSUNG PAHAM!", w / 2, 207, w - 74);
  });
}

/** Left notice board poster: BIMBEL NONTON DOOMSDAY — TOTAL PR 121,5 JAM!. */
export function getBimbelDoomsdayPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep65_bimbel_doomsday_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 0, w, 70);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 29px sans-serif";
    ctx.fillText("BIMBEL NONTON DOOMSDAY", w / 2, 46, w - 36);

    ctx.textAlign = "left";
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "800 22px sans-serif";
    ctx.fillText("• 38 Film Sebelumnya : 78 Jam", 34, 118, w - 68);
    ctx.fillText("• 12 Serial Wajib    : 42 Jam", 34, 162, w - 68);
    ctx.fillText("• Video Rangkuman   : 1,5 Jam", 34, 206, w - 68);

    drawRoundedPanel(ctx, 26, 236, w - 52, 56, 10);
    ctx.fillStyle = "#b91c1c";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("TOTAL PR: 121,5 JAM • DEMI 2,5 JAM FILM!", w / 2, 271, w - 64);
  });
}

/** Right-side rustic board: ATURAN LAYAR TANCAP KAMPUNG. */
export function getAturanLayarTancapPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep65_aturan_layar_tancap_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("ATURAN LAYAR TANCAP", w / 2, 45, w - 36);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("• Tiket Masuk: GRATIS (Rp 0!)", 34, 118, w - 68);
    ctx.fillText("• Bawa Es Teh & Kacang Rebus", 34, 162, w - 68);
    ctx.fillText("• Mati Lampu? Sabar Dikit!", 34, 206, w - 68);

    drawRoundedPanel(ctx, 28, 236, w - 56, 56, 12);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("0 JAM PR • LANGSUNG PAHAM!", w / 2, 272, w - 72);
  });
}

/** Macro phone UI ("skripsidoomsday"): exact-math syllabus synced 1:1 with Ep 65 dialogue (0% spoiler). */
export function getPhoneSkripsiDoomsdayTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep65_phone_skripsi_doomsday_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#1e1b4b");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.34)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("17:45", w / 2, 160);
      return;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1e1b4b";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 27px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText('SILABUS WAJIB "DOOMSDAY"', 28, 56, w - 56);

    const rows = [
      { title: "1. Maraton 38 Film Lama: 78 Jam", sub: "Wajib hafal cerita dari fase pertama!", warn: false, free: false },
      { title: "2. Kejar 12 Serial Wajib: 42 Jam", sub: "Biar nggak bingung tokoh tambahan!", warn: true, free: false },
      { title: "3. Video Rangkuman Kilat: 1,5 Jam", sub: "Sistem kebut semalam sebelum tayang!", warn: false, free: false },
      { title: "4. Total PR Nonton: 121,5 Jam!", sub: "Layar tancap kampung: 0 jam PR!", warn: true, free: false },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("121,5 JAM PR DEMI 2,5 JAM FILM!", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("MAU NONTON ATAU SIDANG SKRIPSI?!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}

/** Smooth 2048x1024 GoldenEvening (17:15) Indonesian kampung sunset sky for Ep 66 Balai Warga. */
export function getGoldenEveningBalaiSkyTexture(): THREE.CanvasTexture {
  return makeTex("ep66_golden_evening_balai_sky", 2048, 1024, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#1e3a5f");
    grad.addColorStop(0.26, "#435378");
    grad.addColorStop(0.50, "#b45309");
    grad.addColorStop(0.70, "#ea580c");
    grad.addColorStop(0.86, "#fbbf24");
    grad.addColorStop(1.0, "#fef3c7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Warm golden sun glow nestled softly near the kampung horizon
    const glow = ctx.createRadialGradient(w * 0.46, h * 0.74, 24, w * 0.46, h * 0.74, w * 0.44);
    glow.addColorStop(0, "rgba(254, 249, 195, 0.68)");
    glow.addColorStop(0.45, "rgba(251, 146, 60, 0.32)");
    glow.addColorStop(1, "rgba(251, 146, 60, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Soft layered sunset cloud wisps (radial alpha — zero blocky oval artifacts)
    for (const [cx, cy, rx, ry] of [
      [340, 410, 290, 44],
      [960, 360, 340, 48],
      [1620, 430, 300, 44],
      [620, 540, 260, 38],
      [1360, 520, 280, 40],
    ]) {
      const cg = ctx.createRadialGradient(cx, cy, 10, cx, cy, rx);
      cg.addColorStop(0, "rgba(254, 215, 170, 0.42)");
      cg.addColorStop(1, "rgba(254, 215, 170, 0)");
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

/** Overhead wooden pendopo signboard for Ep 66 Balai Warga Rapat RT. */
export function getBalaiRapatSignTexture(): THREE.CanvasTexture {
  return makeTex("ep66_balai_rapat_sign", 512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(0, 0, w, 72);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 72, w, 8);
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("BALAI WARGA • RAPAT TANPA MODERATOR", w / 2, 47, w - 30);

    ctx.fillStyle = "#991b1b";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("40 TOKOH NUMPUK, SENIOR BALIK PEGANG MIK!", w / 2, 138, w - 34);

    drawRoundedPanel(ctx, 30, 174, w - 60, 52, 10);
    ctx.fillStyle = "#14532d";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("SKOR ANJLOK • TETAP ANTRE DEPAN!", w / 2, 207, w - 74);
  });
}

/** Left notice board poster: REKAP "AVENGERS TERJELEK?". */
export function getRekapTerjelekPosterTexture(): THREE.CanvasTexture {
  return makeTex("ep66_rekap_terjelek_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 27px sans-serif";
    ctx.fillText('REKAP "AVENGERS TERJELEK?"', w / 2, 45, w - 32);

    ctx.textAlign = "left";
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("• Skor Kritikus: Anjlok Merah!", 32, 118, w - 64);
    ctx.fillText("• Jumlah Tokoh: 40+ Numpuk!", 32, 162, w - 64);
    ctx.fillText("• Senior Pensiun: Dipanggil Lembur!", 32, 206, w - 64);

    drawRoundedPanel(ctx, 26, 236, w - 52, 56, 10);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 20px sans-serif";
    ctx.fillText("DIHUJAT KERAS, BIOSKOP TETAP PENUH!", w / 2, 271, w - 64);
  });
}

/** Right wooden notice board poster: ATURAN RAPAT & MULTIVERSE. */
export function getAturanRapatMultiversePosterTexture(): THREE.CanvasTexture {
  return makeTex("ep66_aturan_rapat_multiverse_poster", 512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("ATURAN RAPAT & MULTIVERSE", w / 2, 45, w - 32);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1e293b";
    ctx.font = "800 21px sans-serif";
    ctx.fillText("• Junior: Numpang Lewat Aja!", 32, 118, w - 64);
    ctx.fillText("• Senior: Susah Pensiun!", 32, 162, w - 64);
    ctx.fillText("• Penonton: Ngomel Tapi Antre!", 32, 206, w - 64);

    drawRoundedPanel(ctx, 26, 236, w - 52, 56, 12);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px sans-serif";
    ctx.fillText("BEDA KOSTUM, SAMA-SAMA DRAMA!", w / 2, 272, w - 66);
  });
}

/** Macro phone UI ("reviewdoomsday"): synced 1:1 with Ep 66 dialogue (0% spoiler, Satir Bersih). */
export function getPhoneReviewDoomsdayTexture(screenOn: boolean): THREE.CanvasTexture {
  return makeTex(`ep66_phone_review_doomsday_${screenOn ? "on" : "off"}`, 512, 896, (ctx, w, h) => {
    if (!screenOn) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#451a03");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.34)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("17:15", w / 2, 160);
      return;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 26px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText('ULASAN "DOOMSDAY" HARI INI', 28, 56, w - 56);

    const rows = [
      { title: "1. Skor Kritikus: Anjlok Merah!", sub: "Banyak yang sebut Avengers paling jelek!", warn: true, free: false },
      { title: "2. Pahlawan Numpuk: 40+ Tokoh!", sub: "Rebutan layar dalam dua setengah jam!", warn: false, free: false },
      { title: "3. Pahlawan Senior: Balik Lembur!", sub: "Sudah pensiun, dipanggil lagi demi nostalgia!", warn: true, free: false },
      { title: "4. Bioskop Indonesia: TETAP PENUH!", sub: "Yang paling keras ngomel pesan tiket kedua!", warn: false, free: true },
    ];
    rows.forEach((row, i) => {
      const y = 114 + i * 116;
      drawRoundedPanel(ctx, 28, y, w - 56, 100, 16);
      ctx.fillStyle = row.free ? "#dcfce7" : row.warn ? "#fee2e2" : "#e0f2fe";
      ctx.fill();
      ctx.fillStyle = row.free ? "#15803d" : row.warn ? "#991b1b" : "#075985";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.title, 46, y + 40, w - 92);
      ctx.fillStyle = "#334155";
      ctx.font = "700 19px sans-serif";
      ctx.fillText(row.sub, 46, y + 76, w - 92);
    });

    drawRoundedPanel(ctx, 28, 608, w - 56, 198, 20);
    ctx.fillStyle = "#991b1b";
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 23px sans-serif";
    ctx.fillText("DIHUJAT KERAS, ANTRE PALING DEPAN!", 46, 668, w - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("NGOMEL TAPI TETAP NONTON!", 46, 730, w - 92);
    ctx.fillStyle = "rgba(15, 23, 42, 0.3)";
    ctx.fillRect(w * 0.34, h * 0.95, w * 0.32, 10);
  });
}






