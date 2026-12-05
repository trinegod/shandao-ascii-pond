# Buddha Core — primary verification

2026-12-05. Candidate `buddha-core-v1`, local entry http://127.0.0.1:5197/. Inspected with the ChatGPT in-app browser, not Steven's external browser or a physical iPhone.

## Observed checks

- `npm test`: five tests pass. All 36 panel transforms return to the same values after eight seconds; each panel reaches its opening phase; sampled projected corners stay within framing even with pulse displacement; pulse energy is bounded and expires; phone/desktop rendering buffers and aspect ratios stay bounded. An independent physical-sheet regression checks adjacent panels across 401 time samples at both pulse extremes.
- `npm run build`: succeeds. The static output includes bundled code/styles and the byte-preserved original JPEG. No runtime CDN dependency.
- Live 390×844 and 1440×900 browser viewports: canvas edges match viewport edges; document scroll dimensions equal viewport dimensions. Face, cube and six arms are centered and visible. The source white background is removed and the original eyes/curls/jewel remain recognizable.
- Successive captures and diagnostics show folding state changing from closed to open, with no manual input needed. This is a live renderer, not a looping video or static preview image.
- On phone emulation, direct canvas click advances pulse count from 0 to 1 and charge becomes positive. Enter advances it to 2; Space to 3 without page scrolling. Focus remains on the full-viewport semantic control; keyboard focus outline/hint stays reachable inside the viewport.
- Browser error/warning log was empty in the inspected local session.
- Initial framing test found an outer panel could cross the view edge. Camera half-size increased to 4.1; the full-cycle projected-bounds check then passed.
- Independent review found adjacent sheets intersecting during the first candidate's alternating individual rotations. Each arm now shares a hinge phase and orientation while keeping its panel separation. The new geometric regression passes on the final model; the initial model had crossings in 406 of 801 sampled frames.
- Final code was reloaded and retested in the in-app browser at 390×844 and 1440×900 after the geometry fix. Tap and Enter produced pulses while the loop continued; no document overflow or browser errors were observed. Evidence: `evidence/phone.jpg`, `evidence/desktop.jpg`. These are records of checks, not replacements for the live motion study.
- Independent native Chrome review passed 320×400, 390×844, 844×390 and 1440×900, keyboard reachability, still mode and browser Back after the fix. See `QA-INDEPENDENT.md` for the actual steps and limits.

## Limits

The artwork is a two-dimensional illustration in real-time 3D panel geometry. It does not expose a modeled back or rotate through a full head profile. Motion reproduces the reference's six-arm concept, not its exact undisclosed construction or timing. No physical-device Safari, screen-reader session or long battery/thermal soak has been performed. Independent review and deployed handoff evidence are recorded separately below when completed.

## Published handoff

Public version1 deployed from source commit `29b16be455efb7676986fda697e1ccdaf9d0dc22`. Opened https://shandao-buddha-core.thescale.chatgpt.site in the same in-app browser tab at390×844. The original face and folding panels rendered, state became ready/playing, frames560→580 and opening.6101→.7878 advanced. A native click changed pulses0→1 with positive charge; the canvas remained exactly390×844, scrollY0, and document dimensions390×844. Error/warning logs were empty. Temporary viewport override was reset. This checks the hosted phone-sized journey, not a physical phone.
