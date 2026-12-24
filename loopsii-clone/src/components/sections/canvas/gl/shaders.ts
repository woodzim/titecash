// Shader untuk canvas WebGL global (grid, reveal, footer, fluid).
// Ditulis ulang dari perilaku situs acuan.

/** Vertex shader plane layar penuh: posisi plane 1x1 diskalakan ke ukuran viewport (px). */
export const planeVertex = /* glsl */ `#version 300 es
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec2 vUv;
void main() {
  vUv = position.xy + 0.5;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}`

/** Garis grid merah muda; tebal/terang di jejak mouse (tekstur fluid), dengan area klip. */
export const gridFragment = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform sampler2D uTrail;
uniform float uCellSize;
uniform float uScroll;
uniform float uThickness;
uniform float uThicknessBoost;
uniform vec3 uColor;
uniform vec3 uColorHot;
uniform float uBaseAlpha;
uniform float uHotAlpha;
uniform vec4 uClip; // left, right, top, bottom (px)

uniform float uRevealOn;
uniform float uRevealT;
uniform float uRevealDur;
uniform float uRevealSpread;
uniform float uRevealOut;
uniform float uRevealStyle;
uniform float uRevealEase;
uniform vec2 uRevealOrigin;
uniform float uRevealSoft;
uniform float uRevealMax;

in vec2 vUv;
out vec4 fragColor;

float maskAt(vec2 px) {
  vec2 lo = vec2(uClip.x, uClip.w);
  vec2 hi = uResolution - vec2(uClip.y, uClip.z);
  vec2 inside = step(lo, px) * step(px, hi);
  return inside.x * inside.y;
}

float ease(float t) {
  t = clamp(t, 0.0, 1.0);
  int e = int(uRevealEase + 0.5);
  if (e == 1) return t < 0.5 ? 2.0 * t * t : 1.0 - pow(-2.0 * t + 2.0, 2.0) / 2.0;
  if (e == 2) return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  if (e == 3) return t < 0.5 ? 8.0 * pow(t, 4.0) : 1.0 - pow(-2.0 * t + 2.0, 4.0) / 2.0;
  if (e == 4) {
    if (t <= 0.0 || t >= 1.0) return t;
    return t < 0.5 ? pow(2.0, 20.0 * t - 10.0) / 2.0 : (2.0 - pow(2.0, -20.0 * t + 10.0)) / 2.0;
  }
  if (e == 5) return 1.0 - pow(1.0 - t, 3.0);
  if (e == 6) return t >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * t);
  if (e == 7) return -(cos(3.14159265 * t) - 1.0) / 2.0;
  return t;
}

float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }

float order(int kind, float n, float id) {
  if (kind == 1) return abs(n - 0.5) * 2.0;
  if (kind == 2) return 1.0 - abs(n - 0.5) * 2.0;
  if (kind == 3) return hash(id);
  return n;
}

float along(int origin, float a) {
  if (origin == 1) return 1.0 - a;
  if (origin == 2) return abs(a - 0.5) * 2.0;
  return a;
}

float lineReveal(float n, float id, float a, float len, bool vertical) {
  int style = int(uRevealStyle + 0.5);
  bool hiding = uRevealOut > 0.5;
  bool odd = mod(id, 2.0) > 0.5;
  int kind = 0;
  int origin = hiding ? 1 : 0;
  float at = 0.0;
  if (style == 1) { kind = hiding ? 2 : 1; origin = 2; }
  else if (style == 2) { kind = 1; origin = (!odd != hiding) ? 0 : 1; }
  else if (style == 3) { kind = vertical ? 1 : 0; at = uRevealSpread * (vertical == hiding ? 0.5 : 0.0); }
  else if (style == 4) { kind = 3; origin = odd ? 1 : 0; }
  float delay = at + uRevealSpread * order(kind, clamp(n, 0.0, 1.0), id + (vertical ? 0.0 : 5000.0));
  float p = ease((uRevealT - delay) / max(uRevealDur, 1e-4));
  float s = hiding ? 1.0 - p : p;
  return clamp((s - along(origin, a)) * len, 0.0, 1.0);
}

