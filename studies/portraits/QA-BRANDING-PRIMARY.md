# Portrait branding and fire response — primary QA

December 4, 2026. Runtime `portraits-brand-v2`. This supplements the retained v1 evidence; it does not replace earlier scope/limitations.

## Completion criteria and implementation

- Fire chest mark interprets board 20: thin italic outlines, opposite upper/lower horizontal entry, one O-end gleam, then stable lettering while the aura loops.
- Woman lower-right mark combines 14/18: aligned Latin and correct 山道 contours in one perspective plane. Following the user's palette steering, all faces/shading are green, not red.
- Fire tap/Enter visibly strengthens the existing masked aura without pausing or exposing the protected head/chest. The response rises smoothly, lasts 2.6 seconds and cannot stack within its 2.8-second cooldown. Space retains inspection pause.
- No added visible control, page scrolling, portrait cropping or changes to other studies.

## Final artifacts

- `dist/index.html`: 838,135 bytes; SHA-256 `d3b589e1c7c1bc5ea224544374a20d3dc929a81f963355196a89fe536ee9c9b9`.
- `dist/dissolve.html`: 838,115 bytes; SHA-256 `70cee84b99b8f0d80310e63720dff3d473f63b2b27aea05895a91d0c0e820296`.
- Nine Node checks passed, including new tests for bounded/non-stacking bursts, cooldown, settling/reset/still handling, opposite intro timing, single gleam and fully assembled still marks. Existing masks, containment, cycle, shader failure cleanup and gesture rejection checks pass. Build and scene syntax check passed.
- Latin paths were newly drawn; Chinese paths derive from the existing OFL Noto font. These are vector interpretations, not an exact recovery of the board's source font. The photographs remain offscreen sampling inputs; the subjects are still rendered from glyphs.

## Actual browser journey

Primary used the ChatGPT in-app browser at `http://127.0.0.1:5198/` and `/dissolve.html`. Independent review used native Chrome and is documented separately. This is viewport emulation, not a physical iPhone.

Primary inspected 390×844, 320×400 and 1440×900; independent review additionally covered 844×390 on both pages. Scenes and marks stay inside the viewport, with no document overflow. Phone and short-screen targets were reached through native coordinate clicks and keyboard focus rather than locator auto-scroll.

Fire native Tab→Space captured the beginning at time0.184: both mark halves hidden and translated −92/+92. Pausing later at0.867 showed top transform−49.77/opacity0.459 and bottom+75.82/opacity0.176, establishing the opposite motion. The mark later reached zero translations, complete assembly and no gleam. Independent review observed the actual gleam near2.110 and its disappearance. At390×844 the logo was x54.602–335.398,y597.496–659.895 (280.797px wide); at320×400 it was x89.441–230.559,y288.195–319.555 (141.117px wide). Thin outlines and the O counter remain discernible.

Native fire tap increased bursts0→1 and heat0→0.931 while frames advanced270→279. A second burst later reached heat0.974; another immediate tap retained bursts2, proving the cooldown in the browser. Space paused at time18.151/frames498; a later read retained those values. Enter resumed with frames505/time18.368. Still mode rendered a completed mark at time0/frames2, heat0, bursts0 and ignored a tap.

Independent review found the initial146px woman logo touching the wrist. Final phone width128px moves its box to x244–372,y733.117–822. Primary and independent screenshots show a clear separation from the hand. Computed fills are rgb(188,217,200) front, rgb(98,155,121) top and rgb(35,76,56) sides. The mark retains the intended lower-right placement and readable 山道 structure. At320×400 the short-screen100px mark remains clear of the contained portrait.

On the final green woman page, Tab→Enter paused at time12.218/frames324, with focus on the canvas. The still query showed time0/frames2, complete mark and zero heat. Browser Back in the in-app browser performed a fresh entry and restarted the intro correctly; native Chrome restored the paused bfcache entry, as recorded by the independent reviewer. Neither path produced a completed-then-reset flash or an unresponsive page. Fresh primary warning/error logs were empty.

## Limits

Physical iPhone/Safari, physical multitouch/pinch, OS-level reduced-motion switching, screen-reader speech, long-session thermals and measured GPU frame-time budgets remain untested. The still query tests the same application branch without claiming an OS-setting test. Fire warmth remains restrained around the dark source silhouette; this is a bounded glyph aura, not a reconstructed 3D flame simulation. Fine glyphs and logos necessarily become small in short landscape. No usability claim is based solely on test totals or DOM presence.
