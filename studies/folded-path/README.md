# Shandao — Folded Path

A standalone, full-screen WebGL motion study: a camera travels through recursive chambers, black solid walls interrupt amber and gold edge light, and a white 山道 mark unfolds into the center. This is an independent portfolio experiment in the Shandao collection, not a replacement for the koi landing page, Buddha or other studies.

The user-selected recording informed the repeating cubic architecture and forward camera. The supplied Meshuggah album screenshot informed the warm palette only. Neither the recording nor album artwork is embedded or redistributed by this study. This is an original procedural reconstruction, not recovered source code or a frame-identical copy. The browser recalculates perspective for its full viewport, including tall phones; there is no fixed video rectangle, scrolling page, audio or external runtime service.

Tap the scene or focus it and press Enter/Space to pause/resume. The mark assembles once, then remains visible while the environment repeats every18 seconds. System reduced motion, or `?motion=still`, shows a complete still. Browser Back is the exit; this study has no commerce navigation.

## Implementation

Three.js renders an instanced third-order Menger chamber lattice. Internal voxel faces and shared coplanar edges are removed so contiguous blocks read as larger architectural forms. A custom derivative-based shader draws crisp edges with a restrained halo; a second full-screen pass adds soft radiance. The logo is outlined SVG: original Latin lettering and OFL Noto Sans SC 山道 contours, arranged as two folded planes. It does not require a runtime font or display a cropped mood board.

One clock drives camera drift, the repeating color field and one-time mark assembly. The loop wraps by exactly one repeated9-unit chamber. Distance attenuation reaches zero before the finite world's end. A30fps paint cap,1.6DPR cap and1.4million-pixel drawing-buffer budget bound work. The lattice has a2.16million-triangle upper bound; whole-chamber frustum culling reduces actual submissions (about1.7million in inspected views), in one instanced draw plus one compositing draw. That is a budget disclosure, not a claim of physical-phone performance; sustained device heat/battery testing remains necessary.

## Run and review

Node20+: `npm ci`, `npm test`, `npm run build`. Serve `preview/` with a local static server. The generated `index.html` is self-contained. The source retains exact package versions and lockfile; Three.js MIT and Noto SIL OFL license notices are included in the output. No third-party effect implementation was copied.

See [DESIGN.md](DESIGN.md), [research notes](docs/MOTION-RESEARCH.md) and the QA reports for design decisions, tested journeys and limits.

## Current refinement and color comparison

The warm scene is more vibrant, with sporadic branching electrical arcs attached to corridor edges and local light spilling onto nearby blocks. Four introductory strikes accompany the slower unfolding mark. The Chinese characters are slightly smaller and SHANDAO sits closer beneath them at the same Latin size. The existing camera sway remains.

[Compare three logo colors](color-study.html) using identical still scenes: white, warm silver and muted champagne. The main scene keeps white while the color choice is pending. Each option has a full-screen still link; this is a separate comparison page and does not add controls to the main experience. Reduced-motion views omit arcs and expose an honestly labeled still image.

See [latest primary QA](QA-VOLTAGE-PRIMARY.md) and [independent QA](QA-VOLTAGE-INDEPENDENT.md). The new effects share the existing scene clock and all owned arc buffers/materials are disposed on exit.