void main() {
  vec2 px = vUv * uResolution;
  vec2 cell = vec2(px.x, px.y - uScroll) / uCellSize;
  vec2 deriv = fwidth(cell);

  float m = maskAt(px);
  if (m < 0.001) discard;

  float spot = clamp(texture(uTrail, vUv).r, 0.0, 1.0);

  vec2 gridDist = abs(fract(cell - 0.5) - 0.5) / max(deriv, vec2(1e-5));
  float thickness = uThickness + spot * uThicknessBoost;
  float coverV = 1.0 - smoothstep(0.0, 1.0, gridDist.x - (thickness - 1.0));
  float coverH = 1.0 - smoothstep(0.0, 1.0, gridDist.y - (thickness - 1.0));

  if (uRevealOn > 0.5) {
    if (int(uRevealStyle + 0.5) == 5) {
      float d = length(vec2(px.x, uResolution.y - px.y) - uRevealOrigin);
      float r = ease(uRevealT / max(uRevealDur + uRevealSpread, 1e-4)) * uRevealMax;
      float inside = 1.0 - smoothstep(r - uRevealSoft, r, d);
      float keep = uRevealOut > 0.5 ? 1.0 - inside : inside;
      coverV *= keep;
      coverH *= keep;
    } else {
      float idV = floor(cell.x + 0.5);
      float idH = floor(cell.y + 0.5);
      float nV = idV * uCellSize / uResolution.x;
      float nH = 1.0 - (idH * uCellSize + uScroll) / uResolution.y;
      coverV *= lineReveal(nV, idV, 1.0 - vUv.y, uResolution.y, true);
      coverH *= lineReveal(nH, idH, vUv.x, uResolution.x, false);
    }
  }

  float coverage = max(coverV, coverH);
  float alpha = mix(uBaseAlpha, uHotAlpha, spot) * coverage * m;
  if (alpha < 0.001) discard;

  vec3 color = mix(uColor, uColorHot, spot);
  fragColor = vec4(color * alpha, alpha);
}`

/** Latar sel besar (hijau) yang menghilang per sel mengikuti progres. */
export const revealFragment = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uCellSize;
uniform float uProgress;
uniform float uEdge;
uniform float uJitter;
uniform vec2 uDirection;
uniform vec3 uColor;
uniform float uAlpha;

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

void main() {
  vec2 px = vUv * uResolution;
  vec2 cell = floor(px / uCellSize);
  vec2 cellCount = max(ceil(uResolution / uCellSize), vec2(1.0));
  vec2 cellPos = (cell + 0.5) / cellCount;

  vec2 dir = normalize(uDirection);
  float lo = min(dir.x, 0.0) + min(dir.y, 0.0);
  float hi = max(dir.x, 0.0) + max(dir.y, 0.0);
  float grad = (dot(cellPos, dir) - lo) / max(hi - lo, 0.0001);

  float threshold = mix(grad, hash(cell), uJitter);
  float edge = max(uEdge, 0.0001);
  float p = uProgress * (1.0 + 2.0 * edge) - edge;
  float visible = 1.0 - smoothstep(threshold - edge, threshold + edge, p);

  float a = visible * uAlpha;
  fragColor = vec4(uColor * a, a);
}`

/**
 * Footer: latar biru bertitik + figur piksel dari tekstur sumber (warna + kedalaman),
 * glyph silang muncul di jejak mouse (fluid), reveal per sel dari bawah.
 */
