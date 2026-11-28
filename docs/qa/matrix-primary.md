# Matrix Buddha — primary verification

November27,2026, Arizona. The user requested preserving the approved gold statue and trying green Matrix code, downward rain, soft radiance and compact SHOP/ABOUT links in the same scene. They subsequently clarified that the visible scene must have no testing buttons and that menu labels should remain small. The original logo remains the home link. Labels retain18px desktop/16px compact sizing and stationary44px-or-larger targets.

## Backup and scope

Gold source commit1c2bdd033217f39102500852e53f2f88812efd19 is preserved by annotated tag codex/gold-buddha-v1 and the sibling shandao-gold-buddha-v1-backup.zip. The independent review verified all65 tracked archive files against that commit; ZIP SHA256 b5e51565ed28b47146089cb3f028dda6b0bc06bb0a6d26e78fc04400fcc52cfc. The additional /buddha-gold.html route preserves the original renderer/CSS byte-for-byte, with only necessary page imports/title changed. Its live canvas was checked on the production preview: ready=true, elapsed16.743 and a turning pose. Original museum geometry and fallback SVG are unchanged. Koi art, original tea site and river source are unchanged.

Active /buddha.html retains the statue's form, six-second reveal, one turn and bounded hover. The glyph-only post pass uses green shading, a global green halo, coherent falling code behind the geometry and a descending character/light pattern on the statue. Per-column seeded speed, tail and period come from the same pure model uploaded as a small float texture. Rain begins after6.2seconds. Menu text resolves from code at8–11seconds, but stable accessible names and hover/focus/activation allow immediate navigation. Actual DOM controls do not drift. Native reading panels reuse the existing tea-style preview catalog, with no real inventory or checkout.

## Browser journey

Primary execution in the Codex in-app browser, http://127.0.0.1:4175/, final production bundle buddha-vGRbD987.js. These are browser viewport emulations, not physical-phone tests or Steven's external browser. Bounds were checked before activation rather than relying on locator scrolling. Every listed layout had zero horizontal/vertical document overflow.

|Viewport|Observed controls and executed journey|
|---|---|
|1280×800|Koi entry(440,200,400,400) entered Matrix page. Native Tab twice focused Shop and immediately resolved its text; Return opened the panel and focused its heading. Shop(168.4,616,124,56), About(987.59,616,124,56). West Lake Longjing card was fully in view, opened details; Back restored card focus; Escape returned to Shop.|
|390×640|Shop(53.2,568,112,52), About(224.8,568,112,52). Scrolled the panel223px; Ripe Pu-erh card(40,383.77,310,125.8) was wholly inside panel119–627 before clicking. Detail→Back restored scroll223 and the same card focus. Close returned to Shop. About opened and closed back to About. Page scroll stayed0.|
|320×400|Shop/About x33.59/174.40,y338.60,w112,h49.40. Screenshot confirmed the lifted statue/plinth above the menu. Native Return on About opened it. Scrolled content440.5px; Visit the tea table(40,294.84,162.8,44) was inside panel105–391 before clicking. It opened Shop; Escape returned focus to the original About link. Close remained44px high and in view.|
|640×320|Shop/About x46.4/481.59,y258.6,w112,h49.4. Shop opened a contained dialog(20,8,600,304) with a44px close target and206px internal scroll area. Close→home logo→koi pond→entry(198.4,38.4,243.2,243.2)→Matrix all worked.|

Direct /buddha.html#about opened the About heading immediately. Close restored About focus; browser Back reopened it and Forward returned to the scene. While reading Shop and a tea detail, renderer elapsed remained exactly0.213 across separate observations, demonstrating the panel pause. Closing resumed the scene. On a clean navigation, the visible Shop text was still code at6.099seconds while focused About had already resolved; it subsequently resolves on its timing path. Production contains zero visible buttons with the panels closed and no diagnostic panel. The temporary development test controls were removed from the user's visible preview immediately after their clarification. The final retained tab is the clean production Matrix page, with viewport overrides reset.

Final production error/warning log was empty. Representative desktop, phone, short portrait, source gold and panel states were visually inspected. The independent source reviewer assessed the attributed journey evidence; it did not independently operate a browser.

## Motion, fallback and measured limits

Desktop development sample at1280×800:562frames in10seconds,56.20fps mean,32.5ms p95,43,520glyph cells. This used the final rain shader before only the menu text-resolution refinement. A secondary background QA sample at390×640 returned384frames,38.46fps mean and50.6ms p95 with21,684cells. Another loaded gold preview was animating in a separate in-app tab during that sample. Do not present this as an isolated phone benchmark or claim60fps on physical phones; the lower observed sample is retained rather than discarded.

The development reduced-motion gate displayed the complete still pose at yaw−.16, elapsed103.291, rain strength.26 and resolved SHOP/ABOUT. Native operating-system preference changes were not exercised. Source review and pure tests cover the fixed snapshot and hidden-page clock handling. No sustained thermal/low-power or physical background/resume test was performed.

Forced WebGL loss hid the canvas, marked fallback, exposed the loaded glyph SVG and immediately resolved both menu labels. At1280×800 the fallback Shop link retained its measured bounds, opened the readable panel, and Return to scene restored Shop focus. This establishes usable failure navigation; the new green fallback tint was not separately pixel-calibrated against the shader.

## Checks and review

