# Glass Buddha V8 independent cleanup review

Reviewed December 8, 2026 at `http://127.0.0.1:4173/` using a separate Chrome/CUA tab. No implementation changes made by the reviewer. Viewport override reset and review tab closed.

## Result

No blocking defect found. Replay cut is absent from the live DOM, accessibility tree and screen; its styles and handler are removed from source. The one-time entry still runs, ordinary taps remain additive, and the stone letter shapes, open D counter, colored rims and rough surface remain recognizable.

The D/baseline slivers are substantially reduced by the boundary-matte correction. I did not independently reproduce a separate persistent rectangular frame, so this review does **not** claim that a separate border element was found and removed. At rest, the glow shader has zero alpha; surviving matte pixels were the confirmed relevant source of pale edge artifacts.

## Quantitative image check

Compared old `git show HEAD:logo-texture.js` with the current function on the actual AFTER image decoded into `/tmp/shandao-after-analysis.bmp` (1280×426). The supplied JPG is not rewritten by either function.

- 5,851 output pixels changed between matte implementations.
- Zero changes to source dark-core pixels with minimum RGB below48.
- Zero changes to source colored pixels with channel spread greater than24.
- Using a clearly stated pale-visible criterion, **minimum output RGB >140 and alpha >128**, the bottom region y≥375 went from297 pixels to3.
- The D baseline region x645–925/y≥375 went from119 such pixels to0.
- Rows385,399,400 went from108,51,35 to0,0,0 respectively under that same criterion.

This supports a focused edge cleanup rather than an alteration of the interior stone or colored illumination. The second pass is limited to neutral pixels touching bright background, searches for nearby charcoal without crossing a white counter, and keeps dark/colored source pixels protected.

## Actual journey

- **320×568:** observed fresh laser stage and subsequent AFTER/rest at age3.353. Full head and mark remained visible, D had one open counter, no Replay control, no page scroll. Logo bounds x83.5–236.5/y377.9–428.9.
- **Ordinary taps:** first sample age15.155/time15.403, waves1, oldest.502. Second separated tap age16.343/time16.591, waves2, oldest1.690, stage still `rest`. No entrance reset.
- **1440×900:** inspected full composition and a cropped close view of the D, Shan underside and bottom edges. No conspicuous dashed pale baseline or white matte rectangle was visible; the original geometry and rough texture remained. Replay remained absent.
- **Still query:** `?motion=still` showed AFTER immediately with time0, no Replay and no scroll. Browser Back returned to the playing page.
- No console warnings or errors returned in the inspected journey.

Detail evidence: [independent-edge-detail.jpg](evidence/v8/independent-edge-detail.jpg).

Independently ran `npm test`: **17 passed, 0 failed**, including the actual D-baseline grayscale fringe fixture and detached pale-speck case. Shaders and entry timing remain unchanged in this cleanup.

## Limits

The close view was a browser screenshot crop, **not physical iPhone pinch zoom**. Chrome viewport checks do not establish Safari/native multitouch behavior, display scaling on the user's phone, or sustained phone performance. A separate rectangular outline was not independently reproduced; any persistent outline seen on the physical phone should be rechecked there after the updated assets load.
