import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createBee } from './buildBee.js';
import { createHive } from './buildHive.js';
import { createHoneyMaterial, createDrip, createFloaters, createDust } from './honeyFx.js';
import { createFlightPath, gauss } from './flightPath.js';

const CAM_Z = 11, FOV = 32, BEE_SPEED = 1.6, HOVER_SIGMA = 0.018;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Builds the whole Three.js scene inside `container` and returns a small control API.
 * Everything time-based advances with delta time. GSAP (outside) tweens `state`.
 */
export function createExperience(container, { reduced = false } = {}) {
  const mobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0); // transparent: blends into the page
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.set(0, 0, CAM_Z);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  // ── Lighting (warm key, amber fill, rim, honey glow) ──
  const hemi = new THREE.HemisphereLight(0xffd9a0, 0x2a1508, 0);
  const key = new THREE.DirectionalLight(0xffcf8a, 0);
  const rim = new THREE.DirectionalLight(0xffa83d, 0);
  rim.position.set(5, 2, -6);
  if (!mobile) {
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 });
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03;
  }
  scene.add(hemi, key, key.target, rim);

  // ── Content ──
  const root = new THREE.Group();
  scene.add(root);
  const honeyMat = createHoneyMaterial();
  const hive = createHive(honeyMat);
  root.add(hive.group);
  const glow = new THREE.PointLight(0xffb347, 0, 9, 2);
  glow.position.set(0, -0.5, 2.2);
  root.add(glow);

  const drips = [
    createDrip(honeyMat, hive.anchors[0], { period: 8, auto: false }), // triggered by the bee
    createDrip(honeyMat, hive.anchors[1], { period: 9.5, phase: 0.35 }),
    createDrip(honeyMat, hive.anchors[2], { period: 11, phase: 0.7 }),
  ];
  drips.forEach((d) => hive.comb.add(d.group));
  const floaters = createFloaters(honeyMat); root.add(floaters.group);
  const dust = createDust(mobile ? 70 : 170, pixelRatio); root.add(dust.points);

  // Hover targets in root space → flight path passes right beside them
  hive.update(0, 1);
  root.updateMatrixWorld(true);
  const toRoot = (v) => root.worldToLocal(hive.comb.localToWorld(v.clone()));
  const cellA = toRoot(hive.hoverCells[0]), cellB = toRoot(hive.hoverCells[1]);
  const offset = new THREE.Vector3(-0.3, 0.1, 1.0);
  const path = createFlightPath(cellA.clone().add(offset), cellB.clone().add(offset));

  const bee = createBee();
  const beeRig = new THREE.Group();
  beeRig.add(bee.group); root.add(beeRig); beeRig.visible = false;

  // ── State driven by GSAP (0 → 1) ──
  const state = { light: 0, hive: 0, intro: 0 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

  function applyLight(l) {
    hemi.intensity = 0.55 * l; key.intensity = 3.6 * l; rim.intensity = 2.4 * l;
    glow.intensity = 14 * l * (0.92 + 0.08 * Math.sin(time * 1.3));
    scene.environmentIntensity = 0.12 + 0.4 * l;
  }

  // ── Layout: hive sits right on wide screens, lower-centre on narrow ones ──
  function layout() {
    const w = container.clientWidth || 1, h = container.clientHeight || 1, aspect = w / h;
    renderer.setSize(w, h, false);
    camera.aspect = aspect; camera.updateProjectionMatrix();
    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAM_Z;
    if (aspect >= 1.15) { root.position.set(visH * aspect * 0.22, 0.1, 0); root.scale.setScalar(1); }
    else { root.position.set(0, -visH * 0.17, 0); root.scale.setScalar(Math.min(1, aspect * 1.35)); }
    key.position.copy(root.position).add(new THREE.Vector3(-4, 5, 7));
    key.target.position.copy(root.position);
  }

  // ── Frame update ──
  let time = 0, loopU = 0, ramp = 0, bank = 0, prevYaw = null, introDone = false, oriented = false;
  const pos = new THREE.Vector3(), dir = new THREE.Vector3(), tmp = new THREE.Vector3();
  const aim = new THREE.Object3D();

  function updateBee(dt) {
    if (state.intro <= 0.001) { beeRig.visible = false; return; }
    beeRig.visible = true;
    let hover = 0;
    if (state.intro < 1) {
      path.intro.getPoint(state.intro, pos); path.intro.getTangent(state.intro, dir);
    } else {
      if (!introDone) { introDone = true; loopU = 0; ramp = 0; }
      ramp = Math.min(1, ramp + dt / 1.4);
      const w0 = gauss(loopU, path.u0, HOVER_SIGMA), w1 = gauss(loopU, path.u1, HOVER_SIGMA);
      hover = Math.max(w0, w1);
      if (w0 > 0.6) drips[0].trigger(); // bee reaches the honey cell → a drop forms
      const ease = ramp * ramp * (3 - 2 * ramp);
      loopU = (loopU + (BEE_SPEED * (1 - 0.72 * hover) * ease * dt) / path.length) % 1;
      path.loop.getPointAt(loopU, pos); path.loop.getTangentAt(loopU, dir);
      if (hover > 0.02) { dir.lerp(tmp.copy(w0 >= w1 ? cellA : cellB).sub(pos).normalize(), hover * 0.85).normalize(); }
    }
    // hover micro-motion (deterministic)
    pos.x += Math.sin(time * 1.7) * 0.02 * (1 + hover);
    pos.y += Math.sin(time * 2.3) * 0.03 * (1 + hover);
    beeRig.position.copy(pos);

    aim.position.copy(pos); aim.lookAt(tmp.copy(pos).add(dir));
    if (!oriented) { beeRig.quaternion.copy(aim.quaternion); oriented = true; }
    else beeRig.quaternion.slerp(aim.quaternion, 1 - Math.exp(-dt * 7));

    const yaw = Math.atan2(dir.x, dir.z);
    if (prevYaw !== null && dt > 0) {
      let d = yaw - prevYaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      bank += (clamp((-d / dt) * 0.22, -0.65, 0.65) - bank) * (1 - Math.exp(-dt * 3.5));
    }
    prevYaw = yaw;
    bee.group.rotation.z = bank;
    bee.animate(time, 1);
  }

  function update(dt) {
    time += dt;
    applyLight(state.light);
    hive.update(time, state.hive);
    if (state.light > 0.6) drips.forEach((d) => d.update(dt));
    floaters.update(time); dust.update(time);
    updateBee(dt);
    pointer.sx += (pointer.x - pointer.sx) * (1 - Math.exp(-dt * 3));
    pointer.sy += (pointer.y - pointer.sy) * (1 - Math.exp(-dt * 3));
    root.rotation.y = pointer.sx * 0.08; root.rotation.x = pointer.sy * 0.04;
  }

  // Reduced motion: one still, beautifully composed frame
  function renderStill() {
    Object.assign(state, { light: 1, hive: 1, intro: 1 });
    time = 2; applyLight(1); hive.update(time, 1);
    drips[0].setPhase(0.5); drips[1].setPhase(0.3); drips[2].setPhase(0.72);
    path.loop.getPointAt(path.u0, pos); path.loop.getTangentAt(path.u0, dir);
    dir.lerp(tmp.copy(cellA).sub(pos).normalize(), 0.85).normalize();
    beeRig.visible = true; beeRig.position.copy(pos);
    aim.position.copy(pos); aim.lookAt(tmp.copy(pos).add(dir)); beeRig.quaternion.copy(aim.quaternion);
    bee.animate(0, 0); dust.update(0);
    renderer.render(scene, camera);
  }

  // ── Run loop (paused when off-screen or tab hidden) ──
  let raf = 0, last = 0, visible = true, started = false;
  const running = () => started && visible && !document.hidden && !reduced;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    update(dt);
    renderer.render(scene, camera);
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (running()) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }

  const ro = new ResizeObserver(() => { layout(); if (reduced && started) renderStill(); });
  ro.observe(container);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  io.observe(container);
  const onVis = () => sync();
  const onMove = (e) => { pointer.x = (e.clientX / innerWidth - 0.5) * 2; pointer.y = (e.clientY / innerHeight - 0.5) * 2; };
  document.addEventListener('visibilitychange', onVis);
  if (!mobile && !reduced) window.addEventListener('pointermove', onMove, { passive: true });
  layout();

  return {
    state,
    start() { started = true; if (reduced) renderStill(); else sync(); },
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        [].concat(o.material || []).forEach((m) => m.dispose());
      });
      envTex.dispose(); renderer.dispose(); canvas.remove();
    },
  };
}
