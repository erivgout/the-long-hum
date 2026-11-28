// One lighting model for everything. Each pixel samples the 3x3 nearest ceiling
// panels and walks the wall grid towards each of them, which gives real wall
// shadows and doorway light shafts on an endless map.
import * as THREE from 'three';
import { CELL, HEIGHT, WALL_T, DOOR_W, DOOR_H, LIGHT_SPACING, LIGHT_RADIUS, WALL_TEX, LIGHT_TEX } from '../config.js';

const f = (n) => n.toFixed(5);

const COMMON = /* glsl */ `
#define CELL ${f(CELL)}
#define ROOM_H ${f(HEIGHT)}
#define HALF_T ${f(WALL_T / 2)}
#define DOOR_HALF ${f(DOOR_W / 2 / CELL)}
#define DOOR_TOP ${f(DOOR_H)}
#define SPACING ${f(LIGHT_SPACING)}
#define L_RADIUS ${f(LIGHT_RADIUS)}
#define WALL_MASK ${WALL_TEX - 1}
#define LIGHT_MASK ${LIGHT_TEX - 1}
uniform highp sampler2D uLightTex;
uniform highp sampler2D uWallTex;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uTime;

vec3 applyFog(vec3 col, vec3 wp) {
  float d = length(wp - cameraPosition);
  float k = 1.0 - exp(-pow(d * uFogDensity, 1.7));
  return mix(col, uFogColor, k);
}
`;

