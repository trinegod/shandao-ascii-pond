Build a working local SHANDAO visual playground from the attached Spiritual_UI_Codex_Kit. Read START_HERE.md, AGENTS.md, PROJECT_MEMORY.md, ART_FIDELITY.md, BUILD_BRIEF.md and IMPLEMENTATION_NOTES.md. Preserve existing repository files and instructions. Use the existing stack if suitable, or React, TypeScript and Vite for a new project. Implement the prototype, not just a plan.

PRIORITY 1 — BLACK-JEWEL HEAD + MAGNIFYING GLASS
Open directly to the three-faced gray stone head with the small round black forehead jewel: assets/shandao-three-faced-concept.png. Center it on a pure black screen. Preserve all three faces, the jewel, stone cracks, hair, expression and SHANDAO lettering. Add a clear fluid-glass lens that follows the mouse and drags on touch. It must genuinely magnify and refract the same facial detail beneath it, with a subtle visible glass rim. Make this first demo work before expanding the effects.

PRIORITY 2 — THIRD-EYE HEAD + OPTIONAL ASCII + OPTIONAL LENS
Use assets/shandao-third-eye-concept.png for a separate demo. Keep its diamond-framed third eye and original identity. Provide independent controls for ASCII overlay and magnifying glass so I can try:
- Sculpted-look head alone.
- Sculpted-look head with magnifying glass.
- ASCII overlaid on the same head, with adjustable mix and character density.
- ASCII overlay plus magnifying glass together.
At zero ASCII mix, show the original concept PNG; at full mix, show the ASCII interpretation. Intermediate values blend the aligned representations. The lens should magnify the final visible composite, including its ASCII characters. Keep the background black.

ART DIRECTION AND ASSETS
Keep the spiritual, holistic mood, generous black space and restrained motion. Match the supplied originals as closely as possible. Do not redesign the faces. Keep SHANDAO beneath the subject's own left eye, which is viewer right in a frontal view. All three originals and all three transparent concept PNGs are included; keep the jade Buddha available as an additional source, but do not make it the opening demo.

These are 3D-looking PNGs, not rotatable 3D models. Use them immediately to preserve the artwork, with a clean adapter for a future faithful GLB/glTF. Do not fabricate unseen geometry or block the working effect while waiting for a model.

RENDERING AND FINISH
Use one aligned source texture/render-target pipeline so the lens samples the same content shown beneath it. Do not substitute CSS blur for refraction. Keep controls small and collapsible. Test touch, resize alignment, reduced motion, pause, missing assets and no-WebGL fallback. Preserve adopted component licenses. After the two primary demos work, add the glass-over-text study and, if practical, an optional mode that reveals the smooth head inside the lens while ASCII remains outside. Leave extra effects off by default.

Run relevant build/type checks and actual browser checks. Fix failures, provide local preview instructions, and update PROJECT_MEMORY.md with implementation, verification and limitations. Keep these files as project context for future Codex sessions. No deployment or authentication is required.