Final npm test:36/36. TypeScript and Vite production build pass; git diff --check passes. Five added tests cover coherent downward motion including actual Float32 packing, offscreen-only resets, stable resize identity, rain onset, cell sizing and reduced-motion composition. Existing31 tests continue covering statue scan decoding/fit/turn and koi/wheel behavior. The independent review caught and verified fixes for mismatched model/GPU seeds, an inconsistent under-glyph halo color and the short-screen camera-offset sign. No unresolved confirmed source finding remained.

The shared Three bundle still triggers Vite's existing size advisory. Physical iPhone/Safari, native touch, actual OS reduced motion, no-JavaScript startup and prolonged energy/performance testing remain outstanding. Matrix uses Space Mono ASCII letters, digits and punctuation, not the film's exact custom font. Gold can be revisited without a theme switch. See matrix-independent.md for independent findings and clearly attributed browser evidence.

## Hanzi rain and initial flash refinement — November 27, 2026

Scope: Chinese characters in the background rain and removal of the completed-statue flash before formation. The user explicitly reconfirmed that SHOP/ABOUT must stay exactly as approved. Both menu source files are byte-identical to baseline `4cb5b0d`, including the original decorative code. The body ASCII atlas, surface shading, geometry, camera, timing, palette and koi/gold files are unchanged. The baseline is retained by `codex/matrix-latin-v1` for reversal.

The HTML fallback now starts hidden, rather than waiting for JavaScript to hide it after font/model loading. Real initialization failures explicitly reveal it; a head-registered module error listener preserves that fallback even when the entry module cannot download. No-JavaScript uses a noscript style override. A separate 54-Hanzi atlas uses a licensed, self-hosted 14,736-byte Noto Sans SC subset. Glyphs retain square proportions within the existing rain spacing. The atlas stays empty until successful font readiness; a late arrival uploads it without resetting elapsed time. Font failure leaves the Buddha and menu functioning without background rain.

Final production build: `buddha-CPvzKgtT.js`. Checks performed in the Codex in-app browser against http://127.0.0.1:4175/, not a physical iPhone or Steven's external browser:

- 1280×800, actual pond entry → Buddha: first DOM observation had hidden fallback before the renderer reported ready, with a black initial screenshot. Subsequent final-build entry measured elapsed0.080, phaseforming, hiddenfallback; screenshot showed only the rising base. At13.150seconds it was turning with visible Hanzi rain. No complete-image-to-reset transition was observed. SHOP/ABOUT remain18px and124×56 at their original positions; click, Tab/Return, Escape and focus restoration worked. Final console error/warning log was empty.
- 390×640, actual pond entry(31.20,156.20,327.59,327.59) → Buddha: hidden fallback before readiness, base-only first screenshot, then formed/turning at9.382seconds with rainFontready. SHOP/ABOUT remain16px,112×52 at x53.20/224.80,y568. Both panels opened and returned focus using close/Escape. Close target(202.01,19,153.99,44) was wholly in view.
- 320×400 final build: no document overflow, zero visible scene buttons, original112×49.40 menus at x33.59/174.40,y338.60. About opened and returned through the in-view44px close control.
- 640×320 final build: no overflow, original112×49.40 menus at x46.40/481.59,y258.60. Shop opened, Escape returned focus, and home returned to the pond. Final viewport override reset; clean Buddha preview retained.

A temporary localhost4181 HTTP fixture served the same unmodified production output with no-store responses and bounded failure/delay overrides. No test controls or query behavior were added to the shipped app:

- Chinese font delayed10seconds: renderer continued formation at elapsed2.491, rainFontloading, fallbackhidden. At elapsed14.385 it was turning with rainFontready and Chinese rain visible. No animation reset occurred.
- Geometry503: canvas hidden and fallback visible; SHOP opened the reading panel, Escape restored focus.
- Font503: canvas ready, forming at elapsed0.193, rainFontunavailable, fallback still hidden. Only the optional background rain was omitted.
- Entry modules503: head handler exposed the still and hid the empty canvas. Original native SHOP href `/#shop` successfully reached the retained pond tea-house route.

Independent review audited all54 font codepoints/outlines, preserved-source identity and both failure fixes. Existing36 tests and TypeScript pass; final Vite build and whitespace check pass. Temporary failure server stopped. No extra automated tests that merely mirror this small style/startup edit were added. Physical iPhone/Safari, true JavaScript-disabled browsing, native OS reduced motion and sustained performance/thermal tests remain unverified; prior results above are historical baseline evidence, not new measurements.

## Menu underline removal — November 28, 2026

User requested only removing the lines beneath the scene's SHOP and ABOUT labels. Two CSS declarations changed: make the existing bottom border transparent (preserves exact box dimensions), and remove its hover/focus color override. The existing keyboard focus outline, all typography, placement, effects, interactions and rendering code remain unchanged. This explicit refinement supersedes the earlier instruction to preserve the visible underline.

Production preview checked in Codex's in-app browser at1280×800 and390×640. Both links computed transparent bottom borders and text-decoration:none, including the activated/focused state. Bounds remained desktop124×56 at x168.40/987.59,y616 and phone112×52 at x53.20/224.80,y568. Desktop SHOP opened and Escape restored focus; phone ABOUT opened and the in-view44px Return to scene control returned correctly. Screenshots confirmed clean labels without lines. Phone document overflow remained0; viewport override was reset. TypeScript/Vite build and git diff --check passed. No new tests or unrelated source changes; physical-device testing was not performed.
