# Build brief

## Goal and scope

Create a small browser-based visual study with three views and a shared spiritual art direction. The combined Buddha Lens is the lead concept. The other views isolate its materials and rendering techniques.

The package is preparation for implementation, not an already built app.

## Latest priority and head assignments

Open on assets/shandao-three-faced-concept.png: the gray head with three faces and a round black forehead jewel. Build its magnifying glass first.

The separate third-eye study uses assets/shandao-third-eye-concept.png. Provide independent ASCII-overlay and lens toggles, plus adjustable ASCII mix and character density. Support image only, image plus lens, ASCII blend, and ASCII blend plus lens. Blend the image and aligned ASCII result before the lens so the lens magnifies exactly what is visible. Use 0–1 mix for original image through full ASCII. The smooth reveal inside the lens is a distinct optional mode.

Keep assets/buddha-jade-concept.png as an additional selectable source. It is not the opening head. The View A/B/C labels below describe supporting techniques, not build priority.


## View A: Glass over text

- Black background filling the available view.
- A single short, configurable text line or intentional mobile line break.
- One glass object that visibly bends/magnifies the rendered text.
- Pointer-follow on desktop; direct drag on touch. Keep movement bounded.
- Clear glass first, starting with a lens shape. Explore a torus/blob as optional settings rather than automatic shape cycling.
- Slow settling; no distracting automatic spin or shape changes by default.
- Pause/still state and a readable non-WebGL fallback.

Use the current React Bits FluidGlass implementation when it fits. The starter JSON contains only props found in the inspected source. Tune the visual values after rendering; they are not a claim of an exact match to the original demo.

## View B: ASCII Buddha

- A front-facing or slightly three-quarter head with a calm expression.
- Strong silhouette and directional lighting that preserve eyes, brow, nose, lips, ears and head form in ASCII.
- Ivory or white glyphs on black.
- Start with the included concept PNGs for a faithful image-based ASCII study; support switching among the three heads.
- A true 3D source is a subsequent asset path, not something the PNG supplies.
- Start still. A limited plane tilt may be explored in image mode; enable true head rotation only when a real mesh exists. Avoid constant spinning.
- Development controls for character density, contrast, lighting and source/ASCII comparison.
- Keep the model provider replaceable by an approved GLB/glTF.

A flat image is also a valid source for an image-based study, but label it honestly and do not promise new views of a face that the image never contained.

## View C: Buddha Lens

- Reuse the same head/source rather than inventing a second mismatched face.
- Move a glass lens across it using pointer or touch.
- Under the lens, the same portion of the face enlarges with optical distortion and a controlled rim.
- Cross the nose, eye, lips and silhouette during visual verification.
- Default lens behavior magnifies whatever the background displays: smooth surface or ASCII.
- Optional later mode: keep ASCII outside, reveal the smooth render inside. This requires both source buffers and matching coordinates.
- Keep the head stationary initially so the lens behavior is easy to evaluate. Add head orbit later as a separate interaction mode if needed.

## Acceptance criteria

1. The glass produces visible distortion of the scene behind it, beyond opacity or background blur.
2. The lens tracks correctly after resize, at the corners, and on a touch device.
3. Each selected head preserves its original face, expression, silhouette and key details as specified in ART_FIDELITY.md; the cheek wordmark is on anatomical left.
4. The ASCII image retains that structure at mobile size.
5. The combined lens samples the same spatial location as the displayed head.
6. A lens crossing pure black still has a visible optical edge without washing out the whole scene.
7. Motion can pause; reduced-motion preference produces a stable experience.
8. Missing WebGL or missing assets produce a legible alternative, not an empty black page.
9. The project builds and records actual verification.
10. Spiritual/holistic direction remains apparent in both moving and still views.

## Implementation sequence

Establish the black scene and three-faced black-jewel head. Make its lens work and verify it. Add the third-eye head study with independent ASCII overlay and magnifier controls. Then add glass-over-text and optional smooth reveal as supporting experiments. Finish mobile interaction, fallbacks and performance, then update project memory. Keep an adapter for a future faithful 3D mesh; a generic procedural replacement is not the default visual when these references are available.

These steps are implementation order, not separate approval gates. Continue through the working prototype unless a material blocker requires user input.