const LIGHTING = /* glsl */ `
uniform vec3 uFlashPos;
uniform vec3 uFlashDir;
uniform float uFlashPower;
uniform int uShadows;
uniform vec3 uMatePos[3];
uniform vec3 uMateDir[3];
uniform float uMatePower[3];

int wallType(ivec2 c, bool vert) {
  vec2 t = texelFetch(uWallTex, c & WALL_MASK, 0).rg;
  return int((vert ? t.r : t.g) * 255.0 + 0.5);
}

// How much of the ray an edge blocks, with a soft rim near wall ends.
float edgeCover(ivec2 c, bool vert, float along, float soft, float rayY) {
  int ty = wallType(c, vert);
  float a = 0.0;
  if (ty == 1) a = 1.0;
  else if (ty == 2) a = rayY > DOOR_TOP ? 1.0 : smoothstep(DOOR_HALF - soft, DOOR_HALF + soft, abs(along - 0.5));
  float e = min(along, 1.0 - along);
  if (e < soft) {
    ivec2 axis = vert ? ivec2(0, 1) : ivec2(1, 0);
    ivec2 nc = along < 0.5 ? c - axis : c + axis;
    float b = wallType(nc, vert) == 0 ? 0.0 : 1.0;
    a = mix(b, a, 0.5 + 0.5 * e / soft);
  }
  return a;
}

float lightVisibility(vec3 p, vec3 l) {
  vec2 o = p.xz / CELL;
  vec2 d = l.xz / CELL - o;
  ivec2 cell = ivec2(floor(o));
  ivec2 stp = ivec2(d.x > 0.0 ? 1 : -1, d.y > 0.0 ? 1 : -1);
  vec2 inv = 1.0 / max(abs(d), vec2(1e-5));
  vec2 frac = o - floor(o);
  vec2 tMax = vec2(d.x > 0.0 ? 1.0 - frac.x : frac.x, d.y > 0.0 ? 1.0 - frac.y : frac.y) * inv;
  float vis = 1.0;
  for (int i = 0; i < 8; i++) {
    float s = min(tMax.x, tMax.y);
    if (s >= 1.0) break;
    float soft = 0.012 + 0.15 * s;
    float rayY = mix(p.y, l.y, s);
    if (tMax.x < tMax.y) {
      ivec2 ec = ivec2(stp.x > 0 ? cell.x + 1 : cell.x, cell.y);
      float along = clamp(o.y + d.y * s - float(cell.y), 0.0, 1.0);
      vis *= 1.0 - edgeCover(ec, true, along, soft, rayY);
      cell.x += stp.x;
      tMax.x += inv.x;
    } else {
      ivec2 ec = ivec2(cell.x, stp.y > 0 ? cell.y + 1 : cell.y);
      float along = clamp(o.x + d.x * s - float(cell.x), 0.0, 1.0);
      vis *= 1.0 - edgeCover(ec, false, along, soft, rayY);
      cell.y += stp.y;
      tMax.y += inv.y;
    }
    if (vis < 0.02) return 0.0;
  }
  return vis;
}

float aoEdge(int ty, float dist, float along) {
  if (ty == 0) return 1.0;
  if (ty == 2 && abs(along - 0.5) < DOOR_HALF) return 1.0;
  return mix(0.46, 1.0, smoothstep(0.0, 0.62, dist));
}

// Cheap ambient occlusion read straight from the wall grid.
float ambientOcclusion(vec3 p, vec3 n) {
  vec3 q = p + n * 0.05;
  ivec2 c = ivec2(floor(q.xz / CELL));
  vec2 fr = q.xz / CELL - floor(q.xz / CELL);
  float ao = 1.0;
  if (abs(n.y) > 0.6) {
    ao *= aoEdge(wallType(c, true), fr.x * CELL - HALF_T, fr.y);
    ao *= aoEdge(wallType(c + ivec2(1, 0), true), (1.0 - fr.x) * CELL - HALF_T, fr.y);
    ao *= aoEdge(wallType(c, false), fr.y * CELL - HALF_T, fr.x);
    ao *= aoEdge(wallType(c + ivec2(0, 1), false), (1.0 - fr.y) * CELL - HALF_T, fr.x);
  } else {
    ao *= mix(0.55, 1.0, smoothstep(0.0, 0.5, p.y));
    ao *= mix(0.68, 1.0, smoothstep(0.0, 0.4, ROOM_H - p.y));
    if (abs(n.x) > 0.6) {
      ao *= aoEdge(wallType(c, false), fr.y * CELL - HALF_T, 0.0);
      ao *= aoEdge(wallType(c + ivec2(0, 1), false), (1.0 - fr.y) * CELL - HALF_T, 0.0);
    } else {
      ao *= aoEdge(wallType(c, true), fr.x * CELL - HALF_T, 0.0);
      ao *= aoEdge(wallType(c + ivec2(1, 0), true), (1.0 - fr.x) * CELL - HALF_T, 0.0);
    }
  }
  return ao;
}

void shadeSurface(vec3 wp, vec3 n, float gloss, out vec3 diffuse, out vec3 specular) {
  vec3 p = wp + n * 0.035;
  p.y = clamp(p.y, 0.02, ROOM_H - 0.02);
  ivec2 base = ivec2(floor((p.xz - CELL * 0.5) / SPACING + 0.5));
  float wrap = n.y < -0.6 ? 0.9 : 0.3;
  vec3 direct = vec3(0.0);
  vec3 ambient = vec3(0.0);
  vec3 spec = vec3(0.0);
  vec3 view = normalize(cameraPosition - wp);
  vec3 refl = reflect(-view, n);
  for (int dz = -1; dz <= 1; dz++) {
    for (int dx = -1; dx <= 1; dx++) {
      ivec2 li = base + ivec2(dx, dz);
      vec3 lc = texelFetch(uLightTex, li & LIGHT_MASK, 0).rgb;
      if (lc.r + lc.g + lc.b < 0.01) continue;
      vec3 lp = vec3(float(li.x) * SPACING + CELL * 0.5, ROOM_H - 0.06, float(li.y) * SPACING + CELL * 0.5);
      vec3 L = lp - p;
      float d2 = dot(L, L);
      float dist = sqrt(d2);
      float h = clamp(1.0 - dot(L.xz, L.xz) / (L_RADIUS * L_RADIUS), 0.0, 1.0);
      ambient += lc * h * h;
      float win = clamp(1.0 - pow(dist / L_RADIUS, 4.0), 0.0, 1.0);
      if (win <= 0.0) continue;
      vec3 dir = L / dist;
      float ndl = clamp((dot(n, dir) + wrap) / (1.0 + wrap), 0.0, 1.0);
      float atten = win * win / (1.0 + 0.19 * d2);
      float e = atten * ndl;
      if (e < 0.0025) continue;
      float vis = uShadows == 1 ? lightVisibility(p, lp) : 1.0;
      direct += lc * e * vis;
      if (gloss > 0.0) spec += lc * pow(max(dot(refl, dir), 0.0), 60.0) * vis * win * gloss;
    }
  }
  float ao = ambientOcclusion(wp, n);
  diffuse = (direct * 1.72 + ambient * 0.07) * ao + vec3(0.0022, 0.002, 0.0016);
  specular = spec * 0.55;

  if (uFlashPower > 0.001) {
    vec3 L = uFlashPos - wp;
    float dist = length(L);
    vec3 dir = L / max(dist, 0.001);
    float ca = dot(-dir, uFlashDir);
    float cone = smoothstep(0.86, 0.95, ca) * 0.8 + smoothstep(0.72, 0.97, ca) * 0.2;
    cone *= 1.0 - 0.16 * smoothstep(0.975, 0.99, ca) * (1.0 - smoothstep(0.99, 0.998, ca));
    float atten = uFlashPower / (1.0 + 0.055 * dist * dist) * (1.0 - smoothstep(12.0, 24.0, dist));
    vec3 beam = vec3(1.0, 0.95, 0.84) * cone * atten;
    diffuse += beam * (max(dot(n, dir), 0.0) * 0.85 + 0.15) * 2.1;
    if (gloss > 0.0) specular += beam * pow(max(dot(refl, dir), 0.0), 50.0) * gloss;
  }

  // Other people's torches. Unlike yours, you can see their shadows.
  for (int i = 0; i < 3; i++) {
    if (uMatePower[i] <= 0.001) continue;
    vec3 L = uMatePos[i] - wp;
    float dist = length(L);
    if (dist > 14.0) continue;
    vec3 dir = L / max(dist, 0.001);
    float ca = dot(-dir, uMateDir[i]);
    float cone = smoothstep(0.84, 0.95, ca) * 0.85 + smoothstep(0.7, 0.97, ca) * 0.15;
    if (cone <= 0.001) continue;
    float atten = uMatePower[i] / (1.0 + 0.055 * dist * dist) * (1.0 - smoothstep(9.0, 14.0, dist));
    float vis = uShadows == 1 ? lightVisibility(p, uMatePos[i]) : 1.0;
    diffuse += vec3(1.0, 0.95, 0.84) * cone * atten * vis * (max(dot(n, dir), 0.0) * 0.85 + 0.15) * 2.1;
  }
}
`;

