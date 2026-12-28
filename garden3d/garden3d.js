// Yōmu Journal 真 3D 数字花园 — WebGL star map powered by three.js.
//
// three.js r188 (MIT, © 2010-2026 three.js authors) is vendored next to
// this file as three.module.min.js with THREE-LICENSE.txt; it is loaded
// lazily only when the /garden route opens, never on the home first paint.
// Orbit controls are first-party (rotate / pinch-zoom / pan / wheel) so no
// extra examples/jsm module is needed.
import * as THREE from './three.module.min.js';

function webglSupported() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch (_) {
    return false;
  }
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.28)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Mounts the true-3D star map into `host`.
 * data: {nodes:[{slug,title,year,x,y,z}], edges:[[a,b],...]}
 * opts: {primary, tertiary, label, reduceMotion, onSelect(slug)}
 * Returns a handle {setYear(yearOrNull), dispose()} or null if WebGL fails.
 */
function mount(host, data, opts) {
  if (typeof data === 'string') data = JSON.parse(data);
  if (!webglSupported()) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (_) {
    return null;
  }
  const primary = new THREE.Color(opts.primary || '#8b7cf6');
  const tertiary = new THREE.Color(opts.tertiary || '#4fd8c4');
  const reduceMotion = !!opts.reduceMotion;

  // Performance tiers: high / balanced / lite by device hints; FPS-adaptive
  // downgrade at runtime (pixel ratio -> starfield -> labels).
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const mobile = Math.min(screen.width, screen.height) < 820;
  let tier = cores >= 8 && mem >= 8 && !mobile ? 2 : cores >= 4 && mem >= 4 ? 1 : 0;
  host.dataset.yomuGardenTier = ['lite', 'balanced', 'high'][tier];

  host.style.position = 'relative';
  host.style.overflow = 'hidden';
  host.style.touchAction = 'none';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, [1, 1.5, 2][tier]));
  renderer.domElement.style.display = 'block';
  host.appendChild(renderer.domElement);

  const labelLayer = document.createElement('div');
  labelLayer.style.cssText =
    'position:absolute;inset:0;overflow:hidden;pointer-events:none;';
  host.appendChild(labelLayer);

  const scene = new THREE.Scene();
  // True perspective camera.
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  const RADIUS = 10;
  const nodes = data.nodes || [];
  const edges = data.edges || [];

  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const key = new THREE.PointLight(0xffffff, 380, 0, 1.6);
  key.position.set(14, 10, 18);
  scene.add(key);
  const rim = new THREE.PointLight(tertiary, 240, 0, 1.8);
  rim.position.set(-16, -8, -12);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);
  scene.fog = new THREE.FogExp2(0x0b0d1f, 0.0042);

  // Nebula glow clouds + luminous core (full-scene atmosphere).
  {
    const tex = glowTexture();
    for (const [x, y, z, scale, color, opacity] of [
      [-16, 7, -22, 52, primary, 0.32],
      [18, -9, -26, 58, tertiary, 0.27],
      [4, 16, -30, 46, primary, 0.21],
    ]) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, color, transparent: true, opacity,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      sprite.position.set(x, y, z);
      sprite.scale.setScalar(scale);
      scene.add(sprite);
    }
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 36, 26),
      new THREE.MeshStandardMaterial({
        color: primary, emissive: primary, emissiveIntensity: 2.1,
        roughness: 0.25, metalness: 0.2,
      }),
    );
    const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, color: primary, transparent: true, opacity: 0.97,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    coreGlow.scale.setScalar(10.5);
    core.add(coreGlow);
    world.add(core);
    world.userData.core = core;
  }

  // Starfield backdrop.
  {
    const count = [600, 1100, 1800][tier];
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 34 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color: 0xbdc4ff,
        size: 0.21,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
      }),
    );
    scene.add(stars);
  }

  // Orbit rings (brand motif, true 3D circles at inclinations).
  for (const [r, tilt, color, opacity] of [
    [RADIUS * 1.12, 0.42, tertiary, 0.68],
    [RADIUS * 1.34, -0.3, primary, 0.55],
    [RADIUS * 1.58, 0.16, tertiary, 0.42],
  ]) {
    const pts = [];
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const ring = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
    );
    ring.rotation.x = tilt;
    ring.rotation.z = tilt * 0.6;
    world.add(ring);
  }

  // Node spheres + glow sprites + HTML labels.
  const sphereGeo = new THREE.SphereGeometry(0.40, [16, 24, 36][tier], [12, 18, 26][tier]);
  const glowTex = glowTexture();
  const meshes = [];
  const labels = [];
  nodes.forEach((node, i) => {
    const color = primary.clone().lerp(tertiary, nodes.length > 1 ? i / (nodes.length - 1) : 0);
    const mesh = new THREE.Mesh(
      sphereGeo,
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.32,
        metalness: 0.15,
        emissive: color,
        emissiveIntensity: 0.8,
      }),
    );
    const finite = (v) => (Number.isFinite(v) ? v : 0);
    mesh.position.set(
      finite(node.x) * RADIUS,
      finite(node.y) * RADIUS,
      finite(node.z) * RADIUS,
    );
    mesh.userData = { slug: node.slug, year: node.year, index: i };
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.scale.setScalar(3.1);
    mesh.add(glow);
    world.add(mesh);
    meshes.push(mesh);

    const label = document.createElement('div');
    label.textContent = node.title;
    label.style.cssText =
      'position:absolute;transform:translate(10px,-50%);white-space:nowrap;' +
      'max-width:150px;overflow:hidden;text-overflow:ellipsis;' +
      `font:12px/1.3 system-ui,sans-serif;color:${opts.label || '#e8e9ff'};` +
      'text-shadow:0 1px 6px rgba(0,0,0,0.65);will-change:transform,opacity;';
    labelLayer.appendChild(label);
    labels.push(label);
  });

  // Tag edges as one LineSegments, rebuilt on year filter.
  let edgeLines = null;
  function buildEdges(year) {
    if (edgeLines) {
      world.remove(edgeLines);
      edgeLines.geometry.dispose();
      edgeLines.material.dispose();
      edgeLines = null;
    }
    const visible = (n) => !year || n.year === year;
    const pts = [];
    for (const [a, b] of edges) {
      if (!visible(nodes[a]) || !visible(nodes[b])) continue;
      pts.push(meshes[a].position, meshes[b].position);
    }
    if (!pts.length) return;
    edgeLines = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({
        color: primary,
        transparent: true,
        opacity: 0.55,
      }),
    );
    world.add(edgeLines);
  }
  buildEdges(null);

  // ---- First-party orbit controls: rotate / zoom / pan, touch + mouse.
  const target = new THREE.Vector3(0, 0, 0);
  let theta = 0.6; // azimuth
  let phi = 1.08; // polar, clamped away from poles
  let distance = 27;
  let autoRotate = !reduceMotion;
  let velTheta = 0;
  let velPhi = 0;
  let hovered = null;
  let flyTo = null; // {target:Vector3, distance:number}
  let lastInteract = 0;

  function applyCamera() {
    phi = Math.min(2.85, Math.max(0.29, phi));
    distance = Math.min(55, Math.max(13, distance));
    camera.position.set(
      target.x + distance * Math.sin(phi) * Math.sin(theta),
      target.y + distance * Math.cos(phi),
      target.z + distance * Math.sin(phi) * Math.cos(theta),
    );
    camera.lookAt(target);
  }

  const pointers = new Map();
  let downAt = null;
  let downPos = null;
  let pinchDist = 0;
  const el = renderer.domElement;
  el.style.cursor = 'grab';

  function onPointerDown(e) {
    el.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      downAt = performance.now();
      downPos = { x: e.clientX, y: e.clientY };
    }
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
    }
    lastInteract = performance.now();
  }
  function onPointerMove(e) {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lastInteract = performance.now();
    if (pointers.size === 1) {
      if (e.buttons === 2 || e.shiftKey) {
        // Pan in camera plane.
        const scale = distance * 0.0016;
        const right = new THREE.Vector3()
          .setFromMatrixColumn(camera.matrix, 0)
          .multiplyScalar(-dx * scale);
        const up = new THREE.Vector3()
          .setFromMatrixColumn(camera.matrix, 1)
          .multiplyScalar(dy * scale);
        target.add(right).add(up);
        target.clampLength(0, 14);
      } else {
        theta -= dx * 0.0055;
        phi -= dy * 0.0055;
        velTheta = -dx * 0.0055;
        velPhi = -dy * 0.0055;
        flyTo = null;
      }
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDist > 0) distance *= pinchDist / Math.max(d, 1);
      pinchDist = d;
      theta -= dx * 0.002;
    }
    applyCamera();
  }
  function onPointerUp(e) {
    const wasSingle = pointers.size === 1;
    pointers.delete(e.pointerId);
    lastInteract = performance.now();
    if (
      wasSingle &&
      downAt &&
      performance.now() - downAt < 350 &&
      downPos &&
      Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) < 7
    ) {
      pick(e);
    }
    downAt = null;
  }
  function onWheel(e) {
    e.preventDefault();
    distance *= Math.exp(e.deltaY * 0.0011);
    lastInteract = performance.now();
    applyCamera();
  }
  function onContextMenu(e) {
    e.preventDefault();
  }

  const raycaster = new THREE.Raycaster();
  function pickMesh(e) {
    const rect = el.getBoundingClientRect();
    if (!(rect.width > 0) || !(rect.height > 0)) return null;
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(ndc, camera);
    // Generous pick radius: nearest visible node within threshold of ray.
    let best = null;
    let bestDist = 1.15;
    for (const mesh of meshes) {
      if (!mesh.visible) continue;
      const d = raycaster.ray.distanceToPoint(mesh.position);
      const along = mesh.position.clone().sub(raycaster.ray.origin).dot(raycaster.ray.direction);
      if (along > 0 && d < bestDist) {
        bestDist = d;
        best = mesh;
      }
    }
    return best;
  }
  function pick(e) {
    const best = pickMesh(e);
    if (best && typeof opts.onSelect === 'function') {
      opts.onSelect(best.userData.slug);
    }
  }

  function onHoverMove(e) {
    if (e.buttons !== 0 || e.pointerType !== 'mouse') return;
    const hit = pickMesh(e);
    if (hit !== hovered) {
      hovered = hit;
      el.style.cursor = hit ? 'pointer' : 'grab';
      meshes.forEach((m) => {
        m.material.emissiveIntensity = m === hit ? 2.0 : 0.8;
      });
    }
  }
  function onDblClick(e) {
    const hit = pickMesh(e);
    if (hit) {
      flyTo = { target: hit.position.clone(), distance: 15 };
      lastInteract = performance.now();
    }
  }
  el.addEventListener('pointermove', onHoverMove);
  el.addEventListener('dblclick', onDblClick);
  el.addEventListener('pointerdown', onPointerDown);
  el.addEventListener('pointermove', onPointerMove);
  el.addEventListener('pointerup', onPointerUp);
  el.addEventListener('pointercancel', onPointerUp);
  el.addEventListener('wheel', onWheel, { passive: false });
  el.addEventListener('contextmenu', onContextMenu);

  // ---- Resize + render loop (paused when hidden / off-screen).
  let width = 1;
  let height = 1;
  function resize() {
    width = Math.max(host.clientWidth, 1);
    height = Math.max(host.clientHeight, 1);
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();
  applyCamera();

  let raf = 0;
  let running = true;
  let rafPending = false;
  const clock = new THREE.Clock();
  let fpsFrames = 0;
  let fpsWindowStart = performance.now();
  const projected = new THREE.Vector3();
  function frame() {
    rafPending = false;
    if (!running) return;
    raf = requestAnimationFrame(frame);
    rafPending = true;
    const t = clock.getElapsedTime();
    if (pointers.size === 0 && (Math.abs(velTheta) > 0.00004 || Math.abs(velPhi) > 0.00004)) {
      theta += velTheta;
      phi += velPhi;
      velTheta *= 0.94;
      velPhi *= 0.94;
      applyCamera();
    } else if (autoRotate && performance.now() - lastInteract > 2600) {
      theta += 0.0024;
      applyCamera();
    }
    if (flyTo) {
      target.lerp(flyTo.target, 0.07);
      distance += (flyTo.distance - distance) * 0.07;
      if (target.distanceTo(flyTo.target) < 0.05) flyTo = null;
      applyCamera();
    }
    if (!reduceMotion && world.userData.core) {
      world.userData.core.scale.setScalar(1 + Math.sin(t * 1.3) * 0.09);
      world.userData.core.rotation.y = t * 0.12;
    }
    // FPS-adaptive downgrade: sustained <30fps drops a tier.
    fpsFrames++;
    if (performance.now() - fpsWindowStart > 3000) {
      const fps = fpsFrames / ((performance.now() - fpsWindowStart) / 1000);
      fpsFrames = 0;
      fpsWindowStart = performance.now();
      if (fps < 30 && tier > 0) {
        tier--;
        host.dataset.yomuGardenTier = ['lite', 'balanced', 'high'][tier];
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, [1, 1.5, 2][tier]));
        resize();
      }
    }
    if (!reduceMotion) {
      meshes.forEach((mesh, i) => {
        const s = 1 + Math.sin(t * 1.7 + i * 1.31) * 0.12;
        mesh.scale.setScalar(s);
      });
    }
    renderer.render(scene, camera);
    // Project labels; fade those behind the camera or far away.
    meshes.forEach((mesh, i) => {
      const label = labels[i];
      if (!mesh.visible) {
        label.style.display = 'none';
        return;
      }
      projected.copy(mesh.position).project(camera);
      const behind = projected.z > 1 || projected.z < -1;
      if (behind) {
        label.style.display = 'none';
        return;
      }
      const x = (projected.x * 0.5 + 0.5) * width;
      const y = (-projected.y * 0.5 + 0.5) * height;
      const depthFade = Math.min(1, Math.max(0.25, 1.5 - projected.z));
      label.style.display = 'block';
      label.style.left = `${x}px`;
      label.style.top = `${y}px`;
      label.style.opacity = String(depthFade);
    });
  }
  frame();

  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      rafPending = false;
    } else if (running && !rafPending) {
      clock.getDelta();
      frame();
    }
  }
  document.addEventListener('visibilitychange', onVisibility);

  return {
    setYear(year) {
      meshes.forEach((mesh) => {
        mesh.visible = !year || mesh.userData.year === year;
      });
      buildEdges(year || null);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      rafPending = false;
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointermove', onHoverMove);
      el.removeEventListener('dblclick', onDblClick);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('contextmenu', onContextMenu);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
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

window.YomuGarden3D = { supported: webglSupported, mount };
