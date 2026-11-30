# Midtone lift — independent QA

November 29, 2026. Baseline `0a8ec5cac0d380e6032154732795c0db1aefcd2e`; candidate `midtone-lift-v12`. Independently verified artifact: **907,424 bytes**, SHA256 **`abf6de18d81261797006f6acced9b244b9c153141e9f1a05062796067742494b`**.

**No confirmed issue found.** Application files were read only. This proportional review covers the small lighting change, not a new full feature audit.

## Source and numerical checks

The renderer diff changes only final glyph-ink color and the version label. Geometry, glyph selection/density, masks, layout, controls, clocks and resource ownership remain unchanged. Background floor and smooth glow are outside the new multiplier.

A 100,001-sample numerical sweep over maximum RGB values0…1 found multiplier1…1.14 and monotonically increasing output. Values≤0.012 and≥0.85 remain unchanged; values0.075…0.38 receive14%. Examples:0.03→0.030833,0.2→0.228,0.6→0.646016,0.8→0.803533. This supports a restrained midtone lift without raising black or increasing existing high peaks. It is a shader arithmetic check, not a measured screenshot luminance claim. No render pass, texture, allocation or timer was added.

`node --test drive-response.test.mjs twin-cloud.test.mjs`: **8/8 passed**. `git diff --check` passed. No implementation-mirroring tests were added for this reversible color adjustment.

## Native Chrome checks

Compared actual `http://127.0.0.1:5191/before/?motion=still` and `/after/?motion=still` in a separate CUA-controlled native Chrome tab at1280×800 and390×844. Both rendered time12. The change is subtle: darker car edges, cloud bodies and mountain glyphs are a little easier to distinguish while the night scene retains dark gaps. Lunar detail and bright lamp/road accents did not visibly wash out. Desktop car bounds were exactly identical: left0.2893035872/right0.7106964128/top0.4323420367/bottom0.8407814726.

On the updated still entry, native Tab→Return on the left pipe left frames3/bursts0 and reported `still`. On actual animated `/after/`:

- At390×844, both pipe controls measured48×48, fully contained above the logo. Native left click produced one burst, two jets, speed1.760, manual lightning0 and80 total draws. Tab→Tab→Return reached the logo and produced one logo/manual strike with focus retained on its control.
- At320×400, scene-focused Right reached0.900. Car bounds x0.31971…0.92973 and both48px pipe targets remained contained; the logo was76×44 at y330…374. Escape was accepted. At844×390, the logo remained y328…372 and the scene fit.
- No horizontal overflow in inspected sizes. Console error/warning log empty. Browser tab closed and viewport overrides reset after review.

Rolling samples were about35.2–35.3ms during concurrent work; these are not isolated comparative benchmarks. Resource count is unchanged and the observed80 active-burst draws matches v11.

These are desktop-browser viewport checks, not physical phone tests. Physical iPhone/Safari, native OS motion settings, display calibration, outdoor readability, long-session thermals and authenticated hosted rendering remain unverified. Screenshots support the visual judgment but not an exact percentage of perceived brightness.