const VERT = /* glsl */ `
attribute vec3 color;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec2 vUv;
varying vec3 vLocal;
void main() {
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = mat3(modelMatrix) * normal;
  vColor = color;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SURFACE_FRAG = /* glsl */ `
${COMMON}
${LIGHTING}
uniform sampler2D uMap;
uniform float uScale;
uniform float uGloss;
uniform float uBump;
// Switches for teammates. They are uniforms, not defines, because every extra
// variant of this shader froze the game for over a second while it compiled.
uniform float uActor;
uniform float uRetro;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec2 vUv;
varying vec3 vLocal;

float h21(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 fr = fract(p);
  fr = fr * fr * (3.0 - 2.0 * fr);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), fr.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), fr.x), fr.y);
}

void main() {
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  #ifdef DECAL
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.03) discard;
  #else
    vec2 uvw = abs(n.y) > 0.6 ? vWorld.xz : (abs(n.x) > abs(n.z) ? vWorld.zy : vWorld.xy);
    vec4 tex = texture2D(uMap, uvw / uScale);
  #endif
  vec3 albedo = tex.rgb * vColor;

  if (uActor > 0.5) {
    // People move, so their grain is pinned to the body instead of the world.
    #ifndef DECAL
      albedo = vColor * 0.9;
    #endif
    float nearby = 1.0 - smoothstep(2.0, 7.0, length(vWorld - cameraPosition));
    float weave = vnoise(vLocal.xy * 240.0 + vLocal.z * 170.0) - 0.5;
    float wear = vnoise(vLocal.xy * 17.0 + vLocal.z * 23.0) - 0.5;
    albedo *= 1.0 + weave * 0.16 * nearby + wear * 0.22;
  } else {
    // Large, never-repeating water damage so the tiling does not show.
    vec2 gp = abs(n.y) > 0.6 ? vWorld.xz : vec2(vWorld.x + vWorld.z, vWorld.y * 1.6);
    float blotch = vnoise(gp * 0.55) * 0.62 + vnoise(gp * 1.9 + 17.0) * 0.28 + vnoise(gp * 6.3) * 0.1;
    float damp = smoothstep(0.56, 0.78, blotch);
    albedo *= mix(vec3(1.0), vec3(0.72, 0.64, 0.5), damp * 0.7);
    albedo *= 0.93 + 0.14 * vnoise(gp * 0.17 + 5.0);
  }

  // Fake relief: treat the painted texture's brightness as height.
  if (uBump > 0.0) {
    float hgt = dot(tex.rgb, vec3(0.33));
    vec3 dpx = dFdx(vWorld);
    vec3 dpy = dFdy(vWorld);
    vec3 r1 = cross(dpy, n);
    vec3 r2 = cross(n, dpx);
    float det = dot(dpx, r1);
    vec3 grad = sign(det) * (dFdx(hgt) * r1 + dFdy(hgt) * r2);
    float fade = 1.0 - smoothstep(3.0, 9.0, length(vWorld - cameraPosition));
    n = normalize(abs(det) * n - grad * uBump * fade);
  }

  vec3 diffuse;
  vec3 specular;
  shadeSurface(vWorld, n, uGloss, diffuse, specular);
  float gl = uGloss > 0.3 ? 1.0 : 0.6;
  vec3 col = albedo * diffuse + specular * gl;
  // Reflective tape throws your own torch straight back at you.
  if (uRetro > 0.0 && uFlashPower > 0.001) {
    vec3 toTorch = uFlashPos - vWorld;
    float range = length(toTorch);
    float beam = smoothstep(0.8, 0.96, dot(-toTorch / max(range, 0.001), uFlashDir));
    col += vec3(0.8, 0.84, 0.78) * beam * uRetro * uFlashPower * (1.0 - smoothstep(14.0, 26.0, range));
  }
  col = applyFog(col, vWorld);
  #ifdef DECAL
    gl_FragColor = vec4(col, tex.a);
  #else
    gl_FragColor = vec4(col, 1.0);
  #endif
}
`;

const PANEL_VERT = /* glsl */ `
attribute vec2 aLight;
varying vec3 vWorld;
varying vec2 vUv;
flat varying ivec2 vLight;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vUv = uv;
  vLight = ivec2(floor(aLight + 0.5));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const PANEL_FRAG = /* glsl */ `
${COMMON}
varying vec3 vWorld;
varying vec2 vUv;
flat varying ivec2 vLight;
void main() {
  vec3 lc = texelFetch(uLightTex, vLight & LIGHT_MASK, 0).rgb;
  vec2 g = fract(vUv * vec2(22.0, 11.0));
  float prism = 0.9 + 0.1 * smoothstep(0.0, 0.25, min(g.x, g.y));
  float tube = 0.82 + 0.3 * pow(abs(sin(vUv.y * 6.2831853)), 3.0);
  float rim = smoothstep(0.0, 0.03, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)) );
  vec3 col = lc * 3.1 * prism * tube * rim + vec3(0.012, 0.012, 0.01);
  float d = length(vWorld - cameraPosition);
  float k = 1.0 - exp(-pow(d * uFogDensity * 0.62, 1.7));
  gl_FragColor = vec4(mix(col, uFogColor, k), 1.0);
}
`;

