# Twin exhaust and foreground cloud — independent QA

November 29, 2026. Baseline `75be10db2786ce0e59e6165b2da1ab0fda7b9cb5`. Final `twin-cloud-v11` artifact: **907,163 bytes**, SHA256 **`8de43b8cd6f0d1e3b4be6a7baf8008837838131c51fb1a9b887a32a310754113`**. Independently verified locally after the final build.

**No confirmed blocker remains.** One concrete cloud-origin finding was reported, fixed by the primary implementer and retested. No application files or other projects were edited by this reviewer.

## Resolved finding

The first candidate's bounded local search returned no cloud source in 24 of 1,260 sampled foreground cases. For example, 390×844 at time5, steering0, target `(0.975,0.46)` fell back to the former arbitrary sky root even though a dense moon-safe cloud existed farther left. Final code discards insufficient-density candidates before ranking and performs a bounded 21×4 wider sweep only when the local search is empty. The same independent matrix now returns **0 missing roots / 1,260 cases**, with minimum selected density **0.182367**. This is evidence for the tested domain, not a proof over all times and aspect ratios. Sky taps at normalized y≥0.72 intentionally retain the existing sky-strike path.

## Actual Chrome journey

Used a separate native Chrome tab through CUA at `http://127.0.0.1:5191/`. Actions were native pointer clicks, key presses, a held press and a drag; DOM reads only measured rendered bounds and published scene diagnostics. Viewports are emulated layouts, not physical devices. Targets were measured inside the viewport before use. Tabs were closed and viewport overrides reset afterward.

The complete four-layout matrix used the first v11 candidate (`ec499c3a…`, 907,066 bytes). The final root-search/canvas-description delta was separately checked in the final artifact; jet, layout and input code did not change between those builds.

| Viewport | Observed result |
| --- | --- |
| 1280×800 | Both exhaust targets were 48×48 and contained. Native left click produced burst1, trigger0, **2 active jets**, speed1.772 and manual lightning0. Right-pipe Tab→Space produced burst2/trigger1/2 jets/speed1.780. Immediate Return retained burst2 and reported cooldown. Screenshot showed two separate warm plumes and road reflections. |
| 390×844 | Right click produced burst3, 2 jets, speed1.835 and no manual strike. Both warm effects were visible below the two pipe openings. A 700ms hold after returning to cruise retained the counters; a 58px pipe drag also retained them while steering reached0.498. The first following scene tap `(80,400)` worked, selecting cloud root `(0.205128,0.8)`, density1, and preserving the requested impact. |
| 320×400 | Right reached steering0.900; car bounds x0.33333…0.94357. Both 48px targets remained contained, with bottoms below318px. Logo remained 76×44 at x122…198/y330…374. Escape recentered; native Tab traversal to the logo and Return produced one logo reaction/manual strike without an exhaust burst. |
| 844×390 | Pipe target bottoms were below301px, above the logo at y328…372. Car/mark remained contained and the moon readable. Lower city occlusion remains as in the prior framing. |

All four views had no horizontal overflow. The foreground bank adds broad coherent shading across the sky; it did not visually cover the car. Lunar shape and crater detail remained readable in the inspected views. On phones, flame structure still occupies few glyphs: the twin warm response is clearer than microscopic blue-core or smoke detail.

Fresh `?motion=still`: frames3, time12, cloud clock12, speed1, jets0, bursts0 and manual strikes0. Both exhaust controls exposed disabled state. Native Return and Space retained those values and reported `still`. Back restored enabled controls. Landscape car bounds exactly matched the earlier still baseline.

### Final candidate checks

At 390×844, native edge tap `(380,456)` selected root `(0.844513,0.86)` at density0.950 while retaining impact `(0.974359,0.459716)`. The screenshot showed the bolt emerging beneath the cloud's illuminated region. This occurred at natural time14.579; the exact former time5 miss was retested at module level rather than by freezing browser state.

Moon-center tap `(195,101)` retained the protected rim impact `(0.5,0.937614)`. A final left-pipe click produced **2 jets, burst1, speed1.808 and 80 total draws**, with manual lightning unchanged at2. Final console error/warning log was empty and phone overflow was false.

## Source and numerical checks

- `node --test drive-response.test.mjs twin-cloud.test.mjs`: **8/8 passed** independently on the final source. Syntax checks and `git diff --check` passed.
- Independent actual-module checks verified both trigger values activate both jet groups; smoke uses one bounded 12-instance mesh. Effects settle by age3. Four owned geometry/material resources emitted disposal events and the effect group was removed.
- Measured boost peak was **1.89793×**. Integrated travel over3 seconds at30/60/120Hz was `71.689156`, `71.695919`, `71.697575`; spread **0.00842 world units**. Position continuity, shared2.6s cooldown and suspended-time handling remain covered by tests. Trigger side is retained as input metadata, not used to suppress either jet.
- Both road-light lobes share the flame envelope and are centered relative to the car; the same effect meshes participate in its reflection. Flames still pass through the glyph renderer. No image, video or nonglyph flame overlay was added.
- CPU and shader cloud density formulas use the same analytic terms, aspect, steering and time conventions. Cloud root selection runs only at a strike, with bounded candidates and existing 64-segment bolt storage. The additional bank uses existing render resources and real scene depth; its lunar opacity is attenuated. Cloud-source glow and head veiling use the chosen root. The moon exclusion remains applied to bolt geometry and lighting.
- Across the final 1,260-case matrix, **30,469 emitted bolt segments** had minimum lunar-rim clearance **10.145px**; no crossing was found. Four aspect ratios, five times, three steering values, seven horizontal targets and three foreground heights were sampled.
- No new animation loop, timer, texture allocation per burst or unbounded particle collection was found. Existing visibility/reduced-motion reset and page disposal paths remain in place.

## Limits

Rolling frame samples observed during concurrent review were roughly **34.0–39.3ms** (final phone35.4ms), not isolated performance benchmarks. Active twin bursts report80 draws versus the prior single-side76; idle geometry remains unchanged. No steady60fps or physical-phone performance claim is supported.

Physical Safari/iPhone, hardware touch/multitouch, native OS reduced-motion toggling, screen-reader speech, forced GPU loss on this revision, long-session thermals and authenticated hosted rendering were not independently tested. The still query exercises the shared reduced-motion branch. Smoke and detailed flame-core features remain limited by the phone glyph resolution. Primary IAB evidence is recorded separately in the primary QA report.
