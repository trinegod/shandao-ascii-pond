# Black Rose — primary verification

Date: December 3, 2026 (America/Phoenix). Candidate: `black-rose-v1`.

## Frozen candidate

- Self-contained `dist/index.html`: 855,355 bytes.
- SHA-256: `a1ec51a1ca4d19ec06f1ec62df81fd6677c03d1a34f9fdce1be7bc019355ad8e`.
- Six Node tests pass: response bounds/cooldown/settling; stationary-tap recognition; finite rose geometry and periodic motion; skeleton pose/finite geometry/still behavior/resource disposal; complete subject bounds at four viewports; environment resource and instancing cleanup exactly once.
- Independent review identified a missing InstancedMesh disposal event for the small ground stones. Fixed with explicit instance cleanup and an idempotent environment teardown; regression assertion added. No visual change from that fix.

## Native browser journey

Inspected the built page at `http://127.0.0.1:5192/` in the ChatGPT in-app browser. Independent reviewer used native Chrome. No synthetic event injection or locator auto-scrolling was used to establish reachability.

- Entry starts dark and assembles into the live glyph scene. Visible skull cavities, jaw, ribs, folded legs, single dark layered rose, contact shadows and spotlight. Camera remains distant with negative space around both subjects.
- Layouts inspected: 1280×800 desktop, 390×844 phone portrait, 320×400 narrow/short, 844×390 landscape. Entire modeled subject bounds and the upper-left wordmark remain inside the viewport. Document dimensions equal the viewport; no scrolling is required.
- On the final visual candidate, a native portrait tap incremented the response count and produced attention .574. The short-landscape keyboard response brought the count to 2; it subsequently settled to attention 0 with `phase=living`. Canvas remained keyboard focused with a visible focus outline.
- At 320×400, skeleton normalized bounds were approximately x .113–.524, y .371–.871; rose bounds x .437–.855, y .402–.891. Wordmark rect x20/y18, width84.2/height20.5. These are conservative full-model bounds, not just a DOM canvas rectangle.
- Explicit `?motion=still` and Back were exercised; return restored a working animated scene. Independent review also checked cooldown, hold/drag rejection, still-mode counters and native keyboard focus.
- Initial development used a deprecated shadow-map constant. Corrected to the supported PCF shadow map; the warning remained only in historical logs. The reviewer confirmed empty fresh-page logs on the final visual candidate.
- Scene draw count: 149. Paint is capped at 30 fps, render target uses three samples per glyph dimension and display DPR is capped at 2. These are implementation budgets, not measured physical-phone frame rates.

## Remaining limits

Physical iPhone/Safari, touch pinch behavior on actual hardware, battery use and long-session performance are untested. Native tab switching in the review environment did not produce a hidden-document event, so actual background suspension was source-reviewed but not confirmed by that experiment. No forced GPU-loss browser test was run. Reduced-motion behavior was inspected through the equivalent explicit still mode; OS preference changes were source-reviewed. Tiny dark petal articulation remains less prominent than the pale skull, especially on narrow screens.

Publishing and GitHub backup receipts are recorded separately after the frozen candidate is uploaded. No existing site scene, route or navigation is changed by this standalone study.