const SCREEN_FRAG = /* glsl */ `
${COMMON}
uniform float uBright;
varying vec3 vWorld;
varying vec2 vUv;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 px = floor(vUv * vec2(90.0, 64.0));
  float nz = h(px + floor(uTime * 24.0) * 7.13);
  float roll = 0.75 + 0.25 * sin(vUv.y * 9.0 - uTime * 5.0);
  float scan = 0.8 + 0.2 * sin(vUv.y * 400.0);
  vec3 col = vec3(0.55, 0.62, 0.7) * nz * roll * scan * uBright;
  gl_FragColor = vec4(applyFog(col, vWorld), 1.0);
}
`;

const GLOW_FRAG = /* glsl */ `
${COMMON}
uniform sampler2D uMap;
uniform float uBright;
varying vec3 vWorld;
varying vec3 vColor;
varying vec2 vUv;
void main() {
  vec4 tex = texture2D(uMap, vUv);
  gl_FragColor = vec4(applyFog(tex.rgb * vColor * uBright, vWorld), 1.0);
}
`;

const WATER_FRAG = /* glsl */ `
${COMMON}
${LIGHTING}
varying vec3 vWorld;
vec2 rip(vec2 p, float t) {
  return vec2(
    sin(p.x * 3.1 + t * 1.1) + sin(p.x * 1.7 + p.y * 2.3 - t * 0.8) + 0.5 * sin(p.y * 6.1 + t * 1.7),
    sin(p.y * 2.7 - t * 0.9) + sin(p.x * 2.1 - p.y * 1.3 + t * 1.2) + 0.5 * sin(p.x * 5.3 - t * 1.5));
}
void main() {
  vec2 r = rip(vWorld.xz, uTime) * 0.012;
  vec3 n = normalize(vec3(r.x, 1.0, r.y));
  vec3 diffuse;
  vec3 specular;
  shadeSurface(vWorld, n, 1.6, diffuse, specular);
  vec3 view = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(view, n), 0.0), 4.0);
  vec3 col = vec3(0.02, 0.09, 0.09) * diffuse + specular + vec3(0.06, 0.12, 0.12) * fres * diffuse;
  gl_FragColor = vec4(applyFog(col, vWorld), 0.34 + fres * 0.45);
}
`;

