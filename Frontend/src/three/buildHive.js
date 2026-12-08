import * as THREE from 'three';

const S = 0.3; // hex circumradius
const SQ3 = Math.sqrt(3);

const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hexPoints = (R) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 2 + (i * Math.PI) / 3; // pointy-top
    return new THREE.Vector2(Math.cos(a) * R, Math.sin(a) * R);
  });

function wallGeometry() {
  const shape = new THREE.Shape(hexPoints(S));
  shape.holes.push(new THREE.Path(hexPoints(S * 0.84).reverse()));
  return new THREE.ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false });
}

/**
 * Hanging honeycomb. Cells are laid out on a hex grid inside a teardrop,
 * with seeded (deterministic) variation in wall height, colour and honey level.
 * Returns the group plus `anchors` (drip points) and `hover` cells, all in comb-local space.
 */
export function createHive(honeyMat) {
  const rand = rng(7);
  const cells = [];
  for (let r = -9; r <= 9; r++) {
    for (let q = -9; q <= 9; q++) {
      const x = S * SQ3 * (q + r / 2), y = -S * 1.5 * r;
      const width = 2.15 * (1 + 0.25 * Math.min(0, y / 2.6));
      const d = (x / width) ** 2 + ((y + 0.2) / 2.6) ** 2;
      if (d + (rand() - 0.5) * 0.18 < 1) {
        cells.push({ x, y, h: 0.22 + rand() * 0.2, honey: rand() < 0.42, fill: 0.35 + rand() * 0.45 });
      }
    }
  }

  // Force honey into the bottom row (drip sources) and pick anchors.
  const bottom = [...cells].sort((a, b) => a.y - b.y).slice(0, 7);
  bottom.forEach((c) => { c.honey = true; c.fill = 0.8; });
  const bySide = [...bottom].sort((a, b) => a.x - b.x);
  const dripCells = [bySide[0], bySide[Math.floor(bySide.length / 2)], bySide[bySide.length - 1]];
  const upperRight = cells.filter((c) => c.honey).sort((a, b) => b.x * 0.8 + b.y * 0.4 - (a.x * 0.8 + a.y * 0.4))[0];

  const top = Math.max(...cells.map((c) => c.y)) + S;
  const group = new THREE.Group();
  const sway = new THREE.Group(); sway.position.y = top; group.add(sway); // pivot at the attachment point
  const comb = new THREE.Group(); comb.position.y = -top; sway.add(comb);

  // Instanced wax cells
  const waxMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.4,
    emissive: 0x3a1e05, emissiveIntensity: 0.3,
  });
  const baseGeo = new THREE.ExtrudeGeometry(new THREE.Shape(hexPoints(S)), { depth: 0.45, bevelEnabled: false }).translate(0, 0, -0.45);
  const walls = new THREE.InstancedMesh(wallGeometry(), waxMat, cells.length);
  const bases = new THREE.InstancedMesh(baseGeo, waxMat, cells.length);
  const palette = ['#B98236', '#A96825', '#D9B574', '#C48A2A'].map((c) => new THREE.Color(c));
  const col = new THREE.Color(), dummy = new THREE.Object3D();
  cells.forEach((c, i) => {
    col.lerpColors(palette[Math.floor(rand() * 4)], palette[Math.floor(rand() * 4)], rand());
    dummy.position.set(c.x, c.y, 0); dummy.scale.set(1, 1, c.h); dummy.updateMatrix();
    walls.setMatrixAt(i, dummy.matrix); walls.setColorAt(i, col);
    dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    bases.setMatrixAt(i, dummy.matrix); bases.setColorAt(i, col.clone().multiplyScalar(0.7));
  });

  // Glossy honey pads
  const honeyCells = cells.filter((c) => c.honey);
  const padGeo = new THREE.ExtrudeGeometry(new THREE.Shape(hexPoints(S * 0.8)), {
    depth: 0.05, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 3, curveSegments: 1,
  });
  const pads = new THREE.InstancedMesh(padGeo, honeyMat, honeyCells.length);
  honeyCells.forEach((c, i) => {
    dummy.position.set(c.x, c.y, c.h * c.fill); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); pads.setMatrixAt(i, dummy.matrix);
  });

  [walls, bases, pads].forEach((m) => { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; comb.add(m); });

  // Branch the comb hangs from + wax attachment
  const branch = new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(5.5, top + 3.4, -1.2), new THREE.Vector3(3.2, top + 1.5, -0.8),
        new THREE.Vector3(1.2, top + 0.35, -0.4), new THREE.Vector3(-0.2, top + 0.12, -0.2),
        new THREE.Vector3(-1.5, top + 0.05, -0.15),
      ]), 48, 0.09, 8),
    new THREE.MeshStandardMaterial({ color: '#493020', roughness: 0.95 })
  );
  const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshPhysicalMaterial({ color: '#A96825', roughness: 0.6, clearcoat: 0.2 }));
  cap.scale.set(1.9, 0.32, 0.45); cap.position.set(0, top - 0.05, -0.15);
  [branch, cap].forEach((m) => { m.castShadow = true; m.receiveShadow = true; comb.add(m); });

  const anchorOf = (c) => new THREE.Vector3(c.x, c.y - S * 0.95, c.h * 0.9);
  const frontOf = (c) => new THREE.Vector3(c.x, c.y, c.h);

  return {
    group, comb,
    anchors: dripCells.map(anchorOf),
    hoverCells: [frontOf(dripCells[0]), frontOf(upperRight)],
    update(t, reveal = 1) {
      sway.rotation.z = Math.sin(t * 0.4) * 0.012;
      group.rotation.y = -0.28 + Math.sin(t * 0.3) * 0.03;
      const k = 0.94 + 0.06 * reveal;
      group.scale.setScalar(k);
      group.position.y = (1 - reveal) * 0.5;
    },
  };
}
