'use strict';
/* Virtual wood strip for Drumline: can a single tap on a ringing strip raise the alarm?

   The lab's knocks (dsp.js synthPulse) die away in 1.5-2.5 ms. A real veneer strip rings: a tap
   excites several bending modes that can sound for tens of milliseconds, and two modes a few tens
   of hertz apart beat, so the envelope rises and falls every 1/(f2 - f1) seconds. This study
   feeds single taps on such strips, and the kit's fingernail drumming check, through the unchanged
   streaming Detector with the lab's ant preset (threshold 0.25, 15-80 ms spacing, 4 or more pulses).

     node sim/strip_mc.js        # a few seconds; writes sim/results/strip_mc.json

   The strip is a two-mode model, not a measured strip.
*/
const fs = require('node:fs');
const path = require('node:path');
const D = require('../js/dsp.js');
const { Detector } = require('../js/detector.js');

const SR = 8000;
const PRESET = { threshold: 0.25, minGapMs: 15, maxGapMs: 80, minPulses: 4 };

function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => ((s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296);
}

/* One tap on a strip with two modes: f1 and f1 + split, the second `ratio` as strong,
   both dying away with time constant tauMs. Peak level about `amp`. */
function stripTap(amp, strip) {
  const n = Math.round(SR * strip.tauMs * 8 / 1000);
  const out = new Float32Array(n);
  const tau = strip.tauMs / 1000 * SR;
  const scale = amp / (1 + strip.ratio);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    out[i] = scale * Math.exp(-i / tau) *
      (Math.sin(2 * Math.PI * strip.f1 * t) + strip.ratio * Math.sin(2 * Math.PI * (strip.f1 + strip.split) * t));
  }
  return out;
}

/* Taps at the given times (ms) on the strip, inside `seconds` of quiet wood. */
function recording(onsetsMs, amp, strip, r, seconds = 2) {
  const x = D.synthNoise(SR * seconds, SR, { level: 0.02, hum: 0.015, rng: r });
  for (const ms of onsetsMs) {
    const tap = stripTap(amp * (0.9 + 0.2 * r()), strip);
    const off = Math.round((0.3 + ms / 1000) * SR);
    for (let i = 0; i < tap.length && off + i < x.length; i++) x[off + i] += tap[i];
  }
  return x;
}

/* Bursts the unchanged Detector reports, fed in 1024-sample chunks as the lab feeds it. */
function detect(x) {
  const det = new Detector(Object.assign({ sr: SR }, PRESET));
  const bursts = [];
  for (let i = 0; i < x.length; i += 1024) bursts.push(...det.push(x.subarray(i, i + 1024)));
  bursts.push(...det.push(new Float32Array(SR)));   // a second of silence closes any open burst
  return bursts;
}

function drawStrip(r, tauMs) {
  return { f1: 150 + 750 * r(), split: 5 + 95 * r(), ratio: 0.3 + 0.7 * r(), tauMs };
}

/* For each ringing time: share of single fingertip taps (peak 0.3-0.6, the kit calibrates a tap
   to about half the trace) that raise the alarm, and share of the kit's fast fingernail drumming
   (6 taps at 25 per second) that does. */
function study({ taus = [5, 10, 20, 40, 80], trials = 300, seed = 1 } = {}) {
  const r = rng(seed);
  return taus.map((tauMs) => {
    let falseAlarms = 0, drumsFound = 0;
    for (let k = 0; k < trials; k++) {
      const strip = drawStrip(r, tauMs);
      if (detect(recording([0], 0.3 + 0.3 * r(), strip, r)).length) falseAlarms++;
      if (detect(recording([0, 40, 80, 120, 160, 200], 0.3 + 0.3 * r(), strip, r)).length) drumsFound++;
    }
    return { tauMs, trials, singleTapAlarmPct: Math.round(1000 * falseAlarms / trials) / 10,
      drummingFoundPct: Math.round(1000 * drumsFound / trials) / 10 };
  });
}

function main() {
  const rows = study();
  console.log('Ringing time  single tap raises alarm  fingernail drumming found');
  for (const s of rows) console.log(`  ${String(s.tauMs).padStart(3)} ms      ${String(s.singleTapAlarmPct).padStart(5)}%                 ${s.drummingFoundPct}%`);
  const file = path.join(__dirname, 'results', 'strip_mc.json');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ note: 'Two-mode strip model through the unchanged Detector.', preset: PRESET, rows }, null, 2) + '\n');
  console.log('wrote', file);
  return rows;
}

module.exports = { stripTap, recording, detect, drawStrip, study, rng, SR, PRESET };
if (require.main === module) main();
