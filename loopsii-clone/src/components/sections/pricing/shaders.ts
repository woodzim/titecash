/**
 * Shader kertas untuk kartu harga: lembar yang tergulung dari satu sudut (silinder dengan
 * flap), lalu tertiup angin (gelombang + lengkung). Fragment memberi bayangan lembut ke lembar
 * di bawahnya, warna belakang kertas, dan sudut membulat.
 */
export const paperVertex = /* glsl */ `#version 300 es

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uSize;
uniform vec2 uCorner;
uniform float uFront;
uniform float uRadius;
uniform float uFlap;
uniform float uTension;
uniform float uWave;
uniform float uWaveTime;
uniform float uArc;

out vec2 vUv;
out vec3 vNormal;
out vec3 vPos;

void main() {
  vUv = uv;

  vec2 p = position.xy * uSize;
  vec2 d = -normalize(uCorner * uSize);
  float halfSpan = (abs(d.x) * uSize.x + abs(d.y) * uSize.y) * 0.5;
  float front = -halfSpan + uFront * 2.0 * halfSpan;
  float s = front - dot(p, d);
  float lift = uTension * uRadius * 0.45;
  vec3 o = vec3(p, 0.0);
  vec2 n = vec2(0.0, 1.0);

  if (s <= 0.0) {
    if (uTension > 0.0) {
      float w = uRadius * 1.6;
      o.z = lift * exp(s / w);
      n = normalize(vec2(o.z / w, 1.0));
    }
  } else {
    float r = uRadius * (1.0 - 0.35 * uTension);
    float h = r - lift;
    float theta = s / r;
    float a = min(theta, uFlap);
    float run = max(theta - uFlap, 0.0) * r;
    float q = h * sin(a) + run * cos(a);
    o.xy += d * (s - q);
    o.z = r - h * cos(a) + run * sin(a);
    n = vec2(sin(a), cos(a));
  }

  vec3 normal = vec3(d * n.x, n.y);

  if (uWave > 0.0 || uArc > 0.0) {
    vec2 wd = vec2(0.819, 0.574);
    float k = 6.2832 / (uSize.x * 0.8);
    float phase = dot(p, wd) * k + uWaveTime;
    float wave = uWave * (sin(phase) + 0.35 * sin(phase * 2.7 + 1.3));
    float dwave = uWave * k * (cos(phase) + 0.945 * cos(phase * 2.7 + 1.3));
    float hx = uSize.x * 0.5;
    float arc = uArc * (1.0 - (p.x * p.x) / (hx * hx));
    float darc = uArc * (-2.0 * p.x) / (hx * hx);
    vec2 grad = wd * dwave + vec2(darc, 0.0);
    float side = normal.z < 0.0 ? -1.0 : 1.0;
    o.z += wave + arc;
    normal = normalize(vec3(-grad, 1.0)) * side;
  }

  vNormal = normalize(mat3(modelMatrix) * normal);

  vec4 world = modelMatrix * vec4(o, 1.0);
  vPos = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`

export const paperFragment = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;
in vec3 vNormal;
in vec3 vPos;

uniform sampler2D uMap;
uniform vec2 uSize;
uniform vec2 uCorner;
uniform float uCornerRadius;
uniform vec3 uBack;
uniform vec3 uLight;
uniform float uAmbient;
uniform float uWrap;
uniform float uSheen;
uniform float uGrain;
uniform float uAlpha;
uniform float uShadowFront;
uniform float uShadow;
uniform float uShadowWidth;

out vec4 fragColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 px = (vUv - 0.5) * uSize;
  float sd = roundedBox(px, uSize * 0.5, uCornerRadius);
  float alpha = (1.0 - smoothstep(-0.75, 0.75, sd)) * uAlpha;
  if (alpha <= 0.002) discard;

  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 base = gl_FrontFacing ? texture(uMap, vUv).rgb : uBack;

  vec3 L = normalize(uLight);
  float diff = clamp((dot(n, L) + uWrap) / (1.0 + uWrap), 0.0, 1.0);
  float shade = mix(uAmbient, 1.0, diff);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, H), 0.0), 16.0) * uSheen;
  vec3 col = base * shade + spec;

  if (uShadowFront >= 0.0) {
    vec2 d = -normalize(uCorner * uSize);
    float halfSpan = (abs(d.x) * uSize.x + abs(d.y) * uSize.y) * 0.5;
    float front = -halfSpan + uShadowFront * 2.0 * halfSpan;
    float behind = front - dot(px, d);
    float sh = uShadow * exp(-max(behind, 0.0) / uShadowWidth) * step(0.0, behind);
    col *= 1.0 - sh;
  }

  col += (hash(floor(px)) - 0.5) * uGrain;

  fragColor = vec4(col * alpha, alpha);
}`
