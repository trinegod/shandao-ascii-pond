# Motion and interface research — December4,2026

The selected local reference was decoded into a contact sheet before authoring. Its recognizable qualities are forward travel, nested orthogonal chambers, large black occluding blocks, fine luminous edges and side passages. Source reference SHA-256:35dc220b171b40fd02adf8909ec714749fb6550be833ea3ccf7a119242942f35. The video stays in the surrounding private workspace reference archive; the implementation is procedural.

Primary-source findings applied:

- [Mathias Adolfsson portfolio, November2026](https://tympanus.net/codrops/2026/11/05/mathias-adolfsson-portfolio/): coordinate the 3D world and semantic HTML through a shared frame clock; maintain coherence across input devices. Applied one scene clock and a separate accessible SVG/HTML brand, without importing its scroll interactions or stack.
- [Trionn engineering case study, July2026](https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/): explicitly own rendering/state/resources. Applied direct renderer ownership, centralized cleanup and synchronized motion; no audio/scroll/animation-framework dependencies.
- [Three.js responsive rendering](https://threejs.org/manual/pages/responsive.html): distinguish CSS viewport size from drawing-buffer resolution. Applied camera aspect updates, device-pixel and total-pixel caps rather than uncapped phone DPR.
- [Three.js InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html): repeated geometry can share material/buffers. Applied one chamber prototype with72 instances and explicit instance disposal.
- [Three.js postprocessing](https://threejs.org/manual/pages/post-processing.html): render to a texture and compose the output. Applied one bounded radiance pass rather than a long effects chain.
- [W3C animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html): respect motion preference and provide control. Applied reduced-motion stills and a full-frame keyboard/touch pause target. This is not a WCAG certification.

Search used Agent Reach/Exa; primary articles/docs were read. The design-resource index and its pinned motion/mobile audit were consulted. No unreviewed repository scripts or third-party effects were executed. Three.js is the existing project's pinned version0.186.1 from the normal package registry; its license is retained.
