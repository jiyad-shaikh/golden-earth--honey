import * as THREE from 'three';

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createHoneyMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: 0xe39a1e, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03,
    ior: 1.46, emissive: 0x7a3f00, emissiveIntensity: 0.35,
  });
}

const STRAND = new THREE.CylinderGeometry(0.014, 0.024, 1, 10, 1, true).translate(0, -0.5, 0); // top at origin
const BULB = new THREE.SphereGeometry(1, 24, 16);
const MAX_L = 0.85, FORM = 0.58, SEP = 0.62, G = 2.2;

/**
 * One honey drip: strand grows → bulb swells → pinches off → droplet falls.
 * `auto` drips loop on their own; non-auto drips run once per trigger().
 */
export function createDrip(material, anchor, { period = 9, phase = 0, auto = true } = {}) {
  const group = new THREE.Group();
  group.position.copy(anchor);
  const strand = new THREE.Mesh(STRAND, material);
  const bulb = new THREE.Mesh(BULB, material);
  group.add(strand, bulb);
  let timer = auto ? phase * period : -1;

  function pose(p) {
    strand.visible = bulb.visible = true;
    const r = 0.076, y0 = -(0.04 + MAX_L) - r * 0.9;
    if (p < FORM) {
      const k = smooth(0, FORM, p), L = 0.04 + k * MAX_L, br = 0.026 + k * 0.05;
      strand.scale.set(1, L, 1);
      bulb.position.set(0, -L - br * 0.9, 0);
      bulb.scale.set(br, br * (1.25 + 0.2 * k), br);
    } else if (p < SEP) {
      const j = smooth(FORM, SEP, p);
      strand.scale.set(1, (0.04 + MAX_L) * (1 - j) + 0.03 * j, 1);
      bulb.position.set(0, y0, 0);
      bulb.scale.set(r, r * 1.45, r);
    } else {
      const tf = (p - SEP) * period, v = G * tf;
      strand.scale.set(1, 0.03, 1);
      bulb.position.set(0, y0 - 0.5 * G * tf * tf, 0);
      const stretch = 1 + Math.min(v * 0.12, 0.9);
      bulb.scale.set(r * (1 - Math.min(v * 0.03, 0.25)), r * stretch, r * (1 - Math.min(v * 0.03, 0.25)));
      if (bulb.position.y < -8) bulb.visible = false;
    }
  }

  const hide = () => { strand.visible = bulb.visible = false; };
  hide();
  return {
    group,
    get active() { return timer >= 0; },
    trigger() { if (!auto && timer < 0) timer = 0; },
    setPhase(p) { pose(p); },
    update(dt) {
      if (timer < 0) return hide();
      timer += dt;
      if (timer >= period) {
        if (!auto) { timer = -1; return hide(); }
        timer -= period;
      }
      pose(timer / period);
    },
  };
}

/** A few gently bobbing droplets suspended near the comb. */
export function createFloaters(material) {
  const group = new THREE.Group();
  const defs = [[-3.2, 0.9, 1.5, 0.05], [3.4, -1.7, 1.2, 0.04], [1.9, 2.7, 1.1, 0.06], [-2.4, -2.6, 1.4, 0.035]];
  const items = defs.map(([x, y, z, r]) => {
    const m = new THREE.Mesh(BULB, material);
    m.position.set(x, y, z); m.scale.set(r, r * 1.2, r); group.add(m);
    return { m, y };
  });
  return { group, update(t) { items.forEach((it, i) => { it.m.position.y = it.y + Math.sin(t * 0.7 + i * 1.7) * 0.07; }); } };
}

/** Floating golden dust. Animated entirely in the vertex shader. */
export function createDust(count, pixelRatio) {
  const pos = new Float32Array(count * 3), seed = new Float32Array(count), size = new Float32Array(count);
  let s = 12345; // tiny seeded PRNG → same layout every load
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < count; i++) {
    pos.set([(rnd() - 0.5) * 12, (rnd() - 0.5) * 7, rnd() * 7 - 3], i * 3);
    seed[i] = rnd(); size[i] = 3 + rnd() * 5;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: pixelRatio }, uColor: { value: new THREE.Color('#D9B574') } },
    vertexShader: /* glsl */ `
      uniform float uTime; uniform float uPx; attribute float aSeed; attribute float aSize; varying float vA;
      void main() {
        vec3 p = position; float h = 7.0;
        p.y = mod(p.y + uTime * (0.05 + 0.07 * aSeed) + h * 0.5, h) - h * 0.5;
        p.x += sin(uTime * 0.25 + aSeed * 30.0) * 0.25;
        p.z += cos(uTime * 0.2 + aSeed * 17.0) * 0.2;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPx * (10.0 / -mv.z);
        vA = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.6 + aSeed) + aSeed * 40.0));
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * vA * 0.9);
      }`,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return { points, update(t) { mat.uniforms.uTime.value = t; } };
}
