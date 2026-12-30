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
  // Round-5 pixel-ratio tiers (mirrors garden3d): phones cap at the
  // balanced tier — a 2x full-screen WebGL canvas on a phone GPU
  // burns the frame budget the scroll needs, for no visible gain
  // on soft nebula/planet shading. FPS-adaptive downgrade below
  // steps pixel ratio down further if sustained <30fps.
  const mobile = Math.min(screen.width, screen.height) < 820;
  const tier = cores >= 8 && mem >= 8 && !mobile ? 2 : cores >= 4 && mem >= 4 ? 1 : 0;
  let pixelRatio = Math.min(window.devicePixelRatio || 1, [1, 1.5, 2][tier]);

  host.dataset.yomuScene = mode;
  host.style.position = 'relative';
  host.style.overflow = 'hidden';
  // cthulhu is a full-page overlay: it must never intercept browsing.
  // Interaction arrives via passive window listeners instead.
  const passive = mode === 'nebula' || mode === 'cthulhu';
  if (passive) host.style.pointerEvents = 'none';
  if (!passive) host.style.touchAction = 'none';
  renderer.setPixelRatio(pixelRatio);
  host.dataset.yomuScenePixelRatio = String(pixelRatio);
  renderer.domElement.style.display = 'block';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
  camera.position.set(0, 1.6, mode === 'nebula' ? 30 : mode === 'cthulhu' ? 17.5 : 15);
  camera.lookAt(0, 0, 0);
  const ambient = new THREE.AmbientLight(0xffffff, 1.05);
  scene.add(ambient);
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
  // Exquisite-horror rebuild: canvas-painted flesh/membrane/eyeball
  // textures, noise-displaced geometry (no smooth toy spheres), layered
  // true-3D eyes (veined sclera sphere + cornea shell + rotating lids),
  // boned bat wings, segmented clawed arms, tentacle beard, a starfield
  // of 3D eyes, marine snow. Ghost-translucent so text underneath stays
  // readable; bounded mesh counts, shared geometries/materials, zero
  // new dependencies, zero model files.
  let beingAnim = null;
  if (mode === 'cthulhu') {
    // Horror lighting: drown the cheerful key light. Cold moonlight
    // from above-left, sickly rim, blood-red underlight, deep fog.
    ambient.intensity = 0.62;
    ambient.color.set(0x2a4a3a);
    key.color.set(0xa8d8c0);
    key.intensity = 470;
    key.position.set(-13, 15, 13);
    rim.intensity = 340;
    const under = new THREE.PointLight(0x8c1f28, 110, 0, 1.7);
    under.position.set(0, -11, 9);
    scene.add(under);
    scene.fog = new THREE.FogExp2(0x02120c, 0.014);

    // Deterministic RNG so the horror is the same horror every visit.
    let seed = 0xC7A11;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0x100000000;
    }
    function canvasTex(w, h, paint) {
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      paint(c.getContext('2d'), w, h);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return t;
    }
    // Mottled abyssal flesh: near-black green, bruised blotches, veins,
    // pale speckles. Used as map + bump so light rakes across skin.
    const fleshTex = canvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#123626';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) {
        const x = rnd() * w, y = rnd() * h, r = 6 + rnd() * 46;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        const dark = rnd() < 0.62;
        g.addColorStop(0, dark ? 'rgba(3,18,11,0.55)' : 'rgba(46,107,74,0.4)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
      ctx.lineCap = 'round';
      for (let i = 0; i < 70; i++) { // veins
        let x = rnd() * w, y = rnd() * h;
        ctx.strokeStyle = `rgba(${10 + rnd() * 30},${40 + rnd() * 40},${28 + rnd() * 22},${0.25 + rnd() * 0.4})`;
        ctx.lineWidth = 0.6 + rnd() * 2.2;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (let s = 0; s < 6; s++) {
          x += (rnd() - 0.5) * 90; y += (rnd() - 0.5) * 90;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      for (let i = 0; i < 2600; i++) { // speckle / barnacle grit
        ctx.fillStyle = rnd() < 0.5
          ? 'rgba(159,232,200,0.16)' : 'rgba(0,0,0,0.35)';
        ctx.fillRect(rnd() * w, rnd() * h, 1.6, 1.6);
      }
    });
    fleshTex.repeat.set(2, 2);
    // Wing membrane: translucent dark hide, veins fanning from the root.
    const wingTex = canvasTex(512, 512, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#2a5c40');
      g.addColorStop(0.55, '#173d2a');
      g.addColorStop(1, '#0b2719');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 46; i++) {
        ctx.strokeStyle = `rgba(20,70,46,${0.3 + rnd() * 0.45})`;
        ctx.lineWidth = 0.7 + rnd() * 2.6;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.85);
        ctx.quadraticCurveTo(w * (0.3 + rnd() * 0.3), h * rnd(),
          w * (0.55 + rnd() * 0.45), h * rnd());
        ctx.stroke();
      }
      for (let i = 0; i < 500; i++) {
        const x = rnd() * w, y = rnd() * h, r = 4 + rnd() * 30;
        const b = ctx.createRadialGradient(x, y, 0, x, y, r);
        b.addColorStop(0, 'rgba(0,0,0,0.4)');
        b.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = b;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
    });
    // Eyeball equirect texture: veined, jaundiced sclera; blood iris
    // with radial fibres centred at u=0.25 (the +Z pole of
    // SphereGeometry), vertical slit pupil. The eyeball is a real
    // sphere that rotates to track the reader — not a flat decal.
    const eyeTex = canvasTex(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#8fae9c';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 240; i++) {
        const x = rnd() * w, y = rnd() * h, r = 8 + rnd() * 42;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, rnd() < 0.5
          ? 'rgba(96,120,92,0.5)' : 'rgba(190,205,180,0.42)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
      ctx.lineCap = 'round';
      for (let i = 0; i < 90; i++) { // bloodshot veins crawling inward
        const a = rnd() * Math.PI * 2;
        const cx = w * 0.25, cy = h * 0.5;
        let x = cx + Math.cos(a) * (60 + rnd() * 90);
        let y = cy + Math.sin(a) * (34 + rnd() * 60);
        ctx.strokeStyle = `rgba(140,32,38,${0.35 + rnd() * 0.45})`;
        ctx.lineWidth = 0.6 + rnd() * 1.7;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (let s = 0; s < 4; s++) {
          x += (cx - x) * 0.22 + (rnd() - 0.5) * 16;
          y += (cy - y) * 0.22 + (rnd() - 0.5) * 10;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      const cx = w * 0.25, cy = h * 0.5;
      const iris = ctx.createRadialGradient(cx, cy, 2, cx, cy, 46);
      iris.addColorStop(0, '#2a0508');
      iris.addColorStop(0.32, '#7d1620');
      iris.addColorStop(0.72, '#b02a30');
      iris.addColorStop(0.94, '#4a0d14');
      iris.addColorStop(1, 'rgba(20,4,6,0)');
      ctx.fillStyle = iris;
      ctx.beginPath(); ctx.arc(cx, cy, 46, 0, 7); ctx.fill();
      for (let i = 0; i < 130; i++) { // iris fibres
        const a = (i / 130) * Math.PI * 2 + rnd() * 0.05;
        ctx.strokeStyle = rnd() < 0.5
          ? 'rgba(255,120,110,0.4)' : 'rgba(40,4,8,0.55)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 11, cy + Math.sin(a) * 11);
        ctx.lineTo(cx + Math.cos(a) * (34 + rnd() * 10),
          cy + Math.sin(a) * (34 + rnd() * 10));
        ctx.stroke();
      }
      ctx.fillStyle = '#010403'; // vertical slit pupil
      ctx.beginPath();
      ctx.ellipse(cx, cy, 6.5, 21, 0, 0, 7);
      ctx.fill();
    });
    eyeTex.wrapS = THREE.ClampToEdgeWrapping;
    eyeTex.wrapT = THREE.ClampToEdgeWrapping;

    const flesh = new THREE.MeshStandardMaterial({
      map: fleshTex, bumpMap: fleshTex, bumpScale: 0.6,
      color: 0xc2dcc9, emissive: 0x03130b, emissiveIntensity: 0.7,
      roughness: 0.58, metalness: 0.05, flatShading: true,
      transparent: true, opacity: 0.62,
    });
    const fleshDark = new THREE.MeshStandardMaterial({
      map: fleshTex, bumpMap: fleshTex, bumpScale: 0.8,
      color: 0x7d9c88, emissive: 0x020d07, emissiveIntensity: 0.7,
      roughness: 0.72, flatShading: true,
      transparent: true, opacity: 0.68,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      map: wingTex, bumpMap: wingTex, bumpScale: 0.35,
      color: 0xd6e8da, emissive: 0x0f3d26, emissiveIntensity: 1.5,
      roughness: 0.66, transparent: true, opacity: 0.44,
      side: THREE.DoubleSide,
    });
    const boneMat = new THREE.MeshStandardMaterial({
      color: 0x4c5a4a, emissive: 0x101a12, emissiveIntensity: 0.6,
      roughness: 0.42, flatShading: true,
      transparent: true, opacity: 0.74,
    });
    const mawMat = new THREE.MeshBasicMaterial({ color: 0x010604 });
    const eyeballMat = new THREE.MeshStandardMaterial({
      map: eyeTex, roughness: 0.16, metalness: 0.0,
      emissive: 0x40080e, emissiveIntensity: 0.85,
      transparent: true, opacity: 0.90,
    });
    const corneaMat = new THREE.MeshStandardMaterial({
      color: 0xcfe8da, roughness: 0.05, metalness: 0.1,
      transparent: true, opacity: 0.16, depthWrite: false,
    });
    // Presence stack (never impair browsing, layered): background-
    // layer opacities, edge peek with centre clear, scroll retreat,
    // gaze reveal, abyssal breathing. Base opacities captured once;
    // the frame loop scales them by one bounded presence factor.
    const presenceMats = [flesh, fleshDark, wingMat, boneMat, eyeballMat,
      corneaMat].map((m) => [m, m.opacity]);

    // Noise-displace a geometry along its normals: ancient, irregular,
    // never a smooth toy sphere. Deterministic fbm-ish sine hash.
    function roughen(geo, amp, freq, phase) {
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const n = Math.sin(v.x * freq + phase) *
            Math.cos(v.y * freq * 1.31 + phase * 1.7) +
          0.55 * Math.sin(v.z * freq * 2.17 + v.y * freq + phase * 2.3) +
          0.3 * Math.sin((v.x + v.z) * freq * 3.7 + phase * 0.6);
        const len = v.length() || 1;
        const d = 1 + (n / 1.85) * amp;
        pos.setXYZ(i, v.x * d, v.y * d, v.z * d);
        void len;
      }
      geo.computeVertexNormals();
      return geo;
    }
    const seg = [20, 28, 36][tier];
    const roughSphere = roughen(
      new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), 0.075, 3.1, 1.3);
    const roughSphere2 = roughen(
      new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), 0.11, 4.3, 5.1);
    const unitCone = roughen(new THREE.ConeGeometry(1, 1, 10, 3), 0.06, 5, 2.2);
    function ball(mat, sx, sy, sz, x, y, z, geo) {
      const m = new THREE.Mesh(geo || roughSphere, mat);
      m.scale.set(sx, sy, sz);
      m.position.set(x, y, z);
      return m;
    }
    // Tapered limb segment between two points (bones, fingers, arms).
    const limbGeo = roughen(
      new THREE.CylinderGeometry(0.62, 1, 1, 10, 3), 0.05, 4, 3.7);
    function limb(mat, from, to, radius) {
      const dir = new THREE.Vector3().subVectors(to, from);
      const len = dir.length();
      const m = new THREE.Mesh(limbGeo, mat);
      m.scale.set(radius, len, radius);
      m.position.copy(from).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0), dir.normalize());
      return m;
    }

    // One true-3D eye: rotating eyeball sphere + cornea shell + upper
    // and lower lids (partial sphere shells that rotate to blink).
    const lidGeo = (() => {
      const g = new THREE.SphereGeometry(1.07, 24, 12, 0, Math.PI * 2, 0, 1.02);
      g.rotateX(Math.PI / 2); // cap axis -> +Z (facing the reader)
      return roughen(g, 0.05, 4.5, 7.7);
    })();
    const eyeballGeo = new THREE.SphereGeometry(1, 28, 20);
    function makeEye(radius, lidRest) {
      const g = new THREE.Group();
      const ballMesh = new THREE.Mesh(eyeballGeo, eyeballMat);
      ballMesh.scale.setScalar(radius);
      const cornea = new THREE.Mesh(eyeballGeo, corneaMat);
      cornea.scale.setScalar(radius * 1.03);
      const upper = new THREE.Group();
      const upperLid = new THREE.Mesh(lidGeo, fleshDark);
      upperLid.scale.setScalar(radius);
      upper.add(upperLid);
      const lower = new THREE.Group();
      const lowerLid = new THREE.Mesh(lidGeo, fleshDark);
      lowerLid.scale.setScalar(radius);
      lower.add(lowerLid);
      lower.rotation.x = Math.PI; // cap flips to guard from below
      g.add(ballMesh, cornea, upper, lower);
      return { g, ballMesh, cornea, upper, lower, lidRest, radius };
    }
    function poseEye(e, gazeX, gazeY, openness) {
      // Eyeball rotates in its socket; lids sweep over the sphere.
      e.ballMesh.rotation.y = gazeX * 0.55;
      e.ballMesh.rotation.x = -gazeY * 0.42;
      e.cornea.rotation.copy(e.ballMesh.rotation);
      const closed = 1 - openness;
      e.upper.rotation.x = -e.lidRest * openness - 0.06 * closed;
      e.lower.rotation.x = Math.PI + e.lidRest * 0.78 * openness - 0.06 * closed;
    }

    // One articulated tentacle: nested pivots, tapering ridged
    // segments, inset sucker discs (dark, not a white necklace).
    const tentacles = [];
    const suckerGeo = new THREE.CylinderGeometry(1, 0.72, 0.32, 12);
    const suckerMat = new THREE.MeshStandardMaterial({
      color: 0x42584a, emissive: 0x0a1a10, emissiveIntensity: 0.7,
      roughness: 0.5, transparent: true, opacity: 0.72,
    });
    presenceMats.push([suckerMat, suckerMat.opacity]);
    function tentacle(root, len, radius, phase, droop) {
      const joints = [];
      let parent = root;
      const segs = 8;
      for (let i = 0; i < segs; i++) {
        const pivot = new THREE.Group();
        pivot.position.y = i === 0 ? 0 : -len / segs;
        const r = radius * (1 - (i / segs) * 0.78);
        const segLen = len / segs;
        const segMesh = new THREE.Mesh(limbGeo, i % 2 ? fleshDark : flesh);
        segMesh.scale.set(r, segLen * 1.18, r);
        segMesh.position.y = -segLen / 2;
        segMesh.rotation.x = Math.PI; // taper toward the tip
        pivot.add(segMesh);
        pivot.add(ball(i % 2 ? flesh : fleshDark, r * 0.88, r * 0.8, r * 0.88,
          0, -segLen, 0, roughSphere2));
        if (i > 0 && i < segs - 1) {
          const sucker = new THREE.Mesh(suckerGeo, suckerMat);
          sucker.scale.set(r * 0.4, r * 0.42, r * 0.4);
          sucker.position.set(0, -segLen * 0.55, r * 0.78);
          sucker.rotation.x = Math.PI / 2;
          pivot.add(sucker);
        }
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

    // Torso: lathed hulking profile, half-submerged in the deep,
    // chest plates and a dorsal spine ridge.
    {
      const pts = [];
      const profile = [
        [0.4, -6.4], [2.2, -5.9], [3.0, -4.6], [2.85, -3.2],
        [2.35, -1.9], [2.5, -0.9], [2.0, 0.15], [1.15, 0.85], [0.75, 1.25],
      ];
      for (const [x, y] of profile) pts.push(new THREE.Vector2(x, y));
      const torso = new THREE.Mesh(
        roughen(new THREE.LatheGeometry(pts, seg + 8), 0.045, 2.6, 0.9),
        fleshDark);
      torso.scale.z = 0.78;
      torso.position.z = -0.35;
      being.add(torso);
      // Pectoral plates + sternum keel.
      being.add(ball(flesh, 1.15, 1.5, 0.72, -1.05, -1.55, 1.05, roughSphere2));
      being.add(ball(flesh, 1.15, 1.5, 0.72, 1.05, -1.55, 1.05, roughSphere2));
      const keel = new THREE.Mesh(unitCone, boneMat);
      keel.scale.set(0.26, 1.7, 0.4);
      keel.position.set(0, -2.5, 1.3);
      keel.rotation.x = Math.PI + 0.22;
      being.add(keel);
      // Dorsal spines sweeping up the back, tips past the silhouette.
      for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const spine = new THREE.Mesh(unitCone, boneMat);
        const h = 1.1 + Math.sin(u * Math.PI) * 1.5;
        spine.scale.set(0.3, h, 0.42);
        spine.position.set(0, -4.6 + u * 5.4, -2.05 + Math.sin(u * 2.4) * 0.35);
        spine.rotation.x = -0.62 - u * 0.25;
        being.add(spine);
      }
      // Shoulder masses.
      being.add(ball(flesh, 1.25, 1.45, 1.1, -2.35, -0.55, 0.1, roughSphere2));
      being.add(ball(flesh, 1.25, 1.45, 1.1, 2.35, -0.55, 0.1, roughSphere2));
    }

    // Head: elongated octopus skull, tapered jaw, cranial ridges,
    // angry brow shelves, cheek spikes, gill slits, a dark maw.
    const head = new THREE.Group();
    head.position.set(0, 2.05, 0.25);
    being.add(head);
    {
      const skullGeo = new THREE.SphereGeometry(1, seg + 10, seg);
      const pos = skullGeo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const taper = v.y < 0 ? 1 + v.y * 0.34 : 1 + v.y * 0.1;
        pos.setXYZ(i, v.x * taper, v.y * 1.28, v.z * (v.y < 0 ? taper : 1.06));
      }
      roughen(skullGeo, 0.05, 3.4, 4.4);
      const skull = new THREE.Mesh(skullGeo, flesh);
      skull.scale.set(1.78, 1.95, 1.72);
      skull.position.y = 0.55;
      head.add(skull);
      // Cranial ridges arcing front-to-back over the dome.
      for (let i = -1; i <= 1; i++) {
        const ridge = new THREE.Mesh(
          new THREE.TorusGeometry(1.84, 0.085, 8, 40, Math.PI * 0.92),
          fleshDark);
        ridge.position.set(i * 0.72, 0.62, -0.08);
        ridge.rotation.y = Math.PI / 2;
        ridge.rotation.z = Math.PI * 0.04;
        ridge.scale.set(1, 1.18, 1);
        head.add(ridge);
      }
      // Brow shelves angled down toward the centre: permanent menace.
      for (const side of [-1, 1]) {
        const brow = ball(fleshDark, 1.02, 0.34, 0.62,
          side * 0.88, 1.28, 1.32, roughSphere2);
        brow.rotation.z = side * -0.38;
        brow.rotation.y = side * 0.3;
        head.add(brow);
        // Cheek mass + backward cheek spike + jaw hinge.
        head.add(ball(flesh, 0.66, 0.95, 0.72, side * 1.38, -0.28, 0.62));
        const spike = new THREE.Mesh(unitCone, boneMat);
        spike.scale.set(0.2, 1.25, 0.2);
        spike.position.set(side * 1.95, 0.25, -0.15);
        spike.rotation.z = side * 1.95;
        head.add(spike);
        head.add(ball(fleshDark, 0.5, 0.62, 0.55, side * 1.22, -1.05, 0.55));
        // Gill slits: three dark arcs down each side of the neck.
        for (let gI = 0; gI < 3; gI++) {
          const slit = new THREE.Mesh(
            new THREE.TorusGeometry(0.62 - gI * 0.1, 0.055, 6, 20, Math.PI * 0.8),
            mawMat);
          slit.position.set(side * 1.52, -0.55 - gI * 0.34, 0.28);
          slit.rotation.y = side * Math.PI / 2;
          slit.rotation.z = 2.2;
          head.add(slit);
        }
      }
      // The maw: a lightless cavity the tentacle beard crawls from,
      // ringed with small uneven teeth.
      const maw = ball(mawMat, 0.92, 0.72, 0.6, 0, -0.92, 1.18);
      head.add(maw);
      for (let i = 0; i < 11; i++) {
        const a = (i / 10 - 0.5) * Math.PI * 1.15;
        const tooth = new THREE.Mesh(unitCone, boneMat);
        tooth.scale.set(0.075, 0.26 + rnd() * 0.22, 0.075);
        tooth.position.set(Math.sin(a) * 0.86, -0.92 + Math.cos(a) * 0.58, 1.52);
        tooth.rotation.x = Math.PI + Math.cos(a) * 0.5;
        tooth.rotation.z = -Math.sin(a) * 0.6;
        head.add(tooth);
      }
    }
    // Eyes: they watch the reader. Real eyeballs in deep sockets.
    const eyes = [];
    for (const side of [-1, 1]) {
      const socket = ball(mawMat, 0.62, 0.56, 0.4, side * 0.84, 0.78, 1.38);
      head.add(socket);
      const e = makeEye(0.47, 1.42);
      e.g.position.set(side * 0.84, 0.78, 1.5);
      e.g.rotation.y = side * 0.14;
      head.add(e.g);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, color: 0xb02a30, transparent: true, opacity: 0.34,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      glow.scale.setScalar(1.9);
      glow.position.copy(e.g.position);
      head.add(glow);
      eyes.push(e);
    }
    // Tentacle beard: eleven feelers from the maw, two long cheek
    // tentacles framing the face. (tentacle beard)
    for (let i = 0; i < 11; i++) {
      const a = (i / 10 - 0.5) * 2.1;
      const root = new THREE.Group();
      root.position.set(Math.sin(a) * 1.08, -1.12 - Math.abs(Math.sin(a)) * 0.3,
        1.12 + Math.cos(a) * 0.4);
      root.rotation.z = Math.sin(a) * 0.6;
      root.rotation.x = -0.18;
      head.add(root);
      tentacle(root, 5.1 - Math.abs(i - 5) * 0.3, 0.34, i * 1.37, 0.1);
    }
    for (const side of [-1, 1]) {
      const root = new THREE.Group();
      root.position.set(side * 1.55, -0.7, 0.75);
      root.rotation.z = side * 0.72;
      root.rotation.x = -0.12;
      head.add(root);
      tentacle(root, 5.4, 0.38, side * 2.9, 0.08);
    }
    // Arms: segmented, elbowed, ending in four long clawed fingers.
    const arms = [];
    for (const side of [-1, 1]) {
      const arm = new THREE.Group();
      arm.position.set(side * 2.5, -0.55, 0.35);
      const elbow = new THREE.Vector3(side * 1.5, -1.9, 0.35);
      const wrist = new THREE.Vector3(side * 2.15, -3.9, 0.95);
      arm.add(limb(flesh, new THREE.Vector3(0, 0, 0), elbow, 0.66));
      arm.add(ball(fleshDark, 0.58, 0.58, 0.58, elbow.x, elbow.y, elbow.z,
        roughSphere2));
      const elbowSpike = new THREE.Mesh(unitCone, boneMat);
      elbowSpike.scale.set(0.17, 1.05, 0.17);
      elbowSpike.position.copy(elbow).add(new THREE.Vector3(side * 0.42, 0.3, -0.2));
      elbowSpike.rotation.z = side * -1.15;
      arm.add(elbowSpike);
      arm.add(limb(flesh, elbow, wrist, 0.5));
      const hand = new THREE.Group();
      hand.position.copy(wrist);
      hand.add(ball(fleshDark, 0.62, 0.78, 0.42, 0, -0.25, 0, roughSphere2));
      for (let f = 0; f < 4; f++) {
        const spread = (f / 3 - 0.5) * 1.5;
        let p = new THREE.Vector3(spread * 0.62, -0.8, 0.12);
        let dir = new THREE.Vector3(spread * 0.55, -1, 0.34).normalize();
        for (let s = 0; s < 3; s++) {
          const q = p.clone().addScaledVector(dir, 0.62 - s * 0.1);
          hand.add(limb(fleshDark, p, q, 0.17 - s * 0.04));
          hand.add(ball(fleshDark, 0.15 - s * 0.03, 0.15 - s * 0.03,
            0.15 - s * 0.03, q.x, q.y, q.z));
          dir = dir.clone();
          dir.z += 0.42; // fingers curl toward the reader
          dir.normalize();
          p = q;
        }
        const claw = new THREE.Mesh(unitCone, boneMat);
        claw.scale.set(0.11, 0.85, 0.11);
        claw.position.copy(p).addScaledVector(dir, 0.36);
        claw.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        hand.add(claw);
      }
      arm.add(hand);
      being.add(arm);
      arms.push({ arm, side });
    }
    // Bat wings: boned, veined membrane, scalloped trailing edge,
    // raised behind the shoulders like a drowned cathedral.
    const wings = [];
    for (const side of [-1, 1]) {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.quadraticCurveTo(2.2, 2.9, 5.2, 4.3);
      shape.quadraticCurveTo(6.6, 4.9, 7.6, 4.35);
      shape.quadraticCurveTo(6.5, 3.2, 6.7, 1.9);
      shape.quadraticCurveTo(5.6, 2.7, 5.1, 1.0);
      shape.quadraticCurveTo(4.2, 1.9, 3.7, 0.1);
      shape.quadraticCurveTo(2.9, 0.9, 2.4, -0.9);
      shape.quadraticCurveTo(1.4, -0.1, 0.7, -1.5);
      shape.quadraticCurveTo(0.25, -0.7, 0, 0);
      const wingGeo = new THREE.ShapeGeometry(shape, 14);
      // UVs from shape coords so the vein texture fans from the root.
      {
        const p = wingGeo.attributes.position;
        const uv = new Float32Array(p.count * 2);
        for (let i = 0; i < p.count; i++) {
          uv[i * 2] = p.getX(i) / 7.6;
          uv[i * 2 + 1] = (p.getY(i) + 1.5) / 6.4;
        }
        wingGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      }
      const pivot = new THREE.Group();
      pivot.position.set(side * 1.35, 0.55, -0.95);
      pivot.scale.x = side;
      pivot.add(new THREE.Mesh(wingGeo, wingMat));
      // Finger bones from the wrist joint to each scallop point.
      const wristP = new THREE.Vector3(2.6, 3.1, 0.06);
      pivot.add(limb(fleshDark, new THREE.Vector3(0, 0, 0.06), wristP, 0.3));
      pivot.add(ball(fleshDark, 0.34, 0.34, 0.34, wristP.x, wristP.y, 0.06,
        roughSphere2));
      const clawW = new THREE.Mesh(unitCone, boneMat);
      clawW.scale.set(0.14, 0.95, 0.14);
      clawW.position.copy(wristP).add(new THREE.Vector3(0.42, 0.42, 0.1));
      clawW.rotation.z = -0.85;
      pivot.add(clawW);
      for (const [tx, ty] of [[7.6, 4.35], [6.7, 1.9], [5.1, 1.0], [3.7, 0.1], [2.4, -0.9]]) {
        pivot.add(limb(fleshDark, wristP, new THREE.Vector3(tx, ty, 0.05), 0.11));
      }
      being.add(pivot);
      wings.push({ pivot, side });
    }
    // Star-eyes: the whole sky is eyes — true-3D eyeballs with lids,
    // layered in depth, a few vast and half-closed, all watching.
    const starEyes = [];
    const eyeShell = [18, 24, 30][tier];
    for (let i = 0; i < eyeShell; i++) {
      const th = (i / eyeShell) * Math.PI * 2 + rnd() * 0.7;
      const ph = 0.42 + rnd() * 2.0;
      const r = 19 + rnd() * 13;
      const vast = i % 9 === 0;
      const radius = vast ? 2.5 + rnd() * 0.9 : 0.55 + rnd() * 0.95;
      const e = makeEye(radius, vast ? 1.02 : 1.24 + rnd() * 0.26);
      let ex = r * Math.sin(ph) * Math.cos(th);
      const aspect0 = window.innerWidth / Math.max(window.innerHeight, 1);
      const minEdgeX = 3.4 * aspect0 + 1.2; // peek from edges, centre clear
      if (Math.abs(ex) < minEdgeX) {
        ex = (ex < 0 ? -1 : 1) * (minEdgeX + Math.abs(ex) * 0.35);
      }
      e.g.position.set(
        ex,
        r * Math.cos(ph) * 0.74,
        -Math.abs(r * Math.sin(ph) * Math.sin(th)) - 5,
      );
      e.g.lookAt(0, 0, 17.5);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, color: 0xb02a30, transparent: true, opacity: 0.3,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      halo.scale.setScalar(radius * 4.2);
      e.g.add(halo);
      world.add(e.g);
      starEyes.push({ e, phase: rnd() * 9, speed: 0.05 + rnd() * 0.06 });
    }
    // Edge tentacles crawling in from the deep.
    for (let i = 0; i < 6; i++) {
      const side = i % 2 ? 1 : -1;
      const root = new THREE.Group();
      root.position.set(side * 11.5, -6 + Math.floor(i / 2) * 5.2, -2.5);
      root.rotation.z = side * 1.92;
      world.add(root);
      tentacle(root, 6.0, 0.46, i * 2.11, 0.1);
    }
    // Marine snow: spores drifting up through the abyss.
    const snowCount = [160, 260, 380][tier];
    const snowPos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (rnd() - 0.5) * 34;
      snowPos[i * 3 + 1] = (rnd() - 0.5) * 24;
      snowPos[i * 3 + 2] = -rnd() * 16 + 4;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({
      color: 0x9fe8c8, size: 0.09, transparent: true, opacity: 0.5,
      depthWrite: false,
    }));
    world.add(snow);

    let elapsed = 0;
    let retreat = 0; // 1 while scrolling, creeps back after
    let gazeReveal = 0; // pointer straying to the peeking edge
    let gazeFresh = 0;
    // Saccade gaze: the eyes do not glide politely; they jump, fixate,
    // jump again — toward the reader's pointer, mostly.
    let gaze = { x: 0, y: 0 };
    let gazeTarget = { x: 0, y: 0 };
    let nextSaccade = 0;
    beingAnim = {
      noteScroll() { retreat = 1; },
      notePointer() { gazeFresh = 1; },
      update(dt, pointer, stir) {
        elapsed += dt;
        const t = elapsed;
        // Presence: background wash by default, fuller under a
        // straying gaze, halved while scrolling, breathing slowly.
        retreat *= Math.exp(-dt * 1.35);
        gazeFresh *= Math.exp(-dt * 0.24);
        const prox = Math.max(0, Math.min(1,
          1 - Math.abs(pointer.x + 0.72) / 1.15));
        gazeReveal += (prox * gazeFresh - gazeReveal) *
          Math.min(1, dt * 3.2);
        const presence = Math.max(0.16, Math.min(1,
          (0.72 + 0.28 * gazeReveal) * (1 - 0.52 * retreat) *
          (0.9 + 0.1 * Math.sin(t * 0.7))));
        for (const [m, base] of presenceMats) m.opacity = base * presence;
        const amp = 1 + stir * 2.6; // a tap anywhere stirs it
        if (t >= nextSaccade) {
          nextSaccade = t + 0.7 + ((Math.sin(t * 12.9898) * 43758.5453) % 1 + 1) % 1 * 1.9;
          gazeTarget = {
            x: Math.max(-1, Math.min(1, pointer.x + Math.sin(t * 7.3) * 0.24)),
            y: Math.max(-1, Math.min(1, pointer.y + Math.cos(t * 5.9) * 0.18)),
          };
        }
        gaze.x += (gazeTarget.x - gaze.x) * Math.min(1, dt * 14);
        gaze.y += (gazeTarget.y - gaze.y) * Math.min(1, dt * 14);
        // Breathing + slow bob + lean toward the reader.
        const breath = (1 + Math.sin(t * 0.7) * 0.035 + stir * 0.045) * 0.86;
        being.scale.set(breath, breath, breath);
        being.position.y = -0.7 + Math.sin(t * 0.36) * 0.24;
        // Edge peek: half out of the left edge, centre left clear
        // for reading; scrolling drives it further into the deep.
        const halfW = 8.16 * camera.aspect;
        being.position.x = -halfW * (0.78 + 0.38 * retreat) +
          Math.sin(t * 0.7) * 0.18;
        being.rotation.y += ((pointer.x * 0.3) - being.rotation.y) * 0.04;
        head.rotation.y += ((gaze.x * 0.42) - head.rotation.y) * 0.055;
        head.rotation.x += ((gaze.y * 0.26 + 0.06) - head.rotation.x) * 0.055;
        head.rotation.z = Math.sin(t * 0.23) * 0.045;
        // Blink (rare, slow) + eyeballs track via saccade gaze.
        const blinkCycle = (t * 0.09) % 1;
        const openness = blinkCycle < 0.035
          ? 0.08 + 0.92 * Math.abs(Math.sin(blinkCycle / 0.035 * Math.PI))
          : 1;
        for (const e of eyes) {
          poseEye(e, gaze.x, gaze.y, Math.min(1, openness + stir * 0.2));
        }
        for (const se of starEyes) {
          const c = (t * se.speed + se.phase) % 1;
          const open = c < 0.03
            ? 0.1 + 0.9 * Math.abs(Math.sin(c / 0.03 * Math.PI))
            : 1;
          poseEye(se.e, gaze.x * 0.85, gaze.y * 0.85, open);
        }
        for (const tn of tentacles) {
          tn.joints.forEach((joint, j) => {
            joint.rotation.x = Math.sin(t * 1.05 + tn.phase + j * 0.72) * 0.15 * amp - tn.droop;
            joint.rotation.z = Math.cos(t * 0.82 + tn.phase * 1.3 + j * 0.58) * 0.14 * amp;
          });
        }
        for (const w of wings) {
          w.pivot.rotation.z = Math.sin(t * 0.55) * 0.13 * amp + stir * 0.26;
          w.pivot.rotation.y = -0.3 + Math.cos(t * 0.55) * 0.09;
        }
        for (const a of arms) {
          a.arm.rotation.z = Math.sin(t * 0.42 + a.side * 1.7) * 0.06 + stir * a.side * 0.14;
          a.arm.rotation.x = Math.cos(t * 0.38 + a.side * 2) * 0.07 - stir * 0.12;
        }
        // Marine snow rises and wraps.
        const p = snowGeo.attributes.position;
        for (let i = 0; i < snowCount; i++) {
          let y = p.getY(i) + dt * (0.32 + (i % 5) * 0.07);
          if (y > 13) y = -13;
          p.setY(i, y);
          p.setX(i, p.getX(i) + Math.sin(t * 0.7 + i) * dt * 0.12);
        }
        p.needsUpdate = true;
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
  function onScrollRetreat() {
    if (beingAnim && beingAnim.noteScroll) beingAnim.noteScroll();
  }
  function onMove(e) {
    if (passive) {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      pointer.x = Math.max(-1, Math.min(1, nx * 2));
      pointer.y = Math.max(-1, Math.min(1, ny * 2));
      if (beingAnim && beingAnim.notePointer) beingAnim.notePointer();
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
      window.addEventListener('wheel', onScrollRetreat, { passive: true });
      window.addEventListener('touchmove', onScrollRetreat, { passive: true });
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

  let raf = 0, running = true, rafPending = false, onScreen = true;
  let fpsFrames = 0, fpsWindowStart = performance.now();
  const clock = new THREE.Clock();
  function frame() {
    rafPending = false;
    if (!running || !onScreen) return;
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
    // FPS-adaptive pixel-ratio downgrade: sustained <30fps over a
    // 3s window steps 2 -> 1.5 -> 1 (geometry/particles untouched,
    // so the ritual scene itself never degrades, only raster res).
    if (!reduceMotion && pixelRatio > 1) {
      fpsFrames++;
      const now = performance.now();
      if (now - fpsWindowStart > 3000) {
        const fps = fpsFrames / ((now - fpsWindowStart) / 1000);
        fpsFrames = 0;
        fpsWindowStart = now;
        if (fps < 30) {
          pixelRatio = pixelRatio > 1.5 ? 1.5 : 1;
          renderer.setPixelRatio(pixelRatio);
          host.dataset.yomuScenePixelRatio = String(pixelRatio);
          resize();
        }
      }
    }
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
  // Offscreen scenes (scrolled past) must not burn frame budget that
  // the scroll itself needs.
  const io = new IntersectionObserver((entries) => {
    onScreen = entries.some((e) => e.isIntersecting);
    if (onScreen && running && !rafPending && !document.hidden) {
      clock.getDelta();
      frame();
    }
  }, { rootMargin: '120px' });
  io.observe(host);

  return {
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      rafPending = false;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointerdown', onStir);
      window.removeEventListener('wheel', onScrollRetreat);
      window.removeEventListener('touchmove', onScrollRetreat);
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
