# Validation

Run the existing project's checks, or a production build and TypeScript check for a new app. Verify visual behavior in a browser; source inspection alone is insufficient.

## Glass

- Text actually distorts through the lens.
- Shape remains visible on black.
- Follow/drag input aligns with the canvas after resize.
- Touch interaction and a still state work.
- Lack of WebGL shows visible fallback content.

## Buddha and ASCII

- Face and silhouette match the original reference as closely as possible at desktop and narrow mobile widths.
- Compare eyes, brows, nose, lips, jaw, hair silhouette, ears and forehead motif using ART_FIDELITY.md.
- The wordmark appears under anatomical left (viewer right) on the main face.
- All three image sources load; transparency has no visible matte or bright fringe against black.
- ASCII glyphs preserve facial landmarks with readable contrast.
- Rotation, if enabled, shows real geometry; image mode does not imply otherwise.
- Model loading failures are handled.
- Character density changes do not break framing.

## Effect pairing

- The default view opens the three-faced gray head with the black forehead jewel and lens enabled.
- The third-eye head has independent ASCII and magnifier controls.
- All four third-eye states work: image, image plus lens, ASCII blend, ASCII blend plus lens.
- At ASCII mix zero the original concept is visible; at full mix the aligned ASCII interpretation is visible.
- The lens magnifies the selected final composite, including glyphs when shown.

## Combined scene

- Lens alignment is correct over nose, eye, mouth and silhouette.
- Magnification enlarges the same visible scene region.
- ASCII magnification and smooth reveal are not accidentally conflated.
- Lens and optional head orbit do not fight over touch input.
- Edges do not sample unrelated content or smear outside the source bounds.
- No visual feedback loop results from sampling the final output into itself.

## Usability and performance

- Reduced motion, pause and keyboard-accessible controls work.
- No uncontrolled auto-audio or camera permission request.
- Inactive views stop continuous rendering.
- Check browser console for shader, context and missing-resource errors.
- Record browser/device, viewport and rendering quality used.
- Distinguish actual physical-device tests from viewport emulation.

## Completion record

Update PROJECT_MEMORY.md with implemented files, chosen asset route, source credits, actual checks, screenshots/preview if available, remaining limitations and next step. Do not report a visual test that was not performed.
