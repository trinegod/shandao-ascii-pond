# Buddha Core V5 — Chinese panel marks and coordinated revolution

2026-12-05. Baseline source `e6919b97419ee9314d1495d548592e59b9ec54b9` / public backup `00d039823810bd76a279625bf5d0fc4b1b65d8c0`.

## Changes and observable criteria

Replace Latin SHANDAO on exactly the two previously marked panels with 山 on17 (upper outermost) and 道 on18 (lower nearest). Reuse the Folded Path contours, not a platform font. The1024×512atlas contains one glyph per512pxsquare; each visible ink box is normalized to78%width/height, with11%balanced margins including the4-unit round stroke. Shader selection follows the per-instance slot; reverse-side V correction is retained. Gray/silver color, local gleam and tap response remain.

The cube makes one continuous full2π revolution over the combined turn window of all36panels, using their mean progress. Begins with the first sheet at.196seconds and reaches its final aligned rest with the last at4.956seconds:4.76seconds moving in a5.6-second cycle, with zero tilt or intermediate stops. The camera-plane offset still aligns the front rest corner to the jewel and vertical edge to the nose. Surrounding small hinge/expansion continues as before; only its sheet-turn window governs the cube.

## Checks completed

All9model tests pass, including full revolution/monotonicity/exact holds, matching the combined actual sheet rotations, projected jewel/nose alignment at five aspect ratios, loop closure, framing, pulse bounds and no adjacent-sheet collisions. A numerical tolerance of1e-12 handles the final boundary’s sub-machine-pixel rounding; it does not mask a visible timing difference.

Compared40392outer-panel poses (561time samples ×36panels ×2pulse amounts) against V4: maximum component difference0. Face and cube lighting shader exports remain byte-identical. Original artwork SHA-256 remains `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`. No cutout or face color change.

Primary native in-app browser at local http://127.0.0.1:5197/: still entry at726×913 visibly shows the large two Chinese characters, equal panel-local border spacing and original aligned head/cube. Fresh animated entry renders V5 and advances from coreTurn.006497 at time.601 toward6.282728 at time10.370 (next cycle), tilt0 throughout. At390×844, canvas and document exactly match the viewport with the complete composition contained. Native center click causes pulse0→1/charge.307; Enter causes1→2/charge.307 while motion continues. Screenshots show the characters following their respective sheets and preserved cube/jewel glow. Captured errors/warnings empty. Viewport reset after local checks. Independent review covers additional sizes, return navigation and orientation.

Artifact562687bytes; SHA-256 `87d24522266337a57765ee60dc9367206101af89fb5eab72b94b99fe94cd5165`.

## Limits

Browser viewport emulation is not physical iPhone/Safari testing. The Chinese characters intentionally share the isometric foreshortening and full rotation of the panels; they are decorative artwork, not fixed navigation. The head remains the original planar illustration. Physical multi-touch, real-device thermals/battery and forced context-loss/asset failure were not retested in this focused revision. No shrine scene or other study changed.

## Published handoff

Saved Site version5 from source `d3d7fe16a378ec6a75819abe44d4f21ab0977cae`. Deployment `appgdep_6b14a585d9f481918683e272736f62b6` succeeded at https://shandao-buddha-core.thescale.chatgpt.site. Final native in-app browser public entry at390×844 shows ready/V5, 山/道, marked panels17/18 and advancing full-turn motion with tilt0. Document/canvas exactly390×844. Center click gives pulse0→1 and charge.330; no captured warnings/errors. Viewport reset and live tab shown. Independent actual atlas pixel measurement confirms both glyphs have ink bounds[56,56,455,455] in512pxslots:56pxequalclearance on every side. Physical iPhone/Safari untested.
