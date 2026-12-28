// Yōmu Journal 极客实验室 3D scenes (three.js r188, MIT — see
// THREE-LICENSE.txt). Modes: planet (home hero), nebula (background),
// brand (about). Loaded lazily only when a lab toggle is on.
import * as THREE from './three.module.min.js';

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function mount(host, mode, opts) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (_) {
    return null;
  }
  const primary = new THREE.Color(opts.primary || '#8b7cf6');
  const tertiary = new THREE.Color(opts.tertiary || '#4fd8c4');
  const reduceMotion = !!opts.reduceMotion;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const tier = cores >= 8 && mem >= 8 ? 2 : cores >= 4 && mem >= 4 ? 1 : 0;

  host.dataset.yomuScene = mode;
  host.style.position = 'relative';
  host.style.overflow = 'hidden';
  if (mode !== 'nebula') host.style.touchAction = 'none';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, [1, 1.5, 2][tier]));
  renderer.domElement.style.display = 'block';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
  camera.position.set(0, 1.6, mode === 'nebula' ? 30 : 15);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 1.05));
  const key = new THREE.PointLight(0xffffff, 420, 0, 1.6);
  key.position.set(12, 9, 16);
  scene.add(key);
  const rim = new THREE.PointLight(tertiary, 280, 0, 1.8);
  rim.position.set(-14, -7, -10);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);
  const tex = glowTexture();
  const spinners = [];

  // Starfield (all modes).
  {
    const count = [700, 1300, 2100][tier];
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 30 + Math.random() * 30;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph);
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    world.add(new THREE.Points(geo, new THREE.PointsMaterial({
      color: 0xbdc4ff, size: 0.2, transparent: true, opacity: 0.96, depthWrite: false,
    })));
  }
  // Nebula clouds.
  for (const [x, y, z, s, color, o] of [
    [-13, 6, -20, 44, primary, 0.36], [15, -8, -24, 52, tertiary, 0.30],
    [2, 13, -28, 40, primary, 0.24], [-4, -14, -22, 38, tertiary, 0.22],
  ]) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, color, transparent: true, opacity: mode === 'nebula' ? o : o * 0.48,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    sp.position.set(x, y, z);
    sp.scale.setScalar(s);
    world.add(sp);
    spinners.push({ obj: sp, speed: 0.014, axis: 'z' });
  }

  function orbitRing(r, tilt, color, opacity) {
    const pts = [];
    for (let i = 0; i <= 180; i++) {
      const a = (i / 180) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const ring = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
    );
    ring.rotation.x = tilt;
    ring.rotation.z = tilt * 0.55;
    world.add(ring);
    return ring;
  }
  function satellite(r, size, color, speed, tilt) {
    const pivot = new THREE.Group();
    pivot.rotation.x = tilt;
    const sat = new THREE.Mesh(
      new THREE.SphereGeometry(size, 24, 18),
      new THREE.MeshStandardMaterial({
        color, emissive: color, emissiveIntensity: 1.5, roughness: 0.3,
      }),
    );
    sat.position.set(r, 0, 0);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, color, transparent: true, opacity: 0.92,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    glow.scale.setScalar(size * 9);
    sat.add(glow);
    pivot.add(sat);
    world.add(pivot);
    spinners.push({ obj: pivot, speed, axis: 'y' });
  }

  if (mode === 'planet') {
    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(3.1, [32, 48, 64][tier], [24, 36, 48][tier]),
      new THREE.MeshStandardMaterial({
        color: primary, roughness: 0.42, metalness: 0.18,
        emissive: primary, emissiveIntensity: 0.32,
      }),
    );
    world.add(planet);
    spinners.push({ obj: planet, speed: 0.09, axis: 'y' });
    // Atmosphere shell.
    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(3.38, 48, 36),
      new THREE.MeshBasicMaterial({
        color: tertiary, transparent: true, opacity: 0.32,
        side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
      }),
    );
    world.add(atmo);
    // Surface sparkle points.
    const n = [700, 1300, 2100][tier];
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = 3.14 * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = 3.14 * Math.cos(ph);
      pos[i * 3 + 2] = 3.14 * Math.sin(ph) * Math.sin(th);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const sparkle = new THREE.Points(geo, new THREE.PointsMaterial({
      color: 0xffffff, size: 0.085, transparent: true, opacity: 0.98, depthWrite: false,
    }));
    world.add(sparkle);
    spinners.push({ obj: sparkle, speed: 0.09, axis: 'y' });
    orbitRing(4.6, 0.42, tertiary, 0.88);
    orbitRing(5.6, -0.3, primary, 0.72);
    orbitRing(6.7, 0.16, tertiary, 0.56);
    satellite(4.6, 0.42, tertiary, 0.62, 0.42);
    satellite(5.6, 0.32, primary, -0.45, -0.3);
    satellite(6.7, 0.26, tertiary, 0.3, 0.16);
  } else if (mode === 'brand') {
    // Bow / orbit emblem: twin torus loops + luminous core.
    const mat = new THREE.MeshStandardMaterial({
      color: primary, emissive: primary, emissiveIntensity: 0.75,
      roughness: 0.28, metalness: 0.35,
    });
    const left = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.34, 24, 72), mat);
    left.position.x = -1.85;
    left.rotation.set(0.5, 0.65, 0.4);
    const right = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.34, 24, 72),
      new THREE.MeshStandardMaterial({
        color: tertiary, emissive: tertiary, emissiveIntensity: 0.75,
        roughness: 0.28, metalness: 0.35,
      }));
    right.position.x = 1.85;
    right.rotation.set(-0.5, -0.65, -0.4);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.85, 36, 26),
      new THREE.MeshStandardMaterial({
        color: 0xffffff, emissive: primary, emissiveIntensity: 1.6, roughness: 0.2,
      }));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, color: primary, transparent: true, opacity: 0.97,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    glow.scale.setScalar(9);
    core.add(glow);
    const emblem = new THREE.Group();
    emblem.add(left, right, core);
    world.add(emblem);
    spinners.push({ obj: emblem, speed: 0.34, axis: 'y' });
    orbitRing(5.2, 0.42, tertiary, 0.85);
    orbitRing(6.3, -0.28, primary, 0.66);
    satellite(5.2, 0.36, tertiary, 0.55, 0.42);
    satellite(6.3, 0.28, primary, -0.38, -0.28);
  }
  // nebula mode: starfield + clouds only, pointer parallax below.

  // Drag rotate (planet/brand) / pointer parallax (nebula).
  let rotY = 0, rotX = 0, targetRotY = 0, targetRotX = 0;
  let dragging = false, lastX = 0, lastY = 0;
  const el = renderer.domElement;
  function onDown(e) { dragging = true; lastX = e.clientX; lastY = e.clientY; }
  function onMove(e) {
    if (mode === 'nebula') {
      targetRotY = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.85;
      targetRotX = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.55;
      return;
    }
    if (!dragging) return;
    targetRotY += (e.clientX - lastX) * 0.015;
    targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX + (e.clientY - lastY) * 0.015));
    lastX = e.clientX; lastY = e.clientY;
  }
  function onUp() { dragging = false; }
  if (mode === 'nebula') {
    window.addEventListener('pointermove', onMove, { passive: true });
  } else {
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
  }

  let staticFrameDrawn = false;
  function resize() {
    const w = Math.max(host.clientWidth, 1);
    const h = Math.max(host.clientHeight, 1);
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // setSize clears the canvas; in reduce-motion the loop has
    // stopped after one static frame, so repaint it here or a
    // window resize/rotation leaves a blank scene.
    if (reduceMotion && staticFrameDrawn) renderer.render(scene, camera);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let raf = 0, running = true, rafPending = false;
  const clock = new THREE.Clock();
  function frame() {
    rafPending = false;
    if (!running) return;
    raf = requestAnimationFrame(frame);
    rafPending = true;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduceMotion) {
      for (const s of spinners) s.obj.rotation[s.axis] += s.speed * dt;
      if (!dragging && mode !== 'nebula') targetRotY += dt * 0.17;
    }
    rotY += (targetRotY - rotY) * 0.11;
    rotX += (targetRotX - rotX) * 0.11;
    world.rotation.y = rotY;
    world.rotation.x = rotX;
    renderer.render(scene, camera);
    if (reduceMotion) {
      staticFrameDrawn = true;
      running = false;
      cancelAnimationFrame(raf);
      rafPending = false;
    }
  }
  frame();
  function onVis() {
    if (document.hidden) { cancelAnimationFrame(raf); rafPending = false; }
    else if (running && !rafPending) { clock.getDelta(); frame(); }
  }
  document.addEventListener('visibilitychange', onVis);

  return {
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      rafPending = false;
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
        }
      });
      renderer.dispose();
      // dispose() alone keeps the WebGL context alive; repeated
      // mount/dispose (lab toggles, theme changes) would exhaust the
      // browser's small context pool and blank older scenes.
      if (renderer.forceContextLoss) renderer.forceContextLoss();
      host.replaceChildren();
    },
  };
}

window.YomuScene3D = { mount };
