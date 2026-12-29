// Yōmu Journal — Cthulhu background whispers (first-party, procedural).
//
// DREAD SYNTHESIS — PURE SINE, ZERO NOISE, NO SUB-BASS STACK.
// The previous pure-sine version still read as 滋滋 at high volume
// and, worse, sounded polite. Two separate faults, two fixes:
//
// 1. NO HISS, NO BUZZ. There is still no noise source anywhere (no
//    buffers, no buffer sources, sine partials only), AND the old
//    36–55 Hz sub-bass stack is gone: a phone speaker cannot move
//    that air, so stacked sub partials intermodulate into an audible
//    buzzing sizzle at high volume. Every fundamental now lives at
//    or above ~46 Hz, the master chain high-passes at 42 Hz, and a
//    1.15 kHz guard lowpass caps the top. Nothing broadband, nothing
//    subsonic to rattle — nothing left to 滋.
//
// 2. ACTUALLY TERRIFYING. Horror here is psychoacoustic, not noisy:
//    * a dissonant drone — minor second + tritone, detune drifting,
//      so the bed never resolves and never sits still;
//    * a Shepard descent — sine partials gliding down two octaves
//      on staggered 36 s cycles, crossfaded so the fall never ends
//      and never lands (the floor of the world sinking);
//    * binaural whispers — two formant stacks, one at each ear,
//      detuned a few Hz apart so the voice beats inside the skull,
//      articulating irregular syllables (random envelope steps, not
//      a metronomic tremolo), swelling close and then CUT to
//      silence mid-breath (reverse envelope);
//    * sometimes it answers itself from the opposite ear, lower;
//    * before a whisper the whole bed ducks away — held breath —
//      so the voice arrives out of near-silence;
//    * CONTROL OSCILLATORS ARE NOT CLAMPED TO THE AUDIO BAND.
//      The hiss that survived three rounds was this bug: every
//      slow LFO (0.02–0.11 Hz breath/drift/tide/pan) was clamped
//      UP to MIN_FREQ, so the whole bed was amplitude- and
//      detune-modulated at 46 Hz — an audible buzzing sizzle at
//      high volume from "pure sine" sources. sineOsc() now takes
//      a control flag: control oscillators run at their true
//      sub-audio rate, audio partials stay in [46, 1100] Hz.
//    * INVERTED ECHO — before each whisper a reverse-reverb
//      pre-echo swells UP out of silence and is cut dead the
//      instant the voice arrives (sound sucking backwards into
//      the mouth that is about to speak); after it, two echoes
//      return with reversed envelopes and mirrored pitch glides
//      from the opposite ear, each quieter, each swelling close
//      then severed — the abyss answering in reverse;
//    * a rare inharmonic bell toll and a long pitch-sagging groan;
//    * an irregular heartbeat that occasionally skips or stumbles.
//
// Iron rules:
// * Only starts from the SAN-warning confirm click (a user gesture),
//   so browser autoplay policy is honoured, never fought.
// * Master gain is hard-capped (0.12); it can never blast.
//   setMuted(true) ramps it to silence independently of the visual
//   legend — horror must not hold the reader hostage.
// * Every envelope starts and ends at zero with smooth ramps, so
//   partials never click on or off. The whisper "cut" is an 80 ms
//   ramp, felt as a severed breath, not a click.
// * stop() releases everything paired: scheduler timer, visibility
//   listener, every node, and the AudioContext itself (closed).
//   Self-respawning Shepard voices check generation before rebirth.
// * Hidden tab suspends the context; visible resumes it if running.
// * Session-level only: nothing is persisted anywhere.
(function () {
  'use strict';

  var MASTER_LEVEL = 0.12; // hard cap
  var MIN_FREQ = 46; // no sub-bass stack to buzz a phone speaker
  var MAX_FREQ = 1100; // nothing up where hiss lives

  var ctx = null;
  var master = null;
  var bed = null; // drone + sea + Shepard; ducks before whispers
  var nodes = [];
  var timer = null;
  var running = false;
  var muted = false;
  var generation = 0;
  var seed = 13;
  var nextWhisperAt = 0;
  var nextAnswerAt = 0;
  var pendingWhisperAt = 0;
  var pendingSide = 1;
  var answerSide = 1;
  var nextHeartbeatAt = 0;
  var nextBellAt = 0;
  var nextGroanAt = 0;

  // Deterministic pseudo-random 0..1 (same family as the visual
  // layer), so behaviour is bounded and never metronomic.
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

  // The ONLY sound source in this module. Type is pinned explicitly:
  // a sine has no harmonics and no noise floor — nothing to hiss.
  // control=true: an LFO/vibrato that modulates a parameter and
  // is never heard directly. It must run at its true sub-audio
  // rate — clamping it up to MIN_FREQ turns slow breathing into
  // 46 Hz buzz modulation (the surviving 滋滋). Audio partials
  // (control falsy) stay clamped to [MIN_FREQ, MAX_FREQ].
  function sineOsc(context, frequency, control) {
    var osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = control
      ? Math.max(0.01, Math.min(20, frequency))
      : clampFreq(frequency);
    return osc;
  }

  // Dissonant drone: Bb1 + B1 (minor second) + tritone + fifth.
  // Detune drifts on slow LFOs so the beating never settles.
  function drone(context, destination) {
    var gain = track(context.createGain());
    gain.gain.value = 0.34;
    gain.connect(destination);
    var breath = track(sineOsc(context, 0.06, true));
    var breathDepth = track(context.createGain());
    breathDepth.gain.value = 0.1;
    breath.connect(breathDepth);
    breathDepth.connect(gain.gain);
    breath.start();
    var partials = [
      [58.27, 0.5], // Bb1
      [61.74, 0.42], // B1 — minor second against the root
      [82.41, 0.3], // tritone
      [87.31, 0.18], // fifth, too quiet to resolve anything
    ];
    partials.forEach(function (p, i) {
      var osc = track(sineOsc(context, p[0]));
      var g = track(context.createGain());
      g.gain.value = p[1];
      // Detune wander: ±18 cents on an incommensurate period.
      var drift = track(sineOsc(context, 0.021 + i * 0.013, true));
      var driftDepth = track(context.createGain());
      driftDepth.gain.value = 18;
      drift.connect(driftDepth);
      driftDepth.connect(osc.detune);
      osc.connect(g);
      g.connect(gain);
      osc.start();
      drift.start();
    });
  }

  // The sea as a low cluster a minor second apart, partials swelling
  // on independent tides — heave without water noise, and nothing
  // below 65 Hz to rattle the speaker.
  function sea(context, destination) {
    var gain = track(context.createGain());
    gain.gain.value = 0.2;
    gain.connect(destination);
    var partials = [
      [65.41, 0.3, 0.031],
      [69.3, 0.26, 0.047], // minor second against 65.41
      [98.0, 0.16, 0.059],
      [103.83, 0.12, 0.073],
    ];
    partials.forEach(function (p) {
      var osc = track(sineOsc(context, p[0]));
      var g = track(context.createGain());
      g.gain.value = p[1] * 0.6;
      var lfo = track(sineOsc(context, p[2], true));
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

  // Shepard descent: one voice glides down two octaves over 36 s,
  // gain peaking mid-fall and vanishing at both ends; five voices
  // staggered by phase make the fall endless. It never lands.
  var SHEPARD_PERIOD = 36;
  function shepardVoice(context, destination, phase, gen) {
    var now = context.currentTime;
    var remaining = Math.max(1, (1 - phase) * SHEPARD_PERIOD);
    var top = 760;
    var startFreq = top * Math.pow(2, -2 * phase);
    var endFreq = top / 4;
    var osc = sineOsc(context, startFreq);
    osc.frequency.setValueAtTime(clampFreq(startFreq), now);
    osc.frequency.exponentialRampToValueAtTime(
      clampFreq(endFreq), now + remaining);
    var g = context.createGain();
    // Raised-cosine-ish envelope sampled at phase points.
    var peak = 0.05;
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
      // Rebirth only if this exact awakening is still alive.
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

  // One whisper: binaural formant stacks (one per ear, detuned a
  // few Hz so the voice beats inside the skull), irregular syllable
  // envelope, vowel-formant glides, reverse cut to silence.
  // side: -1 leans left, +1 leans right. Returns its duration.
  function whisper(context, destination, side, lower) {
    var now = context.currentTime;
    var duration = 2.6 + rand() * 2.0;
    var parts = [];
    var peakGain = (lower ? 0.13 : 0.17) + rand() * 0.05;

    // Syllable envelope: random steps via setTargetAtTime — speech
    // rhythm, not tremolo. Swells close, then cut mid-breath.
    var env = context.createGain();
    env.gain.setValueAtTime(0, now);
    var t = now;
    var level = 0.25;
    while (t < now + duration - 0.5) {
      var step = 0.16 + rand() * 0.3;
      var swell = Math.min(1, (t - now) / (duration * 0.7) + 0.25);
      level = peakGain * swell * (0.3 + rand() * 0.85);
      env.gain.setTargetAtTime(level, t, 0.045);
      t += step;
    }
    env.gain.setTargetAtTime(peakGain * 1.15, now + duration - 0.28, 0.05);
    env.gain.cancelScheduledValues(now + duration - 0.08);
    env.gain.setValueAtTime(peakGain * 1.15, now + duration - 0.08);
    env.gain.linearRampToValueAtTime(0, now + duration); // severed
    parts.push(env);

    // Two ears. Each stack: 3 inharmonic formants gliding through
    // vowel targets. Right stack sits ~3 Hz sharp: binaural beat.
    var base = (lower ? 165 : 205) + rand() * 95;
    var ratios = [1, 2.31, 3.72];
    var weights = [0.55, 0.28, 0.15];
    [-1, 1].forEach(function (ear) {
      var out = destination;
      if (context.createStereoPanner) {
        var pan = context.createStereoPanner();
        // Leaning side gets the nearer ear; the far ear still hears
        // it inside the skull, quieter via its own gain below.
        pan.pan.value = ear * 0.78;
        var panLfo = sineOsc(context, 0.11 + rand() * 0.09, true);
        var panDepth = context.createGain();
        panDepth.gain.value = 0.18;
        panLfo.connect(panDepth);
        panDepth.connect(pan.pan);
        panLfo.start(now);
        panLfo.stop(now + duration + 0.1);
        pan.connect(destination);
        out = pan;
        parts.push(pan, panLfo, panDepth);
      }
      var earGain = context.createGain();
      earGain.gain.value = ear === side ? 1.0 : 0.55;
      env.connect(earGain);
      earGain.connect(out);
      parts.push(earGain);
      var beat = ear > 0 ? 3.1 : 0;
      ratios.forEach(function (ratio, i) {
        var f0 = clampFreq(base * ratio + beat);
        var osc = sineOsc(context, f0 * 0.86);
        // Vowel glide: rise, shift sideways, sag — never a straight
        // line, never landing on a consonant (there are none).
        osc.frequency.setValueAtTime(clampFreq(f0 * 0.86), now);
        osc.frequency.exponentialRampToValueAtTime(
          clampFreq(f0 * (1.04 + rand() * 0.1)), now + duration * 0.38);
        osc.frequency.exponentialRampToValueAtTime(
          clampFreq(f0 * (0.92 + rand() * 0.08)), now + duration * 0.72);
        osc.frequency.exponentialRampToValueAtTime(
          clampFreq(f0 * 0.74), now + duration);
        var g = context.createGain();
        g.gain.value = weights[i];
        osc.connect(g);
        g.connect(earGain);
        osc.start(now);
        osc.stop(now + duration + 0.1);
        parts.push(osc, g);
        if (ear > 0 && i === ratios.length - 1) {
          osc.onended = function () {
            parts.forEach(function (n) {
              try { n.disconnect(); } catch (e) { /* already gone */ }
            });
          };
        }
      });
    });
    return duration;
  }


  // INVERTED ECHO: a whisper played backwards in every way that
  // matters, loud enough to be unmistakable (the first version
  // was too quiet and read as nothing). REVERSED SYLLABLES: each
  // syllable swells UP out of near-silence and is cut dead —
  // the exact time-reverse of speech, which attacks then decays.
  // Syllables grow louder and closer together as it approaches,
  // pitch climbs where the living whisper sags, pan sweeps
  // inward, and the whole thing is severed at its loudest.
  // Still pure sine partials inside [MIN_FREQ, MAX_FREQ]: no
  // noise, no hiss, at any volume. Parts release paired on
  // ended; stop() closing the context kills any pending echo.
  function invertedEcho(context, destination, side, delay, level, swell) {
    var start = context.currentTime + Math.max(0, delay);
    var duration = Math.max(1.2, Math.min(2.6, swell));
    var peak = Math.max(0.02, Math.min(0.16, level));
    var parts = [];
    var env = context.createGain();
    // Reversed syllable articulation: 5 swells, each rising
    // exponentially then cut to a breath of silence, each louder
    // than the last; the final swell is severed at full peak.
    env.gain.setValueAtTime(0.0008, start);
    var syllables = 5;
    var cursor = start;
    for (var k = 0; k < syllables; k++) {
      var frac = (k + 1) / syllables;
      var sylDur = (duration / syllables) * (1.25 - 0.45 * frac);
      var sylPeak = peak * (0.18 + 0.82 * frac * frac);
      env.gain.exponentialRampToValueAtTime(
        Math.max(0.001, sylPeak), cursor + sylDur - 0.05);
      if (k < syllables - 1) {
        env.gain.linearRampToValueAtTime(0.001, cursor + sylDur);
        env.gain.setValueAtTime(0.0008, cursor + sylDur + 0.04);
      } else {
        env.gain.linearRampToValueAtTime(0, start + duration);
      }
      cursor += sylDur + 0.04;
    }
    parts.push(env);
    var out = destination;
    if (context.createStereoPanner) {
      var pan = context.createStereoPanner();
      pan.pan.setValueAtTime(side * 0.9, start);
      // Pan sweeps inward as it swells — approaching, not passing.
      pan.pan.linearRampToValueAtTime(side * 0.15, start + duration);
      env.connect(pan);
      pan.connect(destination);
      out = pan;
      parts.push(pan);
    } else {
      env.connect(destination);
    }
    var base = 185 + rand() * 75;
    var ratios = [1, 2.31, 3.72];
    var weights = [0.55, 0.28, 0.15];
    ratios.forEach(function (ratio, i) {
      var f0 = clampFreq(base * ratio);
      var osc = sineOsc(context, f0 * 0.6);
      // Mirrored glide, exaggerated so the reversal is obvious:
      // climbs more than an octave where the whisper fell, and
      // is still rising when the cut takes it.
      osc.frequency.setValueAtTime(clampFreq(f0 * 0.6), start);
      osc.frequency.exponentialRampToValueAtTime(
        clampFreq(f0 * 0.88), start + duration * 0.55);
      osc.frequency.exponentialRampToValueAtTime(
        clampFreq(f0 * 1.32), start + duration);
      var g = context.createGain();
      g.gain.value = weights[i];
      osc.connect(g);
      g.connect(env);
      osc.start(start);
      osc.stop(start + duration + 0.1);
      parts.push(osc, g);
      if (i === ratios.length - 1) {
        osc.onended = function () {
          parts.forEach(function (n) {
            try { n.disconnect(); } catch (e) { /* already gone */ }
          });
        };
      }
    });
    return duration;
  }

  // Held breath: duck the bed so the whisper arrives from silence,
  // then let the deep creep back.
  function duckBed(context, holdSeconds) {
    if (!bed) return;
    var now = context.currentTime;
    bed.gain.cancelScheduledValues(now);
    bed.gain.setValueAtTime(bed.gain.value, now);
    bed.gain.linearRampToValueAtTime(0.22, now + 0.5);
    bed.gain.setValueAtTime(0.22, now + holdSeconds);
    bed.gain.linearRampToValueAtTime(1, now + holdSeconds + 2.2);
  }

  // A heartbeat from below: two soft thumps, pitch sagging, kept
  // at/above 46 Hz so the speaker feels it without buzzing.
  function heartbeat(context, destination, stumble) {
    var now = context.currentTime;
    var beats = stumble ? [0, 0.31, 0.52] : [0, 0.34];
    beats.forEach(function (offset, index) {
      var osc = sineOsc(context, 66);
      osc.frequency.setValueAtTime(66, now + offset);
      osc.frequency.exponentialRampToValueAtTime(46, now + offset + 0.3);
      var gain = context.createGain();
      var peak = index === 0 ? 0.62 : 0.42;
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(peak, now + offset + 0.055);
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

  // Rare inharmonic bell toll from under the water: partials that
  // agree on nothing, decaying far too long.
  function bell(context, destination) {
    var now = context.currentTime;
    var partials = [
      [196.0, 0.16],
      [277.18, 0.11], // tritone against the root
      [415.3, 0.07],
      [587.33, 0.045],
      [830.61, 0.025],
    ];
    partials.forEach(function (p, i) {
      var osc = sineOsc(context, p[0]);
      osc.detune.value = (rand() - 0.5) * 22;
      var gain = context.createGain();
      var decay = 7 - i * 1.1;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(p[1], now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + decay);
      var out = gain;
      if (context.createStereoPanner) {
        var pan = context.createStereoPanner();
        pan.pan.value = (rand() - 0.5) * 1.4;
        gain.connect(pan);
        out = pan;
      }
      osc.connect(gain);
      out.connect(destination);
      osc.onended = function () {
        try { osc.disconnect(); gain.disconnect(); out.disconnect(); }
        catch (e) { /* gone */ }
      };
      osc.start(now);
      osc.stop(now + decay + 0.1);
    });
  }

  // A long groan: pitch sagging down a fourth, vibrato losing its
  // regularity as it sinks, like something vast turning over.
  function groan(context, destination) {
    var now = context.currentTime;
    var duration = 4.5 + rand() * 2.5;
    var parts = [];
    var env = context.createGain();
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(0.14, now + duration * 0.35);
    env.gain.linearRampToValueAtTime(0, now + duration);
    env.connect(destination);
    parts.push(env);
    [1, 1.5, 2.02].forEach(function (ratio, i) {
      var f0 = clampFreq(138 * ratio);
      var osc = sineOsc(context, f0);
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(
        clampFreq(f0 * 0.72), now + duration);
      var vib = sineOsc(context, 4.6 - i * 0.7, true);
      var vibDepth = context.createGain();
      vibDepth.gain.value = 9 + i * 5; // cents, widening as it sinks
      vib.connect(vibDepth);
      vibDepth.connect(osc.detune);
      var g = context.createGain();
      g.gain.value = [0.6, 0.26, 0.13][i];
      osc.connect(g);
      g.connect(env);
      osc.start(now);
      osc.stop(now + duration + 0.1);
      vib.start(now);
      vib.stop(now + duration + 0.1);
      parts.push(osc, g, vib, vibDepth);
      if (i === 2) {
        osc.onended = function () {
          parts.forEach(function (n) {
            try { n.disconnect(); } catch (e) { /* gone */ }
          });
        };
      }
    });
  }

  function schedule() {
    if (!running || !ctx) return;
    var now = ctx.currentTime;
    if (now >= nextWhisperAt && !pendingWhisperAt) {
      // Inverted pre-echo first: reverse reverb sucking in for
      // 1.5 s, cut dead exactly as the voice itself arrives.
      pendingSide = rand() < 0.5 ? -1 : 1;
      duckBed(ctx, 9.5);
      invertedEcho(ctx, master, pendingSide, 0, 0.14, 2.0);
      pendingWhisperAt = now + 2.0;
      nextWhisperAt = now + 13 + rand() * 10;
    }
    if (pendingWhisperAt && now >= pendingWhisperAt) {
      pendingWhisperAt = 0;
      var dur = whisper(ctx, master, pendingSide, false);
      // Two inverted echoes return from the opposite ear, mirrored
      // and reversed, each quieter, each severed mid-swell.
      invertedEcho(ctx, master, -pendingSide, dur + 0.3, 0.12, 2.2);
      invertedEcho(ctx, master, pendingSide, dur + 2.8, 0.09, 2.4);
      // Sometimes it answers itself from the other ear, lower.
      if (rand() < 0.45) {
        answerSide = -pendingSide;
        nextAnswerAt = now + dur + 5.6 + rand() * 1.2;
      }
    }
    if (nextAnswerAt && now >= nextAnswerAt) {
      nextAnswerAt = 0;
      var answerDur = whisper(ctx, master, answerSide, true);
      invertedEcho(ctx, master, -answerSide, answerDur + 0.3, 0.1, 2.2);
    }
    if (now >= nextHeartbeatAt) {
      var roll = rand();
      if (roll < 0.14) {
        // Skipped beat. The silence where it should be is the point.
        nextHeartbeatAt = now + 1.6 + rand() * 1.4;
      } else {
        heartbeat(ctx, master, roll > 0.82);
        nextHeartbeatAt = now + 8 + rand() * 8;
      }
    }
    if (now >= nextBellAt) {
      bell(ctx, master);
      nextBellAt = now + 30 + rand() * 35;
    }
    if (now >= nextGroanAt) {
      groan(ctx, master);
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
    // Master chain: highpass kills any subsonic rattle before it
    // reaches a small speaker; guard lowpass caps the top where
    // hiss would live. NO compressor (pumping lifts the floor).
    // Gain staging bounds peaks well under clipping at the cap.
    var highpass = track(ctx.createBiquadFilter());
    highpass.type = 'highpass';
    highpass.frequency.value = 42;
    highpass.Q.value = 0.5;
    var guard = track(ctx.createBiquadFilter());
    guard.type = 'lowpass';
    guard.frequency.value = 1150;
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
    nextWhisperAt = ctx.currentTime + 3.4; // after the 2.5 s fade-in
    nextAnswerAt = 0;
    pendingWhisperAt = 0;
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