export const footerFragment = /* glsl */ `#version 300 es
precision highp float;

uniform sampler2D uTexture;
uniform float uHasVideo;
uniform vec2 uVideoRes;
uniform float uCellSize;
uniform vec3 uBgColor;
uniform vec3 uBgDot1;
uniform vec3 uBgDot2;
uniform vec3 uFigureColor;
uniform vec3 uCellColor;
uniform vec3 uCrossColor;
uniform float uDepthHi;
uniform float uDepthLo;
uniform float uLumaDark;
uniform float uPackScale;
uniform float uSideOff;
uniform float uJitter;
uniform float uScale;
uniform float uOffsetY;
uniform float uDotSize;
uniform float uArmW;
uniform float uPad;
uniform vec2 uSideCenter;
uniform float uSideWidth;
uniform float uSingle;
uniform float uTime;
uniform float uAnimSpeed;
uniform sampler2D uFluid;
uniform vec2 uViewport;
uniform float uFluidStrength;
uniform float uFluidSwell;
uniform float uPulse;
uniform float uPulseScramble;
uniform float uReveal;
uniform float uRevealJitter;
uniform sampler2D uFireworks;
uniform float uFireworksActive;
uniform float uVideoHide;

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

vec3 glyphColor(vec2 cellUv) {
  float vBar = step(abs(cellUv.x - 0.5), uArmW) * step(abs(cellUv.y - 0.5), 0.5 - uPad);
  float hBar = step(abs(cellUv.y - 0.5), uArmW) * step(abs(cellUv.x - 0.5), 0.5 - uPad);
  return mix(uCellColor, uCrossColor, clamp(vBar + hBar, 0.0, 1.0));
}

void main() {
  vec2 px = vUv * uViewport;
  vec2 cell = floor(px / uCellSize);
  vec2 cellUv = fract(px / uCellSize);

  vec2 sub = floor(cellUv * 2.0);
  vec2 subUv = fract(cellUv * 2.0);
  float checker = mod(cell.x + cell.y + sub.x + sub.y, 2.0);
  vec3 dotCol = mix(uBgDot1, uBgDot2, checker);
  float mask = step(max(abs(subUv.x - 0.5), abs(subUv.y - 0.5)), uDotSize);
  vec3 col = mix(uBgColor, dotCol, mask);

  vec2 cellCenter = (cell + 0.5) * uCellSize;
  float h = hash(cell + floor(uTime * uAnimSpeed) + floor(uPulse * uPulseScramble));

  vec2 fluidUv = cellCenter / uViewport;
  float energy = texture(uFluid, fluidUv).r;

  if (energy * uFluidStrength > 0.3 + h * 0.6) col = glyphColor(cellUv);

  if (uHasVideo > 0.5 && hash(cell * 2.17 + 5.3) >= uVideoHide) {
    float halfW = uViewport.x * 0.5;
    float sideIdx = uSingle > 0.5 || cellCenter.x < halfW ? 0.0 : 1.0;

    float s = min(uSideWidth / uVideoRes.x, uViewport.y / uVideoRes.y) * uScale;
    vec2 vidSize = uVideoRes * s;
    float centerX = mix(uSideCenter.x, uSideCenter.y, sideIdx);
    vec2 offset = vec2(centerX - vidSize.x * 0.5, (uViewport.y - vidSize.y) * uOffsetY);
    vec2 vidUv = (cellCenter - offset) / vidSize;

    if (vidUv.x >= 0.0 && vidUv.x <= 1.0 && vidUv.y >= 0.0 && vidUv.y <= 1.0) {
      vidUv.x = clamp(vidUv.x, 0.006, 0.994);
      float paneX = sideIdx * uSideOff + vidUv.x * uPackScale;
      vec3 vidCol = texture(uTexture, vec2(paneX, vidUv.y)).rgb;
      float depth = texture(uTexture, vec2(paneX + uPackScale, vidUv.y)).r;
      depth += (h - 0.5) * uJitter + energy * uFluidSwell;
      float luma = dot(vidCol, vec3(0.299, 0.587, 0.114));
      if (depth > uDepthHi) {
        if (luma < uLumaDark) col = glyphColor(cellUv);
        else col = uFigureColor;
      } else if (depth > uDepthLo) {
        col = glyphColor(cellUv);
      }
    }
  }

  float fwCell = 0.0;
  if (uFireworksActive > 0.5) {
    vec4 fw = texture(uFireworks, fluidUv);
    if (fw.a > 0.35 + h * 0.4) {
      col = fw.rgb / max(fw.a, 0.001);
      fwCell = 1.0;
    } else if (fw.a > 0.12 + h * 0.2) {
      col = glyphColor(cellUv);
      fwCell = 1.0;
    }
  }

  float grad = cellCenter.y / uViewport.y;
  float rh = hash(cell * 1.37 + 13.7);
  float revealT = mix(grad, rh, uRevealJitter);
  float alpha = max(step(revealT, uReveal), fwCell);

  fragColor = vec4(col * alpha, alpha);
}`

// ---- Simulasi fluid (GLSL 1, dijalankan di render target kecil) ----

export const fluidVertex = /* glsl */ `attribute vec2 uv;
attribute vec3 position;
uniform vec2 texelSize;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
  vUv = uv;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

export const fluidClear = /* glsl */ `precision highp float;
varying vec2 vUv;
uniform sampler2D uTexture;
uniform float value;
void main() { gl_FragColor = value * texture2D(uTexture, vUv); }`

export const fluidSplat = /* glsl */ `precision highp float;
varying vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;
void main() {
  vec2 p = vUv - point.xy;
  p.x *= aspectRatio;
  vec3 splat = pow(2.0, -dot(p, p) / radius) * color;
  vec3 base = texture2D(uTarget, vUv).xyz;
  gl_FragColor = vec4(base + splat, 1.0);
}`

export const fluidAdvection = /* glsl */ `precision highp float;
varying vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main() {
  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
  gl_FragColor = dissipation * texture2D(uSource, coord);
  gl_FragColor.a = 1.0;
}`

export const fluidDivergence = /* glsl */ `precision highp float;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uVelocity;
void main() {
  float L = texture2D(uVelocity, vL).x;
  float R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y;
  float B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;
  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }
  float div = 0.6 * (R - L + T - B);
  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
}`

export const fluidCurl = /* glsl */ `precision highp float;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uVelocity;
void main() {
  float L = texture2D(uVelocity, vL).y;
  float R = texture2D(uVelocity, vR).y;
  float T = texture2D(uVelocity, vT).x;
  float B = texture2D(uVelocity, vB).x;
  float vorticity = R - L - T + B;
  gl_FragColor = vec4(0.05 * vorticity, 0.0, 0.0, 1.0);
}`

export const fluidVorticity = /* glsl */ `precision highp float;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main() {
  float L = texture2D(uCurl, vL).x;
  float R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x;
  float B = texture2D(uCurl, vB).x;
  float C = texture2D(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 vel = texture2D(uVelocity, vUv).xy;
  gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
}`

export const fluidPressure = /* glsl */ `precision highp float;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  float divergence = texture2D(uDivergence, vUv).x;
  float pressure = (L + R + B + T - divergence) * 0.25;
  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
}`

export const fluidGradientSubtract = /* glsl */ `precision highp float;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  velocity.xy -= vec2(R - L, T - B);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}`
