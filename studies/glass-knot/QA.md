# Glass Knot verification — December 8, 2026

## Completion criteria

A compact transparent knot within the original moving spiral; no oversized head or black disk. Actual glass samples the visible spiral. Drag inspection without page scrolling; repeated taps continue existing waves and scene time. Full phone and short-layout framing, keyboard/focus/exit access, reduced motion and bounded GPU work. Preserve earlier sites.

## Evidence

- Three Node tests pass: a conservative rotating bounding sphere fits 320×568,390×844,430×932,844×390,1440×900; original wave ages continue across taps; drag/multitouch cannot become a tap. Main display buffer stays below 1.1 million pixels, DPR cap1.65.
- Production esbuild bundle succeeds. No runtime image requests or external CDN dependencies.
- In-app browser 390×844: compact glass visible with bent spiral filaments, separate openings and restrained highlights. Drag changed yaw to .887 and pitch to .157, no pulse and no scroll. No console warnings or errors.
- 320×568: full knot and spiral visible, document exactly matches viewport, scroll0,0. Studies at x14/y12 with83×44.5px target. Keyboard Tab reaches it before activation; no locator auto-scroll needed.
- 844×390: complete glass remains centered and small; no page overflow. Whole viewport remains spiral.
- Forced `?motion=still`: direct drag changes yaw/pitch while time stays0 and active waves0; Home clears manual orientation. Studies Enter→actual public library→browser Back returns to the rendered scene. Focus restoration differs by browser; it is not a prerequisite for finding the always-visible Studies link.
- Material inspection found per-material envMapIntensity was initially overridden by scene.environmentIntensity. Corrected by explicitly binding the generated environment to MeshPhysicalMaterial. The final explicit binding and reduced reflection values are browser-inspected.

## Limitations

Tests above use mouse/keyboard and browser viewport emulation, not physical iPhone/Safari. Native pinch, real touch cancellation, live OS preference change, GPU/context failure, hidden-tab resource behavior and sustained phone thermal performance are not fully device-tested. The same still rendering branch is used for OS reduced motion and the inspected query.

Transmission is an additional offscreen raster pass at75% display dimensions (56.25% pixel count); the budget is not a promise of constant mobile frame rate. Screen-space glass approximates refraction and does not provide full ray-traced multiple internal bounces or floor caustics. No visible pause control follows the user's prior request; system reduced motion and the documented still URL are retained.

## Published verification

Public version1 at https://shandao-glass-knot.thescale.chatgpt.site was inspected in the in-app browser at390×844. Runtime reported glass-knot-v1, transmission1, captureScale.75 and16,388 triangles. Document matched390×844. A real click added a wave; a subsequent drag changed yaw/pitch while the wave and clock continued, tap count stayed1, and scroll stayed0,0. No console errors/warnings. This is browser-size emulation, not physical iPhone testing.
