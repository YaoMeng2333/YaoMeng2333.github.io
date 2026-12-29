// Yōmu Journal — Cthulhu background whispers (first-party, procedural).
//
// DREAD SYNTHESIS v4 — SAMPLE-ACCURATE INVERSION, CLEAN GAIN STAGING.
// User device feedback on v3: hiss still audible at high volume and
// the inverted echo could not be heard as inverted. Offline render
// of v3 (35 s, Chromium) measured why:
//   * peak 0.182 / RMS 0.029 despite the 0.12 "cap" — partials
//     summed to ~1.5x master, so a phone speaker at high volume
//     distorted the dense low minor-second clusters (58+61 Hz,
//     65+69 Hz) into audible roughness/滋滋;
//   * 500-1000 Hz carried only -8.7 dB of total energy — far too
//     much midrange sine (Shepard top 760 Hz, formants to 1.1 kHz);
//   * the pre-echo was scheduled by a 400 ms interval timer, so
//     the voice arrived 0-400 ms AFTER the pre-echo severed —
//     the reverse-reverb illusion was broken by a silence gap;
//   * the inverted-echo envelope overran its own duration
//     (syllables+gaps > duration), so the final swell peaked
//     after the scheduled cut and oscillators stopped abruptly;
//   * pre-echo used a different random voice than the whisper,
//     so nothing sounded like the same utterance reversed.
//
// v4 fixes, all measured again after the rewrite:
//   * ONE voice plan per utterance (base pitch + syllable pattern).
//     The pre-echo is that exact plan time-reversed — same base,
//     syllables in reverse order, each swelling up and severed,
//     pitch gliding up where the voice sags — and it is scheduled
//     on the AudioParam timeline to sever at the exact sample the
//     voice begins. Post echoes mirror it from the opposite ear.
//   * No interval-quantized voice starts: the whole sequence
//     (pre-echo, voice, echoes, answer) is scheduled ahead on the
//     audio clock; the timer only decides when to plan the next.
//   * Clean gain staging: master hard cap 0.09, bed/voice gains
//     scaled so rendered peak stays ~0.10, close minor-second
//     clusters removed (dissonance kept via tritone + detune),
//     Shepard top 540 Hz, formants capped at 900 Hz, guard
//     lowpass 950 Hz, nothing below 52 Hz. Zero noise sources,
//     sine partials only — nothing broadband to hiss, nothing
//     dense enough to distort into roughness.
//   * Envelopes are explicit point lists that sum exactly to
//     their duration and end at zero before oscillators stop.
//
// Iron rules unchanged: starts only from the SAN confirm click;
// master hard-capped; independent mute; paired release of timer,
// listener, nodes and AudioContext; hidden tab suspends;
// session-only, nothing persisted; zero dependencies.
(function () {
  'use strict';

  var MASTER_LEVEL = 0.09; // hard cap
  var MIN_FREQ = 52; // nothing a phone speaker must strain to move
  var MAX_FREQ = 900; // nothing up where hiss lives

  var ctx = null;
  var master = null;
  var bed = null;
  var nodes = [];
  var timer = null;
  var running = false;
  var muted = false;
  var generation = 0;
  var seed = 13;
  var nextSequenceAt = 0;
  var nextHeartbeatAt = 0;
  var nextBellAt = 0;
  var nextGroanAt = 0;

  function rand() {
    seed = (seed * 2654435761) >>> 0;
    seed ^= seed >> 15;
    seed = (seed * 2246822519) >>> 0;
    seed ^= seed >> 13;
    return (seed & 0xffffff) / 0x1000000;
  }

  function clampFreq(f) {
    return Math.max(MIN_FREQ, Math.min(MAX_FREQ, f));
  }

  function track(node) {
    nodes.push(node);
    return node;
  }

  // The ONLY sound source. control=true: LFO/vibrato running at its
  // true sub-audio rate (clamping LFOs up to the audio band was an
  // earlier hiss bug). Audio partials stay in [MIN_FREQ, MAX_FREQ].
  function sineOsc(context, frequency, control) {
    var osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = control
      ? Math.max(0.01, Math.min(20, frequency))
      : clampFreq(frequency);
    return osc;
  }

  // Dissonant drone without close clusters: root + tritone + fifth
  // + octave, slow detune drift. Levels scaled for clean staging.
  function drone(context, destination) {
    var gain = track(context.createGain());
    gain.gain.value = 0.2;
    gain.connect(destination);
    var breath = track(sineOsc(context, 0.06, true));
    var breathDepth = track(context.createGain());
    breathDepth.gain.value = 0.04;
    breath.connect(breathDepth);
    breathDepth.connect(gain.gain);
    breath.start();
    var partials = [
      [58.27, 0.5],
      [82.41, 0.26], // tritone — never resolves
      [87.31, 0.14],
      [116.54, 0.1],
    ];
    partials.forEach(function (p, i) {
      var osc = track(sineOsc(context, p[0]));
      var g = track(context.createGain());
      g.gain.value = p[1];
      var drift = track(sineOsc(context, 0.021 + i * 0.013, true));
      var driftDepth = track(context.createGain());
      driftDepth.gain.value = 8; // cents
      drift.connect(driftDepth);
      driftDepth.connect(osc.detune);
      osc.connect(g);
      g.connect(gain);
      osc.start();
      drift.start();
    });
  }

  // Sea: sparse low partials on independent tides, no close pair.
  function sea(context, destination) {
    var gain = track(context.createGain());
    gain.gain.value = 0.11;
    gain.connect(destination);
    var partials = [
      [65.41, 0.3, 0.031],
      [98.0, 0.18, 0.047],
      [130.81, 0.08, 0.059],
    ];
    partials.forEach(function (p) {
      var osc = track(sineOsc(context, p[0]));
      var g = track(context.createGain());
      g.gain.value = p[1] * 0.7;
      var lfo = track(sineOsc(context, p[2], true));
      var lfoGain = track(context.createGain());
      lfoGain.gain.value = p[1] * 0.3;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(g);
      g.connect(gain);
      osc.start();
      lfo.start();
    });
  }

  // Shepard descent, top lowered to 540 Hz and level halved: the
  // floor sinking, not a midrange whistle.
  var SHEPARD_PERIOD = 36;
  function shepardVoice(context, destination, phase, gen) {
    var now = context.currentTime;
    var remaining = Math.max(1, (1 - phase) * SHEPARD_PERIOD);
    var top = 540;
    var startFreq = top * Math.pow(2, -2 * phase);
    var endFreq = top / 4;
    var osc = sineOsc(context, startFreq);
    osc.frequency.setValueAtTime(clampFreq(startFreq), now);
    osc.frequency.exponentialRampToValueAtTime(
      clampFreq(endFreq), now + remaining);
    var g = context.createGain();
    var peak = 0.03;
    function envAt(ph) {
      return peak * Math.sin(Math.PI * Math.min(1, Math.max(0, ph)));
    }
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(envAt(phase), now + 0.8);
    var steps = 6;
    for (var i = 1; i <= steps; i++) {
      var ph = phase + (1 - phase) * (i / steps);
      g.gain.linearRampToValueAtTime(
        envAt(ph), now + remaining * (i / steps));
    }
    osc.connect(g);
    g.connect(destination);
    osc.onended = function () {
      try { osc.disconnect(); g.disconnect(); } catch (e) { /* gone */ }
      if (running && gen === generation && ctx === context) {
        shepardVoice(context, destination, 0, gen);
      }
    };
    osc.start(now);
    osc.stop(now + remaining + 0.1);
  }

  function shepard(context, destination, gen) {
    for (var i = 0; i < 5; i++) {
      shepardVoice(context, destination, i / 5, gen);
    }
  }

  // ---- One voice plan per utterance -------------------------------
  // base pitch + syllable pattern (durations + levels). The living
  // whisper articulates it forwards (attack then decay per
  // syllable, pitch sagging); the inverted echo articulates the
  // SAME plan backwards (syllables reversed, each swelling up then
  // severed, pitch climbing). Same voice, time-reversed.
  function planVoice(lower) {
    var count = 5 + Math.floor(rand() * 3); // 5-7 syllables
    var syllables = [];
    var total = 0;
    for (var i = 0; i < count; i++) {
      var dur = 0.34 + rand() * 0.3;
      syllables.push({ dur: dur, level: 0.45 + rand() * 0.55 });
      total += dur;
    }
    return {
      base: (lower ? 165 : 195) + rand() * 70,
      syllables: syllables,
      duration: total,
    };
  }

  var RATIOS = [1, 2.31, 3.72];
  var WEIGHTS = [0.62, 0.24, 0.1];

  function formantStack(context, destination, start, duration, voice,
      glideFrom, glideTo, parts) {
    RATIOS.forEach(function (ratio, i) {
      var f0 = clampFreq(voice.base * ratio);
      var osc = sineOsc(context, f0 * glideFrom);
      osc.frequency.setValueAtTime(clampFreq(f0 * glideFrom), start);
      osc.frequency.exponentialRampToValueAtTime(
        clampFreq(f0 * glideTo), start + duration);
      var g = context.createGain();
      g.gain.value = WEIGHTS[i];
      osc.connect(g);
      g.connect(destination);
      osc.start(start);
      osc.stop(start + duration + 0.05);
      parts.push(osc, g);
    });
  }

  function releaseOnEnded(parts, lastOsc) {
    lastOsc.onended = function () {
      parts.forEach(function (n) {
        try { n.disconnect(); } catch (e) { /* already gone */ }
      });
    };
  }

  // Living whisper at an exact audio-clock start time.
  function whisperAt(context, destination, start, side, lower, voice) {
    var duration = voice.duration;
    var peak = lower ? 0.13 : 0.16;
    var parts = [];
    var env = context.createGain();
    // Forward articulation: each syllable attacks fast, decays —
    // speech rhythm. Overall swell, final syllable severed.
    env.gain.setValueAtTime(0, start);
    var cursor = start;
    voice.syllables.forEach(function (syl, i) {
      var swell = 0.55 + 0.45 * ((i + 1) / voice.syllables.length);
      var level = peak * syl.level * swell;
      env.gain.linearRampToValueAtTime(level, cursor + 0.045);
      env.gain.linearRampToValueAtTime(
        level * 0.35, cursor + syl.dur);
      cursor += syl.dur;
    });
    env.gain.linearRampToValueAtTime(0, start + duration + 0.06);
    parts.push(env);
    [-1, 1].forEach(function (ear) {
      var out = destination;
      if (context.createStereoPanner) {
        var pan = context.createStereoPanner();
        pan.pan.value = ear * 0.72;
        pan.connect(destination);
        out = pan;
        parts.push(pan);
      }
      var earGain = context.createGain();
      earGain.gain.value = ear === side ? 1.0 : 0.5;
      env.connect(earGain);
      earGain.connect(out);
      parts.push(earGain);
      // Right ear a few Hz sharp: binaural beat inside the skull.
      var earVoice = {
        base: voice.base + (ear > 0 ? 3.1 : 0),
        syllables: voice.syllables,
        duration: duration,
      };
      var before = parts.length;
      formantStack(context, earGain, start, duration, earVoice,
        0.94, 0.78, parts); // pitch sags as it speaks
      if (ear > 0) releaseOnEnded(parts, parts[before]);
    });
    return duration;
  }

  // INVERTED ECHO of the same voice plan: syllables in reverse
  // order, each swelling exponentially UP then severed (the exact
  // time-reverse of attack-decay speech), pitch climbing where the
  // voice sagged, pan sweeping inward. Envelope points are scaled
  // to sum EXACTLY to `duration` and end at zero at start+duration,
  // so a pre-echo severs at the precise sample the voice begins.
  function invertedEchoAt(context, destination, start, duration,
      side, level, voice) {
    var parts = [];
    var env = context.createGain();
    var reversed = voice.syllables.slice().reverse();
    var rawTotal = 0;
    reversed.forEach(function (s) { rawTotal += s.dur; });
    var gap = 0.05;
    var scale = (duration - gap * (reversed.length - 1)) / rawTotal;
    env.gain.setValueAtTime(0, start);
    var cursor = start;
    reversed.forEach(function (syl, i) {
      var dur = syl.dur * scale;
      var frac = (i + 1) / reversed.length;
      var sylPeak = level * syl.level * (0.35 + 0.65 * frac);
      // Exponential-feeling swell via two segments, then sever.
      env.gain.linearRampToValueAtTime(
        sylPeak * 0.18, cursor + dur * 0.55);
      env.gain.linearRampToValueAtTime(
        sylPeak, cursor + dur - 0.03);
      env.gain.linearRampToValueAtTime(0.0008, cursor + dur);
      cursor += dur;
      if (i < reversed.length - 1) {
        env.gain.setValueAtTime(0.0008, cursor + gap);
        cursor += gap;
      }
    });
    // cursor == start + duration by construction; final zero exact.
    env.gain.setValueAtTime(0, start + duration);
    parts.push(env);
    var out = destination;
    if (context.createStereoPanner) {
      var pan = context.createStereoPanner();
      pan.pan.setValueAtTime(side * 0.88, start);
      pan.pan.linearRampToValueAtTime(side * 0.12, start + duration);
      env.connect(pan);
      pan.connect(destination);
      out = pan;
      parts.push(pan);
    } else {
      env.connect(destination);
    }
    var before = parts.length;
    formantStack(context, env, start, duration, voice,
      0.72, 1.18, parts); // climbs where the voice sagged
    releaseOnEnded(parts, parts[before]);
    return duration;
  }

  // Held breath: bed ducks smoothly for the whole sequence.
  function duckBed(start, end) {
    if (!bed) return;
    bed.gain.setTargetAtTime(0.16, start, 0.22);
    bed.gain.setTargetAtTime(1, end, 0.8);
  }

  function heartbeat(context, destination, start, stumble) {
    var beats = stumble ? [0, 0.31, 0.52] : [0, 0.34];
    beats.forEach(function (offset, index) {
      var osc = sineOsc(context, 62);
      osc.frequency.setValueAtTime(62, start + offset);
      osc.frequency.exponentialRampToValueAtTime(52, start + offset + 0.3);
      var gain = context.createGain();
      var peak = index === 0 ? 0.4 : 0.28;
      gain.gain.setValueAtTime(0, start + offset);
      gain.gain.linearRampToValueAtTime(peak, start + offset + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, start + offset + 0.38);
      osc.connect(gain);
      gain.connect(destination);
      osc.onended = function () {
        try { osc.disconnect(); gain.disconnect(); } catch (e) { /* gone */ }
      };
      osc.start(start + offset);
      osc.stop(start + offset + 0.45);
    });
  }

  function bell(context, destination, start) {
    var partials = [
      [196.0, 0.09],
      [277.18, 0.06],
      [415.3, 0.04],
      [587.33, 0.025],
    ];
    partials.forEach(function (p, i) {
      var osc = sineOsc(context, p[0]);
      osc.detune.value = (rand() - 0.5) * 16;
      var gain = context.createGain();
      var decay = 7 - i * 1.1;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(p[1], start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + decay);
      var out = gain;
      if (context.createStereoPanner) {
        var pan = context.createStereoPanner();
        pan.pan.value = (rand() - 0.5) * 1.2;
        gain.connect(pan);
        out = pan;
      }
      osc.connect(gain);
      out.connect(destination);
      osc.onended = function () {
        try { osc.disconnect(); gain.disconnect(); out.disconnect(); }
        catch (e) { /* gone */ }
      };
      osc.start(start);
      osc.stop(start + decay + 0.1);
    });
  }

  function groan(context, destination, start) {
    var duration = 4.5 + rand() * 2.5;
    var parts = [];
    var env = context.createGain();
    env.gain.setValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(0.09, start + duration * 0.35);
    env.gain.linearRampToValueAtTime(0, start + duration);
    env.connect(destination);
    parts.push(env);
    [1, 1.5, 2.02].forEach(function (ratio, i) {
      var f0 = clampFreq(138 * ratio);
      var osc = sineOsc(context, f0);
      osc.frequency.setValueAtTime(f0, start);
      osc.frequency.exponentialRampToValueAtTime(
        clampFreq(f0 * 0.72), start + duration);
      var vib = sineOsc(context, 4.6 - i * 0.7, true);
      var vibDepth = context.createGain();
      vibDepth.gain.value = 7 + i * 4;
      vib.connect(vibDepth);
      vibDepth.connect(osc.detune);
      var g = context.createGain();
      g.gain.value = [0.6, 0.26, 0.13][i];
      osc.connect(g);
      g.connect(env);
      osc.start(start);
      osc.stop(start + duration + 0.05);
      vib.start(start);
      vib.stop(start + duration + 0.05);
      parts.push(osc, g, vib, vibDepth);
      if (i === 0) releaseOnEnded(parts, osc);
    });
  }

  // Plan one full utterance sequence on the audio clock:
  // reversed pre-echo severing exactly into the voice, two
  // mirrored post echoes, sometimes a lower answer from the
  // opposite ear with its own inverted echo. Returns end time.
  function planSequence(now) {
    var side = rand() < 0.5 ? -1 : 1;
    var voice = planVoice(false);
    var preDur = 2.2;
    var preStart = now + 0.05;
    var voiceStart = preStart + preDur;
    var voiceEnd = voiceStart + voice.duration;
    invertedEchoAt(ctx, master, preStart, preDur, side, 0.15, voice);
    whisperAt(ctx, master, voiceStart, side, false, voice);
    invertedEchoAt(ctx, master, voiceEnd + 0.3, 2.0, -side, 0.12, voice);
    var end = voiceEnd + 2.3;
    invertedEchoAt(ctx, master, end + 0.2, 2.2, side, 0.09, voice);
    end += 2.4;
    if (rand() < 0.45) {
      var answer = planVoice(true);
      var answerStart = end + 0.8;
      whisperAt(ctx, master, answerStart, -side, true, answer);
      var answerEnd = answerStart + answer.duration;
      invertedEchoAt(ctx, master, answerEnd + 0.3, 2.0, side, 0.1, answer);
      end = answerEnd + 2.3;
    }
    duckBed(preStart, end);
    return end;
  }

  function schedule() {
    if (!running || !ctx) return;
    var now = ctx.currentTime;
    if (now >= nextSequenceAt) {
      var end = planSequence(now);
      nextSequenceAt = end + 6 + rand() * 8;
    }
    if (now >= nextHeartbeatAt) {
      var roll = rand();
      if (roll < 0.14) {
        nextHeartbeatAt = now + 1.6 + rand() * 1.4;
      } else {
        heartbeat(ctx, master, now + 0.02, roll > 0.82);
        nextHeartbeatAt = now + 8 + rand() * 8;
      }
    }
    if (now >= nextBellAt) {
      bell(ctx, master, now + 0.02);
      nextBellAt = now + 30 + rand() * 35;
    }
    if (now >= nextGroanAt) {
      groan(ctx, master, now + 0.02);
      nextGroanAt = now + 38 + rand() * 40;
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
    var gen = generation;
    running = true;
    nodes = [];
    var highpass = track(ctx.createBiquadFilter());
    highpass.type = 'highpass';
    highpass.frequency.value = 48;
    highpass.Q.value = 0.5;
    var guard = track(ctx.createBiquadFilter());
    guard.type = 'lowpass';
    guard.frequency.value = 950;
    guard.Q.value = 0.5;
    guard.connect(highpass);
    highpass.connect(ctx.destination);
    master = track(ctx.createGain());
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(
      muted ? 0 : MASTER_LEVEL, ctx.currentTime + 2.5);
    master.connect(guard);
    bed = track(ctx.createGain());
    bed.gain.value = 1;
    bed.connect(master);
    drone(ctx, bed);
    sea(ctx, bed);
    shepard(ctx, bed, gen);
    nextSequenceAt = ctx.currentTime + 3.4;
    nextHeartbeatAt = ctx.currentTime + 4.5;
    nextBellAt = ctx.currentTime + 16 + rand() * 18;
    nextGroanAt = ctx.currentTime + 24 + rand() * 24;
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
    bed = null;
    nodes = [];
    if (!closing) return;
    try {
      if (closingMaster) {
        closingMaster.gain.cancelScheduledValues(closing.currentTime);
        closingMaster.gain.setTargetAtTime(0, closing.currentTime, 0.08);
      }
    } catch (e) { /* fade is best-effort; close below is the release */ }
    setTimeout(function () {
      closingNodes.forEach(function (n) {
        try { if (n.stop) n.stop(); } catch (e) { /* already stopped */ }
        try { n.disconnect(); } catch (e) { /* already gone */ }
      });
      if (closing.close) closing.close();
    }, 450);
  }

  function setMuted(value) {
    muted = !!value;
    if (ctx && master) {
      var now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(muted ? 0 : MASTER_LEVEL, now, 0.12);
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
