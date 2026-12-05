# Folded Path primary QA — December4,2026

Actual built entry `http://127.0.0.1:5199/` inspected in ChatGPT's in-app browser. Final output555407bytes. Five model tests passed for clear camera corridor, periodic pose, pixel/aspect budget, one-time/still logo state, and culled surface topology. Independent native Chrome review is recorded separately.

## Entry and full-frame layout

The final design was visually inspected at1440×900 desktop and390×844 phone after the exposed-face and palette refinements. Both canvas bounds match the viewport exactly, with zero page overflow. Chambers and illumination extend to every edge; the rendering is not a small central video or letterboxed graphic. The small white SVG mark remains centered. Its desktop bounds are587.5,373.01,265×153.98; phone bounds108,371.45,174×101.10.

The320×400 short layout and844×390 landscape were exercised before the final culling-only change: complete frame, no scroll,150px mark contained. Final native Chrome retests cover those dimensions. Viewport measurements were read from the actual page; a browser override initially affected the other selected tab, so the final desktop test was repeated on the correctly selected tab and confirmed1440×900.

## Interaction and motion

- Fresh entry begins with the tunnel already available, the logo opens once and then stays assembled. It is not a blocking loader. Captured time.234 showed initial geometry; later assembly was complete.
- Native Tab focused the canvas with a visible focus outline; Space paused at13.720. Enter/Space and pointer toggles remain inside the viewport and require no scroll.
- Phone click paused at8.764/frame199; a later read retained exactly those values. Space resumed the scene.
- `?motion=still` on390×844: complete mark,time0.000/frame1; pointer input kept it still and announced the preference. Browser Back returned to the ordinary moving entry. This IAB return reinitialized the page; native Chrome separately tested retained-history behavior.
- Final culling build:390×844 reported57visible chamber roots;1440×900 reported59,1,767,168submitted triangles, playingtime26.542/frame623. Final desktop click paused successfully. No visible missing geometry or culling pop was observed.
- Console error/warning logs were empty in the inspected local sessions. The camera wraps one9-unit periodic tile; shader fog reaches zero at45units before the finite lattice endpoint. Independent review observed a rendered cycle boundary.

## Resolved review findings and limits

The initial implementation incorrectly accepted secondary mouse presses/out-and-back drags and omitted full partial-failure/instance cleanup. It now reuses the tested primary-pointer gesture helper, centralizes terminal cleanup, disposes InstancedMesh/buffers/targets and prevents restart after failure. Independent review rechecks the final behavior.

These are browser-emulated dimensions, not physical iPhone touch/Safari tests. No screen-reader, real OS motion setting, forced WebGL-loss or sustained thermal/battery run was executed by the primary reviewer. The query still path and source failure paths were checked. The30fps cap is not a guaranteed measured frame rate; concurrent QA browser activity can contend for the GPU. This is an original reconstruction of the recording's architecture/motion, not an exact recovered effect. No main Shandao page was modified.
