# Shandao — Folded Path

A standalone, full-screen WebGL motion study: a camera travels through recursive chambers, black solid walls interrupt amber and gold edge light, and a muted champagne 山道 mark unfolds into the center. This is an independent portfolio experiment in the Shandao collection, not a replacement for the koi landing page, Buddha or other studies.

The user-selected recording informed the repeating cubic architecture and forward camera. The supplied Meshuggah album screenshot informed the warm palette only. Neither the recording nor album artwork is embedded or redistributed by this study. This is an original procedural reconstruction, not recovered source code or a frame-identical copy. The browser recalculates perspective for its full viewport, including tall phones; there is no fixed video rectangle, scrolling page, audio or external runtime service.

Tap anywhere to spark local lightning. Keyboard users can focus the full-screen canvas and press Enter or Space for a centered strike. The scene continues moving during interaction; there is no pause control. The mark assembles once, then remains visible while the environment repeats every16.5 seconds (about9% faster than the previous18-second cycle). System reduced motion, or `?motion=still`, shows a complete still. Browser Back is the exit; this study has no commerce navigation.

## Implementation

Three.js renders an instanced third-order Menger chamber lattice. Internal voxel faces and shared coplanar edges are removed so contiguous blocks read as larger architectural forms. A custom derivative-based shader draws crisp edges with a restrained halo; a second full-screen pass adds soft radiance. The logo is outlined SVG: original Latin lettering and OFL Noto Sans SC 山道 contours, arranged as two folded planes. It does not require a runtime font or display a cropped mood board.

One clock drives camera drift, the repeating color field and one-time mark assembly. The loop wraps by exactly one repeated9-unit chamber. Distance attenuation reaches zero before the finite world's end. A30fps paint cap,1.6DPR cap and1.4million-pixel drawing-buffer budget bound work. The lattice has a2.16million-triangle upper bound; whole-chamber frustum culling reduces actual submissions (about1.7million in inspected views), in one instanced draw plus one compositing draw. That is a budget disclosure, not a claim of physical-phone performance; sustained device heat/battery testing remains necessary.

## Run and review

Node20+: `npm ci`, `npm test`, `npm run build`. Serve `dist/` with a local static server. The generated `index.html` is self-contained. The source retains exact package versions and lockfile; Three.js MIT and Noto SIL OFL license notices are included in the output. No third-party effect implementation was copied.

See [DESIGN.md](DESIGN.md), [research notes](docs/MOTION-RESEARCH.md) and the QA reports for design decisions, tested journeys and limits.

## Muted champagne and autonomous electricity

Muted champagne #C9BEA8 is the default: quieter and less golden against the brighter environment. The surrounding shadow and drop-shadow filters are removed. Thin, crisp contours follow the letter shapes themselves to preserve legibility without covering the hallway or nearby lightning. The Chinese fold finishes at4.7seconds. SHANDAO sits12SVG units higher, waits until5.7seconds, then fades in over2.1seconds. Its size is unchanged. Orange/gold edge light, saturation and radiance are slightly stronger while solid black occlusion stays intact.

Fourteen recurring arc windows visit all four corridor sides at varied depths, including the foreground. Four introductory strikes accompany the unfolding. Depth-tested branching ribbons illuminate nearby architecture. Their shared envelopes also drive an oriented reflection on both parts of the mark, and a traveling electrical filament masked to the live Chinese outlines. A minimum gradient span keeps centered strikes readable. Automatic arcs now develop and fade within0.95seconds, with slightly brighter/thicker cores and nearer varied-depth placements.

A fixed two-slot tap pool adds immediate, location-aware responses without accumulating meshes. Rays meet the inner corridor walls or a nearby plane; branch geometry updates only on a tap. A160ms retrigger limit bounds input, and active tap geometry follows the periodic camera seam. Four strongest light sources are used at once. Long holds, drags, secondary buttons, cancelled gestures and multi-pointer gestures do not trigger a strike. Native browser zoom remains available. Hidden pages suspend work; OS reduced motion and the still query remain honored. On-screen pause controls and pause behavior were explicitly removed at the owner's request.

[The color reference page](color-study.html) retains white/silver/champagne still comparisons and now labels champagne as selected; no color switch is added to the main scene. Current evidence is in [primary QA](QA-STATIC-PRIMARY.md) and [independent QA](QA-STATIC-INDEPENDENT.md). Earlier reports describe earlier releases.

The logo has its own autonomous electrical sweep, first appearing8.4seconds after entry and then every5seconds. Each1.25-second pulse sends segmented, branching highlights across Chinese and Latin outlines without requiring a tap or an environmental strike. The sweep uses a smooth envelope, fixed SVG paths and the existing scene clock. It does not shake, replace or hide the lettering; reduced-motion views suppress it. The revised environment slightly increases edge light3.25→3.4, saturation1.29→1.34 and bloom.29→.31. Travel speed, sway, logo size, delayed entrance and tap behavior are unchanged.
