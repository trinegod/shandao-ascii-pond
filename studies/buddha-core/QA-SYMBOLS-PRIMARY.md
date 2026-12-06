# Buddha Core V7 — wheel, yin-yang and paired mudra hands

2026-12-05 Arizona. Baseline source `259367e8a9de36b093b111df6b77362164ad747d` / public backup `89f95e1ff420ee2e53878c9f0a2a4145d3ba6121`.

## Completed composition

Horizontal panel 17 (山) and panel 18 (道) retain their existing orientation, size, contours and shading. Upper-left panel 6 uses the Dharma wheel; upper-right panel 30 uses yin-yang. Lower-left panel 29 shows an original stylized mudra hand derived from the tattoo gesture, and lower-right panel 5 mirrors it so the pinch sides face inward. No flower, stem or screenshot is included. Distinct tall fingers, the open pinch, curved palm/wrist and cuff supply the hand silhouette; fine texture/hatching is omitted for phone clarity.

New art is authored as vector Bézier paths/circles. The existing panel shader applies silver-white ink and gleam, with transparent negative space revealing the dark panel. Each new symbol’s actual ink bounds are measured once at startup, then its vectors are redrawn with uniform scale into a centered 398 px maximum extent in a 512 px tile. This preserves circles and hand proportions; the hands naturally have more lateral breathing room than a circular mark. No per-frame icon generation or extra panel draw is introduced. Atlas expands to 2048 × 1024, with six used slots and transparent gutters. The two Chinese glyphs retain the same 512 px tile drawing.

## Evidence

Nine model tests pass, including correctly selected visible end faces and symbol-slot assignment, exact cube holds and jewel alignment, full revolution synchronization, loop seam, viewport bounds, pulse limits and sheet collision checks. No further runtime change followed the shape-fit revision beyond final build; independent review validates the final artifact and journey.

`motion.js`, `core-layout.js`, `tap-gesture.js`, `style.css` and `index.html` are byte-identical to V6. Face and cube-glow shader exports remain byte-identical. The expanded atlas uses explicit 4 × 2 tile mapping; top/bottom orientation logic is unchanged.

Primary native in-app browser: at 726 × 913 still entry, all four new symbols are correctly positioned, upright and enclosed by their panels. Both hand pinches face inward; no flower/stem appears. At 390 × 844 still entry, the wheel, both yin-yang dots and the hand outlines/negative pinch remain recognizable. Fresh animated entry has exact 390 × 844 canvas/document bounds with no scrolling. Center click gives pulse 0 → 1 and charge 0.305 while motion continues; Enter gives 1 → 2 / charge 0.308 at time 9.495 / coreTurn 6.043319 / tilt 0. Captured warning/error logs empty. Viewport reset after primary checks.

Final candidate: 566,975 bytes; SHA-256 `8335552e9fd3628ab413843917a5bc635c34794b7c75b34dc145a281b000ab59`.

Independent atlas comparison confirms all 524,288 pixels in the two Chinese tiles are identical to V6. The wheel and yin-yang have 57 px clearance on every side; the mirrored hands have matching 79 px lateral / 57 px vertical clearance. Independent desktop, phone and short-viewport interaction review and all nine final tests passed. See `QA-SYMBOLS-INDEPENDENT.md` for measurements.

## Limits

The hand is an original small-scale vector interpretation, not an exact tattoo tracing. The marks rotate with the panels and can become oblique/inverted during physical turns. Browser emulation is not physical iPhone/Safari testing. Real-device thermal/battery endurance and forced graphics/asset failures were not retested. No shrine implementation is included.

## Published verification

Saved version 7 from source `3bae700899b51ea963a46468308a0cad8a556d3e`; deployment `appgdep_6b14ae976fac8191a746404d6c2c3687` succeeded at https://shandao-buddha-core.thescale.chatgpt.site. Primary in-app browser opened the actual public route, confirmed `buddha-core-v7`, all six marks and the four intended side symbols. At 390 × 844 the canvas and document matched the viewport exactly. A native coordinate tap on the visible center produced pulse 0 → 1, charge 0.284 and the accessible pulse announcement while animation continued. Captured warnings/errors were empty. The temporary viewport override was reset and the public tab shown as the deliverable. This is browser emulation, not physical iPhone testing.
