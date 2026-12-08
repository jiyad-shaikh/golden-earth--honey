import * as THREE from 'three';

/**
 * Deterministic flight paths (no randomness).
 * - `loop`: closed spline the bee circles forever. h0/h1 are the two hover
 *   points beside honey cells, spliced into the spline so the bee truly passes them.
 * - `intro`: one-off entrance from off-screen upper-right, ending exactly on the
 *   loop's start point and heading along its tangent.
 */
export function createFlightPath(h0, h1) {
  const pts = [
    [2.7, 1.5, 1.2], [1.2, 2.4, 2.4], [-1.6, 1.9, 2.6], [-3.0, 0.5, 1.7],
    h0, [-0.9, -2.1, 2.0], [0.8, -0.8, 4.4], [3.1, -0.9, 2.6],
    h1, [3.3, 0.8, -1.5],
  ].map((p) => (p.isVector3 ? p.clone() : new THREE.Vector3(...p)));

  const loop = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
  loop.arcLengthDivisions = 800;
  const start = loop.getPointAt(0);
  const tan0 = loop.getTangentAt(0);

  const intro = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(9, 5.5, 3),
      new THREE.Vector3(6, 3.4, 4.6),
      new THREE.Vector3(3.9, 2.6, 3.0),
      start.clone().addScaledVector(tan0, -0.7),
      start,
    ],
    false,
    'centripetal'
  );

  return { loop, intro, length: loop.getLength(), u0: nearestU(loop, h0), u1: nearestU(loop, h1) };
}

export function nearestU(curve, target, samples = 500) {
  let best = 0;
  let bestD = Infinity;
  const p = new THREE.Vector3();
  for (let i = 0; i < samples; i++) {
    const u = i / samples;
    const d = curve.getPointAt(u, p).distanceToSquared(target);
    if (d < bestD) { bestD = d; best = u; }
  }
  return best;
}

/** Bell curve on a circular 0–1 domain. 1 at the centre, ~0 beyond 3σ. */
export function gauss(u, centre, sigma) {
  let d = Math.abs(u - centre);
  d = Math.min(d, 1 - d);
  return Math.exp(-(d * d) / (2 * sigma * sigma));
}
