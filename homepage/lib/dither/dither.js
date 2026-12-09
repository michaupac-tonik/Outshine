/*
  Outshine dither renderer (WebGL 1).
  One shader used by both the dither tool (homepage/tools/dither) and the live hero,
  so what you tune in the tool is exactly what renders on the page.

  Dither runs in screen space: cells stay pixel-crisp at any viewport size and DPR,
  instead of a baked PNG that blurs when it is scaled.

  Usage:
    const d = createDither(canvas, params);
    await d.setImage(urlOrImageOrCanvas);
    d.set({ pixel: 2 });          // merge params, re-render
    d.render();                    // draw at canvas' CSS size × DPR
    const blob = await d.exportPNG(2880, 1620);
*/

export const DEFAULTS = {
  mode: "palette",        // "palette" = nearest palette colour (natural look with autoPalette), "map" = luminance gradient map, "rgb" = per-channel levels
  pixel: 2,               // cell size in CSS px
  matrix: 8,              // Bayer matrix: 2 | 4 | 8
  levels: 4,              // rgb mode: levels per channel (2–8)
  palette: ["#1b1030", "#6e8cf5", "#5fc4cc", "#c59bf2", "#f5b8e8", "#f4ecfb"],
  spread: 1,              // dither strength (0 = hard posterise, 1 = full ordered dither)
  amount: 0.16,           // palette mode: how far the threshold pushes a colour toward its neighbours
  autoPalette: 12,        // palette mode: extract N colours from the image (0 = use \`palette\` as given)
  brightness: 0,          // -1..1
  contrast: 1,            // 0..2
  saturation: 1,          // 0..2
  gamma: 1,               // 0.3..3
  mix: 1,                 // 0 = original image, 1 = fully dithered
  // cover fit
  focusX: 0.5, focusY: 0.5, zoom: 1,
  // top wash (haze) and bottom fade, applied before the dither so the dither fades with them
  topColor: "#f4f1ee", topSize: 0, topStrength: 0,
  bottomColor: "#0d0604", bottomSize: 0.35, bottomStrength: 0.9,
  washAll: 0,             // 0..1: mix the whole frame toward topColor before the dither (e.g. to dissolve into a light section)
  // ---- motion (all in image UV, 0..1). Drive the *Offset / flowTime fields every frame from your page.
  overscan: 0,                       // extra zoom so parallax never shows the image edge (e.g. 0.03)
  parallaxX: 0, parallaxY: 0,        // whole-image shift
  layerX: 0.5, layerY: 0.5,          // soft "layer" ellipse (e.g. a cloud): centre…
  layerRX: 0, layerRY: 0,            // …radii (0 = off)
  layerFeather: 0.7,                 // 0..1, where the rigid core ends and the soft edge starts
  layerOffsetX: 0, layerOffsetY: 0,  // how far the layer is moved
  flowAmp: 0,                        // air movement strength (UV units, e.g. 0.004)
  flowScaleX: 2.2, flowScaleY: 9,    // noise scale: low X / high Y = horizontal wind streaks
  flowTime: 0,                       // advance this to animate the air
  skyLine: 1,                        // image Y below which the air stops moving (horizon)
  driftAmount: 0,                    // continuous drift: UV travelled per cycle (e.g. 0.016); 0 = off
  driftPhase: 0,                     // advance by dt / cycleSeconds every frame
  driftAngle: 0,                     // wind direction in radians (0 = to the right)
  driftTop: 1.25, driftHorizon: 0.6, // speed multipliers at the top of the image and at the horizon
  // cloud evolution: puffs slowly change shape in place (a domain warp that morphs over time, no travel)
  evolveTime: 0,                     // advance this every frame
  evolveScale: 7,                    // noise scale (higher = smaller puffs)
  horizonEvolve: 0,                  // strength in the horizon band (UV, e.g. 0.006)
  horizonY0: 0.6, horizonY1: 0.86,   // the band, in image Y
  layerEvolve: 0,                    // strength inside the moving layer (the main cloud)
  protectX: 0.5, protectY: 0.5,      // ellipse kept rigid inside the layer (figures and their feet)…
  protectRX: 0, protectRY: 0,        // …radii (0 = off)
  protectSoft: 0.25,                 // soft edge of the protect ellipse: from 1-soft to 1+soft of its radius
  // cloud core: extra, larger rolling and travelling light, for a low-contrast cloud centre
  coreX: 0.5, coreY: 0.5, coreRX: 0, coreRY: 0,   // ellipse (0 = off)
  coreEvolve: 0,                     // warp strength (UV), at half the evolveScale
  coreShade: 0,                      // light/shadow drifting across the puffs (0..0.2)
};

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `
precision highp float;
uniform sampler2D uImg;
uniform vec2 uRes, uImgSize;
uniform float uDpr, uPixel, uMatrix, uLevels, uSpread, uMix, uMode;
uniform float uBright, uContrast, uSat, uGamma;
uniform vec2 uFocus; uniform float uZoom;
uniform vec3 uTopCol, uBotCol; uniform float uTopSize, uTopStr, uBotSize, uBotStr, uWashAll;
uniform vec3 uPal[16];
uniform float uPalN, uAmount;
uniform float uOverscan; uniform vec2 uParallax;
uniform vec4 uLayer; uniform float uLayerFeather; uniform vec2 uLayerOffset;
uniform float uFlowAmp, uFlowTime, uSkyLine; uniform vec2 uFlowScale;
uniform float uDrift, uDriftPhase, uDriftAngle; uniform vec2 uDriftSpeed;
uniform float uEvoTime, uEvoScale, uHorizonEvo, uLayerEvo; uniform vec2 uHorizonBand; uniform vec4 uProtect; uniform float uProtectSoft;
uniform vec4 uCore; uniform float uCoreEvo, uCoreShade;

float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5 * a) * .25 + bayer2(a); }
float bayer(vec2 a){
  if (uMatrix < 3.) return bayer2(a);
  if (uMatrix < 5.) return bayer4(a);
  return bayer8(a);
}

vec3 nearest(vec3 c){
  vec3 best = uPal[0]; float bd = 1e9;
  for (int i = 0; i < 16; i++) {
    if (float(i) >= uPalN) break;
    vec3 d = (c - uPal[i]) * vec3(.50, .70, .40);   // weighted RGB distance
    float e = dot(d, d);
    if (e < bd) { bd = e; best = uPal[i]; }
  }
  return best;
}
vec3 palAt(float i){
  vec3 r = uPal[0];
  for (int k = 0; k < 16; k++) { if (float(k) == i) r = uPal[k]; }
  return r;
}

// cover fit with focal point and zoom; s in 0..1, top-left origin
vec2 coverUV(vec2 s){
  float ra = uRes.x / uRes.y, ia = uImgSize.x / uImgSize.y;
  vec2 scale = ra > ia ? vec2(1., ia / ra) : vec2(ra / ia, 1.);
  scale /= uZoom * (1. + uOverscan);
  vec2 off = (1. - scale) * uFocus;
  return off + s * scale;
}

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){ return vnoise(p) * .55 + vnoise(p * 2.03 + 7.1) * .3 + vnoise(p * 4.1 + 3.3) * .15; }

// Image colour for a screen point: parallax, the moving layer, billowing air and continuous drift.
// Drift is a flow map: two taps travel along the wind on offset phases and cross-fade,
// so the sky moves forever without the image running away or showing a seam.
vec3 sampleImg(vec2 s){
  vec2 t = coverUV(s) + uParallax;
  float m = 0.;
  if (uLayer.z > 0.) {
    float d = length((t - uLayer.xy) / uLayer.zw);
    m = 1. - smoothstep(uLayerFeather, 1., d);
    t -= uLayerOffset * m;
  }
  // evolution: two noise fields scrolling against each other, so shapes morph instead of travelling
  float evo = 0.;
  if (uHorizonEvo > 0.) {
    float band = smoothstep(uHorizonBand.x, uHorizonBand.x + .06, t.y) * (1. - smoothstep(uHorizonBand.y - .04, uHorizonBand.y, t.y));
    evo += uHorizonEvo * band * (1. - m);
  }
  if (uLayerEvo > 0. && m > 0.) {
    float keep = 0.;
    if (uProtect.z > 0.) keep = 1. - smoothstep(1. - uProtectSoft, 1. + uProtectSoft, length((t - uProtect.xy) / uProtect.zw));
    evo += uLayerEvo * m * (1. - keep);
  }
  // cloud core: slow, larger rolling + light, figures protected
  float shade = 1.;
  if (uCore.z > 0. && (uCoreEvo > 0. || uCoreShade > 0.)) {
    float keepC = uProtect.z > 0. ? 1. - smoothstep(1. - uProtectSoft, 1. + uProtectSoft, length((t - uProtect.xy) / uProtect.zw)) : 0.;
    float cm = (1. - smoothstep(.45, 1., length((t - uCore.xy) / uCore.zw))) * (1. - keepC);
    if (cm > 0.) {
      float T = uEvoTime;
      vec2 q = t * uEvoScale * .5 * vec2(1., 1.5);
      vec2 n = vec2(fbm(q + vec2(T * .7, -T * .4)) - fbm(q * 1.2 + vec2(-T * .5, T * .6) + 2.7),
                    fbm(q + vec2(-T * .4, T * .8) + 6.1) - fbm(q * .8 + vec2(T * .6, -T * .5) + 9.3));
      t += n * uCoreEvo * cm;
      float l = fbm(t * uEvoScale * .6 + vec2(T * .9, T * .35)) - .5;
      shade = 1. + l * 2. * uCoreShade * cm;
    }
  }
  if (evo > 0.) {
    vec2 q = t * uEvoScale * vec2(1., 1.6);
    float T = uEvoTime;
    vec2 n = vec2(fbm(q + vec2(T, -T * .7)) - fbm(q * 1.1 + vec2(-T * .8, T * .5) + 3.1),
                  fbm(q + vec2(-T * .6, T) + 5.2) - fbm(q * .9 + vec2(T * .5, -T * .9) + 8.4));
    t += n * evo;
  }
  float sky = (1. - smoothstep(uSkyLine - .08, uSkyLine, t.y)) * (1. - m);
  if (uFlowAmp > 0.) {
    vec2 q = t * uFlowScale;
    vec2 n = vec2(fbm(q + vec2(-uFlowTime, 0.)), fbm(q * 1.3 + vec2(-uFlowTime * 1.4, 4.7))) - .5;
    t += n * vec2(1., .45) * uFlowAmp * sky;
  }
  if (uDrift > 0. && sky > 0.001) {
    float h = clamp(t.y / uSkyLine, 0., 1.);
    float speed = mix(uDriftSpeed.x, uDriftSpeed.y, h);           // top → horizon
    float wob = (fbm(t * vec2(1.7, 4.) + uFlowTime * .5) - .5) * .9;  // the wind is not a straight line
    vec2 dir = vec2(cos(uDriftAngle + wob * .5), sin(uDriftAngle + wob * .5) * .35) * speed * uDrift * sky;
    float f1 = fract(uDriftPhase), f2 = fract(uDriftPhase + .5);
    vec3 c1 = texture2D(uImg, t - dir * f1).rgb;
    vec3 c2 = texture2D(uImg, t - dir * f2).rgb;
    return mix(c1, c2, abs(1. - 2. * f1)) * shade;
  }
  return texture2D(uImg, t).rgb * shade;
}

vec3 adjust(vec3 c){
  c = pow(max(c, 0.), vec3(1. / uGamma));
  float l = dot(c, vec3(.299, .587, .114));
  c = mix(vec3(l), c, uSat);
  c = (c - .5) * uContrast + .5 + uBright;
  return clamp(c, 0., 1.);
}

vec3 washes(vec3 c, float y){
  float t = uTopSize > 0. ? (1. - smoothstep(0., uTopSize, y)) * uTopStr : 0.;
  c = mix(c, uTopCol, t);
  float b = uBotSize > 0. ? smoothstep(1. - uBotSize, 1., y) * uBotStr : 0.;
  c = mix(c, uBotCol, b);
  return mix(c, uTopCol, uWashAll);
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);   // device px, top-left origin
  float cell = max(1., floor(uPixel * uDpr + .5));
  vec2 cc = floor(p / cell);
  vec2 sc = (cc + .5) * cell / uRes;                        // cell centre in 0..1

  vec3 src = washes(adjust(sampleImg(sc)), sc.y);
  float b = (bayer(cc) - .5) * uSpread + .5;

  vec3 d;
  if (uMode < .5) {                       // rgb levels
    float L = uLevels - 1.;
    d = floor(src * L + b) / L;
  } else if (uMode < 1.5) {               // nearest palette colour
    d = nearest(src + (b - .5) * uAmount);
  } else {                                // luminance gradient map
    float l = dot(src, vec3(.299, .587, .114));
    float f = l * (uPalN - 1.);
    float i = floor(f);
    float pick = (f - i) > b ? i + 1. : i;
    d = palAt(min(pick, uPalN - 1.));
  }

  vec3 orig = washes(adjust(sampleImg(p / uRes)), p.y / uRes.y);
  gl_FragColor = vec4(mix(orig, d, uMix), 1.);
}`;

