# Laser-cut effect references

December 8, 2026. Focused primary-source review prompted by the user's request for useful open repositories. No new dependency, package, remote script or stock effect was installed or executed.

## Relevant sources

- [Three.js clipping/stencil example](https://threejs.org/examples/webgl_clipping_stencil.html), [source](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_clipping_stencil.html): solid geometry clipping and stencil materials are appropriate for a future fully modeled stone mark. This project already bundles Three.js 0.186.1 (MIT). The current mark is image-based, so a local procedural alpha cut is a better fit than claiming to clip a solid recovered mesh.
- [three.quarks](https://github.com/Alchemist0823/three.quarks): primary README describes particle emitters, lifetimes, colors, batch rendering, and billboard/mesh/trail modes; MIT license is displayed in the repository. Useful if this study grows into multiple complex VFX systems. For the current single one-second cutting event, forty bounded Three.js points give the needed tiny sparks without importing a second particle framework. No performance equivalence or device benchmark is claimed.
- [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing), [SelectiveBloomEffect source](https://github.com/pmndrs/postprocessing/blob/main/src/effects/SelectiveBloomEffect.js): offers selected-object bloom, suitable for containing a machining glow. Repository displays Zlib licensing. For this small mark, a local analytic glow plane uses the existing capture and avoids adding a full-screen bloom pipeline. No code from this library was copied.

The web sources were inspected on this date; their default-branch links are moving references, not pinned imported dependencies. GitHub CLI read-only metadata calls were blocked by the restricted network; primary repository pages and documentation were successfully read through web browsing. Existing installed Three.js remains pinned by the lockfile.

## Implemented decision

Start with repaired, genuinely uncut-looking artwork. One shared monotonic clock controls laser position, the cut behind it, heat decay, and spark births. The lower half shifts only after the contact completes its pass. Contact alpha suppresses sparks when the beam crosses a glyph's negative space. Taps add existing scene energy without resetting the laser clock. Still mode shows the finished state with no cutting animation or particles.

This provides a real-time procedural visual cut on layered image artwork. It is not laser/thermal material simulation, recovered volumetric geometry, or newly modeled internal fracture surfaces. All new cutting/particle shader code is project-authored.

Shared guidance consulted: NODEINE's UX review playbook, design-resource index, pinned Elemental Sandbox assessment, and logo-reveal review. Their principles inform bounded effects, lifecycle, restrained choreography and actual mobile journey checks; their colors and UI do not become this study's defaults.
