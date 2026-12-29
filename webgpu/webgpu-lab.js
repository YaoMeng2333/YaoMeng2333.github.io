// Yōmu Journal 极客实验室 WebGPU 实验（第一方实现，零依赖）。
// 原生 navigator.gpu + WGSL compute/render 管线：compute 着色器逐帧
// 更新轨道粒子星云，render 管线以实例化四边形加色混合绘制。
// 仅在实验室开关开启时懒加载，不进首屏。许可证：本文件为项目自有代码。
(function () {
  'use strict';

  var COMPUTE_WGSL = [
    'struct Uniforms { u0: vec4f, u1: vec4f, u2: vec4f };',
    '@group(0) @binding(0) var<uniform> uni: Uniforms;',
    '@group(0) @binding(1) var<storage, read> seeds: array<vec4f>;',
    '@group(0) @binding(2) var<storage, read_write> outP: array<vec4f>;',
    '@compute @workgroup_size(64)',
    'fn main(@builtin(global_invocation_id) gid: vec3u) {',
    '  let i = gid.x;',
    '  if (i >= arrayLength(&seeds)) { return; }',
    '  let s = seeds[i];', // angle, radius, speed, size
    '  let t = uni.u0.x;',
    '  let aspect = max(uni.u0.y, 0.2);',
    '  let ang = s.x + uni.u2.w + t * s.z;',
    '  let wobble = 1.0 + 0.09 * sin(t * 0.7 + s.x * 3.0);',
    '  let r = s.y * wobble;',
    '  var pos = vec2f(cos(ang) * r / aspect, sin(ang) * r * 0.62);',
    '  let pointer = vec2f(uni.u0.z / aspect, uni.u0.w);',
    '  let strength = uni.u1.w;',
    '  if (strength > 0.001) {',
    '    let d = pos - pointer;',
    '    let dist = max(length(d), 0.001);',
    '    let fall = strength * exp(-dist * dist * 5.0);',
    '    pos += (d / dist) * fall * 0.16',
    '      + vec2f(-d.y, d.x) / dist * fall * 0.11;',
    '  }',
    '  let mixv = clamp(s.y * 1.2, 0.0, 1.0);',
    '  let twinkle = 0.75 + 0.25 * sin(t * 2.0 + s.x * 7.0);',
    '  outP[i] = vec4f(pos, s.w * twinkle, mixv);',
    '}',
  ].join('\n');

  var RENDER_WGSL = [
    'struct Uniforms { u0: vec4f, u1: vec4f, u2: vec4f };',
    '@group(0) @binding(0) var<uniform> uni: Uniforms;',
    'struct VSOut {',
    '  @builtin(position) pos: vec4f,',
    '  @location(0) uv: vec2f,',
    '  @location(1) mixv: f32,',
    '};',
    '@vertex',
    'fn vs(@location(0) inst: vec4f,',
    '      @builtin(vertex_index) vi: u32) -> VSOut {',
    '  let corner = vec2f(f32(vi & 1u) * 2.0 - 1.0,',
    '                     f32((vi >> 1u) & 1u) * 2.0 - 1.0);',
    '  let aspect = max(uni.u0.y, 0.2);',
    '  var offset = corner * inst.z;',
    '  offset.x /= aspect;',
    '  var out: VSOut;',
    '  out.pos = vec4f(inst.xy + offset, 0.0, 1.0);',
    '  out.uv = corner;',
    '  out.mixv = inst.w;',
    '  return out;',
    '}',
    '@fragment',
    'fn fs(in: VSOut) -> @location(0) vec4f {',
    '  let d2 = dot(in.uv, in.uv);',
    '  if (d2 > 1.0) { discard; }',
    '  let fall = pow(1.0 - d2, 2.0);',
    '  let color = mix(uni.u1.rgb, uni.u2.rgb, in.mixv);',
    '  return vec4f(color * fall * 0.85, fall);',
    '}',
  ].join('\n');

  function hexToRgb(hex, fallback) {
    var m = /^#?([0-9a-fA-F]{6})$/.exec(String(hex || ''));
    if (!m) return fallback;
    var n = parseInt(m[1], 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function finiteClamp(v, lo, hi) {
    v = Number(v);
    if (!Number.isFinite(v)) return 0;
    return Math.min(hi, Math.max(lo, v));
  }

  // Mirrors webGpuParticleTier in lib/visual/webgpu_lab.dart.
  function particleTier() {
    var cores = navigator.hardwareConcurrency || 4;
    var mem = navigator.deviceMemory || 4;
    if (cores >= 8 && mem >= 8) return { count: 30000, dpr: 2 };
    if (cores >= 4 && mem >= 4) return { count: 14000, dpr: 1.5 };
    return { count: 5000, dpr: 1 };
  }

  function mount(host, opts, onStatus) {
    opts = opts || {};
    var report = typeof onStatus === 'function' ? onStatus : function () {};
    var reduceMotion = !!opts.reduceMotion;
    var primary = hexToRgb(opts.primary, [0.55, 0.49, 0.96]);
    var tertiary = hexToRgb(opts.tertiary, [0.31, 0.85, 0.77]);

    var disposed = false;
    var raf = 0;
    var device = null;
    var context = null;
    var canvas = null;
    var buffers = [];
    var resizeObserver = null;
    var started = false;

    var pointerX = 0;
    var pointerY = 0;
    var pointerTarget = 0; // strength goal: hover 0.55, drag 1, leave 0
    var pointerStrength = 0;
    var dragging = false;
    var lastDragX = 0;
    var phase = 0;
    var phaseVelocity = 0;

    function setStatus(s) {
      try { host.dataset.yomuWebgpu = s; } catch (_) {}
      if (!disposed) report(s);
    }

    function cleanupGpu() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      buffers.forEach(function (b) { try { b.destroy(); } catch (_) {} });
      buffers = [];
      if (context) {
        try { context.unconfigure(); } catch (_) {}
        context = null;
      }
      if (device) {
        // device.destroy() resolves device.lost with reason 'destroyed';
        // the disposed/lost guards keep that from being reported.
        try { device.destroy(); } catch (_) {}
        device = null;
      }
    }

    function onPointerMove(e) {
      if (!canvas) return;
      var rect = canvas.getBoundingClientRect();
      if (!(rect.width > 0) || !(rect.height > 0)) return;
      var nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      var ny = 1 - ((e.clientY - rect.top) / rect.height) * 2;
      pointerX = finiteClamp(nx, -1.5, 1.5);
      pointerY = finiteClamp(ny, -1.5, 1.5);
      if (dragging) {
        var dx = finiteClamp(e.clientX - lastDragX, -200, 200);
        lastDragX = e.clientX;
        phaseVelocity = dx * 0.0006;
        phase += dx * 0.004;
      }
      pointerTarget = dragging ? 1 : 0.55;
    }
    function onPointerDown(e) {
      dragging = true;
      lastDragX = e.clientX;
      pointerTarget = 1;
      onPointerMove(e);
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }
    function onPointerUp() {
      dragging = false;
      pointerTarget = 0.55;
    }
    function onPointerLeave() {
      dragging = false;
      pointerTarget = 0;
    }
    function onVisibility() {
      if (disposed || reduceMotion || !started) return;
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        raf = requestAnimationFrame(frame);
      }
    }

    var frame = function () {}; // replaced once the pipeline is live

    function dispose() {
      if (disposed) return;
      disposed = true;
      document.removeEventListener('visibilitychange', onVisibility);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (canvas) {
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerUp);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        canvas.remove();
        canvas = null;
      }
      cleanupGpu();
    }

    async function init() {
      if (!navigator.gpu) {
        setStatus('unsupported');
        return;
      }
      var adapter;
      try {
        adapter = await navigator.gpu.requestAdapter();
      } catch (_) {
        adapter = null;
      }
      if (disposed) return;
      if (!adapter) {
        setStatus('unsupported');
        return;
      }
      try {
        device = await adapter.requestDevice();
      } catch (_) {
        device = null;
      }
      if (disposed) {
        cleanupGpu();
        return;
      }
      if (!device) {
        setStatus('error');
        return;
      }
      device.lost.then(function (info) {
        if (disposed || (info && info.reason === 'destroyed')) return;
        // Real device loss: stop rendering, release what remains, and
        // tell the host so it can show the honest fallback message.
        cleanupGpu();
        setStatus('lost');
      });
      device.onuncapturederror = function () {
        if (disposed) return;
        cleanupGpu();
        setStatus('error');
      };

      canvas = document.createElement('canvas');
      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.touchAction = 'pan-y';
      host.appendChild(canvas);
      context = canvas.getContext('webgpu');
      if (!context) {
        // e.g. Firefox exposing navigator.gpu without a usable canvas
        // context: remove the dead canvas so only the honest overlay
        // message remains, never a blank box.
        canvas.remove();
        canvas = null;
        cleanupGpu();
        setStatus('unsupported');
        return;
      }
      var format = navigator.gpu.getPreferredCanvasFormat();
      context.configure({ device: device, format: format, alphaMode: 'opaque' });

      var tier = particleTier();
      var count = tier.count;
      var drawCount = count;

      var seeds = new Float32Array(count * 4);
      for (var i = 0; i < count; i++) {
        // Spiral-arm nebula: three arms, radius biased toward the rim.
        var arm = (i % 3) * ((Math.PI * 2) / 3);
        var radius = Math.pow(Math.random(), 0.65) * 0.92 + 0.04;
        seeds[i * 4] = arm + radius * 2.6 + (Math.random() - 0.5) * 0.55;
        seeds[i * 4 + 1] = radius;
        seeds[i * 4 + 2] = (0.05 + Math.random() * 0.1) / (0.35 + radius);
        seeds[i * 4 + 3] = 0.004 + Math.random() * 0.011;
      }
      var seedBuffer = device.createBuffer({
        size: seeds.byteLength,
        usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
      });
      device.queue.writeBuffer(seedBuffer, 0, seeds);
      // Compute writes here; render binds it as an instanced vertex
      // buffer (storage-in-vertex-stage limits vary by adapter).
      var particleBuffer = device.createBuffer({
        size: count * 16,
        usage: GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX,
      });
      var uniformBuffer = device.createBuffer({
        size: 48,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
      });
      buffers = [seedBuffer, particleBuffer, uniformBuffer];

      device.pushErrorScope('validation');
      var computePipeline = device.createComputePipeline({
        layout: 'auto',
        compute: {
          module: device.createShaderModule({ code: COMPUTE_WGSL }),
          entryPoint: 'main',
        },
      });
      var renderPipeline = device.createRenderPipeline({
        layout: 'auto',
        vertex: {
          module: device.createShaderModule({ code: RENDER_WGSL }),
          entryPoint: 'vs',
          buffers: [{
            arrayStride: 16,
            stepMode: 'instance',
            attributes: [{ shaderLocation: 0, offset: 0, format: 'float32x4' }],
          }],
        },
        fragment: {
          module: device.createShaderModule({ code: RENDER_WGSL }),
          entryPoint: 'fs',
          targets: [{
            format: format,
            blend: {
              color: { srcFactor: 'one', dstFactor: 'one', operation: 'add' },
              alpha: { srcFactor: 'one', dstFactor: 'one', operation: 'add' },
            },
          }],
        },
        primitive: { topology: 'triangle-strip' },
      });
      var computeBind = device.createBindGroup({
        layout: computePipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: uniformBuffer } },
          { binding: 1, resource: { buffer: seedBuffer } },
          { binding: 2, resource: { buffer: particleBuffer } },
        ],
      });
      var renderBind = device.createBindGroup({
        layout: renderPipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
      });
      var validationError = await device.popErrorScope();
      if (disposed) {
        cleanupGpu();
        return;
      }
      if (validationError) {
        cleanupGpu();
        setStatus('error');
        return;
      }

      var uniforms = new Float32Array(12);
      var startTime = performance.now();
      var lastFrameAt = startTime;
      var slowFrames = 0;

      function resize() {
        if (!canvas || disposed) return;
        var w = Math.max(1, Math.round(canvas.clientWidth * tier.dpr));
        var h = Math.max(1, Math.round(canvas.clientHeight * tier.dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          if (reduceMotion) draw(0);
        }
      }

      function draw(timeSeconds) {
        if (disposed || !device || !context) return;
        var aspect = canvas.height > 0 ? canvas.width / canvas.height : 1;
        pointerStrength += (pointerTarget - pointerStrength) * 0.08;
        if (!dragging) {
          phase += phaseVelocity;
          phaseVelocity *= 0.94;
        }
        uniforms[0] = reduceMotion ? 12 : timeSeconds;
        uniforms[1] = aspect;
        uniforms[2] = pointerX;
        uniforms[3] = pointerY;
        uniforms[4] = primary[0];
        uniforms[5] = primary[1];
        uniforms[6] = primary[2];
        uniforms[7] = reduceMotion ? 0 : pointerStrength;
        uniforms[8] = tertiary[0];
        uniforms[9] = tertiary[1];
        uniforms[10] = tertiary[2];
        uniforms[11] = phase;
        device.queue.writeBuffer(uniformBuffer, 0, uniforms);

        var encoder = device.createCommandEncoder();
        var computePass = encoder.beginComputePass();
        computePass.setPipeline(computePipeline);
        computePass.setBindGroup(0, computeBind);
        computePass.dispatchWorkgroups(Math.ceil(drawCount / 64));
        computePass.end();
        var view;
        try {
          view = context.getCurrentTexture().createView();
        } catch (_) {
          return; // surface not ready (e.g. zero-size); next frame retries
        }
        var renderPass = encoder.beginRenderPass({
          colorAttachments: [{
            view: view,
            clearValue: {
              r: primary[0] * 0.05,
              g: primary[1] * 0.05,
              b: primary[2] * 0.09,
              a: 1,
            },
            loadOp: 'clear',
            storeOp: 'store',
          }],
        });
        renderPass.setPipeline(renderPipeline);
        renderPass.setBindGroup(0, renderBind);
        renderPass.setVertexBuffer(0, particleBuffer);
        renderPass.draw(4, drawCount);
        renderPass.end();
        device.queue.submit([encoder.finish()]);
      }

      frame = function (now) {
        raf = 0;
        if (disposed || document.hidden) return;
        var dt = now - lastFrameAt;
        lastFrameAt = now;
        // Adaptive quality: sustained slow frames halve the particle
        // count (at most twice) instead of janking the page.
        if (dt > 34 && drawCount > 2500) {
          if (++slowFrames >= 45) {
            drawCount = Math.max(2500, Math.floor(drawCount / 2));
            slowFrames = 0;
          }
        } else if (slowFrames > 0) {
          slowFrames--;
        }
        draw((now - startTime) / 1000);
        if (!disposed) raf = requestAnimationFrame(frame);
      };

      if (!reduceMotion) {
        canvas.addEventListener('pointermove', onPointerMove);
        canvas.addEventListener('pointerdown', onPointerDown);
        canvas.addEventListener('pointerup', onPointerUp);
        canvas.addEventListener('pointercancel', onPointerUp);
        canvas.addEventListener('pointerleave', onPointerLeave);
        document.addEventListener('visibilitychange', onVisibility);
      }
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
      }
      resize();
      started = true;
      setStatus('ready');
      if (reduceMotion) {
        draw(0); // single static frame; resize() redraws as needed
      } else {
        raf = requestAnimationFrame(frame);
      }
    }

    init().catch(function () {
      if (disposed) return;
      cleanupGpu();
      setStatus('error');
    });

    return { dispose: dispose };
  }

  window.YomuWebGpu = { mount: mount };
})();
