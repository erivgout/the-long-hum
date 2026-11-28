// Found-footage finish: bloom, lens warp, chromatic bleed, tape noise and grading.
import * as THREE from 'three';

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const BRIGHT = /* glsl */ `
uniform sampler2D uTex;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec3 c = vec3(0.0);
  c += texture2D(uTex, vUv + uStep * vec2(-1.0, -1.0)).rgb;
  c += texture2D(uTex, vUv + uStep * vec2(1.0, -1.0)).rgb;
  c += texture2D(uTex, vUv + uStep * vec2(-1.0, 1.0)).rgb;
  c += texture2D(uTex, vUv + uStep * vec2(1.0, 1.0)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(0.65, 1.7, l), 1.0);
}
`;

const BLUR = /* glsl */ `
uniform sampler2D uTex;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(uTex, vUv).rgb * 0.227;
  c += (texture2D(uTex, vUv + uStep * 1.385).rgb + texture2D(uTex, vUv - uStep * 1.385).rgb) * 0.316;
  c += (texture2D(uTex, vUv + uStep * 3.23).rgb + texture2D(uTex, vUv - uStep * 3.23).rgb) * 0.0705;
  gl_FragColor = vec4(c, 1.0);
}
`;

const FINAL = /* glsl */ `
uniform sampler2D uTex;
uniform sampler2D uBloom;
uniform vec2 uRes;
uniform float uTime;
uniform float uVhs;
uniform float uFear;
uniform float uGlitch;
uniform float uFade;
uniform float uFlash;
uniform float uExposure;
uniform float uGamma;
uniform float uBlink;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 cc = uv - 0.5;
  // Wide-angle camcorder lens.
  uv = 0.5 + cc * (1.0 + 0.045 * uVhs * dot(cc, cc)) * (1.0 - 0.012 * uVhs);

  // Slow breathing of the walls when composure slips.
  uv += vec2(sin(uv.y * 9.0 + uTime * 1.3), cos(uv.x * 7.0 + uTime * 1.1)) * 0.0028 * uFear * uFear;

  float line = floor(uv.y * 240.0);
  float jitter = (hash(vec2(line, floor(uTime * 30.0))) - 0.5);
  uv.x += jitter * 0.0006 * uVhs;
  float band = step(0.93, hash(vec2(floor(uv.y * 18.0), floor(uTime * 14.0))));
  uv.x += band * uGlitch * (hash(vec2(line, uTime)) - 0.5) * 0.11;
  // A tracking bar that drifts up the picture.
  float track = smoothstep(0.045, 0.0, abs(fract(uv.y - uTime * 0.055) - 0.5));
  uv.x += track * jitter * (0.0025 * uVhs + 0.03 * uGlitch);

  float spread = (0.0006 + 0.0011 * uVhs + 0.006 * uFear * uFear + 0.016 * uGlitch) * (0.35 + dot(cc, cc) * 2.4);
  vec3 col;
  col.r = texture2D(uTex, uv + vec2(spread, 0.0)).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - vec2(spread, 0.0)).b;

  // Horizontal chroma smear.
  vec3 smear = (texture2D(uTex, uv + vec2(2.5 / uRes.x, 0.0)).rgb + texture2D(uTex, uv - vec2(3.5 / uRes.x, 0.0)).rgb) * 0.5;
  col = mix(col, smear, 0.28 * uVhs);

  col += texture2D(uBloom, uv).rgb * 0.5;
  col *= uExposure;
  col = aces(col);

  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(lum), 0.08 * uVhs + 0.55 * uFear * uFear);
  // Lifted, slightly green blacks like worn tape.
  col = col * (1.0 - 0.014 * uVhs) + vec3(0.008, 0.011, 0.007) * uVhs;

  col = pow(col, vec3(1.0 / (2.2 * uGamma)));

  float vig = smoothstep(0.98, 0.25 - 0.13 * uFear, length(cc * vec2(1.0, 0.92)) * (1.0 + uFear * 0.18));
  col *= mix(1.0, vig, 0.8);

  vec2 gp = floor(vUv * uRes / 1.6);
  float grain = hash(gp + fract(uTime * 7.31) * 311.7) - 0.5;
  col += grain * (0.028 + 0.055 * uVhs * (1.0 - lum) + 0.1 * uGlitch + 0.05 * uFear);
  col *= 1.0 - 0.05 * uVhs * (0.5 + 0.5 * sin(vUv.y * uRes.y * 2.094));
  col += track * 0.022 * uVhs * hash(gp.yx + uTime);
  col += band * uGlitch * 0.12 * hash(gp + 3.0);

  col = mix(col, vec3(0.86, 0.82, 0.68), uFlash);
  // Eyelids for waking up.
  float lid = smoothstep(uBlink * 0.62, uBlink * 0.62 - 0.14, abs(cc.y) + cc.x * cc.x * 0.35);
  col *= uBlink >= 0.999 ? 1.0 : lid;
  col *= 1.0 - uFade;
  gl_FragColor = vec4(col, 1.0);
}
`;

export class Post {
  constructor(renderer) {
    this.renderer = renderer;
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.scene = new THREE.Scene();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    const rt = (samples = 0, depth = false) => new THREE.WebGLRenderTarget(4, 4, {
      type: THREE.HalfFloatType, depthBuffer: depth, samples,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    });
    this.target = rt(4, true);
    this.bloomA = rt();
    this.bloomB = rt();
    const mat = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
    this.bright = mat(BRIGHT, { uTex: { value: null }, uStep: { value: new THREE.Vector2() } });
    this.blur = mat(BLUR, { uTex: { value: null }, uStep: { value: new THREE.Vector2() } });
    this.u = {
      uTex: { value: this.target.texture },
      uBloom: { value: this.bloomA.texture },
      uRes: { value: new THREE.Vector2() },
      uTime: { value: 0 },
      uVhs: { value: 1 },
      uFear: { value: 0 },
      uGlitch: { value: 0 },
      uFade: { value: 0 },
      uFlash: { value: 0 },
      uExposure: { value: 1.12 },
      uGamma: { value: 1 },
      uBlink: { value: 1 },
    };
    this.final = mat(FINAL, this.u);
  }

  setSize(w, h, scale) {
    const pw = Math.max(2, Math.floor(w * scale));
    const ph = Math.max(2, Math.floor(h * scale));
    this.target.setSize(pw, ph);
    this.bloomA.setSize(pw >> 2 || 1, ph >> 2 || 1);
    this.bloomB.setSize(pw >> 2 || 1, ph >> 2 || 1);
    this.u.uRes.value.set(w, h);
  }

  pass(material, target) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, this.camera);
  }

  render(scene, camera) {
    const r = this.renderer;
    r.setRenderTarget(this.target);
    r.render(scene, camera);

    const bw = this.bloomA.width;
    const bh = this.bloomA.height;
    this.bright.uniforms.uTex.value = this.target.texture;
    this.bright.uniforms.uStep.value.set(1 / this.target.width, 1 / this.target.height);
    this.pass(this.bright, this.bloomA);
    for (const spread of [1, 2.2]) {
      this.blur.uniforms.uTex.value = this.bloomA.texture;
      this.blur.uniforms.uStep.value.set(spread / bw, 0);
      this.pass(this.blur, this.bloomB);
      this.blur.uniforms.uTex.value = this.bloomB.texture;
      this.blur.uniforms.uStep.value.set(0, spread / bh);
      this.pass(this.blur, this.bloomA);
    }
    this.pass(this.final, null);
  }
}