export class Materials {
  constructor(textures, lightField) {
    this.textures = textures;
    this.shared = {
      uLightTex: { value: lightField.lightTex },
      uWallTex: { value: lightField.wallTex },
      uFogColor: { value: new THREE.Color(0.05, 0.043, 0.016) },
      uFogDensity: { value: 0.04 },
      uTime: { value: 0 },
      uFlashPos: { value: new THREE.Vector3() },
      uFlashDir: { value: new THREE.Vector3(0, 0, -1) },
      uFlashPower: { value: 0 },
      uShadows: { value: 1 },
      uMatePos: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
      uMateDir: { value: [new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -1)] },
      uMatePower: { value: [0, 0, 0] },
    };
    const t = textures;
    // metres per texture repeat, gloss, bump
    const surf = (map, scale, gloss = 0, bump = 0.02) => this.surface(map, scale, gloss, bump);
    this.list = {
      wallpaper: surf(t.wallpaper, 1.6, 0, 0.012),
      wallpaperStain: surf(t.wallpaperStain, 1.6, 0.04, 0.014),
      redpaper: surf(t.redpaper, 1.6, 0, 0.012),
      carpet: surf(t.carpet, 1.35, 0, 0.03),
      carpetBlue: surf(t.carpetBlue, 1.35, 0, 0.028),
      carpetWet: surf(t.carpetWet, 1.5, 0.35, 0.02),
      carpetRed: surf(t.carpetRed, 1.35, 0, 0.03),
      ceiling: surf(t.ceiling, 1.2, 0, 0.018),
      ceilingStain: surf(t.ceilingStain, 1.2, 0, 0.018),
      tile: surf(t.tile, 1.5, 0.5, 0.01),
      tileFloor: surf(t.tileFloor, 1.5, 0.7, 0.01),
      tileCeil: surf(t.tileCeil, 1.5, 0.1, 0.01),
      concrete: surf(t.concrete, 2.4, 0, 0.03),
      concreteFloor: surf(t.concreteFloor, 2.6, 0.14, 0.025),
      concreteCeil: surf(t.concreteCeil, 2.6, 0, 0.025),
      drywall: surf(t.drywall, 2.0, 0, 0.008),
      paint: surf(t.grime, 0.9, 0.06, 0.006),
      metal: surf(t.grime, 1.1, 0.4, 0.004),
      flat: surf(t.grime, 40, 0, 0),
    };
    // Teammates: cloth and skin, hard glossy kit, and reflective tape.
    const actor = (gloss, retro = 0) => {
      const m = this.surface(t.grime, 1, gloss, 0);
      m.uniforms.uActor.value = 1;
      m.uniforms.uRetro.value = retro;
      return m;
    };
    this.list.actor = actor(0);
    this.list.actorGloss = actor(0.55);
    this.list.actorRetro = actor(0.25, 1);
    this.list.panel = new THREE.ShaderMaterial({ uniforms: { ...this.shared }, vertexShader: PANEL_VERT, fragmentShader: PANEL_FRAG });
    this.list.screen = new THREE.ShaderMaterial({ uniforms: { ...this.shared, uBright: { value: 0.8 } }, vertexShader: VERT, fragmentShader: SCREEN_FRAG });
    this.list.water = new THREE.ShaderMaterial({ uniforms: { ...this.shared }, vertexShader: VERT, fragmentShader: WATER_FRAG, transparent: true, depthWrite: false });
    this.decals = new Map();
    this.glows = new Map();
  }

  surface(map, scale, gloss = 0, bump = 0, extra = {}) {
    return new THREE.ShaderMaterial({
      uniforms: {
        ...this.shared, uMap: { value: map }, uScale: { value: scale }, uGloss: { value: gloss }, uBump: { value: bump },
        uActor: { value: 0 }, uRetro: { value: 0 },
      },
      vertexShader: VERT,
      fragmentShader: SURFACE_FRAG,
      ...extra,
    });
  }

  // Lit, alpha-blended sticker for graffiti, chalk and puddles.
  decal(key, makeTexture, gloss = 0) {
    let m = this.decals.get(key);
    if (!m) {
      m = this.surface(makeTexture(), 1, gloss, 0, {
        defines: { DECAL: 1 }, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      });
      this.decals.set(key, m);
    }
    this.list[`decal:${key}`] = m;
    return m;
  }

  // A printed patch worn by a teammate.
  actorDecal(key, makeTexture) {
    const name = `patch:${key}`;
    if (!this.list[name]) {
      this.list[name] = this.surface(makeTexture(), 1, 0, 0, { defines: { DECAL: 1 }, transparent: true });
      this.list[name].uniforms.uActor.value = 1;
    }
    return this.list[name];
  }

  // Self-lit textured surface (exit signs, vending machine fronts).
  glow(key, makeTexture, bright = 1) {
    let m = this.glows.get(key);
    if (!m) {
      m = new THREE.ShaderMaterial({
        uniforms: { ...this.shared, uMap: { value: makeTexture() }, uBright: { value: bright } },
        vertexShader: VERT,
        fragmentShader: GLOW_FRAG,
      });
      this.glows.set(key, m);
    }
    this.list[`glow:${key}`] = m;
    return m;
  }

  get(name) {
    return this.list[name];
  }
}
