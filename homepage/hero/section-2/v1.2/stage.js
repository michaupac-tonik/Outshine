// Section 2 mockups: the v1.46 hero picture frozen at the proof strip's readable scroll state.
// Same LOOK / MOTION / DIVE numbers as homepage/hero/v1.46/index.html, with all motion off, so the dither is honest.
// A variant may change how this section treats the picture (wash, cell size, a dithered paper field), never the asset.
import { createDither, DEFAULTS } from "../../../lib/dither/dither.js";

const LOOK = {
  mode: "palette", pixel: 2, matrix: 8, levels: 4, spread: 1, amount: 0.18, autoPalette: 12,
  brightness: 0, contrast: 1.04, saturation: 1.1, gamma: 1, mix: 1,
  focusX: 0.36, focusY: 0.5, zoom: 1,
  topColor: "#f4f1ee", topSize: 1, topStrength: 0.15,
  bottomColor: "#120806", bottomSize: 0.5, bottomStrength: 0.34,
};
const MOTION = {
  overscan: 0.04,
  layerX: 0.648, layerY: 0.37, layerRX: 0.24, layerRY: 0.30, layerFeather: 0.72,
  flowScaleX: 1.6, flowScaleY: 5, skyLine: 0.88,
  evolveScale: 7, horizonY0: 0.6, horizonY1: 0.86,
  protectX: 0.664, protectY: 0.268, protectRX: 0.055, protectRY: 0.128, protectSoft: 0.12,
  coreX: 0.665, coreY: 0.48, coreRX: 0.19, coreRY: 0.13, coreShadeLightOnly: true,
  driftAngle: 0, driftTop: 1.2, driftHorizon: 1.0,
};
const DIVE = {
  target: [0.665, 0.50], zoom: 9, flyTo: 0.86,
  planes: { diveSky: 0.28, diveHorizon: 0.4, diveGround: 1.25, diveCloud: 1 },
  cellGrow: 0.33, amountGain: 0.08, blur: 0.0035, lighten: 0.3,
  proofWash: 0.55, proofWashAt: [0.1, 0.3], dissolveFrom: 0.7, dissolveTo: 0.98,
};
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// The readable moment: in v1.46 --say reaches 1 (every part of the strip in) at p 0.38 and holds to 0.56.
// 0.38 is the start of that plateau, where the picture is still darkest and the figures still show: the hardest case.
export const P = 0.38;

/** The v1.46 dither parameters at scroll progress p, frozen (no air, cursor, gust or whirl). */
export function frozenAt(p = P) {
  const e = smooth(0, DIVE.flyTo, p), L = Math.log(DIVE.zoom) * e;
  return {
    zenith: 0.9 * (1 - smooth(0, 0.3, p)) + 1e-4, zenithColor: "#777777", zenithSize: 0.34,
    whirl: 0, diveLog: L, diveTX: DIVE.target[0], diveTY: DIVE.target[1], ...DIVE.planes,
    mist: 1, mistProtect: true,
    pixel: LOOK.pixel * Math.exp(L * DIVE.cellGrow),
    dawn: 1, develop: 0, liftShadows: 0, liftBlacks: 0,
    amount: LOOK.amount + DIVE.amountGain * e,
    blur: DIVE.blur * smooth(0, 0.6, e),
    washAll: Math.max(DIVE.proofWash * smooth(DIVE.proofWashAt[0], DIVE.proofWashAt[1], p), DIVE.lighten * smooth(0.45, DIVE.dissolveTo, p)),
    dissolve: smooth(DIVE.dissolveFrom, DIVE.dissolveTo, p),
    bottomStrength: LOOK.bottomStrength * (1 - smooth(0, 0.3, p)),
    flowAmp: 0, driftAmount: 0, evolveTime: 0, horizonEvolve: 0, layerEvolve: 0, coreEvolve: 0, coreShade: 0,
  };
}

/**
 * Start the frozen picture on `canvas`.
 * treat(params) may adjust the parameters (the section's treatment of the picture); `after` runs after each render
 * (a variant redraws its overlay there, on the same cell grid).
 */
export async function stage(canvas, { p = P, treat = (x) => x, after = () => {} } = {}) {
  const params = treat(frozenAt(p));
  const d = createDither(canvas, { ...DEFAULTS, ...LOOK, ...MOTION, ...params });
  await d.setImage("../../v1.1/img/cover-c.jpg");
  const draw = () => { d.render(); after(d, params); };
  window.hero = d;
  await document.fonts.ready;
  draw();
  // the first frame can land before the texture is ready, and a page opened in the background composites late:
  // draw again a moment later (timers, not animation frames, which a hidden tab never runs)
  await new Promise((r) => setTimeout(() => { draw(); r(); }, 60));
  setTimeout(draw, 400);
  new ResizeObserver(draw).observe(canvas);
  document.documentElement.dataset.ready = "1";
  return { d, params, cellCss: params.pixel };
}

