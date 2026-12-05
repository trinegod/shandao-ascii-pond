# Folded Path static v4 — independent review

Reviewed 2026-12-04 at `http://127.0.0.1:5199/` using native Google Chrome through CUA, with explicit viewport emulation. Applied Steven's shared UX review playbook. No application files were changed by this reviewer.

Final artifact: `dist/index.html`, **566326 bytes**, SHA-256 `21fb87814e015e63fa3920ead880b2675125512eac24aafed13f6aaf4296bf41`.

## Result and resolved finding

No confirmed blocking issue remains in this bounded review. The first unshadowed draft made the Latin word difficult to distinguish from bright distant corridor edges, particularly at 390×844 and 320×400. This was reported and independently reproduced by the primary reviewer. The final tight dark contours resolve that finding: both 山道 and SHANDAO are discernible at those sizes. Computed styles confirm `filter: none`, `::before` content `none`, and the glyph stroke `rgb(33, 30, 24)`. There is no surrounding shadow veil; the corridor remains visible immediately beside the lettering.

The visual tradeoff remains: dense luminous geometry competes with the muted mark. Electrical tracing reads as a restrained bright movement within the characters, especially small in the Latin row, rather than a prominent bolt surrounding the logo. The final cropped pulse capture showed bright portions in both rows. This should not be presented as a large or constant logo flash.

## Browser evidence

| Emulated viewport | Final result |
| --- | --- |
| 1440×900 | Full corridor, contained readable mark at x587.5/y373.01, 265×153.98. No document overflow. Visible environmental bolt and wall illumination observed. |
| 390×844 | Contained mark at x108/y371.45, 174×101.10. Final keyline separates the letters; no surrounding veil. No overflow. |
| 320×400 | Contained mark at x85/y156.42, 150×87.16. Both rows readable at their small intended scale. No overflow. Native tap and keyboard sparks verified here. |
| 844×390 | Contained mark at x347/y151.42, 150×87.16. Corridor fills the short view, keyboard hint remains inside the bottom edge. No overflow. |

Untouched entry was observed before input. The first v4 draft produced consecutive pulse samples at t8.966/cycle0/energy.987 and t13.951/cycle1/energy.979. On the final keyline artifact, fresh entry reached t9.033/cycle0/energy1.000; a later untouched sample reached t39.067/cycle6/energy.993. No manual strikes had occurred at either final sample. The latter sample had zero environmental arcs/charge, directly demonstrating that logo electricity is autonomous. The Latin tracing group had opacity1. A wait for the exact second-cycle selector missed its brief window; the later sample and model checks were used instead of claiming a captured consecutive pair on the final artifact.

After that untouched observation, a native click at (50,100) produced strike1 with normalized target(-.688,.500), time39.934, and mode `playing`. Enter produced strike2/time47.200; Space produced strike3/time47.785. Frames advanced through 904→1066→1080. All three actions sparked lightning rather than pausing the journey. The canvas was in the viewport before input; keyboard focus was on the named canvas control.

The `/?motion=still` route showed complete lettering, time0/frame1, zero arcs/charge and zero logo pulse. Native click, Enter and Space left those values unchanged. Its accessibility role was `img` with tabindex−1 and an honest still-view description. Browser Back returned to the animated route, mode `playing`, preserving the prior three strikes. Chrome's captured error/warning log was empty. The test tab was closed and viewport override reset afterward.

## Source and checks

`logoPulseAt` starts at8.4 seconds, after the entrance, and uses one smooth1.25-second envelope in each5-second period with a3.75-second quiet interval. Still mode returns zero. It uses the existing scene clock, so no additional timer, animation loop or growing event queue was introduced. The fixed SVG paths are reused; both Hanzi and Latin light layers are masked to their respective lettering.

Automatic lightning uses14 recurring events plus4 entrance events and2 reusable manual slots; four light uniforms remain bounded. The new pulse adds no GPU mesh or render target. Existing disposal, tap cooldown, wrap and bounded geometry contracts remain covered. The final reflection wash is capped at.30; the7-unit contour is painted behind glyph fill rather than implemented as a backdrop or filter.

Executed `node --test tests/*.test.mjs` against the final source: **10/10 pass**. Coverage includes autonomous repeat/quiet intervals/bounded energy/still suppression, arc bounds and cooldown/disposal, corridor topology, camera wrap, resolution budget and word reveal.

## Limits

These were desktop Chrome viewport simulations, not physical phone, touch, Safari or native OS reduced-motion tests. Still-query suppression was tested directly. No fresh isolated frame-rate, battery or thermal benchmark, assistive-technology session, forced context loss or real hidden-tab transition is claimed for this pass. The comparison page was not rerun in this bounded v4 review; its earlier navigation evidence remains historical. No hosted deployment was inspected or published by this reviewer.
