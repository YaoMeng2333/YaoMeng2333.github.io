// Yōmu Journal 极客实验室 3D scenes (three.js r188, MIT — see
// THREE-LICENSE.txt). Modes: planet (home hero), nebula (background),
// brand (about), cthulhu (urban-legend easter egg being). Loaded lazily
// only when a lab toggle / the legend is on.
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
  // cthulhu is a full-page overlay: it must never intercept browsing.
  // Interaction arrives via passive window listeners instead.
  const passive = mode === 'nebula' || mode === 'cthulhu';
  if (passive) host.style.pointerEvents = 'none';
  if (!passive) host.style.touchAction = 'none';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, [1, 1.5, 2][tier]));
  renderer.domElement.style.display = 'block';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
  camera.position.set(0, 1.6, mode === 'nebula' ? 30 : mode === 'cthulhu' ? 17.5 : 15);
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
  // --- Cthulhu: the being itself, procedural true-3D -------------------
  // Octopus head, tentacle beard, bat wings, clawed arms, glowing eyes
  // that track the reader, and a starfield of eyes. Ghost-translucent
  // so text underneath stays readable; bounded mesh counts, shared
  // geometries/materials, zero new dependencies.
  let beingAnim = null;
  if (mode === 'cthulhu') {
    const flesh = new THREE.MeshStandardMaterial({
      color: 0x17503a, emissive: 0x07301f, emissiveIntensity: 0.9,
      roughness: 0.5, metalness: 0.08, transparent: true, opacity: 0.66,
    });
    const fleshDark = new THREE.MeshStandardMaterial({
      color: 0x0b2e21, emissive: 0x041a11, emissiveIntensity: 0.8,
      roughness: 0.62, transparent: true, opacity: 0.72,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x0e3b2a, emissive: 0x06231a, emissiveIntensity: 0.7,
      roughness: 0.7, transparent: true, opacity: 0.5,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const eyeWhite = new THREE.MeshStandardMaterial({
      color: 0xd8f5e4, emissive: 0x9fe8c8, emissiveIntensity: 0.85,
      roughness: 0.25, transparent: true, opacity: 0.92,
    });
    const irisMat = new THREE.MeshStandardMaterial({
      color: 0x8c2b2b, emissive: 0xe5484d, emissiveIntensity: 1.5, roughness: 0.3,
    });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x010805 });
    const clawMat = new THREE.MeshStandardMaterial({
      color: 0xc9e8d8, emissive: 0x2e7d5b, emissiveIntensity: 0.35,
      roughness: 0.35, transparent: true, opacity: 0.8,
    });
    const unitSphere = new THREE.SphereGeometry(1, 20, 14);
    const unitCone = new THREE.ConeGeometry(1, 1, 12);
    function ball(mat, sx, sy, sz, x, y, z) {
      const m = new THREE.Mesh(unitSphere, mat);
      m.scale.set(sx, sy, sz);
      m.position.set(x, y, z);
      return m;
    }
    // One articulated tentacle: nested pivots, tapering segments with
    // sucker rings, animated by per-joint sine sway.
    const tentacles = [];
    function tentacle(root, len, radius, phase, droop) {
      const joints = [];
      let parent = root;
      const segs = 7;
      for (let i = 0; i < segs; i++) {
        const pivot = new THREE.Group();
        pivot.position.y = i === 0 ? 0 : -len / segs;
        const r = radius * (1 - (i / segs) * 0.72);
        const seg = ball(i % 2 ? fleshDark : flesh, r, len / segs * 0.72, r, 0, -len / segs / 2, 0);
        pivot.add(seg);
        const sucker = new THREE.Mesh(new THREE.TorusGeometry(r * 0.55, r * 0.16, 8, 18), clawMat);
        sucker.position.set(0, -len / segs / 2, r * 0.82);
        pivot.add(sucker);
        parent.add(pivot);
        joints.push(pivot);
        parent = pivot;
      }
      tentacles.push({ joints, phase, droop });
      return root;
    }

    const being = new THREE.Group();
    being.position.y = -0.7;
    world.add(being);

    // Torso: hulking, half-submerged in the deep.
    being.add(ball(fleshDark, 2.5, 3.1, 1.9, 0, -2.6, -0.4));
    being.add(ball(flesh, 1.9, 2.2, 1.5, 0, -1.7, 0.35));
    // Head: elongated octopus skull + brow + cheeks.
    const head = new THREE.Group();
    head.position.set(0, 1.9, 0.2);
    being.add(head);
    head.add(ball(flesh, 1.85, 2.35, 1.75, 0, 0.55, 0));
    head.add(ball(fleshDark, 1.95, 0.62, 1.2, 0, 1.05, 0.75)); // brow ridge
    head.add(ball(flesh, 0.72, 0.9, 0.7, -1.35, -0.35, 0.55));
    head.add(ball(flesh, 0.72, 0.9, 0.7, 1.35, -0.35, 0.55));
    // Eyes: they watch the reader. Pupils offset toward the pointer.
    const eyes = [];
    for (const side of [-1, 1]) {
      const eye = new THREE.Group();
      eye.position.set(side * 0.82, 0.72, 1.52);
      eye.add(ball(eyeWhite, 0.42, 0.34, 0.3, 0, 0, 0));
      const iris = ball(irisMat, 0.21, 0.21, 0.12, 0, 0, 0.24);
      const pupil = ball(pupilMat, 0.1, 0.16, 0.06, 0, 0, 0.34);
      eye.add(iris, pupil);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, color: 0xe5484d, transparent: true, opacity: 0.55,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      glow.scale.setScalar(2.1);
      eye.add(glow);
      head.add(eye);
      eyes.push({ eye, iris, pupil, side });
    }
    // Tentacle beard: nine feelers from the mouth.
    for (let i = 0; i < 9; i++) {
      const a = (i / 8 - 0.5) * 1.9;
      const root = new THREE.Group();
      root.position.set(Math.sin(a) * 1.25, -0.75 - Math.abs(Math.sin(a)) * 0.25, 1.05 + Math.cos(a) * 0.45);
      root.rotation.z = Math.sin(a) * 0.55;
      root.rotation.x = 0.35;
      head.add(root);
      tentacle(root, 3.4 - Math.abs(i - 4) * 0.22, 0.3, i * 1.37, 0.16);
    }
    // Arms ending in three claws each.
    const arms = [];
    for (const side of [-1, 1]) {
      const arm = new THREE.Group();
      arm.position.set(side * 2.2, -0.9, 0.3);
      arm.rotation.z = side * 0.85;
      const upper = ball(flesh, 0.62, 1.7, 0.62, 0, -1.2, 0);
      arm.add(upper);
      const hand = new THREE.Group();
      hand.position.set(0, -2.7, 0.2);
      hand.add(ball(fleshDark, 0.55, 0.7, 0.5, 0, 0, 0));
      for (let c = -1; c <= 1; c++) {
        const claw = new THREE.Mesh(unitCone, clawMat);
        claw.scale.set(0.16, 1.15, 0.16);
        claw.position.set(c * 0.38, -0.95, 0.1);
        claw.rotation.x = Math.PI; // point down
        claw.rotation.z = c * 0.34;
        hand.add(claw);
      }
      arm.add(hand);
      being.add(arm);
      arms.push({ arm, side });
    }
    // Bat wings: scalloped membrane shapes, flapping slowly.
    const wings = [];
    for (const side of [-1, 1]) {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.quadraticCurveTo(2.6, 2.2, 5.6, 2.9);
      shape.quadraticCurveTo(4.7, 1.5, 4.9, 0.4);
      shape.quadraticCurveTo(3.9, 1.1, 3.6, -0.5);
      shape.quadraticCurveTo(2.7, 0.5, 2.3, -1.1);
      shape.quadraticCurveTo(1.2, -0.2, 0, -1.3);
      shape.closePath();
      const wing = new THREE.Mesh(new THREE.ShapeGeometry(shape, 12), wingMat);
      const pivot = new THREE.Group();
      pivot.position.set(side * 1.5, 0.7, -1.1);
      pivot.scale.x = side;
      pivot.add(wing);
      being.add(pivot);
      wings.push({ pivot, side });
    }
    // Star-eyes: the whole sky is eyes (3D this time).
    const starEyes = [];
    const eyeShell = [16, 22, 28][tier];
    for (let i = 0; i < eyeShell; i++) {
      const th = (i / eyeShell) * Math.PI * 2 + (i % 5) * 0.37;
      const ph = 0.5 + ((i * 0.618) % 1) * 1.9;
      const r = 21 + (i % 4) * 2.2;
      const g = new THREE.Group();
      g.position.set(
        r * Math.sin(ph) * Math.cos(th),
        r * Math.cos(ph) * 0.72,
        -Math.abs(r * Math.sin(ph) * Math.sin(th)) - 4,
      );
      const s = 0.55 + (i % 3) * 0.3;
      g.add(ball(eyeWhite, s, s * 0.72, s * 0.4, 0, 0, 0));
      const iris = ball(irisMat, s * 0.42, s * 0.42, s * 0.2, 0, 0, s * 0.34);
      const pupil = ball(pupilMat, s * 0.2, s * 0.34, s * 0.1, 0, 0, s * 0.48);
      g.add(iris, pupil);
      g.lookAt(0, 0, 17.5);
      world.add(g);
      starEyes.push({ g, iris, pupil, phase: i * 2.39 });
    }
    // Edge tentacles crawling in from the deep.
    for (let i = 0; i < 6; i++) {
      const side = i % 2 ? 1 : -1;
      const root = new THREE.Group();
      root.position.set(side * 10.5, -5.5 + Math.floor(i / 2) * 4.6, -2.5);
      root.rotation.z = side * 1.85;
      world.add(root);
      tentacle(root, 5.2, 0.42, i * 2.11, 0.1);
    }

    let elapsed = 0;
    beingAnim = {
      update(dt, pointer, stir) {
        elapsed += dt;
        const t = elapsed;
        const amp = 1 + stir * 2.6; // a tap anywhere stirs it
        // Breathing + slow bob + lean toward the reader.
        const breath = 1 + Math.sin(t * 0.55) * 0.022 + stir * 0.05;
        being.scale.set(breath, breath, breath);
        being.position.y = -0.7 + Math.sin(t * 0.4) * 0.22;
        being.rotation.y += ((pointer.x * 0.34) - being.rotation.y) * 0.045;
        head.rotation.y += ((pointer.x * 0.5) - head.rotation.y) * 0.06;
        head.rotation.x += ((pointer.y * 0.32) - head.rotation.x) * 0.06;
        // Blink (rare, slow) + pupils track the pointer.
        const blinkCycle = (t * 0.11) % 1;
        const openness = blinkCycle < 0.03
          ? 0.15 + 0.85 * Math.abs(Math.sin(blinkCycle / 0.03 * Math.PI))
          : 1;
        for (const e of eyes) {
          e.eye.scale.y = openness * (1 + stir * 0.35);
          e.iris.position.x = pointer.x * 0.13;
          e.iris.position.y = -pointer.y * 0.1;
          e.pupil.position.x = pointer.x * 0.15;
          e.pupil.position.y = -pointer.y * 0.11;
        }
        for (const se of starEyes) {
          const c = (t * 0.07 + se.phase) % 1;
          se.g.scale.y = c < 0.025 ? 0.18 : 1;
          se.iris.position.x = pointer.x * 0.16;
          se.pupil.position.x = pointer.x * 0.19;
          se.iris.position.y = -pointer.y * 0.12;
          se.pupil.position.y = -pointer.y * 0.14;
        }
        for (const tn of tentacles) {
          tn.joints.forEach((joint, j) => {
            joint.rotation.x = Math.sin(t * 1.15 + tn.phase + j * 0.75) * 0.14 * amp + tn.droop;
            joint.rotation.z = Math.cos(t * 0.9 + tn.phase * 1.3 + j * 0.6) * 0.13 * amp;
          });
        }
        for (const w of wings) {
          w.pivot.rotation.z = Math.sin(t * 0.7) * 0.16 * amp + stir * 0.3;
          w.pivot.rotation.y = -0.35 + Math.cos(t * 0.7) * 0.1;
        }
        for (const a of arms) {
          a.arm.rotation.z = a.side * (0.85 + Math.sin(t * 0.5 + a.side) * 0.07 + stir * 0.22);
          a.arm.rotation.x = Math.cos(t * 0.45 + a.side * 2) * 0.08;
        }
      },
    };
  }
  // nebula mode: starfield + clouds only, pointer parallax below.

  // Drag rotate (planet/brand) / pointer parallax (nebula).
  let rotY = 0, rotX = 0, targetRotY = 0, targetRotX = 0;
  let dragging = false, lastX = 0, lastY = 0;
  // Cthulhu interaction: normalized pointer (-1..1) the eyes follow,
  // and a stir impulse any tap anywhere raises (passive, never blocks).
  const pointer = { x: 0, y: 0 };
  let stir = 0;
  const el = renderer.domElement;
  function onDown(e) { dragging = true; lastX = e.clientX; lastY = e.clientY; }
  function onStir() { stir = 1; }
  function onMove(e) {
    if (passive) {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      pointer.x = Math.max(-1, Math.min(1, nx * 2));
      pointer.y = Math.max(-1, Math.min(1, ny * 2));
      const gain = mode === 'cthulhu' ? 0.3 : 0.85;
      targetRotY = nx * gain;
      targetRotX = ny * gain * 0.65;
      return;
    }
    if (!dragging) return;
    targetRotY += (e.clientX - lastX) * 0.015;
    targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX + (e.clientY - lastY) * 0.015));
    lastX = e.clientX; lastY = e.clientY;
  }
  function onUp() { dragging = false; }
  if (passive) {
    window.addEventListener('pointermove', onMove, { passive: true });
    if (mode === 'cthulhu') {
      window.addEventListener('pointerdown', onStir, { passive: true });
    }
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
      if (!dragging && !passive) targetRotY += dt * 0.17;
      if (beingAnim) {
        stir = Math.max(0, stir - dt * 0.55);
        beingAnim.update(dt, pointer, stir);
      }
    } else if (beingAnim && !staticFrameDrawn) {
      beingAnim.update(0.016, pointer, 0); // one posed static frame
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
      window.removeEventListener('pointerdown', onStir);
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
