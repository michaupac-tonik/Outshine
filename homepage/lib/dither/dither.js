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
  // zenith: the sky darkens toward the top of the frame, applied before the dither (a multiply, like a sky's natural
  // gradient) with an edge broken by the image's own texture, so it is built from dots rather than laid on as a mask
  zenith: 0,                         // 0..1 strength (0 = off)
  zenithColor: "#7a7470",            // multiply colour at full strength
  zenithSize: 0.26,                  // how far down the frame it reaches (0..1)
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
  // ---- whirl: extra wind around a point (e.g. the cursor over the cloud) that stirs the layer into eddies
  whirl: 0,                          // 0..1 strength (0 = off)
  whirlX: 0.5, whirlY: 0.5,          // centre in image UV
  whirlR: 0.09,                      // radius in image UV (height units)
  whirlTime: 0,                      // drives the turbulence
  whirlMode: 0,                      // 0 = fine swirl (v1.14), 1 = large billows that read with the dither, wider figure protection
  coreEvolve: 0,                     // warp strength (UV), at half the evolveScale
  coreShade: 0,                      // light/shadow drifting across the puffs (0..0.2)
  coreShadeLightOnly: false,         // true: light only, no shadow (safer with strong Evolve)
  // ---- dive: the camera flies straight toward an image point; planes at different depths expand at different rates
  diveLog: 0,                        // ln(camera zoom); 0 = off (renders exactly as without the dive)
  diveTX: 0.5, diveTY: 0.5,          // image UV the camera flies toward (it stays put on screen: the vanishing point)
  diveSky: 0.28, diveHorizon: 0.4,   // depth factors: how fast each plane expands relative to the camera
  diveGround: 1.2, diveCloud: 1,     // ground: at the bottom edge (horizon → bottom ramps from diveHorizon); cloud: the moving layer
  diveFill: 1,                       // fill the sky behind the moving layer from its sides (so the cloud leaves no ghost)
  mist: 0,                           // 0..1: mist wisps flying past the camera during the dive
  mistColor: "#efe6d8",
  mistProtect: false,                // true: keep the mist off the figures (the protect ellipse, in the cloud plane)
  blur: 0,                           // image-space blur radius (UV), to keep magnified brush strokes from taking over the dither
  dissolve: 0,                       // 0..1: ordered-dither dissolve into topColor (cells switch in Bayer order)
  develop: 0,                        // 0..1: like a photograph developing: 1 = all topColor, 0 = the picture. Cells appear
                                     // darkest first, brightest last, in a scattered (hashed, not Bayer) order. 0 = off.
  liftShadows: 0,                    // 0..1, like Lightroom Shadows +100: the darker half of the tones lifted
  liftBlacks: 0,                     // 0..1, like Lightroom Blacks +100: the black point raised
  developColor: null,                // the colour of the cells not developed yet (null = topColor)
  developChaos: 0.3,                 // how much the order is scattered around the tone order (0 = strictly by tone)
  // ---- dawn: a night frame with little detail, revealed by a front of light spreading from the sun
  dawn: 1,                           // 0 = night, 1 = day (1 = off: renders as without it)
  sunX: 0.16, sunY: 0.9,             // where the light comes from, in screen space (0..1)
  nightTop: "#080c22", nightLow: "#3c4170",   // night sky, top → horizon
  nightDetail: 0.55,                 // how much of the image shows through the night (low = fewer details)
  glowColor: "#e3946a",              // the warm light running ahead of the front
  stars: 1,                          // 0..1
  dawnBuild: false,                  // true: the scene is built dot by dot — cells light up in Bayer order, near the sun and in bright areas first,
                                     // in the final palette, warm and dim at first light (the dark cells are nightTop)
  dawnLayers: 0,                     // dawnBuild: 0 = the light spreads in a circle from the sun; N > 0 = in N horizontal bands
                                     // from the horizon line (sunY) up the sky, the ground right after the horizon
  dawnMono: false,                   // true: loader style — black → greyscale (brightest first) → colour, instead of the blue night
  dawnExposure: 1,                   // mono style: 0 = black, 1 = full greyscale image (drive it before `dawn`)
  dawnBand: 0.45,                    // width of the soft edge of the light front
  nightPalette: ["#080c22", "#141a3c", "#26305e", "#3c4170", "#655d86", "#a77f8a", "#e3946a", "#f3c79a"],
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
uniform float uZenith, uZenSize; uniform vec3 uZenCol;
uniform vec4 uWhirl; uniform float uWhirlTime, uWhirlMode;
uniform vec4 uCore; uniform float uCoreEvo, uCoreShade, uShadeLightOnly;
uniform float uDawnLayers;
uniform float uDawn, uNightDetail, uStars, uPal2N, uDawnBuild, uDawnMono, uDawnExpo, uDawnBand; uniform vec2 uSun; uniform vec3 uNightTop, uNightLow, uGlowCol, uPal2[16];
uniform float uDevelop, uDevelopChaos; uniform vec2 uLift; uniform vec3 uDevelopCol;
uniform float uDiveL, uDiveFill, uMist, uMistProtect, uBlur, uDissolve; uniform vec2 uDiveT; uniform vec4 uDivePlanes; uniform vec3 uMistCol;
float gFill;   // set per plane: how much of the layer ellipse to replace with sky from its sides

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
vec3 nearestNight(vec3 c){
  vec3 best = uPal2[0]; float bd = 1e9;
  for (int i = 0; i < 16; i++) {
    if (float(i) >= uPal2N) break;
    vec3 d = (c - uPal2[i]) * vec3(.50, .70, .40);
    float e = dot(d, d);
    if (e < bd) { bd = e; best = uPal2[i]; }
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

// sky from the left and right of the layer ellipse at the same height: a clean plate behind the moving cloud
vec3 sideFill(vec2 t){
  float yy = (t.y - uLayer.y) / uLayer.w;
  float dx = uLayer.z * sqrt(max(0., 1. - yy * yy)) + .012;
  vec3 l = texture2D(uImg, vec2(uLayer.x - dx, t.y)).rgb;
  vec3 r = texture2D(uImg, vec2(uLayer.x + dx, t.y)).rgb;
  return mix(l, r, smoothstep(uLayer.x - dx, uLayer.x + dx, t.x));
}
vec3 tex(vec2 t){
  vec3 c = texture2D(uImg, t).rgb;
  if (uBlur > 0.) {
    c = (c * 2. + texture2D(uImg, t + vec2(uBlur, 0.)).rgb + texture2D(uImg, t - vec2(uBlur, 0.)).rgb
                + texture2D(uImg, t + vec2(0., uBlur * 1.6)).rgb + texture2D(uImg, t - vec2(0., uBlur * 1.6)).rgb) / 6.;
  }
  if (gFill > 0. && uLayer.z > 0.) {
    float w = (1. - smoothstep(uLayerFeather, 1., length((t - uLayer.xy) / uLayer.zw))) * gFill;
    if (w > 0.) c = mix(c, sideFill(t), w);
  }
  return c;
}

// Image colour for a screen point: parallax, the moving layer, billowing air and continuous drift.
// Drift is a flow map: two taps travel along the wind on offset phases and cross-fade,
// so the sky moves forever without the image running away or showing a seam.
float layerMask(vec2 t){
  if (uLayer.z <= 0.) return 0.;
  return 1. - smoothstep(uLayerFeather, 1., length((t - uLayer.xy) / uLayer.zw));
}
// t: image UV with the layer offset already applied; m: layer mask
vec3 shadeAt(vec2 t, float m){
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
  // whirl: a local gust over the cloud. whirlMode 0 (v1.14): a fine swirl; 1: large slow billows at the scale of the
  // cloud's own evolution, so it reads with the dither. The figures and a band under their feet are never touched.
  if (uWhirl.w > 0. && m > 0.) {
    float ia = uImgSize.x / uImgSize.y;
    vec2 d = (t - uWhirl.xy) * vec2(ia, 1.);
    float r = length(d) / uWhirl.z;
    float pr = uProtect.z > 0. ? length((t - uProtect.xy) / uProtect.zw) : 9.;
    float keepW = uWhirlMode > .5 ? 1. - smoothstep(1.55, 2.1, pr) : 1. - smoothstep(1. - uProtectSoft, 1. + uProtectSoft * 2., pr);
    float f = (1. - smoothstep(0., 1., r)); f *= f;
    f *= m * (1. - keepW) * uWhirl.w;
    if (f > 0.) {
      float T = uWhirlTime;
      if (uWhirlMode > .5) {
        vec2 q = t * uEvoScale * .6 * vec2(1., 1.4);
        vec2 n = vec2(fbm(q + vec2(T, -T * .6)) - fbm(q * 1.25 + vec2(-T * .8, T * .5) + 2.7),
                      fbm(q + vec2(-T * .5, T) + 6.1) - fbm(q * .8 + vec2(T * .6, -T * .7) + 9.3));
        float a = f * .22;
        float c = cos(a), sn = sin(a);
        d = vec2(c * d.x - sn * d.y, sn * d.x + c * d.y);
        t = uWhirl.xy + d / vec2(ia, 1.) + n * f * .028;
      } else {
        float tur = fbm(t * 14. + vec2(T * 1.3, -T * .9)) - .5;
        float a = f * (1.1 + tur * 2.2);
        float c = cos(a), sn = sin(a);
        d = vec2(c * d.x - sn * d.y, sn * d.x + c * d.y);
        vec2 n = vec2(fbm(t * 22. + vec2(-T, T * .7)) - .5, fbm(t * 22. + vec2(T * .8, T) + 4.2) - .5);
        t = uWhirl.xy + d / vec2(ia, 1.) + n * f * .02;
      }
    }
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
      float sh = l * 2. * uCoreShade * cm;
      // light only: darkening the cloud's mid-tones can make the palette dither reach for the figures' dark colours
      shade = 1. + (uShadeLightOnly > .5 ? clamp(sh, 0., .14) : sh);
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
    vec3 c1 = tex(t - dir * f1);
    vec3 c2 = tex(t - dir * f2);
    return mix(c1, c2, abs(1. - 2. * f1)) * shade;
  }
  return tex(t) * shade;
}

vec2 diveUV(vec2 t, float f){ return uDiveT + (t - uDiveT) * exp(-uDiveL * f); }
float planeF(float y){
  if (y < uSkyLine) return mix(uDivePlanes.x, uDivePlanes.y, smoothstep(0., uSkyLine, y));
  return mix(uDivePlanes.y, uDivePlanes.z, clamp((y - uSkyLine) / (1. - uSkyLine), 0., 1.));
}

vec3 sampleImg(vec2 s){
  vec2 t0 = coverUV(s) + uParallax;
  gFill = 0.;
  if (uDiveL <= 0.) {
    float m = layerMask(t0);
    return shadeAt(t0 - uLayerOffset * m, m);
  }
  // background planes: sky / horizon / ground, each expanding at its own rate (two passes to settle the depth)
  vec2 tb = diveUV(t0, planeF(t0.y));
  tb = diveUV(t0, planeF(tb.y));
  gFill = uDiveFill * smoothstep(0., .3, uDiveL);
  vec3 c = shadeAt(tb, 0.);
  gFill = 0.;
  // the main cloud and the figures: the nearest plane
  vec2 tf = diveUV(t0, uDivePlanes.w);
  float mf = layerMask(tf);
  vec2 tfo = tf - uLayerOffset * mf;
  if (mf > .001) c = mix(c, shadeAt(tfo, mf), mf);
  float mistKeep = 0.;   // figures stay clear of the mist
  if (uMistProtect > .5 && uProtect.z > 0.)
    mistKeep = 1. - smoothstep(1.25, 1.6, length((tfo - uProtect.xy) / uProtect.zw));   // wider than the figures: their square corners stick out of the ellipse
  // mist wisps passing the camera: two planes, each shows up for a stretch of the dive and grows past the lens
  if (uMist > 0.) {
    vec2 a = (t0 - uDiveT) * vec2(uImgSize.x / uImgSize.y, 1.);
    for (int i = 0; i < 2; i++) {
      float fi = float(i);
      float f = 1.7 + fi * .9;
      float L0 = .35 + fi * .55;                                  // where in the dive this plane passes
      float w = smoothstep(L0, L0 + .45, uDiveL) * (1. - smoothstep(L0 + .6, L0 + 1.1, uDiveL));
      if (w <= 0.) continue;
      vec2 q = a * exp(-uDiveL * f) * (9. + fi * 4.) + vec2(fi * 17.3 + uFlowTime * .8, fi * 5.1);
      float dens = smoothstep(.48, .78, fbm(q) * .7 + fbm(q * 2.3 + 3.7) * .3);
      c = mix(c, uMistCol, dens * w * uMist * (1. - mistKeep));
    }
  }
  return c;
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
  if (uLift.x + uLift.y > 0.) {           // Lightroom-like Shadows / Blacks
    float ll = dot(src, vec3(.299, .587, .114));
    src += uLift.x * .32 * (1. - smoothstep(.05, .7, ll)) * (1. - src);   // shadows: lift the lower tones toward light
    src = mix(vec3(uLift.y * .2), vec3(1.), src);                          // blacks: raise the black point
  }
  if (uZenith > 0.) {
    vec2 tz = coverUV(sc);
    float yz = sc.y + (fbm(tz * vec2(5., 9.)) - .5) * .09;          // the edge follows the sky's texture
    float k = clamp(1. - yz / uZenSize, 0., 1.); k = pow(k, 1.6);   // long, soft falloff (no visible band)
    float l = dot(src, vec3(.299, .587, .114));
    k *= uZenith * mix(.75, 1., smoothstep(.4, .85, l));             // bright sky darkens most, the figures barely
    src *= mix(vec3(1.), uZenCol, k);
  }
  float b = (bayer(cc) - .5) * uSpread + .5;

  // dawn, built by the dither: each cell lights up once local progress passes its Bayer threshold
  if (uDawn < 1. && uDawnBuild > .5) {
    float dist = length((sc - uSun) * vec2(uRes.x / uRes.y, 1.));
    if (uDawnLayers > .5) {
      // layered: bands fill one after another, each with a slight sweep from the sun's side
      float dv = sc.y < uSun.y ? (uSun.y - sc.y) / uSun.y : (sc.y - uSun.y) / max(.05, 1. - uSun.y) * .35;
      float band = floor(dv * uDawnLayers) / uDawnLayers;
      dist = band * 1.35 + abs(sc.x - uSun.x) * .3;
    }
    float l = dot(src, vec3(.299, .587, .114));
    float lp = clamp((uDawn * (2.05 + uDawnBand) - .4 - dist) / uDawnBand + (l - .55) * .8, 0., 1.);
    if (bayer(cc) >= lp) { gl_FragColor = vec4(uNightTop, 1.); return; }
    float warm = (1. - smoothstep(.15, 1., lp)) * (1. - uDawn * .5);
    src = mix(src, src * vec3(1., .66, .46) * .72, warm);   // first light: warm and dim, then the final colour
  }
  // dawn: cells behind the light front show the day frame, the rest the night (switching in Bayer order)
  if (uDawn < 1. && uDawnBuild < .5) {
    float dist = length((sc - uSun) * vec2(uRes.x / uRes.y, 1.));
    float R = mix(-.25, 1.5 + uDawnBand, uDawn);   // ends past the farthest corner, whatever the band
    float rv = 1. - smoothstep(R - uDawnBand, R, dist);
    if (bayer(cc) >= rv && uDawnMono > .5) {
      // loader: black, then the greyscale image surfaces brightest-first, then colour arrives with the front
      float l = dot(src, vec3(.299, .587, .114));
      float ex = uDawnExpo;
      float g = l * smoothstep(1. - ex, 1. - ex + .4, l) * ex;
      gl_FragColor = vec4(nearestNight(vec3(g) + (b - .5) * uAmount * min(1., ex * 3.)), 1.);
      return;
    }
    if (bayer(cc) >= rv) {
      float l = dot(src, vec3(.299, .587, .114));
      vec3 n = mix(uNightTop, uNightLow, smoothstep(0., .95, sc.y));
      n += (l - .62) * uNightDetail * vec3(.55, .6, .85);
      // warm light running ahead of the front, hugging the horizon
      float g = smoothstep(0., .2, uDawn) * (1. - smoothstep(R - .2, R + .7, dist)) * mix(.35, 1., smoothstep(.2, .9, sc.y));
      n = mix(n, uGlowCol, clamp(g * .8, 0., .85));
      // a few stars on a fixed grid (CSS px), fading out as the light comes
      vec2 sg = floor(p / (uDpr * 7.));
      float h = hash(sg + 3.7);
      float star = step(.9965, h) * (1. - smoothstep(.45, .75, sc.y)) * (1. - smoothstep(.0, .45, uDawn)) * uStars;
      n = mix(n, vec3(.93, .92, 1.), star * (.65 + .35 * sin(uFlowTime * 30. + h * 90.)));
      gl_FragColor = vec4(nearestNight(n + (b - .5) * uAmount), 1.);
      return;
    }
  }

  vec3 d;
  if (uDissolve > 0. && bayer(cc) < uDissolve) { gl_FragColor = vec4(uTopCol, 1.); return; }
  if (uDevelop > 0.) {                    // developing: each cell's turn = its tone (dark first) plus a scatter
    float tone = smoothstep(.12, .92, dot(adjust(sampleImg(sc)), vec3(.299, .587, .114)));   // the picture's own tone, before any wash
    float turn = mix(tone, hash(cc + 17.3), uDevelopChaos) * .999;
    if (turn >= 1. - uDevelop) { gl_FragColor = vec4(uDevelopCol, 1.); return; }
  }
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
   "uPal", "uAmount", "uOverscan", "uParallax", "uLayer", "uLayerFeather", "uLayerOffset", "uFlowAmp", "uFlowTime", "uSkyLine", "uFlowScale", "uDrift", "uDriftPhase", "uDriftAngle", "uDriftSpeed", "uEvoTime", "uEvoScale", "uHorizonEvo", "uLayerEvo", "uHorizonBand", "uProtect", "uProtectSoft", "uCore", "uZenith", "uZenSize", "uZenCol", "uWhirl", "uWhirlTime", "uWhirlMode", "uCoreEvo", "uCoreShade", "uShadeLightOnly", "uWashAll", "uDiveL", "uDiveFill", "uMist", "uMistProtect", "uBlur", "uDissolve", "uDevelop", "uDevelopChaos", "uDevelopCol", "uLift", "uDiveT", "uDivePlanes", "uMistCol", "uDawn", "uDawnLayers", "uDawnBuild", "uDawnMono", "uDawnExpo", "uDawnBand", "uNightDetail", "uStars", "uPal2N", "uSun", "uNightTop", "uNightLow", "uGlowCol", "uPal2"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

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
    gl.uniform1f(U.uZenith, P.zenith || 0);
    gl.uniform1f(U.uZenSize, P.zenithSize);
    gl.uniform3fv(U.uZenCol, hex(P.zenithColor));
    gl.uniform4f(U.uWhirl, P.whirlX, P.whirlY, P.whirlR, P.whirl);
    gl.uniform1f(U.uWhirlTime, P.whirlTime);
    gl.uniform1f(U.uWhirlMode, P.whirlMode || 0);
    gl.uniform1f(U.uCoreShade, P.coreShade);
    gl.uniform1f(U.uShadeLightOnly, P.coreShadeLightOnly ? 1 : 0);
    gl.uniform1f(U.uWashAll, P.washAll);
    gl.uniform1f(U.uDiveL, P.diveLog);
    gl.uniform1f(U.uDiveFill, P.diveFill);
    gl.uniform2f(U.uDiveT, P.diveTX, P.diveTY);
    gl.uniform4f(U.uDivePlanes, P.diveSky, P.diveHorizon, P.diveGround, P.diveCloud);
    gl.uniform1f(U.uMist, P.mist);
    gl.uniform1f(U.uMistProtect, P.mistProtect ? 1 : 0);
    gl.uniform3fv(U.uMistCol, hex(P.mistColor));
    gl.uniform1f(U.uBlur, P.blur);
    gl.uniform1f(U.uDissolve, P.dissolve);
    gl.uniform1f(U.uDevelop, P.develop || 0);
    gl.uniform1f(U.uDevelopChaos, P.developChaos ?? .3);
    gl.uniform2f(U.uLift, P.liftShadows || 0, P.liftBlacks || 0);
    gl.uniform3fv(U.uDevelopCol, hex(P.developColor || P.topColor));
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
    gl.uniform1f(U.uDawn, P.dawn);
    gl.uniform1f(U.uDawnMono, P.dawnMono ? 1 : 0);
    gl.uniform1f(U.uDawnBuild, P.dawnBuild ? 1 : 0);
    gl.uniform1f(U.uDawnLayers, P.dawnLayers || 0);
    gl.uniform1f(U.uDawnExpo, P.dawnExposure);
    gl.uniform1f(U.uDawnBand, P.dawnBand);
    gl.uniform2f(U.uSun, P.sunX, P.sunY);
    gl.uniform3fv(U.uNightTop, hex(P.nightTop));
    gl.uniform3fv(U.uNightLow, hex(P.nightLow));
    gl.uniform3fv(U.uGlowCol, hex(P.glowColor));
    gl.uniform1f(U.uNightDetail, P.nightDetail);
    gl.uniform1f(U.uStars, P.stars);
    const np = (P.nightPalette || []).slice(0, 16);
    gl.uniform1f(U.uPal2N, Math.max(1, np.length));
    const flat2 = new Float32Array(48);
    for (let i = 0; i < 16; i++) flat2.set(hex(np[Math.min(i, np.length - 1)] || "#000000"), i * 3);
    gl.uniform3fv(U.uPal2, flat2);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // k-means palette from the image, computed after the same colour adjustments the shader applies
  function refreshPalette() {
    const k = params.autoPalette | 0;
    const key = [k, params.brightness, params.contrast, params.saturation, params.gamma,
      (params.topStrength > 0 || params.washAll > 0) && params.topColor, params.bottomStrength > 0 && params.bottomColor,
      params.zenith > 0 && params.zenithColor].join("|");
    if (!imgEl || k < 2 || key === autoFor) return;
    autoFor = key; autoPal = extractPalette(imgEl, k, params);
    // the washes add colours the image does not have: give the dither somewhere to land
    if (params.bottomStrength > 0) autoPal.push(params.bottomColor);
    if (params.topStrength > 0 || params.washAll > 0) autoPal.push(params.topColor);
    // zenith: the lightest image colour (the sky) darkened at full and half strength, so the darker sky has colours to land on
    if (params.zenith > 0) {
      const h2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
      const lum = (c) => .299 * c[0] + .587 * c[1] + .114 * c[2];
      const sky = autoPal.slice(0, params.autoPalette | 0).map(h2).sort((a, b) => lum(b) - lum(a))[0];
      const zc = h2(params.zenithColor);
      for (const s of [params.zenith, params.zenith * .45]) autoPal.push("#" + sky.map((v, i) => Math.round(v * (1 - s + s * zc[i] / 255)).toString(16).padStart(2, "0")).join(""));
    }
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
