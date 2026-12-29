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
// * Hiss is killed at the source, not filtered after the fact: the
//   noise buffer itself is four-pole lowpassed while synthesised, so
//   it carries essentially no energy above ~1 kHz (measured buffer:
//   >2 kHz at -47 dB of total, before playback filtering; the old
//   single-pole brown noise sat at
//   -11.6 dB and sizzled at high volume no matter the master chain).
//   Cascaded lowpasses on sea/whisper/master and NO compressor (its
//   release pumping lifted the noise floor) finish the job.
// * Master gain is hard-capped (0.12); it can never blast.
//   setMuted(true) ramps it to silence independently of the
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
    // 6 s of deep noise with NO hiss by construction: white noise run
    // through four cascaded one-pole lowpasses (fc ~450 Hz each,
    // 24 dB/oct) while synthesising. A single-pole integrator (the
    // old recipe) rolls off at only 6 dB/oct, leaving >2 kHz energy
    // just -11.6 dB down — that tail IS the 滋滋 at high volume, and
    // no master filter downstream fully removes it. Four poles put
    // buffer >2 kHz at -47 dB (FFT-measured) before the cascaded
    // sea/whisper/master lowpasses take it far lower still.
    var length = context.sampleRate * 6;
    var fade = Math.floor(context.sampleRate * 0.75);
    var total = length + fade; // extra tail for a true wrap crossfade
    var raw = new Float32Array(total);
    var alpha = 1 - Math.exp(-2 * Math.PI * 450 / context.sampleRate);
    var p1 = 0, p2 = 0, p3 = 0, p4 = 0;
    var mean = 0;
    for (var i = 0; i < total; i++) {
      var white = rand() * 2 - 1;
      p1 += alpha * (white - p1);
      p2 += alpha * (p1 - p2);
      p3 += alpha * (p2 - p3);
      p4 += alpha * (p3 - p4);
      raw[i] = p4;
      if (i < length) mean += p4;
    }
    mean /= length;
    var buffer = context.createBuffer(1, length, context.sampleRate);
    var data = buffer.getChannelData(0);
    // Wrap crossfade: head blends toward the samples that would have
    // followed the tail, so data[length-1] -> data[0] is sample-
    // continuous (the old head-only blend left a 0.10 seam jump:
    // a click every loop). Equal-power weights keep level steady.
    for (var k = 0; k < length; k++) {
      var v = raw[k] - mean;
      if (k < fade) {
        var w = k / fade;
        v = v * Math.sqrt(w) + (raw[length + k] - mean) * Math.sqrt(1 - w);
      }
      data[k] = v;
    }
    // Peak-normalise to a bounded 0.8 so gain staging downstream is
    // predictable at any sample rate.
    var peak = 0;
    for (var j = 0; j < length; j++) {
      var a = Math.abs(data[j]);
      if (a > peak) peak = a;
    }
    if (peak > 0) {
      var scale = 0.8 / peak;
      for (var m = 0; m < length; m++) data[m] *= scale;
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
      [82.4, 'sine', 0.07],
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
    // Cascaded lowpass (24 dB/oct): a single biquad's 12 dB/oct let
    // a continuous hiss bed through under everything.
    var filter = track(context.createBiquadFilter());
    filter.type = 'lowpass';
    filter.frequency.value = 210;
    filter.Q.value = 0.5;
    var filter2 = track(context.createBiquadFilter());
    filter2.type = 'lowpass';
    filter2.frequency.value = 210;
    filter2.Q.value = 0.5;
    var gain = track(context.createGain());
    gain.gain.value = 0.3;
    // The tide: filters open and close over ~20 s, staying deep.
    var lfo = track(context.createOscillator());
    lfo.frequency.value = 0.05;
    var lfoGain = track(context.createGain());
    lfoGain.gain.value = 70;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfoGain.connect(filter2.frequency);
    lfo.start();
    source.connect(filter);
    filter.connect(filter2);
    filter2.connect(gain);
    gain.connect(destination);
    source.start();
  }

  // One whisper swell: formant-band noise that rises, almost speaks,
  // and sinks again. Self-disconnecting on end. The buffer has no
  // hiss to excite; bands stay low and broad so it reads as a voice
  // through deep water, never as sibilance.
  function whisper(context, destination) {
    var now = context.currentTime;
    var duration = 2.8 + rand() * 1.8;
    var source = context.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;
    source.playbackRate.value = 0.7 + rand() * 0.25;
    var gain = context.createGain();
    gain.gain.setValueAtTime(0, now);
    var peakGain = 0.1 + rand() * 0.06;
    gain.gain.linearRampToValueAtTime(peakGain, now + duration * 0.5);
    gain.gain.linearRampToValueAtTime(0, now + duration);
    // Syllabic flutter: slow AM makes it almost articulate without
    // any high-frequency consonant noise.
    var am = context.createOscillator();
    am.frequency.value = 2.1 + rand() * 1.6;
    var amGain = context.createGain();
    amGain.gain.value = peakGain * 0.35;
    am.connect(amGain);
    amGain.connect(gain.gain);
    am.start(now);
    am.stop(now + duration + 0.1);
    // Cascaded de-esser (24 dB/oct at 850 Hz): nothing resembling
    // sibilance leaves a whisper swell.
    var deess = context.createBiquadFilter();
    deess.type = 'lowpass';
    deess.frequency.value = 850;
    deess.Q.value = 0.5;
    var deess2 = context.createBiquadFilter();
    deess2.type = 'lowpass';
    deess2.frequency.value = 850;
    deess2.Q.value = 0.5;
    gain.connect(deess);
    deess.connect(deess2);
    var out = deess2;
    if (context.createStereoPanner) {
      var pan = context.createStereoPanner();
      pan.pan.value = (rand() - 0.5) * 1.4;
      deess2.connect(pan);
      out = pan;
    }
    out.connect(destination);
    // Two/three broad formant bands sweeping like a voice that is
    // not a voice. Low Q: high-Q resonance rings and hisses.
    var bands = 2 + Math.floor(rand() * 2);
    var parts = [source, gain, deess, deess2, am, amGain];
    if (out !== deess2) parts.push(out);
    for (var i = 0; i < bands; i++) {
      var band = context.createBiquadFilter();
      band.type = 'bandpass';
      band.Q.value = 1.8 + rand() * 0.8;
      var base = 260 + rand() * 300 + i * 170;
      band.frequency.setValueAtTime(base * 0.72, now);
      band.frequency.exponentialRampToValueAtTime(
        base * (1.12 + rand() * 0.22), now + duration * 0.45);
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
    source.start(now, rand() * 5);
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
    // Master chain: cascaded dehiss lowpass (24 dB/oct at 1.5 kHz)
    // + high-shelf cut. NO compressor: its release pumping lifted
    // the noise floor between swells — audible as breathing hiss at
    // high volume. Gain staging alone bounds peaks (worst-case sum
    // ~1.4 x MASTER_LEVEL, far from clipping). Hard cap unchanged.
    var dehiss = track(ctx.createBiquadFilter());
    dehiss.type = 'lowpass';
    dehiss.frequency.value = 1500;
    dehiss.Q.value = 0.5;
    var dehiss2 = track(ctx.createBiquadFilter());
    dehiss2.type = 'lowpass';
    dehiss2.frequency.value = 1500;
    dehiss2.Q.value = 0.5;
    var shelf = track(ctx.createBiquadFilter());
    shelf.type = 'highshelf';
    shelf.frequency.value = 3000;
    shelf.gain.value = -18;
    dehiss.connect(dehiss2);
    dehiss2.connect(shelf);
    shelf.connect(ctx.destination);
    master = track(ctx.createGain());
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(
      muted ? 0 : MASTER_LEVEL, ctx.currentTime + 2.5);
    master.connect(dehiss);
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
