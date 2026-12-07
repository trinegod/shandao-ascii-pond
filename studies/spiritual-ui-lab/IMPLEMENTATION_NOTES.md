# Implementation notes

Verified against upstream sources on December 6, 2026. Recheck current exports and dependencies before installing because the upstream projects can change.

## Fluid Glass is possible entirely in code

The inspected file is:
https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/Components/FluidGlass/FluidGlass.tsx

It creates its lens/blob/cube/pill/torus/prism/diamond shapes procedurally using signed-distance functions in WebGL2 shaders. It does not require a separate GLB for these shapes. It exposes text, background, source media, shape and follow/drag/static interaction.

Use background '#000000', clear neutral material, configurable text and a modest lens size. A black field is possible because the shader supplies reflective highlights; the actual lens interior needs text, an image or the head beneath it for obvious refraction.

The text and media are texture inputs to the effect. The children prop is a DOM overlay. Placing text in children does not make it part of the refracted texture. Use the text/media path, or deliberately extend the renderer.

The inspected implementation has a screen-reader text representation but a failed WebGL context exits initialization without supplying a visible fallback. Add a visible text/image fallback in the consuming app. Make the drag interaction usable without relying on mouse hover.

Source install reference:
https://reactbits.dev/components/fluid-glass
The documentation currently shows: npx shadcn@latest add @react-bits/FluidGlass-TS-TW

The TypeScript/Tailwind variant expects the relevant Tailwind utilities. Use the CSS variant or adapt the styles if the project does not use Tailwind. Do not install a new styling stack just to preserve a few utility strings.

## Buddha image beneath glass: smallest composite

The component's src can hold an image or video. The included transparent concept PNGs can be supplied as media, composited over black, and magnified/refracted by the same effect. Check transparent-edge sampling and fit/crop alignment in the browser. Start with assets/shandao-three-faced-concept.png for the black-jewel magnifier. Use assets/shandao-third-eye-concept.png for the independent ASCII/lens toggles, and keep the jade Buddha as an additional source.

This is an image-based composition. A shader does not reconstruct unseen facial geometry. It can support lens movement and a limited presentation tilt, but not an honest full rotation of the head.

A GLB URL cannot be passed to this image/video src and expected to become a 3D object.

## True 3D Buddha beneath glass

Create or load the head in Three.js. Render it into an offscreen texture. Display that texture as the scene, then let a glass shader sample the same texture with magnification and refraction.

A practical first implementation is one renderer with:
- Head scene and camera.
- Render target for the smooth head.
- Optional ASCII pass producing a second target.
- Final lens/compositing pass sampling the selected target.

For lens magnification around center c, compute an undistorted source coordinate approximately as c + (uv - c) / magnification, then add the bounded refraction displacement. Handle aspect ratio and the selected fit mode explicitly. Blend across the lens boundary and add subtle optical rim/reflection. More physical glass can use mesh normals or ray-marched surface normals.

The view and render target must share camera, framing and UV mapping. Use clamped samples near edges. Normalize pointer coordinates from the actual canvas rectangle, accounting for device pixel ratio only when converting to physical buffer pixels.

Do not overlay two unrelated canvases and expect one to refract the other. Do not read GPU pixels back into JavaScript every animation frame just to feed the lens. Keep render targets on the GPU.

An initial screen-space lens on a real 3D head render is a valid real-time optical effect. It is not automatically a volumetric glass mesh. Describe which was implemented.

## ASCII pass and ordering

Canvas UI reference:
https://canvasui.dev/docs/components/ascii-object
https://github.com/DavidHDev/canvas-ui

The documented component accepts GLB/glTF, SVG and image inputs. Its object renderer does not require HTML-in-Canvas, unlike the library's live-DOM effects. Use a WebGL path for this study unless the target environment supports a better verified option.

The prebuilt component can seed a standalone study. Combining it with a separate glass renderer may require extracting/adapting its rendering pass or implementing a shared pipeline.

For magnified ASCII: smooth head -> ASCII target -> lens sampling that target -> output.
For smooth reveal: smooth head target and ASCII target -> lens mask mixes a refracted smooth sample with the ASCII exterior.
For normal smooth magnification: smooth head target -> lens -> output.

The first behavior is the default for an ASCII background. The reveal behavior is an optional art variation.

## Optional code-built 3D asset

Use a procedural mesh or signed-distance sculpt with an intentional silhouette and continuous-looking transitions. Parametric surfaces or blended fields are better candidates for the face than an obvious stack of balls.

Model major landmarks and restrained details: cranial form, cheeks/jaw, brow and eyelids, nose, lips, ears, and the chosen hair/head form. Match the supplied artwork and ART_FIDELITY.md. Do not invent new iconography or replace the chosen face with a generic head. A stylized mesh can be created in code, but matching these detailed illustrations closely needs modeling work and visual iteration. Preserve the reference artwork over a rough procedural substitute; use the existing PNGs for the working lens prototype while the mesh is unresolved.

Keep one asset adapter so procedural geometry, a local GLB, and an image-based fallback can be swapped without rebuilding the interaction.

## Performance and delivery

Use a bounded pixel ratio, resize render targets, pause unused study views, and dispose textures/materials/controls on teardown. Limit render-target copies. Treat a smooth mobile result as something to measure, not infer from a desktop preview.

Use native HTML for small controls and navigation. Keep any future account form as a separate application feature; this brief does not require authentication.

React Bits and Canvas UI report MIT + Commons Clause. Preserve their license and attribution notices when bringing source into the project; the report is a reference catalog, not a license grant.