function extractPalette(img, k, P) {
  const W = 160, H = Math.max(1, Math.round(160 * (img.naturalHeight || img.height) / (img.naturalWidth || img.width)));
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"); g.drawImage(img, 0, 0, W, H);
  const data = g.getImageData(0, 0, W, H).data, px = [];
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i] / 255, gg = data[i + 1] / 255, b = data[i + 2] / 255;
    r = Math.pow(r, 1 / P.gamma); gg = Math.pow(gg, 1 / P.gamma); b = Math.pow(b, 1 / P.gamma);
    const l = .299 * r + .587 * gg + .114 * b;
    r = l + (r - l) * P.saturation; gg = l + (gg - l) * P.saturation; b = l + (b - l) * P.saturation;
    const f = (v) => Math.min(1, Math.max(0, (v - .5) * P.contrast + .5 + P.brightness));
    px.push([f(r), f(gg), f(b)]);
  }
  // deterministic init: spread seeds across luminance quantiles
  const sorted = px.slice().sort((a, b) => (a[0] * .3 + a[1] * .59 + a[2] * .11) - (b[0] * .3 + b[1] * .59 + b[2] * .11));
  let C = Array.from({ length: k }, (_, i) => sorted[Math.floor((i + .5) / k * (sorted.length - 1))].slice());
  for (let it = 0; it < 12; it++) {
    const sum = C.map(() => [0, 0, 0, 0]);
    for (const p of px) {
      let bi = 0, bd = 1e9;
      for (let j = 0; j < k; j++) {
        const dr = (p[0] - C[j][0]) * .5, dg = (p[1] - C[j][1]) * .7, db = (p[2] - C[j][2]) * .4;
        const e = dr * dr + dg * dg + db * db; if (e < bd) { bd = e; bi = j; }
      }
      const s = sum[bi]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++;
    }
    C = C.map((c0, j) => sum[j][3] ? [sum[j][0] / sum[j][3], sum[j][1] / sum[j][3], sum[j][2] / sum[j][3]] : c0);
  }
  const toHex = (v) => "#" + v.map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
  return C.map(toHex);
}

