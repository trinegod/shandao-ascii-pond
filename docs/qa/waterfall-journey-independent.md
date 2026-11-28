# Independent waterfall journey check

November 27, 2026. Scope requested: the actual current entry journey at `http://127.0.0.1:5175/`, selecting the central Shandao emblem to open `/waterfall.html`, then using the upper-left Shandao logo to return to the koi pond. Planned viewport checks were 1280 × 800 and 320 × 400, including target bounds before activation, keyboard focus, no document scrolling and a ready canvas.

## Result: browser unavailable

The first CUA call attempted to create an in-app-browser tab at the local entry URL. It returned `Browser is not available: iab` before a tab or page state was supplied. Following the assigned stop condition, this reviewer made no further browser calls, used no alternative browser automation and returned control to the primary agent.

No entry link, return link, viewport bounds, keyboard focus, scrolling behavior or canvas-ready state was independently observed in this attempt. This is a child-agent browser availability limit, not evidence of an application failure or an independent browser pass.

No application source files were edited during this review. This document is the only write. Primary-agent browser evidence must establish the current navigation journey and responsive behavior. Physical devices and exact visual matching to the reel were outside this attempted check and are not claimed.

## Independent assessment of primary-agent evidence

After the unavailable-browser attempt, the primary agent executed the final journey in its available CUA session. It reported the following observations against the local production build at `http://127.0.0.1:4175/`, bundle `waterfall-CuiXuz0z.js`. This reviewer assessed those reported observations for coverage and consistency. These are attributed primary-agent results, not a second browser execution or independently viewed screenshots.

| Viewport | Observed target bounds from primary CUA | Reported journey and state |
| --- | --- | --- |
| 1280 × 800 | Pond entry x440, y200, w400, h400; waterfall home x28, y24, w116, h71.2 | Actual entry click opened `/waterfall.html`; renderer ready, elapsed 7.891; sole home anchor; home click returned to pond. Scroll remained zero. |
| 320 × 400 | Pond entry x25.6, y65.6, w268.8, h268.8; waterfall home x18, y10, w84, h44 | Native Tab focused entry, Return opened waterfall. Tab focused home with a 2px outline; Return returned to pond. Back reopened ready waterfall, Forward returned to pond. Scroll remained zero. |
| 390 × 640 | Pond entry x31.2, y156.2, w327.6, h327.6; waterfall home x18, y16, w94, h59.6 | Entry opened ready waterfall. Scroll remained zero. |
| 640 × 320 | Waterfall home x18, y10, w84, h44; pond entry x198.4, y38.4, w243.2, h243.2 | Ready waterfall → home link → pond → central entry → waterfall. |

All listed target rectangles fit fully inside their respective viewport dimensions. Every listed home target meets the 44px minimum height, including the short mobile and landscape cases. The reported native keyboard sequence demonstrates activation from the entry state and a usable return path, rather than relying only on DOM presence or locator auto-scrolling. The explicit Back/Forward result additionally covers the separate-document navigation history.

The primary agent inspected screenshots at these sizes and reported a visible lower waterfall and pool, with the waterfall crest intentionally cropped for the chosen viewpoint. It reported no tea-option UI or development inspector in production. Canvas readiness and elapsed time establish that the actual renderer initialized; this bounded report does not establish a sustained frame rate, exact reel fidelity or physical-device performance.

The primary also tested forced graphics loss in a fresh development view at 390 × 640. It reported the ready state changing to fallback, the canvas hidden, the new static SVG loaded, unchanged home-link bounds and zero page scroll. Clicking home still returned to the pond. It reported no new production console issues; retained older development errors were excluded from its final production result.

**Assessment:** the supplied evidence covers the requested entry, return, keyboard, narrow/short geometry, no-scroll and actual-renderer checks. No unresolved navigation or target-clipping issue is established by this evidence. The independent browser pass remains unavailable. This assessment must not be described as physical iPhone/Safari testing, direct observation by this reviewer, a sustained animation benchmark or proof of an exact visual match.
