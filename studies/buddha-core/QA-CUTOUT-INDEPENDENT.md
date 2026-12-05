# Buddha Core V3 — independent cutout review

Reviewed 2026-12-05 using native Chrome through CUA. Actual entry: `http://127.0.0.1:5197/`. Diagnostic fixtures: port 5198, `inspect.html` and `compare.html`. Applied Steven's shared UX review sequence and this study's DESIGN.md. No runtime or artwork files were changed by this reviewer.

Final reviewed HTML: **550522 bytes**, SHA-256 `d0bb01d59d12d5a888e4b1750d9f526a8ae288489c49bbd884967dbad6abc376`.

## Finding and resolution

The V2 shader's rectangular face-protection area forced white pixels between the inner ears and jaw to remain opaque. That bypassed the existing white-keying code. The first V3 candidate replaced the lower rectangle with an ellipse, but independent inspection found **440 remaining protected white pixels below the face** and visible thin white slivers. The primary implementer narrowed that ellipse from horizontal radius .21 to .19; the upper eye/face protection and all key/color thresholds remained unchanged.

The final source-pixel diagnostic reports protected pixels with all RGB channels above 240 reduced from **2110 to 3**. All three remaining pixels are upper eye highlights (x477–773, y663–664). **Zero remain in the lower ear/jaw region.** This is a specific pixel threshold result, not a claim that every light-colored artwork detail should disappear.

The GPU comparison renders the unchanged JPEG with the actual old and new fragment shaders. It reports **2238 changed pixels**, bounded by x380–873 / y992–1052, **zero changes outside the diagnostic's ear/jaw region**, and **2143 formerly opaque pixels becoming transparent**. Both sampled white pockets become `[0,0,0,0]`; the sampled central face and both eye pixels retain identical values. Enlarged side-by-side inspection shows the white wedges and curved slivers removed, with continuous ear/jaw contours, original eyes, jewel, curls and expression retained. The dark drawing outline and artwork highlights remain intentional details.

## Scope and regression checks

Compared with baseline source `8795fd0d67787f2df7ce58e128cc76bef75681b0`, `motion.js`, `tap-gesture.js`, `style.css`, `index.html`, the packager and original JPEG are byte-unchanged. Runtime changes are confined to the face-protection formula and V3 diagnostic version label. The JPEG hash remains `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`.

`npm test` passes **6/6**, including loop closure, panel-phase separation, complete-cycle framing, pulse bounds, rendering-buffer bounds and neighboring-sheet collision checks. No animation, camera, lighting, geometry, input or page-layout adjustment was introduced for this refinement.

## Final browser journey

- **1440×900:** fresh V3 entry reaches `ready`; the complete composition is centered and contained. Native Tab focuses the canvas with the existing 1px outline. Enter changes pulse count 0→1 and Space 1→2; frame/time values continue advancing. The cleaned ears remain visible through animated and pulse phases.
- **390×844:** original head and all panel arms remain within the viewport; canvas bounds are exactly 390×844 and document dimensions match. A native center pointer click changes pulse count 2→3 with charge .945. No white ear wedges are visible at the rendered scale.
- **320×400:** the composition and bottom keyboard hint remain visible. A 700ms held press and 65px drag do not create additional pulses; count stays 3 while the loop continues. No document overflow.
- **844×390:** the landscape composition and bottom hint remain inside the viewport with no document overflow.
- **Still and return:** `?motion=still` renders the complete V3 image and stays at frame1/time0/pulses0 after a native center click and Enter. The preserved `/illustrated-v1/?motion=still` route loads V1. Browser Back returns to V3 still; a second Back returns to the animated V3 entry, observed at frame40/time1.121.

Captured Chrome warning/error logs were empty. The native browser's extension badge is unrelated to the site. The review tab was closed and the viewport override reset.

## Remaining limits

No confirmed blocker remains for this cutout-only update. This review used desktop Chrome with emulated viewport sizes and pointer input, not a physical iPhone or Safari. Native OS reduced-motion settings, actual multitouch, screen-reader output, forced graphics/asset failures, and thermal/battery behavior were not retested. The still-query path and existing gesture boundaries were exercised. The image remains a planar illustration in the existing 3D panel scene; it is not a new 3D mesh or generated redraw. This reviewer did not publish or inspect a new hosted deployment.