const hex = (h) => {
  const n = parseInt(h.replace("#", ""), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
};

export function createDither(canvas, initial = {}) {
  const gl = canvas.getContext("webgl", { antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: false });
  if (!gl) throw new Error("WebGL is not available");
  const params = { ...DEFAULTS, ...initial };

  const sh = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog); gl.useProgram(prog);

  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  let imgSize = [1, 1];
  let imgEl = null, autoPal = [], autoFor = "";

  const U = {};
  ["uImg", "uRes", "uImgSize", "uDpr", "uPixel", "uMatrix", "uLevels", "uSpread", "uMix", "uMode", "uBright", "uContrast",
   "uSat", "uGamma", "uFocus", "uZoom", "uTopCol", "uBotCol", "uTopSize", "uTopStr", "uBotSize", "uBotStr", "uPalN",
   "uPal", "uAmount", "uOverscan", "uParallax", "uLayer", "uLayerFeather", "uLayerOffset", "uFlowAmp", "uFlowTime", "uSkyLine", "uFlowScale", "uDrift", "uDriftPhase", "uDriftAngle", "uDriftSpeed", "uEvoTime", "uEvoScale", "uHorizonEvo", "uLayerEvo", "uHorizonBand", "uProtect", "uProtectSoft", "uCore", "uCoreEvo", "uCoreShade", "uWashAll"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

  function draw(w, h, dpr) {
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    const P = params;
    gl.uniform1i(U.uImg, 0);
    gl.uniform2f(U.uRes, w, h);
    gl.uniform2f(U.uImgSize, imgSize[0], imgSize[1]);
    gl.uniform1f(U.uDpr, dpr);
    gl.uniform1f(U.uPixel, P.pixel);
    gl.uniform1f(U.uMatrix, P.matrix);
    gl.uniform1f(U.uLevels, Math.max(2, P.levels));
    gl.uniform1f(U.uSpread, P.spread);
    gl.uniform1f(U.uMix, P.mix);
    gl.uniform1f(U.uMode, P.mode === "rgb" ? 0 : P.mode === "palette" ? 1 : 2);
    gl.uniform1f(U.uAmount, P.amount);
    gl.uniform1f(U.uOverscan, P.overscan);
    gl.uniform2f(U.uParallax, P.parallaxX, P.parallaxY);
    gl.uniform4f(U.uLayer, P.layerX, P.layerY, P.layerRX, P.layerRY || P.layerRX);
    gl.uniform1f(U.uLayerFeather, P.layerFeather);
    gl.uniform2f(U.uLayerOffset, P.layerOffsetX, P.layerOffsetY);
    gl.uniform1f(U.uFlowAmp, P.flowAmp);
    gl.uniform1f(U.uFlowTime, P.flowTime);
    gl.uniform1f(U.uSkyLine, P.skyLine);
    gl.uniform2f(U.uFlowScale, P.flowScaleX, P.flowScaleY);
    gl.uniform1f(U.uDrift, P.driftAmount);
    gl.uniform1f(U.uDriftPhase, P.driftPhase);
    gl.uniform1f(U.uDriftAngle, P.driftAngle);
    gl.uniform2f(U.uDriftSpeed, P.driftTop, P.driftHorizon);
    gl.uniform1f(U.uEvoTime, P.evolveTime);
    gl.uniform1f(U.uEvoScale, P.evolveScale);
    gl.uniform1f(U.uHorizonEvo, P.horizonEvolve);
    gl.uniform1f(U.uLayerEvo, P.layerEvolve);
    gl.uniform2f(U.uHorizonBand, P.horizonY0, P.horizonY1);
    gl.uniform4f(U.uProtect, P.protectX, P.protectY, P.protectRX, P.protectRY || P.protectRX);
    gl.uniform1f(U.uProtectSoft, P.protectSoft);
    gl.uniform4f(U.uCore, P.coreX, P.coreY, P.coreRX, P.coreRY || P.coreRX);
    gl.uniform1f(U.uCoreEvo, P.coreEvolve);
    gl.uniform1f(U.uCoreShade, P.coreShade);
    gl.uniform1f(U.uWashAll, P.washAll);
    gl.uniform1f(U.uBright, P.brightness);
    gl.uniform1f(U.uContrast, P.contrast);
    gl.uniform1f(U.uSat, P.saturation);
    gl.uniform1f(U.uGamma, P.gamma);
    gl.uniform2f(U.uFocus, P.focusX, P.focusY);
    gl.uniform1f(U.uZoom, Math.max(1, P.zoom));
    gl.uniform3fv(U.uTopCol, hex(P.topColor));
    gl.uniform3fv(U.uBotCol, hex(P.bottomColor));
    gl.uniform1f(U.uTopSize, P.topSize); gl.uniform1f(U.uTopStr, P.topStrength);
    gl.uniform1f(U.uBotSize, P.bottomSize); gl.uniform1f(U.uBotStr, P.bottomStrength);
    const pal = (P.mode === "palette" && P.autoPalette > 1 && autoPal.length ? autoPal : P.palette).slice(0, 16);
    gl.uniform1f(U.uPalN, Math.max(2, pal.length));
    const flat = new Float32Array(48);
    for (let i = 0; i < 16; i++) flat.set(hex(pal[Math.min(i, pal.length - 1)] || "#000000"), i * 3);
    gl.uniform3fv(U.uPal, flat);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // k-means palette from the image, computed after the same colour adjustments the shader applies
  function refreshPalette() {
    const k = params.autoPalette | 0;
    const key = [k, params.brightness, params.contrast, params.saturation, params.gamma,
      (params.topStrength > 0 || params.washAll > 0) && params.topColor, params.bottomStrength > 0 && params.bottomColor].join("|");
    if (!imgEl || k < 2 || key === autoFor) return;
    autoFor = key; autoPal = extractPalette(imgEl, k, params);
    // the washes add colours the image does not have: give the dither somewhere to land
    if (params.bottomStrength > 0) autoPal.push(params.bottomColor);
    if (params.topStrength > 0 || params.washAll > 0) autoPal.push(params.topColor);
    autoPal = autoPal.slice(0, 16);
  }

  const api = {
    params,
    set(next) { Object.assign(params, next); refreshPalette(); api.render(); return api; },
    /* the palette in use (auto-extracted or given), as hex */
    get palette() { return params.mode === "palette" && params.autoPalette > 1 && autoPal.length ? autoPal.slice() : params.palette.slice(); },
    async setImage(src) {
      let el = src;
      if (typeof src === "string") {
        el = new Image(); el.crossOrigin = "anonymous"; el.src = src;
        await el.decode();
      }
      imgSize = [el.naturalWidth || el.width, el.naturalHeight || el.height];
      imgEl = el; autoFor = ""; refreshPalette();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
      api.render();
      return api;
    },
    render() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      draw(Math.max(1, Math.round(canvas.clientWidth * dpr)), Math.max(1, Math.round(canvas.clientHeight * dpr)), dpr);
    },
    /* Render at an exact pixel size (DPR 1, so `pixel` = output pixels) and return a PNG blob. */
    async exportPNG(w, h) {
      const prevW = canvas.width, prevH = canvas.height;
      draw(w, h, 1);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
      canvas.width = prevW; canvas.height = prevH; api.render();
      return blob;
    },
  };
  return api;
}
