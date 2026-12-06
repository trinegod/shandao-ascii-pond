# Shrine motion reference — confirmed from the latest upload

Reviewed December 5, 2026. The current reference is the reattached `ScreenRecording_12-04-2026 17-37-27_1.mov`, SHA-256 `c8cd435398da716d4dbdc534b708a0563d1e74a8f69ce1e3ec3ce1c77852757a` (6,681,891 bytes). Native metadata: 2.428 seconds, 1206 × 2622 pixels, nominal 60 fps.

## Important distinction

This upload's **main video is an undulating point-grid terrain**, not the rectangular wireframe tunnel. The rectangular tunnel appears only in a smaller recommendation thumbnail beneath the main video. It must not be confused with the requested effect.

The older local `references/evolving-video/reference.mov` (SHA-256 `35dc220b171b40fd02adf8909ec714749fb6550be833ea3ccf7a119242942f35`, 4.300 seconds) and its `evidence/contact-sheet-01.png` depict the rectangular tunnel as the main effect. Those files share the original screen-recording name but are different clips. The new upload takes precedence for this study's surrounding motion.

## Observed visual structure

The main effect occupies a roughly square panel near the top of a portrait phone recording. Bright white dots sit in ordered rows across black terrain. Near dots are large and widely separated; progressively smaller and denser dots recede toward distant hills. The middle distance forms broad valleys and raised folds. In the far distance, dense rows almost join into luminous contours. This creates depth through perspective, orderly spacing and changing elevation, rather than random particle scatter.

Across the inspected time-separated frames the hills and channels subtly change shape while the broadly forward-looking viewpoint stays similar. This reads as a flowing height field, with wave-like deformation across regular point rows. The 2.4-second sample is insufficient to establish a precise speed, mathematical noise function, full cycle length or seamless boundary. Do not claim a recovered algorithm or exact video reproduction.

## Implementation implications

- Build a bounded, ordered point lattice in a real 3D plane, displaced by coordinated smooth waves; make point size respond to perspective.
- Let the field extend toward the horizon and across the viewport, with broad low-frequency folds and smaller controlled detail. Avoid unrelated random specks as the primary effect.
- Use this terrain around/beneath the shrine. Keep a quiet, relatively flat area near the foundation so the architecture remains planted and readable.
- Shared cool light, restrained warm lantern/shrine light and water reflections can connect the low-poly architecture to the abstract field. This is a scene adaptation; the supplied reference itself contains no shrine or water material.
- An original periodic animation can provide a seamless loop even though the phone recording does not establish one. Preserve mobile legibility by limiting point density and aliasing.
- The recording's application controls, recommendation cards, icons and captions are not part of the intended artwork.

## Inspection evidence and limits

Used the existing local AVFoundation extraction scripts after the sandboxed attempt stalled; no source artist code or remote executable was run. Visually inspected six decoded frames at approximately 0.121, 0.526, 0.931, 1.336, 1.740 and 2.145 seconds. A second asynchronous extractor confirmed duration/resolution and decoded ten frames with exact returned times from 0.168 through 2.168 seconds. The six displayed review frames and extra decoded frames remain in temporary local storage; they are not in this public source directory.

The raw user recording remains in the supplied attachment/local reference area and is not distributed or embedded in the website. This note preserves the chosen visual direction without publishing the recording. Analysis used time-separated frames rather than full-speed playback; audio was not evaluated. The creator of the point-field animation was not independently identified, and no authorship claim is made.
