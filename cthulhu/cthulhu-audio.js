// Yōmu Journal — Cthulhu background whispers (first-party, procedural).
//
// No audio files, no network: the deep-sea ambience is synthesised with
// WebAudio — a sub drone, filtered brown-noise swell (the sea), formant
// noise swells that almost sound like whispering, and an occasional
// heartbeat thump from below.
//
// Iron rules:
// * Only starts from the SAN-warning confirm click (a user gesture), so
//   browser autoplay policy is honoured, never fought.
// * Master gain is hard-capped (0.12) behind a compressor; it can never
//   blast. setMuted(true) ramps it to silence independently of the
//   visual legend — horror must not hold the reader hostage.
// * stop() releases everything paired: scheduler timer, visibility
//   listener, every node, and the AudioContext itself (closed).
// * Hidden tab suspends the context; visible resumes it if still running.
// * Session-level only: nothing is persisted anywhere.
(function () {
  'use strict';

  var MASTER_LEVEL = 0.12; // hard cap, behind the compressor

  var ctx = null;
  var master = null;
  var nodes = [];
  var timer = null;
  var running = false;
  var muted = false;
  var generation = 0;
  var seed = 13;
  var nextWhisperAt = 0;
  var nextHeartbeatAt = 0;
  var noiseBuffer = null;

  // Deterministic pseudo-random 0..1 (same family as the visual layer),
  // so behaviour is bounded and never metronomic.
  function rand() {
    seed = (seed * 2654435761) >>> 0;
    seed ^= seed >> 15;
    seed = (seed * 2246822519) >>> 0;
    seed ^= seed >> 13;
    return (seed & 0xffffff) / 0x1000000;
  }

  function track(node) {
    nodes.push(node);
    return node;
  }

  function makeNoiseBuffer(context) {
    // 4 s of brown-ish noise: integrated white noise, normalised.
    var length = context.sampleRate * 4;
    var buffer = context.createBuffer(1, length, context.sampleRate);
    var data = buffer.getChannelData(0);
    var last = 0;
    for (var i = 0; i < length; i++) {
      var white = rand() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buffer;
  }

  function drone(context, destination) {
    var gain = track(context.createGain());
    gain.gain.value = 0.55;
    gain.connect(destination);
    // Slow breathing of the whole drone.
    var lfo = track(context.createOscillator());
    lfo.frequency.value = 0.07;
    var lfoGain = track(context.createGain());
    lfoGain.gain.value = 0.18;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();
    var partials = [
      [41.2, 'sine', 0.6],
      [55.0, 'sine', 0.38],
      [82.4, 'triangle', 0.13],
      [61.7, 'sine', 0.2],
    ];
    partials.forEach(function (p) {
      var osc = track(context.createOscillator());
      osc.type = p[1];
      osc.frequency.value = p[0];
      osc.detune.value = (rand() - 0.5) * 14;
      var g = track(context.createGain());
      g.gain.value = p[2];
      osc.connect(g);
      g.connect(gain);
      osc.start();
    });
  }

  function sea(context, destination) {
    var source = track(context.createBufferSource());
    source.buffer = noiseBuffer;
    source.loop = true;
    var filter = track(context.createBiquadFilter());
    filter.type = 'lowpass';
    filter.frequency.value = 300;
    filter.Q.value = 0.7;
    var gain = track(context.createGain());
    gain.gain.value = 0.34;
    // The tide: filter opens and closes over ~20 s.
    var lfo = track(context.createOscillator());
    lfo.frequency.value = 0.05;
    var lfoGain = track(context.createGain());
    lfoGain.gain.value = 130;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    source.connect(filter);
    filter.connect(gain);
    gain.connect(destination);
    source.start();
  }

  // One whisper swell: formant-band noise that rises, almost speaks,
  // and sinks again. Self-disconnecting on end.
  function whisper(context, destination) {
    var now = context.currentTime;
    var duration = 2.8 + rand() * 1.8;
    var source = context.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;
    source.playbackRate.value = 0.7 + rand() * 0.45;
    var gain = context.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.30 + rand() * 0.22, now + duration * 0.42);
    gain.gain.linearRampToValueAtTime(0, now + duration);
    var out = gain;
    if (context.createStereoPanner) {
      var pan = context.createStereoPanner();
      pan.pan.value = (rand() - 0.5) * 1.4;
      gain.connect(pan);
      out = pan;
    }
    out.connect(destination);
    // Two/three formant bands sweeping like a voice that is not a voice.
    var bands = 2 + Math.floor(rand() * 2);
    var parts = [source, gain];
    if (out !== gain) parts.push(out);
    for (var i = 0; i < bands; i++) {
      var band = context.createBiquadFilter();
      band.type = 'bandpass';
      band.Q.value = 7 + rand() * 5;
      var base = 520 + rand() * 750 + i * 380;
      band.frequency.setValueAtTime(base * 0.72, now);
      band.frequency.exponentialRampToValueAtTime(
        base * (1.25 + rand() * 0.5), now + duration * 0.45);
      band.frequency.exponentialRampToValueAtTime(
        base * 0.6, now + duration);
      source.connect(band);
      band.connect(gain);
      parts.push(band);
    }
    source.onended = function () {
      parts.forEach(function (n) {
        try { n.disconnect(); } catch (e) { /* already gone */ }
      });
    };
    source.start(now, rand() * 3);
    source.stop(now + duration + 0.1);
  }

  // A heartbeat from below: two soft sub thumps.
  function heartbeat(context, destination) {
    var now = context.currentTime;
    [0, 0.34].forEach(function (offset, index) {
      var osc = context.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(52, now + offset);
      osc.frequency.exponentialRampToValueAtTime(31, now + offset + 0.3);
      var gain = context.createGain();
      var peak = index === 0 ? 0.85 : 0.55;
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(peak, now + offset + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.38);
      osc.connect(gain);
      gain.connect(destination);
      osc.onended = function () {
        try { osc.disconnect(); gain.disconnect(); } catch (e) { /* gone */ }
      };
      osc.start(now + offset);
      osc.stop(now + offset + 0.45);
    });
  }

  function schedule() {
    if (!running || !ctx) return;
    var now = ctx.currentTime;
    if (now >= nextWhisperAt) {
      whisper(ctx, master);
      if (rand() < 0.4) whisper(ctx, master); // sometimes it answers itself
      nextWhisperAt = now + 6 + rand() * 9;
    }
    if (now >= nextHeartbeatAt) {
      heartbeat(ctx, master);
      nextHeartbeatAt = now + 9 + rand() * 8;
    }
  }

  function onVisibility() {
    if (!ctx || !running) return;
    if (document.hidden) {
      if (ctx.suspend) ctx.suspend();
    } else if (ctx.resume) {
      ctx.resume();
    }
  }

  function start() {
    if (running && ctx) {
      if (ctx.resume) ctx.resume();
      return true;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
    } catch (e) {
      ctx = null;
      return false;
    }
    generation++;
    running = true;
    nodes = [];
    noiseBuffer = makeNoiseBuffer(ctx);
    var compressor = track(ctx.createDynamicsCompressor());
    compressor.threshold.value = -18;
    compressor.ratio.value = 8;
    compressor.connect(ctx.destination);
    master = track(ctx.createGain());
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(
      muted ? 0 : MASTER_LEVEL, ctx.currentTime + 2.5);
    master.connect(compressor);
    drone(ctx, master);
    sea(ctx, master);
    nextWhisperAt = ctx.currentTime + 1.6;
    nextHeartbeatAt = ctx.currentTime + 4.5;
    timer = setInterval(schedule, 400);
    document.addEventListener('visibilitychange', onVisibility);
    if (ctx.resume) ctx.resume();
    return true;
  }

  function stop() {
    if (!running && !ctx) return;
    running = false;
    generation++;
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    document.removeEventListener('visibilitychange', onVisibility);
    var closing = ctx;
    var closingMaster = master;
    var closingNodes = nodes;
    ctx = null;
    master = null;
    nodes = [];
    noiseBuffer = null;
    if (!closing) return;
    try {
      if (closingMaster) {
        closingMaster.gain.cancelScheduledValues(closing.currentTime);
        closingMaster.gain.setValueAtTime(
          closingMaster.gain.value, closing.currentTime);
        closingMaster.gain.linearRampToValueAtTime(
          0, closing.currentTime + 0.6);
      }
    } catch (e) { /* fade is best-effort; close below is the release */ }
    setTimeout(function () {
      closingNodes.forEach(function (n) {
        try { if (n.stop) n.stop(); } catch (e) { /* already stopped */ }
        try { n.disconnect(); } catch (e) { /* already gone */ }
      });
      if (closing.close) closing.close();
    }, 700);
  }

  function setMuted(value) {
    muted = !!value;
    if (ctx && master) {
      var now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(muted ? 0 : MASTER_LEVEL, now + 0.4);
      if (!muted && ctx.resume) ctx.resume();
    }
  }

  window.YomuCthulhuAudio = {
    start: start,
    stop: stop,
    setMuted: setMuted,
    state: function () {
      return { running: running, muted: muted, generation: generation };
    },
  };
})();
