# Portrait motion studies — primary QA

December 4, 2026 (America/Phoenix). Version `portraits-v1`. Motion/composition drafts; final logo and mood-board styling are pending.

## Frozen runtime artifacts

- Fire `dist/index.html`:808,466 bytes; SHA-256 `03b9eb0b1f31ab69195b21768d02b1c414bed15b3593c15487e6751b97f22a9c`.
- Woman `dist/dissolve.html`:808,519 bytes; SHA-256 `79916e4d1c8c66c3da68e60ee39abc88e265d5f3426f9440bc9ef2721cc430cf`.
- Standalone repository build under `studies/portraits/preview/` matches both artifacts byte-for-byte. The portable packager uses the same explicit esbuild strict-mode settings.
- Seven Node tests passed: figure/eye/chest motion exclusion; portrait face/hand protection and live exterior lanes; finite/bounded mask raster; full composition containment at four sizes;16-second phase closure; shader cleanup on vertex/fragment/link failure; stationary tap versus hold/drag/multiple pointers.
- JS syntax checks passed. Independent review found a failed-shader startup cleanup leak. `gl-program.js` now releases every allocated shader in finally and deletes a partial failed program; regression tests cover all failure points. No visual behavior changed by that fix.

## Browser evidence

Primary review used the ChatGPT in-app browser at `http://127.0.0.1:5198/` and `/dissolve.html`; independent review used native Chrome. These are browser viewport tests, not physical iPhone testing.

The fire source's negative-space head, eye clusters and chest remain fixed while the exterior glyph density travels upward and curls. The woman retains forehead, eye, nose, lips, neck and full hand; selected edge lanes descend and reform. Both are rendered from glyph ink. The image is sampled offscreen only. The first browser run exposed a reserved GLSL identifier; renamed before the reviewed build. No claim that the original source artwork is an original Shandao drawing.

Primary inspected390×844 phone portrait,1440×900 desktop and844×390 short landscape; independent review added320×400 and exercised both pages at all four dimensions. No overflow was observed. Portrait aspect ratio is contained rather than cropped. Desktop and short landscape retain black space around the narrow portrait, intentionally preserving the complete hand/figure.

At390×844 the woman image rect was x0/y73.397/w390/h697.207, with wordmark x283.289/y802.805/w88.711/h19.195. The fire image was x0/y32/w390/h780, with chest mark center x195/y628.695. In844×390, the fire image was x326.45/y3.9/w191.1/h382.2; wordmark remained inside it. These are actual on-page measurements.

Native Tab→Return paused the woman. A later read retained the same time/frames. Return resumed. On the final phone build, a native tap paused at time9.466/frames256; a later read retained those exact values and Return resumed. The still-mode fire query reported time0 and remained complete. Browser Back returned to the live woman. Independent review covered both entries, short/held/drag pointer actions, still-mode rejected activation and Back into the paused state. It also confirmed empty fresh console logs and actual54-Hanzi font coverage without missing glyphs.

## Remaining limits

Physical iPhone/Safari, hardware pinch/multitouch, native OS reduced-motion toggling, screen-reader speech, GPU context loss, long-session thermals and measured frame-time budgets remain untested. The still query exercises the motion branch; it is not a physical OS-setting test. Visibility and bfcache handlers were inspected; a real hidden-tab lifecycle transition was not established by the primary browser checks. Two GPU passes,30-fps cap and DPR≤2 are implementation limits, not measured phone performance claims.

The motion is intentionally bounded: aura curls/rises around an intact figure and the woman's dissolution is concentrated around edges/columns. Fine Hanzi and facial details become small in short landscape. Final typography/logo direction awaits the promised mood boards; this review does not approve provisional lettering as the final identity.
