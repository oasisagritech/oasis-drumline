# Drumline · software checks

15 December 2026 · Stage: Concept (TRL 2). These are software checks on synthetic data, not a hardware or field result.

**Tested function** — Vibration detector. All inputs are synthetic.

## Result

10 automated tests passed. The existing detector ran 300 trials per ringing condition. Recovery fell from 100% at 10 ms to 52% at 80 ms. The long-ring condition exposed false alarms.

## Repeat the run

Run from this project directory using Python 3.13 and pytest. Use NumPy for sensor models and signal simulations, Pillow for AquaGreen, Node.js for browser parity and Drumline, and a C++17 compiler for firmware replay. The combined package includes the tested versions.

```
node --test tests/dsp.test.js sim/strip-mc.test.js
node -e "console.log(require('./sim/strip_mc.js').study())"
```

## Evidence still needed

Measure the real strip response and compare detections with video-confirmed events.

Base revision before this release: [6d67c651c6](https://github.com/oasisagritech/oasis-drumline/commit/6d67c651c6467e9d5f7809cd53e79a7dc026a04e). See [test log](software-evidence/run.txt).
