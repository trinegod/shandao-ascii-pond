# Twin exhaust and foreground cloud review

Date: 2026-11-29. Scope: only the independent Night Drive Study. No koi/Buddha or lotus source was edited.

Final self-contained build: 907,163 bytes; SHA256 `8de43b8cd6f0d1e3b4be6a7baf8008837838131c51fb1a9b887a32a310754113`.

## Observable acceptance

- Either pipe starts one shared burst with both jets, both smoke origins and two warm road pools. No accompanying lightning or automatic fire.
- Slightly stronger synchronized acceleration, preserving the 2.6-second cooldown and smooth cruise return.
- A closer moving cloud bank partially overlaps the moon without obscuring its crater detail. Foreground strikes originate in this bank, retaining their requested endpoint and lunar exclusion.
- Existing steering, logo strike, screen fit, reduced motion and accessible input remain usable.

## Primary browser journey

Native in-app browser input at `http://127.0.0.1:5191/`, not a physical phone. Desktop 1280×800, portrait 390×844, narrow/short 320×400, landscape 844×390. Browser viewport overrides test CSS geometry; they do not reproduce iOS Safari hardware or touch delivery.

Initial candidate desktop: left pipe click produced burst1, activeJets2, speed1.887, 80 draws and manualStrikes0. Both flame plumes and two warm reflected pools were visible. Tab then Return reached the right pipe and produced burst2 with exhaustTrigger1. The final candidate changes only cloud-source fallback and the canvas accessible description relative to that desktop pass; independent review retested the final build.

Final candidate portrait: actual left-button click produced burst1, activeJets2, speed1.855 and manualStrikes0. Two amber plumes and bilateral warm reflection were visible. Both pipe buttons measured48×48, fully inside the viewport; logo88×51 at x151/y628. No overflow (scroll size390×844).

From that pipe focus, tapping scenery at (80,400) produced exactly one manual strike, endpoint UV(.205128,.526066), source(.025,.92), cloud density.867. The screenshot showed the bolt emerging beneath a lit cloud and the moon remaining readable. Tapping the moon at(195,101) redirected the endpoint to UV(.5,.937614), outside the padded moon; manual count2. This exercised the real pipe→scenery focus transition, not injected events.

At320×400, both48×48 pipe targets were inside the viewport, with the logo76×44 at x122/y330. Native logo activation incremented manual strikes from2 to3 and retained logo focus. At844×390, pipe targets and logo remained fully contained, without scrolling; logo76×44 at x384/y328. Typography/graphic alignment and the existing short-screen composition were inspected. The car naturally obscures much of the distant city in short landscape, as in the approved baseline.

Opened `?motion=still` from the live entry: disabled pipe controls, frames3, elapsed/cloudClock12, travel216, speed1, jets0, bursts0, strikes0. Tab+Return on the scene did not alter frames or strike counts. Browser Back returned to the normal entry with enabled pipe controls and the assembly phase. No current browser error/warning logs.

## Programmatic checks

`node --test drive-response.test.mjs twin-cloud.test.mjs`:8/8 pass. Checks include integrated travel continuity, cooldown, suspension reset, water wake lifetime, gesture rejection, both production jet groups from each trigger, smoke instance count, resource disposal, root selection at four aspect ratios/three times/three steering values/five horizontal positions, and production weather endpoints/segment clearance around the moon.

Build succeeded and `git diff --check` passed. The independent review found a rare cloud-search fallback to empty sky; the search now widens across the same visible bank when no valid local source exists. A focused regression includes the reported390×844,time5,right-edge case. Full independent numerical and native Chrome results are in QA-TWIN-CLOUD-INDEPENDENT.md.

## Limits

- No physical iPhone, Safari, touch-device or GPU/battery measurement. Native desktop input with narrow viewport overrides is the tested evidence.
- Fire is deliberately brief (under one second), smoke under two seconds; maximum extra drawing occurs only during a burst.
- A strike source is selected at birth and stays fixed during its brief envelope. Ambient and upper-sky strikes keep their existing source behavior.
- Hosted sign-in and final deployment evidence are recorded separately in QA-TWIN-CLOUD-HANDOFF.md after publication.
