# Drumline: virtual wood strip

Before any veneer is cut: does the detector still work when the strip itself rings? The lab's
synthetic knocks die away in 1.5–2.5 ms. A thin veneer strip on two supports can ring for tens of
milliseconds, and its modes beat against each other. This study taps a two-mode strip model and
feeds the result through the unchanged streaming `Detector` with the lab's ant preset (threshold
0.25, pulses 15–80 ms apart, 4 or more), in the same 1024-sample chunks the lab uses.

    node --test sim/strip-mc.test.js     # a few seconds
    node sim/strip_mc.js                 # a few seconds; writes results/strip_mc.json

## What it found (2026-12-08)

300 random strips per row (first mode 150–900 Hz, second mode 5–100 Hz above it, 30–100% as
strong). Taps peak at 0.3–0.6, as the kit calibrates a fingertip tap to about half the trace.

| Strip rings for (time constant) | A single tap raises the alarm | Kit drumming check found (6 taps, 25 a second) |
| --- | --- | --- |
| 5 ms | 0% | 99% |
| 10 ms | 0% | 100% |
| 20 ms | 0% | 100% |
| 40 ms | 0% | 83% |
| 80 ms | 2% | 52% |

1. **Single taps are safe.** Even on a strip that rings for 80 ms, a single tap raised the alarm in
   only 2% of strips. The beating dies away before it makes four separate pulses.
2. **A ringing strip hides real drumming.** With taps 40 ms apart, a strip that rings for 40 ms or
   more never goes quiet between taps. The detector counts a new pulse only after the signal falls
   below 60% of the threshold, so six taps can come out as two pulses. On an 80 ms strip, the kit's
   own fingernail drumming check failed about half the time.
3. **What to do on the bench:** tap the strip once and listen, or look at the trace. If it rings
   longer than a few hundredths of a second, damp it (a dab of putty or felt under each support)
   before running the $5 check. If drumming is still missed, record the strip's ring with the
   empty-bench library so the detector settings can be tuned on it.

## Assumptions

| Item | Value |
| --- | --- |
| Strip | two bending modes, first 150–900 Hz, second 5–100 Hz above, 30–100% as strong, equal decay |
| Taps | peak 0.3–0.6 (±10% tap to tap), quiet wood noise 0.02 and 50 Hz hum 0.015 as in the lab |
| Sample rate | 8 kHz, as in the lab |
