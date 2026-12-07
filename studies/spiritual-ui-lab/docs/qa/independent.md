# Independent review — Spiritual UI Lab

Reviewed 2026-12-06 by the independent `cutout_review` agent. No runtime or artwork files were edited by this reviewer.

## Outcome and scope

No unresolved blocking issue was found in the completed independent checks. The review covered the active project instructions and ART_FIDELITY, source/composite/lens code, original artwork integrity, desktop and narrow/short layout, native pointer and keyboard controls, and static/missing-image recovery. The final separate route and menu-only revision was code-reviewed; its final browser journey was verified by the primary agent, not repeated independently after the browser-tool interruption described below.

## Independently observed browser evidence

Chrome at actual 1440 × 900, 390 × 844, and 320 × 400 CSS-pixel viewports:

- Three faces opened as the supplied three-face concept with the round black jewel, intact profiles and cheek lettering. Third eye and Jade displayed their correct independent source images. At the inspected sizes there were no visible white cutout wedges or foreign-background borders. Light contour highlights belong to the artwork; this is visual inspection, not a claim of pixel-perfect segmentation at every zoom.
- Moving the glass across the eye, cheek lettering, nose/mouth and right silhouette enlarged the corresponding current source detail. Crossing the silhouette retained black around the magnified profile. It was not a blur or a separate decorative image.
- Third-eye image/lens, ASCII without lens, and ASCII with lens worked independently. At mix 100 the glass visibly enlarged ASCII glyphs from the current composite. Mix 0 showed the smooth source; the optional Smooth inside glass mode was separately toggled. The reported old-three-face ghosting did not reproduce in this Chrome sequence.
- Document dimensions were exactly 390 × 844 and 320 × 400, with no page scrolling. On the earlier controls layout, native scrolling inside the adjustments panel brought Pause and Reset fully into view: at 320 × 400 they occupied y268.79–312.79 and were 44px high. Escape closed the panel and returned focus to Adjust. The final menu-only layout was subsequently changed by the primary agent and was not independently rerun.
- Native mouse-emulated drag at phone dimensions moved the lens. On the new head-drag candidate, an outside-glass drag moved the head by 60px/30px (normalized pan 0.087209/0.043605) while keeping the lens fixed. A subsequent inside-glass drag moved only the lens. Paused lens following rejected an inside-glass drag without changing the head position.
- `?no-webgl#third` displayed the original image with interactive effect controls disabled. `?missing=third#third` displayed an unavailable-art message; selecting Three faces restored the renderer and correct artwork. These checks preceded the final wording and separate-route changes.
- No console errors or warnings occurred during the normal rendering checks. The intentional missing-image case was a controlled failure, not a normal-load regression.

Chrome captures occasionally omitted native header/footer text for one screenshot; a subsequent screenshot without an application redraw restored it, while DOM text, computed color and opacity stayed correct. This is consistent with the primary agent's capture-compositing observation. It was not reproduced as persistent source-image corruption.

## Findings and resolution

1. **Gesture lifecycle:** source selection/reset originally retained a possible active head-drag gesture. Code inspection showed that a subsequent move could apply the previous gesture to the newly selected source. This was reported with the exact path; the final code now releases capture and clears pointers/gesture on select, reset, hidden document and WebGL context loss. Final resolution confirmed in source. Mid-drag source switching was not reproducible through the atomic native drag API and was not claimed as a browser reproduction.
2. **Static fallback instructions:** the earlier fallback still invited dragging. The final source now uses static-preview copy, hides keyboard help, disables effects, and visibly unchecks the two effect toggles when no renderer exists. Final resolution confirmed in source; primary agent completed the final fallback return journey.

No artwork replacement or new reconstructed head geometry was introduced. The source adapter accurately describes a future rendered-canvas boundary rather than claiming raw GPU render-target compatibility.

## Checks and final-code boundary

The independent `npm test` run passed all five tests present at that time, including all six original artwork hashes, and `npm run check` passed. The primary agent subsequently reported six final tests, syntax and build passing; those final totals are primary evidence, not a second independent run.

Final files read for resolution and route wiring:

- `dist/src/app.js`: SHA-256 `ea7bd3ceec9ff4d3465aeb84d2057b3b049244ced6754fae0d8c20dc06f62be0`
- `dist/src/renderer.js`: SHA-256 `825a6635792b043c91310de067038a1d1fdaddd290a9b6ad12c14a9171c267ee`
- `dist/style.css`: SHA-256 `cfe02f6cab207321208b5608c5f2a3284b9e00497048a4097190003738bca32a`

Code review confirmed the generated `dist/third-eye/index.html` has the `../` base, Third Eye default source, and shared renderer; defaults are ASCII 100/density 100 with glass off. Arrow keys pan that head while glass is off; Alt+arrows pan it while glass is on; Home resets the active target. The primary agent verified `/` → `/third-eye/`, Menu/settings/return, library navigation, and final fallback recovery. See `primary.md` for that exact final-browser evidence.

## Limitations

- This was desktop Chrome viewport emulation and native mouse/keyboard input, not a physical iPhone or Safari test. Genuine touch, multi-touch pinch and touch-specific pointer branches were code-reviewed but not exercised. Attempting native Chrome app/device-toolbar access stalled and was interrupted; no successful touch emulator was established.
- Reduced-motion and context-restoration paths were code-reviewed, not independently forced in the browser. No GPU performance benchmark or prolonged mobile thermal test was performed.
- The viewport override was reset before the interrupted device-toolbar attempt. The temporary Chrome QA tab may remain open because the primary agent requested no more browser calls after that interruption.

## Jade-opening clarification — bounded follow-up code review

Reviewed `index.html`, `src/app.js`, `src/model.js` and `scripts/build.mjs` after the user's clarification. This supersedes the opening-source description and app hash above; the earlier browser evidence remains historical evidence, not a claim about the newly changed entry state.

- `/` now defaults to the preserved jade concept with STILL HERE on its crown, with jade fallback image/description and jade as the invalid-source fallback. Three faces remains selectable. The three footer links are Buddha, Third eye and Three faces; Glass over text moved into Adjust.
- The generated `/third-eye/` page selects the same third-eye PNG independently of the opening, defaults to ASCII 100/density 100 with glass off, and shares the rendering implementation. `/third-eye/?view=glass` explicitly presets smooth image plus glass. Reset also respects that inspection preset via `initialState()`.
- The generated `../` base makes Back to Buddha inspection resolve to the root and the Inspect this mask / Third-eye ASCII / Study library links resolve to their intended routes. No routing or preset blocker was found. No browser was used in this follow-up; the primary agent owns the final 390px/320px journey checks.
- Minor copy finding reported to the primary agent: the generated Third Eye page initially inherited the root's jade-specific noscript sentence despite displaying its correct third-eye fallback image. This does not affect active JavaScript rendering.


Primary-agent resolution note: the inherited Third Eye noscript jade-description was corrected in the build script before the final package. Runtime assets were already correct.
