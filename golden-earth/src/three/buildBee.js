import * as THREE from 'three';

/**
 * Procedural honey bee (used because no GLB asset ships with the project).
 * Head faces +Z. Wings hinge on the thorax along the body axis so they flap
 * up/down with a slight forward/back sweep. To use a GLB instead, see README note
 * in the reply: replace createBee() with a loader that returns the same API.
 */
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function abdomen() {
  const len = 0.78, n = 64, profile = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const teardrop = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.75)), 0.65);
    const rings = 1 - 0.07 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2 * 5.5)); // segment grooves
    profile.push(new THREE.Vector2(Math.max(0.004, 0.17 * teardrop * rings), t * len));
  }
  const g = new THREE.LatheGeometry(profile, 32);
  g.rotateX(-Math.PI / 2); // lathe axis → points toward the tail (-Z)

  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const amber = new THREE.Color('#E8A817'), black = new THREE.Color('#150b05'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = Math.min(1, Math.max(0, -pos.getZ(i) / len));
    const u = 0.5 - 0.5 * Math.cos(t * Math.PI * 2 * 3.3); // amber → black bands
    c.copy(amber).lerp(black, smooth(0.38, 0.62, u));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

function wingGeometry(span, chord) {
  const s = new THREE.Shape();
  s.moveTo(0, 0.02);
  s.bezierCurveTo(span * 0.25, chord * 0.35, span * 0.8, chord * 0.25, span, -chord * 0.15);
  s.bezierCurveTo(span * 0.85, -chord * 0.7, span * 0.4, -chord * 1.0, 0, -chord * 0.55);
  s.closePath();
  const g = new THREE.ShapeGeometry(s, 12);
  g.rotateX(Math.PI / 2); // lie flat in XZ, chord trailing toward -Z
  return g;
}

function veins(span, chord) {
  const p = [
    0, 0.002, -0.02, span * 0.95, 0.002, -chord * 0.12,
    0, 0.002, -0.03, span * 0.8, 0.002, -chord * 0.5,
    0, 0.002, -0.04, span * 0.5, 0.002, -chord * 0.78,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  return g;
}

export function createBee() {
  const group = new THREE.Group();

  const dark = new THREE.MeshPhysicalMaterial({ color: '#1a1008', roughness: 0.55, sheen: 0.6, sheenColor: new THREE.Color('#6b4a1f') });
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: '#0e0704', roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  const fuzz = new THREE.MeshPhysicalMaterial({
    color: '#9a6a1c', roughness: 0.9, sheen: 1, sheenColor: new THREE.Color('#ffd27a'), sheenRoughness: 0.5,
  });
  const bandMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true, roughness: 0.45, sheen: 0.6, sheenColor: new THREE.Color('#ffd27a'), clearcoat: 0.2,
  });
  const legMat = new THREE.MeshStandardMaterial({ color: '#2a1a0c', roughness: 0.7 });
  const wingMat = new THREE.MeshPhysicalMaterial({
    color: '#dfeaf5', transparent: true, opacity: 0.38, roughness: 0.15, side: THREE.DoubleSide,
    depthWrite: false, iridescence: 0.5, iridescenceIOR: 1.3,
  });
  const veinMat = new THREE.LineBasicMaterial({ color: '#7a5a2a', transparent: true, opacity: 0.4 });

  // Thorax, head, eyes
  const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 24), fuzz);
  thorax.scale.set(1, 0.95, 1.05); thorax.position.set(0, 0.02, 0.12);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 24, 18), dark);
  head.scale.set(1, 0.95, 0.92); head.position.set(0, 0, 0.36);
  const eyeGeo = new THREE.SphereGeometry(0.075, 20, 14);
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat); eyeL.position.set(0.085, 0.03, 0.37); eyeL.scale.set(0.8, 1.15, 1);
  const eyeR = eyeL.clone(); eyeR.position.x = -0.085;
  group.add(thorax, head, eyeL, eyeR);

  // Abdomen + stinger
  const abd = new THREE.Mesh(abdomen(), bandMat);
  abd.position.set(0, -0.015, -0.04);
  const sting = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.07, 8).rotateX(-Math.PI / 2), dark);
  sting.position.set(0, -0.015, -0.04 - 0.8);
  group.add(abd, sting);

  // Antennae (pivot at base so they can sway)
  const antennae = [];
  [1, -1].forEach((s) => {
    const pivot = new THREE.Group(); pivot.position.set(s * 0.04, 0.08, 0.43);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * 0.07, 0.12, 0.17), new THREE.Vector3(s * 0.15, 0.15, 0.33),
    ]);
    pivot.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.006, 6), legMat));
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), legMat); tip.position.set(s * 0.15, 0.15, 0.33);
    pivot.add(tip); group.add(pivot); antennae.push(pivot);
  });

  // Legs: 3 pairs, tucked backward as in flight
  const legs = new THREE.Group(); group.add(legs);
  [[0.2, 0.1], [0.12, 0], [0.04, -0.12]].forEach(([z, dz]) => {
    [1, -1].forEach((s) => {
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.06, -0.12, z), new THREE.Vector3(s * 0.17, -0.2, z + dz * 0.4),
        new THREE.Vector3(s * 0.2, -0.34, z + dz - 0.04), new THREE.Vector3(s * 0.19, -0.4, z + dz - 0.1),
      ]);
      legs.add(new THREE.Mesh(new THREE.TubeGeometry(c, 10, 0.008, 5), legMat));
    });
  });

  // Wings (mirrored on the left via negative scale)
  const wings = [];
  const addWing = (side, span, chord, x, y, z, phase, amp) => {
    const pivot = new THREE.Group(); pivot.position.set(side * x, y, z); pivot.scale.x = side;
    pivot.add(new THREE.Mesh(wingGeometry(span, chord), wingMat), new THREE.LineSegments(veins(span, chord), veinMat));
    group.add(pivot); wings.push({ pivot, phase, amp });
  };
  [1, -1].forEach((s) => {
    addWing(s, 0.52, 0.17, 0.07, 0.15, 0.17, 0, 0.65);
    addWing(s, 0.34, 0.11, 0.065, 0.13, 0.06, 0.4, 0.5);
  });

  group.traverse((o) => { if (o.isMesh && o.material !== wingMat) o.castShadow = true; });
  group.scale.setScalar(0.46);

  const FLAP_HZ = 14;
  return {
    group,
    /** flap: 1 = full wing beat, 0 = wings at rest (reduced motion) */
    animate(t, flap = 1) {
      const w = t * Math.PI * 2 * FLAP_HZ;
      wings.forEach(({ pivot, phase, amp }) => {
        pivot.rotation.z = flap ? 0.25 + amp * Math.sin(w + phase) : 0.55;
        pivot.rotation.y = flap ? -0.25 * Math.cos(w + phase) : -0.1;
      });
      antennae.forEach((a, i) => { a.rotation.x = Math.sin(t * 3 + i) * 0.06 * flap; });
      legs.rotation.x = Math.sin(t * 5) * 0.04 * flap;
    },
  };
}
