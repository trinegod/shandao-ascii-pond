# Gentle brightness revision

November29,2026. Approved scope: a modest lift to darker details and midtones in the independent Night Drive study, preserving its dark atmosphere. No koi/Buddha or lotus rendering change.

Hosted build candidate:907,424bytes; SHA256 `abf6de18d81261797006f6acced9b244b9c153141e9f1a05062796067742494b`. Version `midtone-lift-v12`. Runtime change is confined to the final glyph-color calculation and version marker in scene.js.

## Implementation

Maximum14% multiplier on existing glyph ink. Smooth ramps protect the deepest values and taper the gain away before bright highlights. Background offset, smooth halos, glyph selection, density, grid, geometry, animation and controls are unchanged. No new pass or sample. This is a bounded tonal refinement, not a claim that every pixel becomes14% brighter.

## Primary browser evidence

Used native input in the in-app browser. Same-clock still comparisons were served at `http://127.0.0.1:5191/before/?motion=still` and `/after/?motion=still`. Both represent time12 with the same composition. At1280×800 and390×844, the revised image made car-body lines, road texture and cloud patterns modestly easier to distinguish; deep gaps and bright lunar structure retained their hierarchy. Glyph placement remained identical. The still branch reported frames3 and disabled exhaust controls.

The normal animated `/after/` entry was then opened at390×844. It passed assembly and reached driving. A native left-pipe click produced burst1, activeJets2, speed1.892, drawCalls80 and manualStrikes0. A native scenery tap at(80,400) produced manualStrikes1, matching endpoint(.205128,.526066), with cloud source density.967. No interaction regression was observed. Phone pipe controls stayed48×48 and the logo88×51 inside the viewport; no page overflow.

At320×400, native Right reached steering.515 with whole-car bounds x.2707… .8797. Both48px pipe buttons and76×44 logo remained inside the viewport. Escape and native logo click worked, moving focus to the logo and incrementing manualStrikes to2. The console had no current error or warning logs. These are desktop-browser viewport checks, not physical iPhone/Safari tests.

`node --check scene.js`, the production build, all8 existing drive/cloud tests and the authored diff whitespace check passed. No new tests were added for this small reversible grade adjustment. Independent comparison and focused numerical review are recorded in QA-LIGHTING-INDEPENDENT.md.

## Delivery scope

The published independent Site and `studies/night-drive` in the existing Shandao GitHub repository receive this grade. The GitHub package retains its own build/preview and remains outside the pond/Buddha production entrypoints. Hosted and standalone esbuild contexts produce different wrapper/minifier bytes; each artifact checksum is recorded separately in the handoff and study metadata. Existing physical-device/GPU-performance limitations remain.
