'use strict';
// Checks on the virtual wood strip (sim/strip_mc.js): unchanged Detector, two-mode strip model.
const test = require('node:test');
const assert = require('node:assert/strict');
const sim = require('./strip_mc.js');

test('on a strip that stops ringing quickly, taps never alarm and drumming always does', () => {
  const [row] = sim.study({ taus: [10], trials: 60 });
  assert.equal(row.singleTapAlarmPct, 0);
  assert.ok(row.drummingFoundPct >= 95);
});

test('on a strip that rings for 80 ms, the drum taps run together and drumming is often missed', () => {
  const [row] = sim.study({ taus: [80], trials: 60 });
  assert.ok(row.drummingFoundPct < 75);
});

test('six taps on a ringing strip give fewer than four pulses', () => {
  const D = require('../js/dsp.js');
  const x = sim.recording([0, 40, 80, 120, 160, 200], 0.45, { f1: 400, split: 30, ratio: 0.6, tauMs: 80 }, sim.rng(5));
  assert.ok(D.pickPulses(D.envelope(x, sim.SR, 3), sim.SR, { threshold: 0.25 }).length < 4);
});
