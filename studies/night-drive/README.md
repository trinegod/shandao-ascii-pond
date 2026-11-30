# Shandao — Night Drive study

**Standalone working concept.** This is a separate experiment in the Shandao project, preserved alongside the koi pond and Matrix Buddha. It is not connected to their navigation, routes or production build. There is no shop or checkout integration.

The approved `twin-cloud-v11` scene is a rear-view silver-blue coupe on an endless wet road. A distant illuminated city sits between mountain ridges beneath a detailed full moon, layered moving clouds, rain and lightning. Geometry, lighting and weather are converted to Space Mono glyphs; the scene is not a bitmap with an ASCII overlay.

## Run the saved preview

From the repository root, serve the included self-contained HTML:

```sh
python3 -m http.server 5191 --bind 127.0.0.1 --directory studies/night-drive/preview
```

Open <http://127.0.0.1:5191/>. No Node installation or build is needed for this saved preview. The HTML embeds its font, logo, renderer and third-party notices. It makes no runtime asset requests. WebGL 2 is required; initialization failure shows a readable message.

## Edit and rebuild

The study has its own package and lockfile. It does not require the original sibling study checkout or changes to the pond application's package configuration.

```sh
cd studies/night-drive
npm ci
npm test
npm run build
```

The build regenerates `preview/index.html`. Its checked-in version is907,184bytes, SHA256 `6bea7774973d0213a423d4fb5acb123d936b9f7ec72b5ef7068e2ea825927e42`. Renderer source, styles and assets match the approved study; packaging it as an independent ES module project changes the bundler's strict-mode emission and generated identifiers. [STUDY.json](STUDY.json) records both the original approved artifact and this rebuilt preview. Tests use Node's built-in test runner; esbuild is the only build dependency.

## Interaction

- Move a pointer, drag horizontally, or focus the scene and use Left/Right to steer. Escape centers the car.
- Tap either exhaust to fire **both** jets with smoke, reflected warm light and a brief coordinated boost. The surge peaks near1.90× cruise and settles over2.4seconds; the shared cooldown is2.6seconds. Tab reaches the two48px pipe controls; Enter/Space activates them.
- Tap the scenery for lightning. Foreground strikes emerge from the moving cloud bank, light nearby visible mountains/buildings and retain the selected endpoint. Bolts route around the moon; upper-sky taps retain their sky origin.
- Tap the Shandao mark for a brief lightning/glitch reaction. It retains its centered size and quiet idle electric effect.
- Short taps are distinguished from drag, hold and multi-pointer gestures. Native pinch zoom is allowed. System reduced motion freezes the scene and disables bursts; `?motion=still` exercises that branch.

Steering changes tire spray and leaves brief ripple wakes. Pavement splashes, rain, cloud layers, window detail and mirrored reflections use coordinated clocks and masks. Boost changes integrated road travel, wheels and spray without moving the weather clock or changing the car's scale.

## Verification and limits

Eight focused tests pass. Native desktop browser input was checked at1280×800,390×844,320×400 and844×390. An independent review checked twin jets, cooldown, cloud origins, moon-safe paths, controls and reduced motion. See [primary QA](QA-TWIN-CLOUD.md), [independent QA](QA-TWIN-CLOUD-INDEPENDENT.md), and [repository packaging checks](REPOSITORY-CHECKS.md).

These are browser layout checks, not physical iPhone/Safari tests. Physical touch, GPU performance and thermals remain unverified. Flame-core and smoke detail is limited by the phone glyph grid. This is a visual concept, not a driving game or commerce implementation.

Original procedural scene code; vendored Three.js r186 and Space Mono retain their [Three.js license](vendor/THREE-LICENSE.txt) and [font license](assets/OFL.txt). The Shandao mark is the project's existing asset. No audio, analytics, cookies, external model, paid service or deployment configuration is included.