/** Cell size in device px, exactly as the shader rounds it (top-left origin). */
export const cellDevice = (pixelCss) => Math.max(1, Math.floor(pixelCss * Math.min(devicePixelRatio || 1, 2) + 0.5));

const B8 = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,
            3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];

/**
 * A dithered field over the picture, on the picture's own cell grid: each cell is `color` where field(x, y) (CSS px,
 * 0..1) beats its Bayer threshold, so a soft gradient reads as an ordered-dither dissolve, like the hand-off in v1.46.
 */
export function ditherField(target, pixelCss, field, color) {
  const dpr = Math.min(devicePixelRatio || 1, 2), cell = cellDevice(pixelCss);
  const W = Math.round(target.clientWidth * dpr), H = Math.round(target.clientHeight * dpr);
  target.width = W; target.height = H;
  const g = target.getContext("2d");
  g.clearRect(0, 0, W, H); g.fillStyle = color;
  for (let cy = 0; cy * cell < H; cy++) for (let cx = 0; cx * cell < W; cx++) {
    const f = field((cx + 0.5) * cell / dpr, (cy + 0.5) * cell / dpr);
    if (f <= 0) continue;
    if (f >= 1 || f > (B8[(cy & 7) * 8 + (cx & 7)] + 0.5) / 64) g.fillRect(cx * cell, cy * cell, cell, cell);
  }
}

// ---- Legibility meter: WCAG contrast of each [data-measure] element against the pixels actually under its glyphs.
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const rgba = (s) => { const m = s.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] ?? 1]; };

/**
 * Composites the picture canvas and every canvas.layer above it, then for each [data-measure] element samples the
 * background under its line boxes. Elements inside [data-solid] sit on that element's solid background colour.
 * Returns { name: { median, worst } }: contrast at the median background, and at the darkest 5% of it (dark type).
 */
export function measure() {
  const bg = document.getElementById("bg"), dpr = bg.width / bg.clientWidth;
  const c = document.createElement("canvas"); c.width = bg.width; c.height = bg.height;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(bg, 0, 0);
  document.querySelectorAll("canvas.layer").forEach((l) => g.drawImage(l, 0, 0, c.width, c.height));
  const px = g.getImageData(0, 0, c.width, c.height).data, box0 = bg.getBoundingClientRect();
  const out = {};
  document.querySelectorAll("[data-measure]").forEach((el) => {
    const [tr, tg, tb, ta] = rgba(getComputedStyle(el).color);
    const solid = el.closest("[data-solid]");
    if (solid) {
      const [R, G, B] = rgba(getComputedStyle(solid).backgroundColor);
      const k = +ratio(lum(tr * ta + R * (1 - ta), tg * ta + G * (1 - ta), tb * ta + B * (1 - ta)), lum(R, G, B)).toFixed(1);
      out[el.dataset.measure] = { median: k, worst: k, size: getComputedStyle(el).fontSize, weight: getComputedStyle(el).fontWeight };
      return;
    }
    const r = document.createRange(); r.selectNodeContents(el);
    const cs = [];
    for (const q of r.getClientRects()) {
      const x0 = Math.max(0, Math.floor((q.left - box0.left) * dpr)), x1 = Math.min(c.width, Math.ceil((q.right - box0.left) * dpr));
      const y0 = Math.max(0, Math.floor((q.top - box0.top) * dpr)), y1 = Math.min(c.height, Math.ceil((q.bottom - box0.top) * dpr));
      for (let y = y0; y < y1; y += 1) for (let x = x0; x < x1; x += 1) {
        const i = (y * c.width + x) * 4, R = px[i], G = px[i + 1], B = px[i + 2];
        const tl = lum(tr * ta + R * (1 - ta), tg * ta + G * (1 - ta), tb * ta + B * (1 - ta));
        cs.push(ratio(tl, lum(R, G, B)));
      }
    }
    cs.sort((a, b) => a - b);
    out[el.dataset.measure] = { median: +cs[cs.length >> 1].toFixed(1), worst: +cs[Math.floor(cs.length * 0.05)].toFixed(1),
                                size: getComputedStyle(el).fontSize, weight: getComputedStyle(el).fontWeight };
  });
  return out;
}
window.measure = measure;
