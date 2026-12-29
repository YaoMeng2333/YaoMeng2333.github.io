// Yōmu Journal — Cthulhu background whispers (first-party, procedural).
//
// PURE SINE SYNTHESIS — ZERO NOISE. No audio files, no noise buffers,
// no buffer sources, no non-sine oscillators anywhere: every sound is
// a sine partial with a smooth envelope. Filtered noise still hissed
// （滋滋） at high volume on the reader's speaker after two de-hiss
// rounds, so the noise itself is gone. A sine partial carries energy
// at exactly one frequency; there is no broadband tail left to sizzle,
// at any volume, on any speaker. The sea is a low sine cluster with
// slow amplitude tides; a whisper is a small stack of gliding sine
// formants with syllabic amplitude flutter — a voice through deep
// water, with no consonant noise because there is no noise at all.
//
// Iron rules:
// * Only starts from the SAN-warning confirm click (a user gesture), so
//   browser autoplay policy is honoured, never fought.
// * Master gain is hard-capped (0.12); it can never blast.
//   setMuted(true) ramps it to silence independently of the
//   visual legend — horror must not hold the reader hostage.
// * Every envelope starts and ends at zero with smooth ramps, so
//   partials never click on or off.
// * stop() releases everything paired: scheduler timer, visibility
//   listener, every node, and the AudioContext itself (closed).
// * Hidden tab suspends the context; visible resumes it if still running.
// * Session-level only: nothing is persisted anywhere.
(function () {
  'use strict';

  var MASTER_LEVEL = 0.12; // hard cap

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

  // The ONLY sound source in this module. Type is pinned explicitly:
  // a sine has no harmonics and no noise floor — nothing to hiss.
  function sineOsc(context, frequency) {
    var osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    return osc;
  }

  function drone(context, destination) {
    var gain = track(context.createGain());
    gain.gain.value = 0.55;
    gain.connect(destination);
    // Slow breathing of the whole drone (sine LFO, like everything).
    var lfo = track(sineOsc(context, 0.07));
    var lfoGain = track(context.createGain());
    lfoGain.gain.value = 0.18;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();
    var partials = [
      [41.2, 0.6],
      [55.0, 0.38],
      [82.4, 0.07],
      [61.7, 0.2],
    ];
    partials.forEach(function (p) {
      var osc = track(sineOsc(context, p[0]));
      osc.detune.value = (rand() - 0.5) * 14;
      var g = track(context.createGain());
      g.gain.value = p[1];
      osc.connect(g);
      g.connect(gain);
      osc.start();
    });
  }

  // The sea, without water noise: a low sine cluster whose partials
  // swell and sink on independent slow tides. Beating between near
  // partials gives the slow heave the noise swell used to fake.
  function sea(context, destination) {
    var gain = track(context.createGain());
    gain.gain.value = 0.3;
    gain.connect(destination);
    var partials = [
      [36.7, 0.34, 0.031],
      [49.0, 0.3, 0.047],
      [55.4, 0.18, 0.059],
      [73.4, 0.14, 0.073],
      [98.0, 0.07, 0.089],
    ];
    partials.forEach(function (p) {
      var osc = track(sineOsc(context, p[0]));
      var g = track(context.createGain());
      g.gain.value = p[1] * 0.6;
      // Tide: sine LFO swings this partial between 20% and 100%.
      var lfo = track(sineOsc(context, p[2]));
      var lfoGain = track(context.createGain());
      lfoGain.gain.value = p[1] * 0.4;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(g);
      g.connect(gain);
      osc.start();
      lfo.start();
    });
  }

  // One whisper swell: a stack of gliding sine formants that rises,
  // almost speaks, and sinks again. Syllabic AM flutter articulates
  // it; the partials glide like vowel formants shifting. No noise,
  // so no sibilance and no hiss — only tone. Self-disconnecting.
  function whisper(context, destination) {
    var now = context.currentTime;
    var duration = 2.8 + rand() * 1.8;
    var parts = [];

    // Envelope gain: smooth rise and fall, zero at both ends.
    var env = context.createGain();
    env.gain.setValueAtTime(0, now);
    var peakGain = 0.13 + rand() * 0.07;
    env.gain.linearRampToValueAtTime(peakGain, now + duration * 0.45);
    env.gain.linearRampToValueAtTime(0, now + duration);
    parts.push(env);

    // Syllabic flutter on its own gain (0.3..1.0, never crosses zero,
    // so the AM itself cannot click).
    var amGain = context.createGain();
    amGain.gain.value = 0.65;
    var am = sineOsc(context, 2.1 + rand() * 1.6);
    var amDepth = context.createGain();
    amDepth.gain.value = 0.35;
    am.connect(amDepth);
    amDepth.connect(amGain.gain);
    am.start(now);
    am.stop(now + duration + 0.1);
    env.connect(amGain);
    parts.push(amGain, am, amDepth);

    var out = amGain;
    if (context.createStereoPanner) {
      var pan = context.createStereoPanner();
      pan.pan.value = (rand() - 0.5) * 1.2;
      // Slow pan drift: it circles the reader, never sits still.
      var panLfo = sineOsc(context, 0.09 + rand() * 0.08);
      var panDepth = context.createGain();
      panDepth.gain.value = 0.35;
      panLfo.connect(panDepth);
      panDepth.connect(pan.pan);
      panLfo.start(now);
      panLfo.stop(now + duration + 0.1);
      amGain.connect(pan);
      out = pan;
      parts.push(pan, panLfo, panDepth);
    }
    out.connect(destination);

    // Formant partials: inharmonic sine stack, each gliding on its
    // own slow path. Fundamental stays in the murmur band; the top
    // partial is capped well below anything that could read as hiss.
    var base = 240 + rand() * 220;
    var ratios = [1, 2.02, 2.94, 4.1];
    var weights = [0.52, 0.27, 0.14, 0.07];
    var count = 3 + Math.floor(rand() * 2);
    for (var i = 0; i < count; i++) {
      var freq = Math.min(base * ratios[i], 1250);
      var osc = sineOsc(context, freq * 0.82);
      osc.frequency.setValueAtTime(freq * 0.82, now);
      osc.frequency.exponentialRampToValueAtTime(
        freq * (1.05 + rand() * 0.15), now + duration * 0.45);
      osc.frequency.exponentialRampToValueAtTime(
        freq * 0.68, now + duration);
      var g = context.createGain();
      g.gain.value = weights[i];
      osc.connect(g);
      g.connect(env);
      osc.start(now);
      osc.stop(now + duration + 0.1);
      parts.push(osc, g);
      if (i === count - 1) {
        osc.onended = function () {
          parts.forEach(function (n) {
            try { n.disconnect(); } catch (e) { /* already gone */ }
          });
        };
      }
    }
  }

  // A heartbeat from below: two soft sub thumps, pure sine.
  function heartbeat(context, destination) {
    var now = context.currentTime;
    [0, 0.34].forEach(function (offset, index) {
      var osc = sineOsc(context, 52);
      osc.frequency.setValueAtTime(52, now + offset);
      osc.frequency.exponentialRampToValueAtTime(31, now + offset + 0.3);
      var gain = context.createGain();
      var peak = index === 0 ? 0.85 : 0.55;
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(peak, now + offset + 0.06);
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
    // Master chain: one guard lowpass (partials already live below
    // ~1.25 kHz; this is belt-and-braces, not hiss removal — there
    // is no hiss to remove) and NO compressor. Gain staging bounds
    // peaks: worst-case partial sum ~2.2 x MASTER_LEVEL, no clipping.
    var guard = track(ctx.createBiquadFilter());
    guard.type = 'lowpass';
    guard.frequency.value = 1600;
    guard.Q.value = 0.5;
    guard.connect(ctx.destination);
    master = track(ctx.createGain());
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(
      muted ? 0 : MASTER_LEVEL, ctx.currentTime + 2.5);
    master.connect(guard);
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
