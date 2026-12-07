# Beyond Flat UI: GitHub Research and Build Directions

Research checked December 6, 2026. Prepared for trinegod.

## Recommendation

Start with three references: Canvas UI for material behavior, pmndrs uikit for interfaces rendered in a 3D scene, and Atelier UI for coordinating WebGL with an ordinary application. Use React Bits and Paper Shaders for faster visual exploration. Underglass and Figma Expressive Components are the emerging research tracks.

The creative opportunity is to make materials and space communicate application state. A workspace object can open into an editor; moving an item into a collection can change its membership; a successful sign-in can transform the entry surface into the workspace.

The concepts below are proposals, not existing products or claims of unprecedented invention.

## Scope and confidence

18 repositories were checked through public GitHub metadata, supplemented by READMEs, official documentation and selected source files. The shortlist is curated, not an exhaustive census of GitHub. All 18 were unarchived when checked. Last-push dates indicate repository activity, not maintenance quality or a release date.

This was a source and documentation review. No package was installed, no demo was comprehensively interaction-tested, and no performance or accessibility certification is implied. Some JavaScript demo pages could not be read by the web extractor; their links were obtained from the maintainers' repositories. Browser behavior must be verified on the intended devices.

## Repository inventory

Dates below are GitHub UTC dates.

| Repository | Main role | Created | Last push observed | License reported or inspected |
| --- | --- | --- | --- | --- |
| [Polyfork](https://github.com/lucas-martinic/polyfork-catalog) | 3D asset source | 2026-11-02 | 2026-12-06 | Model/index-specific terms |
| [Canvas UI](https://github.com/DavidHDev/canvas-ui) | Materials and interactive effects | 2026-07-16 | 2026-12-02 | MIT + Commons Clause |
| [Underglass](https://github.com/RaananW/underglass) | Native controls presented through WebGPU | 2026-10-10 | 2026-12-03 | Apache-2.0 |
| [Figma Expressive Components](https://github.com/figma/expressive-components) | Custom shader fills and DOM effects | 2026-10-06 | 2026-11-30 | MIT |
| [pmndrs uikit](https://github.com/pmndrs/uikit) | 3D UI components | 2024-02-15 | 2026-11-27 | MIT-form license text |
| [React Bits](https://github.com/DavidHDev/react-bits) | Ready-made visual components | 2024-08-06 | 2026-12-06 | MIT + Commons Clause |
| [Paper Shaders](https://github.com/paper-design/shaders) | Procedural materials | 2024-10-09 | 2026-12-02 | Apache-2.0 |
| [Shaders](https://github.com/shader-effects-inc/shaders) | Composable WebGPU effects | 2026-09-29 | 2026-12-04 | MIT engine/components |
| [Uno UI](https://github.com/uno-build/ui) | UI inside a WebGPU scene | 2026-04-10 | 2026-11-26 | Apache-2.0 |
| [Kine UI](https://github.com/Open-Dev-Society/kine-ui) | Webcam hand gestures | 2026-02-21 | 2026-02-24 | AGPL-3.0 |
| [Axiom UI](https://github.com/Jayden-Collins/axiom-ui-showcase) | Tactile 3D showcase | 2026-05-15 | 2026-05-15 | MIT |
| [Atelier UI](https://github.com/whatisjery/atelier-ui) | Coordinated WebGL and DOM motion | 2026-05-07 | 2026-10-20 | MIT public code; some paid components |
| [Motion Primitives](https://github.com/ibelick/motion-primitives) | Morphing app components | 2024-07-03 | 2026-09-28 | MIT |
| [React Flow / xyflow](https://github.com/xyflow/xyflow) | Node and relationship workspace | 2019-07-15 | 2026-12-03 | MIT |
| [Drei](https://github.com/pmndrs/drei) | Three.js helper components | 2020-04-26 | 2026-12-06 | MIT |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | React renderer for Three.js | 2019-02-25 | 2026-12-06 | MIT |
| [React Three Rapier](https://github.com/pmndrs/react-three-rapier) | 3D physics | 2022-04-30 | 2026-10-12 | MIT wrapper |
| [Draggable RigidBody](https://github.com/niccolofanton/DraggableRigidBody) | Reusable physical drag example | 2024-09-18 | 2026-09-26 | MIT |

Source for each metadata row: the linked repository and its GitHub repository API record. License descriptions use README declarations where available. The uikit LICENSE was read directly because automated metadata returned NOASSERTION.

## What to try first

1. [Canvas UI Cloth](https://canvasui.dev/docs/components/cloth): a live HTML surface rendered as fabric that can be grabbed and folded.
2. [Canvas UI Peel](https://canvasui.dev/docs/components/peel): an edge reveals a second layer.
3. [Canvas UI ASCII Object](https://canvasui.dev/docs/components/ascii-object): render GLB, SVG or image inputs as shape-matched glyphs.
4. [pmndrs auth example](https://pmndrs.github.io/uikit/examples/auth/): inspect an actual email/password frontend rendered through uikit.
5. [React Bits Fluid Glass](https://reactbits.dev/components/fluid-glass): a refractive 3D object that follows the pointer.
6. [Physical dragging demo](https://drag.niccolofanton.dev): explore mass, constrained motion and spring response.
7. [Underglass showcase](https://underglass.dev/): investigate original DOM controls presented through WebGPU.
8. [Atelier UI](https://atelier-ui.com/docs): explore a coordinated set of transitions and WebGL effects.

## Individual repository notes

### 1. Polyfork

Use GLB objects as selectable tools, workspace tokens or scene props.

**Fit and limits:** This repository indexes assets; model files are hosted on polyfork.dev. Mesh and source-code terms differ.

[Repository](https://github.com/lucas-martinic/polyfork-catalog) · [Demo or documentation](https://polyfork.dev/assets)

### 2. Canvas UI

Cloth, peel, liquid and particle effects; ASCII, ink, glass and chrome object rendering.

**Fit and limits:** Live HTML effects require HTML-in-Canvas for their full appearance. Universal WebGL effects avoid that requirement. The repository and site component counts differ, so no fixed total is relied on.

[Repository](https://github.com/DavidHDev/canvas-ui) · [Demo or documentation](https://canvasui.dev/playground)

### 3. Underglass

Keep original React/Vue inputs while GPU layers add motion and visual effects.

**Fit and limits:** Experimental: the maintainer explicitly does not claim production qualification. Screen readers, IME and broad framework integration remain unqualified.

[Repository](https://github.com/RaananW/underglass) · [Demo or documentation](https://underglass.dev/)

### 4. Figma Expressive Components

Run exported or custom shader modules on fills or content; combine effects in an ordered chain.

**Fit and limits:** WebGPU required; DOM effects additionally require HTML-in-Canvas. README describes building and packing locally before a registry release.

[Repository](https://github.com/figma/expressive-components) · [Demo or documentation](https://github.com/figma/expressive-components/tree/main/examples)

### 5. pmndrs uikit

Render text, inputs, buttons and responsive layouts inside a Three.js scene.

**Fit and limits:** The auth example is a frontend demonstration. Its email and GitHub buttons have no authentication handlers in the inspected source.

[Repository](https://github.com/pmndrs/uikit) · [Demo or documentation](https://pmndrs.github.io/uikit/examples/auth/)

### 6. React Bits

Use individual effects, cards and navigation pieces; Fluid Glass is a strong first demo.

**Fit and limits:** Component dependencies and GPU cost differ. The free repository and Pro offering are separate.

[Repository](https://github.com/DavidHDev/react-bits) · [Demo or documentation](https://reactbits.dev/components/fluid-glass)

### 7. Paper Shaders

Metal, glass, grain, water and other adjustable canvas materials for brand surfaces.

**Fit and limits:** Visual rendering layer, not application controls or authentication. README advises pinning dependencies during 0.0.x changes.

[Repository](https://github.com/paper-design/shaders) · [Demo or documentation](https://shaders.paper.design/)

### 8. Shaders

Layer and mask metal, glass, light, cursor and transition effects. Framework bindings include React, Vue, Svelte and Solid.

**Fit and limits:** Requires WebGPU; unsupported browsers get a transparent canvas. Desktop app and Pro library have separate terms.

[Repository](https://github.com/shader-effects-inc/shaders) · [Demo or documentation](https://shaders.com/docs/components)

### 9. Uno UI

Put UI in world space across supported rendering engines; React, Vue and Solid adapters.

**Fit and limits:** UI is rendered without the DOM. Treat it as a specialist scene interface, with browser forms assessed separately.

[Repository](https://github.com/uno-build/ui) · [Demo or documentation](https://uno.build/examples/engines/three-worldspace.html)

### 10. Kine UI

Air cursor, pinch-to-click, swipe, scroll and zoom driven by MediaPipe.

**Fit and limits:** Camera, lighting and hardware affect tracking. AGPL is materially different from MIT/Apache; evaluate before including in a closed-source product. Last push observed was February 2026.

[Repository](https://github.com/Open-Dev-Society/kine-ui) · [Demo or documentation](https://kine-ui.vercel.app/)

### 11. Axiom UI

Study how React Three Fiber and React Spring can make controls feel physical.

**Fit and limits:** Author presents it as a technical showcase and discusses mobile load cost. Last push observed was May 2026.

[Repository](https://github.com/Jayden-Collins/axiom-ui-showcase) · [Demo or documentation](https://axiom-ui-pink.vercel.app/)

### 12. Atelier UI

Combine distortion, cursors, scrolling and transitions through a shared canvas.

**Fit and limits:** Targets React 19 and Tailwind 4. Page transitions require Next.js 15.3+. Some components require a license key.

[Repository](https://github.com/whatisjery/atelier-ui) · [Demo or documentation](https://atelier-ui.com/docs)

### 13. Motion Primitives

Morph a card into its detail dialog or expand a compact control while preserving visual continuity.

**Fit and limits:** README calls the project beta. This is primarily DOM motion rather than 3D.

[Repository](https://github.com/ibelick/motion-primitives) · [Demo or documentation](https://motion-primitives.com/docs/morphing-dialog)

### 14. React Flow / xyflow

Build draggable, connected content and workflow interfaces with custom nodes.

**Fit and limits:** Primarily 2D. Its value is spatial organization and visible relationships; depth styling would be custom.

[Repository](https://github.com/xyflow/xyflow) · [Demo or documentation](https://reactflow.dev/)

### 15. Drei

Attach real HTML to scene objects using Html; use scene helpers for a hybrid app.

**Fit and limits:** Html transform mode can appear blurry on some devices. It is an overlay/projection approach, distinct from HTML-in-Canvas.

[Repository](https://github.com/pmndrs/drei) · [Demo or documentation](https://drei.docs.pmnd.rs/misc/html)

### 16. React Three Fiber

Build the scene, camera and object interaction layer supporting a spatial interface.

**Fit and limits:** Foundation rather than a ready-made app UI. Rendering budget and asset loading need implementation work.

[Repository](https://github.com/pmndrs/react-three-fiber) · [Demo or documentation](https://docs.pmnd.rs/react-three-fiber)

### 17. React Three Rapier

Add rigid bodies, collisions, springs and sensors to meaningful object interactions.

**Fit and limits:** React/Fiber/Rapier major versions must align; README maps React 19 to Fiber 9 and Rapier wrapper 2.

[Repository](https://github.com/pmndrs/react-three-rapier) · [Demo or documentation](https://react-three-rapier.pmnd.rs)

### 18. Draggable RigidBody

Drag, fling and constrain objects with configurable spring joints.

**Fit and limits:** Work-in-progress example, not an npm package. Copy its two source files and supply the listed dependencies.

[Repository](https://github.com/niccolofanton/DraggableRigidBody) · [Demo or documentation](https://drag.niccolofanton.dev)


## The newest technical shift

[Chrome's official HTML-in-Canvas announcement](https://developer.chrome.com/blog/html-in-canvas) describes the bridge between native HTML behavior and canvas rendering. This enables GPU effects on real interface content. It is different from painting text onto a texture and inventing all interaction yourself.

The current Canvas UI and Figma READMEs specify Chrome 157 for full DOM effects. Canvas UI documents fallback presentation elsewhere and an Android fallback. Underglass likewise begins with working DOM and enables GPU presentation only after a capability check. A fallback preserves function but may look substantially different.

Use feature detection rather than treating WebGPU support as proof of HTML-in-Canvas support. They are separate requirements. For a broad mobile audience, prioritize ordinary HTML controls with WebGL visual layers and treat newer DOM-capture effects as enhancements.

## Six design directions

### 1. Artifact Workspace — strongest first concept

A creative workspace contains a small set of meaningful objects: a project token, a collection, a reference deck and a tool. Selecting a token brings its project into focus. Dragging a reference onto a collection adds it there. A card expands into an editor in the same position. Layout can be saved.

**Suggested ingredients:** React Three Fiber, Drei Html, Motion Primitives, and Rapier only where collision or weight adds meaning. Use custom geometry for a distinctive identity; Polyfork can supply prototype props.

**First useful slice:** one workspace, three objects, one detail editor, a visible conventional navigation alternative, and a persisted selection/layout.

### 2. Liquid Identity — smallest polished experiment

An account entry panel sits in a restrained glass or dark metallic environment. Selecting account type changes the surface and reveals the appropriate fields. On confirmed authentication, the same panel expands into the home view, so the user sees continuity between entry and destination.

**Suggested ingredients:** native HTML forms, Paper Shaders or selected React Bits effects, and a layout animation. Canvas UI or Expressive Components can add progressive enhancement later.

**First useful slice:** account-type choice, ordinary email/password or passkey flow, a real loading state, a readable error state, and a success transition driven by the actual auth result.

### 3. Living Archive — especially relevant to 108 Yōkai

A shallow field of talismans or artifacts acts as a catalog. Selecting one expands its artwork and record; nearby objects represent related stories or places. A deliberate ink, paper or ASCII material gives it a coherent visual identity. Search remains immediately available.

**Suggested ingredients:** R3F and Drei for objects, Canvas UI Ink/ASCII Object for material experiments, or React Flow when visible relationships matter more than 3D.

**First useful slice:** five records, one relation type, a search result that focuses the matching object, and a readable record panel.

### 4. Spatial Moodboard

Images, notes, audio references and palettes occupy a persistent workspace. Pulling an item forward opens it; grouping items creates a collection; zooming out shows collections while zooming in reveals details.

**Suggested ingredients:** React Flow custom nodes and Motion Primitives for the first version. Add 3D presentation only where it improves inspection or grouping.

**First useful slice:** add, move, group, inspect and save ten items. The important behavior is organization, with graphics supporting it.

### 5. Material Reveal

A content preview behaves like paper, cloth or a sticker. Peeling reveals the working document, dragging a tab opens a tool drawer, and folds indicate saved sections.

**Suggested ingredients:** Canvas UI Peel or Cloth for a bounded desktop experiment, plus a normal open button and HTML content underneath.

**First useful slice:** one reversible reveal action with an obvious cue. Do not require users to discover a hidden edge gesture before accessing content.

### 6. Gesture Instrument

A visual or audio canvas responds to hand position, pinch and swipe. Gesture control is optional and available alongside pointer/touch interaction.

**Suggested ingredients:** Kine UI as a research reference; evaluate its AGPL terms before incorporation. Build the product behavior around an explicit camera opt-in.

**First useful slice:** one pinch gesture controlling one clearly visible parameter. Best for a creative instrument or installation, not a required sign-in interaction.

## Suggested build combinations

| Goal | Starting combination | Why |
| --- | --- | --- |
| Distinctive login | Native form + Paper Shaders + one morph transition | Broadly usable core with a strong material identity |
| Spatial creative app | R3F + Drei Html + selected Rapier interactions | Scene objects coexist with normal text and input controls |
| Cinematic web app | Atelier UI + ordinary application components | One coordinated WebGL canvas and motion system |
| Experimental material UI | Canvas UI or Underglass, evaluated separately | Explore actual content transformed by GPU rendering |
| Relationship workspace | React Flow + custom nodes + restrained motion | Spatial organization is part of the task |
| Fully scene-rendered UI | uikit, or Uno UI for a WebGPU-centered engine | Layout and controls live inside the scene pipeline |

These are architectural proposals, not combinations verified in a running application. Avoid mixing multiple whole-page renderers before a small prototype proves the need.

## Practical boundaries that affect the choice

- **Authentication:** the uikit example provides email/password fields and sign-in controls but no authentication handlers in the inspected form source. Real account handling, sessions, validation and recovery are separate integration work. [Source](https://github.com/pmndrs/uikit/blob/main/examples/auth/src/components/user-auth-form.tsx)
- **Browser differences:** HTML-in-Canvas effects and ordinary WebGL scenes have different support requirements. Test the full appearance and fallback separately on iPhone/Safari, Android and desktop.
- **Controls:** keep text input, autofill, keyboard navigation and error recovery dependable. Prefer native DOM for the first production login.
- **Motion:** freeze distracting background effects during input, respect reduced-motion settings, and make transitions reflect real state changes.
- **Rendering:** start with one canvas, bounded effect areas and modest pixel density. Measure on a real phone before layering simulations.
- **Licenses:** Canvas UI and React Bits add the Commons Clause; they are not plain MIT. Kine UI is AGPL. Shaders' MIT engine does not include all platform/Pro terms. Atelier has paid components. These distinctions matter if the eventual product is a component library, template marketplace or closed-source service.
- **Novelty:** a library supplies building blocks. Originality must come from the task, interaction model, visual language and how those pieces work together.

## Best next experiment

Build a small Artifact Workspace with a Liquid Identity entry surface. Use one material, one signature transition and three meaningful objects. Compare it with the conventional interaction path using the same task: open a project, inspect a reference, place it in a collection. Keep whichever version users understand and enjoy.

For an immediate visual browsing order: Canvas UI → uikit auth/card examples → React Bits Fluid Glass → Atelier UI → Underglass. That sequence moves from tangible effects to complete interaction systems.
