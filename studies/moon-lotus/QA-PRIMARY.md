# Moon and lotus — primary verification

November 29, 2026. Independent local concept only; no deployment, hosting registration or production website changes.

## Visible completion criteria

- One full-viewport composition with a large cratered moon, one dimensional lotus, dark water, coordinated reflection/radiance and a brief Shandao glyph assembly.
- All scenery surfaces appear through Space Mono atlas ink. Low-level atmosphere and the settled existing brand mark are intentional exceptions.
- Large foreground lotus remains in frame; moon and identity do not collide at phone/short sizes.
- Pointer water interaction, stable settled identity and a still rendering path work.
- Current koi landing and green Buddha are unchanged.

## Actual checks

CUA controlled the Codex in-app browser, not Steven's external browser. The local source page and then the bundled `/Shandao-Moon-Lotus-Study.html` were inspected. Desktop viewport 1440×900 and phone viewport 390×844 showed both subjects, reflections, settled logo, separated glyphs and no page overflow. Final screenshots: `evidence/desktop.jpg` and `evidence/phone.jpg`. These are browser viewport simulations, not a physical phone.

The packaged desktop reported ready=true, phase=living, elapsed=7.937, frames=235, logo settlement=1.000. Packaged phone input on visible water at x100/y690 incremented the ripple count to1 while animation continued (elapsed36.477/frames1061). The large canvas and logo were within their viewport; no scrolling or locator auto-scrolling was needed. There is no link/menu journey in this artwork-only experiment. The user-facing preview was returned to the browser's native viewport after checking.

Independent Chrome review covered native1792×998 plus1280×800,390×640,320×400,640×320, input confinement and simulated reduced motion. It caught a startup cleanup race and logo/moon overlap; both were corrected and the final framing was retested. See `QA-INDEPENDENT.md` for its actual observations. An initially absent logo in one primary capture could not be reproduced in the independent fresh-load test or the final packaged preview.

Initial browser syntax failure from an ambiguous exponent expression was corrected before handoff. A standalone packaging error caused by JavaScript replacement-string expansion was caught by opening the actual packaged entry, fixed with replacement callbacks, and the artifact was rebuilt and visually retested.

Final checks: `node --check forms.js`, `node --check scene.js`; both embedded standalone scripts parse through `vm.Script`; exactly two inline scripts and no external script/link/img asset tags. Generated file823,368bytes. It contains the font bytes, Shandao SVG, renderer and required notices. No package installation or remote scene assets were used.

Preservation check: existing pond HEAD remains16fa6291e77188e2c99070fa86e2504364621b11; its only untracked file is the earlier research note, as before this turn. River git status remains clean. No app file in either site changed.

## Scope and limits

Original illustrated lunar relief, not a scientific map. Reflections share the wave field and source forms but use an artistic screen-space approximation. Fish are intentionally faint; the independent reviewer could not reliably distinguish their motion in the visual pass. Rain is deferred. Small-screen petal detail is less distinct than desktop. No commerce or navigation was added.

Physical iPhone/Safari, a native OS reduced-motion change, true hidden-tab suspension, context loss and delayed-load exit were not browser-tested. Reduced/hidden/disposal branches were reviewed in source; the reduced branch was exercised by a local test query. Browser protocol policy prevented direct file:// opening; no workaround was attempted. The single-file artifact was instead verified as a normal HTTP response from the already running local study server. Direct file reopening remains unverified.

This is a concept for visual review, not a production release. The main site's design direction is unchanged.
