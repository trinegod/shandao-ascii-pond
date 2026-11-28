# Buddha entry and return review

November 27, 2026. Bounded review of the current source journey: koi landing emblem → `/buddha.html` → upper-left Shandao home link → koi landing. Also reviewed the legacy `/waterfall.html` redirect, page semantics, desktop/mobile/short CSS, and static-fallback navigation. This reviewer previously authored the base page shell; this is an integration review of its current wiring and changes, not a claim that every reviewed file was authored by someone else.

## Source findings

The koi landing's central anchor points directly to `/buddha.html`. `vite.config.ts` includes both the koi and Buddha documents, plus the legacy waterfall redirect document. Navigation uses native document links, not canvas hit testing or a hash dialog. The upper-left Buddha-page logo links to `/`, with the accessible name “Shandao — return to the koi pond.” It is the sole visible production-page control. Both the canvas and fallback image have `pointer-events:none`, and the home link has a higher stacking order.

`waterfall.html` replaces the current location with `/buddha.html`, preserving the query string when its module script runs. A zero-delay meta refresh and a visible direct link provide a no-JavaScript route. The old page no longer loads the waterfall renderer. Redirect behavior and browser-history results still require actual browser observation.

The Buddha page has a descriptive document title, one screen-reader heading and a scene description linked to its main landmark. Decorative canvas/image output is hidden from the accessibility tree. Native anchor focus receives a 2px pale-gold outline with a 5px offset. The screen-reader description states the formation, rotation, hover and route home without adding visible overlay copy.

At initial review, the koi entry's accessible label and description still referred to entering the “tea house,” despite the new Buddha destination. This small semantic mismatch was reported to the primary agent, who changed those strings to “Enter Shandao” and “open the Shandao Buddha scene.” The reviewer confirmed the corrected source. Application files were not edited by this reviewer.

## Responsive source assessment

The page is fixed to `100dvh`, with `html` and `body` overflow hidden. The image fallback uses `object-fit:contain`; the renderer's camera-fitting model is separate from the page shell. The home link uses safe-area-aware offsets and three size rules:

| Layout | Left/top source rules | Width and minimum height |
| --- | --- | --- |
| Desktop | At least 28px / 24px | 116px / 60px |
| Width ≤700px | At least 18px / 16px | 94px / 50px |
| Height ≤500px | Width-dependent left; top at least 10px | 84px / 44px |

These rules leave room for the focus outline at the planned 1280 × 800, 390 × 640 and 320 × 400 viewports. Their exact rendered bounds, statue framing, optical balance and scroll position cannot be established by source inspection alone.

## Loading and return behavior

The home anchor and static glyph fallback are already in HTML while the font, geometry and renderer initialize. Font waiting is bounded to 1.6 seconds; a failed font request still permits renderer initialization with its fallback font. A failed mount hides the canvas and sets fallback state. A successful mount returns a disposal function. Non-persisted `pagehide` disposes it; back/forward-cache persistence is retained. Renderer code separately handles hidden-document suspension and system reduced-motion changes.

The statue's exact reel source/mesh was not found. The selected CC0 museum scan is documented in [buddha-model-source.md](../research/buddha-model-source.md). The scene is not being reviewed as an exact artwork match.

## Browser evidence status

No independent CUA execution is claimed in this source review. The same child-agent in-app browser was unavailable during the prior waterfall journey attempt; this review did not switch to another automation system. The primary agent is supplying actual current-browser journey evidence. Any assessment of that evidence will be explicitly attributed, separate from direct execution by this reviewer.

Before handoff, the current production build should demonstrate the native entry and return links at desktop and short mobile sizes, target containment before activation, keyboard focus, zero document scrolling, an initialized glyph canvas, native history and usable home navigation after graphics loss. Physical iPhone/Safari behavior remains unverified here.

## Assessment of primary-agent production evidence

The primary agent supplied these current Codex in-app-browser observations from `http://127.0.0.1:4175/`, production bundle `buddha-BCHk7BM4.js`. This is independent assessment of reported primary-agent evidence, not direct browser or screenshot observation by this reviewer.

| Viewport | Reported bounds `(x, y, width, height)` | Executed journey |
| --- | --- | --- |
| 1280 × 800 | Koi entry `(440, 200, 400, 400)`; Buddha home `(28, 24, 116, 71.203)` | Click entry → separate Buddha page; native Tab focuses home with 2px outline; Return → koi pond. |
| 320 × 400 | Koi entry `(25.60, 65.60, 268.80, 268.80)`; Buddha home `(18, 10, 84, 44)` | Native Tab focuses entry; Return → Buddha; native Tab focuses home with 2px outline; Return → pond; Back → Buddha; Forward → pond. |
| 390 × 640 | Koi entry `(31.20, 156.20, 327.59, 327.59)`; Buddha home `(18, 16, 94, 59.58)` | Click entry → Buddha; attempted native scrolling leaves page position `(0,0)`. |
| 640 × 320 | Koi entry `(198.402, 38.402, 243.195, 243.195)`; Buddha home `(18, 10, 84, 44)` | Click entry → Buddha; click home → pond. The primary visually confirmed the full figure and logo were within the viewport, with zero overflow. |

The primary reported zero document overflow, a ready canvas with advancing elapsed time, no production buttons, and visual inspection of each layout's screenshot. Every reported target fits completely within its viewport. The shortest home target is 44px high, and all reported offsets leave space for its outline. The short-screen native keyboard and Back/Forward sequences cover actual activation and exit rather than just DOM presence. No navigation, focus or target-containment blocker is established by this evidence.

The final evidence batch also covered the following:

- **Natural turn completion at 390 × 640:** the live canvas reported elapsed 7.296 seconds, phase `turning`, yaw −0.1390; at 22.976 seconds yaw was 6.1126; at 37.393 seconds phase was `resting`, yaw 6.1232. These observations are consistent with a completed single turn and fixed final yaw. They do not alone measure hover amplitude or prove a complete frame-by-frame turn recording.
- **Legacy route:** the production `/waterfall.html` request redirected to `/buddha.html`, and the primary verified the resulting accessibility tree.
- **Graphics-loss return:** in a development view at 390 × 640, the forced graphics-loss diagnostic hid the canvas and displayed the loaded glyph SVG (`complete=true`, natural width 680, not hidden). The primary confirmed the actual fallback image on a second capture after it painted. The home link retained bounds `(18,16,94,59.578)` and clicking it returned to the pond.
- **Reduced-motion diagnostic:** the development switch produced a full still statue. Elapsed time 45.883 and yaw −0.16 remained unchanged across reads. This exercises the implementation's diagnostic path, not an actual operating-system preference change.
- **Console and cleanup:** the primary reported no new production errors and reset temporary viewport overrides. Historical development asset-decode and an earlier unattributed animation-promise error remained in the log; they were not reproduced as new production failures in this reported journey.

**Final assessment:** the attributed evidence covers the changed entry/return journey, keyboard operation, short portrait and landscape containment, no document scrolling, actual renderer startup, observed turn completion, the legacy redirect and usable navigation after graphics loss. The accessible-label finding was resolved. No remaining navigation or target-clipping blocker is established by this bounded review. Independent CUA execution was unavailable, and the results must not be represented as direct browser observation by this reviewer, physical iPhone/Safari testing, a sustained performance benchmark or exact reel identity.
