# Buddha Core additive pulses — independent review

December 6, 2026. Baseline `3bae700899b51ea963a46468308a0cad8a556d3e`. Scope: repeated taps add light pulses without rewinding the current effects or main folding motion. Reviewed the focused source diff, active DESIGN.md and Steven's shared UX review playbook. No runtime edits by this reviewer.

**Pass: no blocking findings.** Final reviewed HTML: **568,015 bytes**, SHA-256 **`5cd3fd6c95738360cbd868e32fd2bed182f2ec9a0cfeb356d01b55a68ff8e2c9`**. Independently ran all **13 tests**, all passed, and `git diff --check` was clean.

## Code review

`createPulseField` owns 12 fixed slots with 2.2-second lifetimes and a .2-second acceptance interval. It only reuses expired slots. An accepted pulse begins with zero energy, so insertion cannot extinguish or rewind an existing front. Existing single-pulse speed/envelope remains unchanged. CPU panel light, face sweeps and global charge combine through bounded unions; no summation can produce uncontrolled brightness. Face sweep phases are independent per pulse. The uniform array is fixed and reused; no per-tap geometry or GPU resource creation occurs.

The main animation clock, core/panel motion formulas, camera, geometry, illustration/cutout, symbol atlas, gesture filtering and layout remain unchanged. Pointer, Enter and Space continue to use the same activation path. Keyboard repeat suppression, visible focus, live status, still-mode semantics and hidden-page suspension remain in place. The new face shader has a bounded 12-entry loop and evaluates expensive sweep functions only for live levels; its additional fill cost was not GPU-benchmarked.

Tests cover the approved single-pulse result, continuity at second-pulse insertion, fixed-memory ten-minute repeated input with no live eviction, bounded light, expiry/reuse and still/resume behavior, alongside existing geometry/alignment/framing checks.

## Executed browser journey

Independent Chrome tab at `http://127.0.0.1:5197/`, using native CUA pointer and keyboard input. Actual `innerWidth/innerHeight`, document and canvas bounds were measured at each viewport; these were not merely requested sizes. No IAB tab was used.

| Viewport / action | Observed result |
| --- | --- |
| 390×844, four pointer taps | Active pulses **1→2→3→4**; oldest age **.401→.900→1.502→1.950s**; main time **30.073→30.572→31.173→31.622s**. Charge remained bounded (.542→.979→.998→.998). Older light kept moving as new light joined. |
| 1440×900, Enter / Space / Enter | Active pulses **1→2→3**; oldest age **.417→.918→1.367s**. Canvas stayed keyboard-focused with visible focus treatment and hint; scroll remained 0,0. |
| 320×400, tap / Space / tap | Active pulses **1→2→3**; oldest age **.367→.817→1.317s**. All six arms and face remained visible; focus hint fit below the composition. |
| 320×400, `?motion=still` | Role `img`, tabIndex −1, time0, frames1, pulses0, active0 and charge0 before and after pointer/Enter/Space attempts. No continuous frames or activation. |
| Browser Back | Returned from the still URL to `/`, role `button`, mode `playing`. |

At all three dimensions the document exactly matched the viewport, the canvas filled it and scroll remained 0,0. The original face, six assigned marks and cube remained visually coherent. Runtime error/warning logs were empty after activation and still/return checks. Temporary Chrome tab was closed and viewport override reset.

## Limits

Browser viewport emulation, not physical iPhone/Safari, actual multitouch or assistive-device testing. No GPU timing, thermal/battery endurance or context-loss run. The .2-second acceptance interval intentionally ignores faster duplicate activations rather than creating unbounded effects. At sustained accepted input, overlapping light can approach the existing maximum brightness. No other study was reviewed or changed.
