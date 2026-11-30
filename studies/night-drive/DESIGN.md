# Night drive concept

An independent study, not a route or replacement for the approved koi/Buddha website or the moon/lotus study.

The user requested a centered rear-view car on an endless road, a much smaller full moon in the distance, and visibly living ASCII. Reference: [yordan.sol's GTAscii reel](https://www.instagram.com/reel/DefoETrqdqc/), inspected in the browser on November 29, 2026. Its rear-view driving, coherent character surfaces and receding road informed the composition. The original scene here has a moonlit mountain horizon, now with a tiny distant city at the user's subsequent request. No reel code, vehicle model, sound or video was copied.

## Visual contract

- Large original silver-blue coupe; stable silhouette, rear glass, trunk, lamps, bumper, tires and exhaust details.
- Small full moon above the vanishing point. Blue-gray night, warm red lamps, ample dark sky.
- Road, lane dashes, shoulder markers and broken red reflections move in the same direction at one world speed.
- All scene surfaces resolve through Space Mono glyph ink. Only the atmospheric halo and lamp bloom are smooth light. There is no background photograph or solid rendered scene under the character field.
- Subtle steering by pointer or drag; equivalent arrow keys and Escape. An ambient concept, not a driving game.
- Full viewport with no scroll, no HUD, no invented shop links. Only the original Shandao mark outside the scene.
- Separate portrait framing, dynamic viewport height and safe area offsets. OS reduced motion renders the complete still scene; `?motion=still` provides the same branch for inspection.

## Storm and depth revision

The November29 follow-up explicitly changes only this car study. The moon moves to the upper center; a smaller original Shandao mark sits below the car. Its placement uses projected car bounds, with camera correction on short screens so the mark stays both beneath the car and inside the safe area.

Three continuous cloud fields travel at different speeds and depths. Thin cloud passes over the moon; reduced opacity over the lunar disc preserves its full shape. Infrequent seeded, irregular branching lightning comes from alternating distant storm cells (first at6.5s, then15–26s apart). A single decay envelope coordinates the bolt, cloud illumination, mountain light, glass/body light and wet-road reflection. No audio or full-screen white flash is added. Reduced motion disables lightning and freezes cloud/road/car animation.

Additional depth comes from faceted mountain slopes, receding guardrails and rock forms, lunar sheen, wet tire tracks, broken lamp reflections, rear-glass cloud reflections, trunk seams, wheel arches, grille/slat detail, lamp segments, rim detail and a finer glyph grid. Details are authored surfaces, not independent random characters. Static car pieces are batched by material; the expensive cloud/lightning field is rendered once per glyph cell, then the display pass samples that field into Space Mono ink. No new runtime package or visual-effect code was imported.

The first published version remains recoverable at source commit `0cb676578a2159658b976a0f798ce5905ef7774a`. The approved lotus and koi/Buddha projects remain untouched.

## Interactive rain revision

The next request adds lightning at the tapped location, substantially more scene depth and rain. A short primary press/release within10CSSpx and500ms summons a branch whose main endpoint is the normalized touch/click position. Drag, long press, cancellation and multiple pointers do not summon. Desktop hover and phone drag retain steering. Enter/Space summons at the last pointer position; arrow keys and Escape keep their prior functions. A tap takes priority over an ambient strike. A summoned strike finishes its1.25-second window before another summoned strike starts; fast repeated taps cannot restart the light pulse continuously. Reduced motion suppresses summoned and ambient lightning and freezes the weather.

Manual bolts cross the foreground to reach a tapped point on the car or road. Ambient bolts remain behind opaque scenery. Both use the existing shared light envelope, with a small glyph-lit impact at the selected point.

Three advected rain sheets are masked by the real camera depth buffer, so distant rain is hidden by foreground geometry while sparse near drops cross it. Low mist uses that same depth. Tire plumes are anchored to projected wheel contacts. A separate mirrored camera renders the actual car into a puddle-distorted road reflection; non-car geometry, including the road itself, is hidden during that pass to prevent feedback. Puddle rings move with the road. Wet clearcoat and sliding glass beads add surface detail. All of these effects enter the glyph field; there is still no solid image behind the characters, no audio and no new runtime dependency.

The approved storm-only baseline remains in source commit`39737f86fa1381db4595a676cb346a0555e35bf5`. The moon, smaller logo position and existing site audience are preserved.

## Layered texture and electric mark revision

This pass is restricted to the car study. The user requests additional lunar and overall surface texture, visible rain impacts on the pavement, a slightly smaller centered mark with continuous restrained electrical motion, and more lateral steering. Lightning must stay clear of the moon.

The procedural lunar relief now includes stronger crater bowls, raised rims, central peaks, terraces, highland ridges and two radial ejecta patterns. The illustrative geography stays fixed. Only the lunar disc uses a 1.65× finer glyph grid, backed by a matching finer field target, so the new detail is sampled rather than merely repeating old cells. The main scene retains its readable Space Mono size.

Asphalt aggregate, fissures, wet runnels on the body, glass trails and mountain strata provide material-specific detail. Pavement rings, crowns and raised droplet blades share a seeded world-cell birth time and the road's existing 18-unit-per-second movement. A single instanced splash draw supplies actual depth occlusion. The ring field distorts the existing mirrored car reflection. This is still an all-glyph scene, apart from the previously documented light bloom and separate brand mark; no photograph or solid source scene appears behind it.

Steering travel is calibrated against the projected whole-car bounds, including maximum yaw and sway, reserving 3.5% clearance at either edge. The portrait camera is slightly wider to allow more movement. Nominal lateral travel rises from 0.48 to approximately 0.78 units on portrait layouts and 0.88 on desktop; exact range depends on the viewport. Reflections, tire spray and road tracks follow the same actual car position.

The original logo shrinks from 92×49 to 84×45 CSS pixels on desktop, from 82×44 to 76×41 on portrait phones, and from 68×36 to 64×34 on short screens. Tiny cyan/amber glyph arcs circulate outside the readable mark. The subsequent reactive-water revision below retains these dimensions and makes the shake/glitch interaction-only. There is no full-logo disappearance or repeated flash train. All logo effects use the scene draw lifecycle; still mode freezes the arcs and removes the glitch pulse.

Moon-safe lightning uses pixel-space geometry so the circular exclusion works at every aspect ratio. Taps inside the padded disc move to its nearest rim (an exact center tap chooses below). Every main and branch segment routes around a circle at least 10 CSS pixels outside the moon. The shader also masks bolt core, aura and impact light across the disc. Up to 64 segments are retained; unusually complex routing can drop later minor branches, while the main endpoint is kept. Raw tap and actual impact remain separately observable. Taps elsewhere preserve their selected endpoint and the existing manual-strike cooldown.

The approved rain baseline remains recoverable at `b2148c64aae8b9750f4305b0b536891112676f18`. No other study was changed and no runtime dependency was added.

## Reactive water and logo strike

The next user-approved pass prioritizes visible response over additional texture density. The existing mark size, lunar surface, framing and wider steering are retained. A named native button, “Strike the Shandao logo”, wraps the original mark with no visible button chrome. Its padded hit area is at least 44 CSS pixels tall at all existing breakpoints; keyboard focus remains visible. Pointer activation uses the same short-tap contract as the scene. Drag, long press and cancellation do not strike. Keyboard activation uses the native Enter/Space click path without also firing the pointer path.

A successful logo hit summons lightning at the stable center of the mark and begins one 650ms damped horizontal shake, two clipped offset strips and a small glyph-spark release. The original word remains readable. Idle motion is only the subtle electric perimeter; there is no automatic periodic glitch. The existing 1.25-second manual lightning cooldown gates both the bolt and logo reaction, so rejected taps cannot shake the mark independently. Reduced motion suppresses both.

Pavement impacts use fewer, larger cells (0.55/0.38 world-space scale, 0.90 cycles per second). Wider, brighter rings expand quickly from each visible crown, followed by a secondary ring and fade. The shared cell phase still keeps the raised splash geometry and surface rings coordinated, while the 156-instance geometry adds no draw calls over the texture baseline. Silver and lamp-red light make impacts visible on the dark asphalt. These are stylized impacts sized for glyph readability.

Actual lateral car velocity drives a damped turn response. Moving right boosts the outside left tire; moving left boosts the right. The spray fans outward and relaxes as motion settles. At most 20 wake records store their own tire-contact x, translating road z, birth time and signed strength. Old samples keep their positions when the car reverses; they expire after 1.05 seconds. Their expanding waves locally distort and illuminate the mirrored road reflection. Resizing, hidden-state suspension and reduced motion clear transient wake history. No new timer, audio or dependency is added.

Approved texture baseline: `913fbdc933ddd5eb03149973b32ad4a5823f8743`. Primary and independent QA records distinguish actual desktop browser interactions from physical-phone testing.

## Distant city and smaller pavement impacts

The user requests only slightly smaller pavement splashes and skyscrapers that feel “really, really far.” Surface ring radii and raised splash spread/lift are scaled to 88% of the approved reactive-water version. Birth timing, density, illumination, steering response, tire spray and reflection distortion are retained.

A fixed original skyline sits 450–540 world units beyond the camera origin, behind all three mountain ridges. Seventeen varied front towers, a softer twelve-building rear cluster, a few setback crowns and two slim antennas share one instanced draw. The pass naturally occludes lower floors. Seeded facade windows form stable sparse amber and cool-blue lights; distance haze lowers their contrast. Buildings do not loop toward the car or randomly change shape. They pass through the same Space Mono glyph renderer and the existing rain, mist, depth and storm lighting. No new runtime dependency, asset or animation loop is added.

The skyline should remain a small destination near the vanishing point. On phones, tiny windows can merge into clusters of light; the car and moon remain the focal objects. The approved reactive-water baseline is `0d922849c5a786f8f34caa503fd1d6c07a11efa2`.

## Skyline and cloud structure refinement

The following pass keeps the city far away but makes its architecture easier to read. Nine broader front towers replace seventeen thin front towers within approximately the same overall footprint and depth. Six setback crowns and two slim antennas keep the roof profile varied. Continuous moon-blue facade edges, roof bands, darker side faces and floor divisions connect the stable window lights into recognizable building forms. The twelve softer rear buildings remain. Actual bounds are x−56.36…51, y1…35, z−539.26…−454.08: the city still sits beyond the mountains. There are 29 instanced parts and still one city draw. Portrait shows the architecture most clearly; the existing short landscape car occlusion remains.

Cloud refinement is deliberately small. A 12% coherent billow component strengthens the bodies within the existing three cloud fields. Edge shading samples toward the moon rather than a fixed vertical direction; slightly darker dense interiors and brighter silver rims separate the layers. Their speeds, extent, lunar-disc opacity protection and shared lifecycle remain. The car glass uses the same cloud function, so its existing reflected weather follows the refinement. No extra cloud layer, timer, dependency or full-screen light flash is added. The smaller pavement impacts, steering, rain and logo interaction remain as approved.

Recoverable prior city baseline: `5dd1c10e2374587a248b09d91d9a2bfe7d27a101`.

## Landmark skyline, adaptive glyphs and lunar illumination

The next user request prioritizes differentiating the buildings: one substantially taller landmark with a stepped crown/spire, a second medium-height tower, and more detailed smaller buildings. The subsequent steering explicitly includes a slightly brighter, more textured moon. Car refinements are deferred.

The original landmark has a 50-unit main body, three progressively narrower crown tiers and a 6-unit spire, reaching y72.5. The secondary tower reaches y43.5; other front towers remain roughly 12–32 units high. Small facade rotations expose side faces. Different window spacing, mullions, floor bands, mechanical floors and setbacks create structured detail. The city remains about 450–540 units away, with 32 instanced parts in one draw. This is an original architectural silhouette, not a model of a particular named building.

The visible skyline uses a 1.65× finer glyph grid in each dimension, approximately 2.7× the character cells per area. Existing source and field buffers already resolve that grid, so smaller glyphs reveal actual facade detail. A separate single-draw city mask compares its fragments against the current main scene depth buffer, excluding the car and mountains. The field texture carries the mask in alpha; the final glyph pass selects complete coarse cells near visible city pixels for the finer grid. Selection therefore extends by a coarse-cell edge around the city, not an exact per-pixel silhouette. This avoids clipped letter fragments and confines the resolution change locally. The foreground car/road and cloud glyph grids remain unchanged. The moon retains its existing 1.65× grid.

Lunar source brightness changes from 0.91 to1.04, with a restrained 12% halo increase and a 12.5% increase in the already low-energy smooth halo. Three fixed medium craters, stronger rims/terraces and slightly clearer ejecta rays add relief without randomized shimmer. A direct texture comparison measured mean pre-cloud lunar luminance 0.4088→0.4637; only 0.338% of lunar pixels exceed the blue-channel range before framebuffer clamping. Dark maria and crater shading remain visible. Lightning exclusion and lunar cloud-opacity protection are unchanged.

The new mask target/material have explicit disposal, resize with the main scene target and share the city geometry without owning it. Total observed draws increase 62→63. Reduced motion still freezes the complete scene; no new timer, external asset or dependency is added. Prior structure baseline remains `96812c9e5f8c8db3609a8c392329a4c2dbde3369`.

## Car detail and a moonlit valley

The current request keeps the car's exact on-screen size while improving detail, especially the bright left edge, and adds subtle mountains around the city. Exhaust fire is a possible later interaction; this pass refines the existing two exhausts without adding a flame control.

The car retains its camera, steering envelope and exact model bounding box. Eight-point beveled body sections replace four-point cross sections, giving highlights a narrower transition. The pale upper body is slightly darker and rougher, with reduced clearcoat. Thin dark window seals, a satin top trim, narrower demister lines, trunk seams, a plate surround and small diffuser fins give the glyphs actual geometry to describe. Both exhausts have circular dark openings and 24-segment rims. Their outer footprint stays inside the original model bounds.

Visible car surfaces select a 1.4× finer glyph grid per dimension, about 1.96× the cells per area. Smaller glyphs improve detail only because the geometry, shading and sampling also support them; the car is not scaled down. The existing city visibility mask becomes a shared surface-detail mask: red for city, green for car. Five merged masks follow the rigid body and four wheel transforms, including steering, suspension motion and wheel spin. Main-scene depth rejects obscured fragments. The field alpha encodes city as1 and car as0.5. Complete coarse cells around selected edges use the finer grid, so selection may extend by one base cell rather than clipping characters along silhouettes. City and moon retain their 1.65× grid; the road and sky keep their existing glyph scale.

The three existing mountain layers now use an angular valley profile with an open center, asymmetric flanking peaks and smaller distant shoulders. Stable facets and a restrained moon-blue crest light define the ridges while leaving them darker than the skyline. This uses the existing mountain draws and animation lifecycle. The city remains distant; the car naturally hides lower buildings at short landscape ratios.

Observed total draws increase63→70: five car mask draws and two material draws across the scene/reflection. Mask geometry is built once, transforms are copied per frame, and all owned targets/materials/geometries are disposed. Shared city resources remain owned by scenery. No new dependency, timer, external asset or page control is introduced. Recoverable prior landmark/moon baseline: `2ec2ef04dd6d30414b54d83034cd38f977411137`.

## Exhaust bursts, acceleration and targeted landscape light

The user now requests exhaust flames explicitly, together with a brief speed surge, more circular pipe detail, stronger mountain silhouettes, brighter architectural windows/edges and stronger lightning illumination near the landscape. The baseline car/valley revision remains recoverable at `42dbc7d3306e00d46ab60ed48c5e43741e24fe42`.

Each pipe now has a 40-segment tube, recessed dark bore and rounded torus lip. Native transparent buttons, “Burst left exhaust” and “Burst right exhaust”, project onto those pipes at 48×48 CSS pixels on every layout and follow steering/body motion. They add no visible chrome except keyboard focus. They use the shared short-tap contract, permit drag steering, reject hold/multitouch and consume the action so it cannot also summon lightning. Enter/Space fire once; repeated keyboard events and repeated taps cannot sustain combustion. A 2.6-second cooldown is shared across both pipes. Moving focus between a pipe and the scene preserves a new valid pointer gesture rather than cancelling it during default focus transfer.

Only the selected pipe emits a 0.95-second tapered jet: crossed, depth-tested ribbons with a blue root, warm inner core, amber tongue and coherent curl. Six instanced smoke puffs fade by two seconds. The same meshes render in the existing mirrored-car reflection, and a warm local road-light term follows the pulse. Both effects remain glyph-rendered. The final flame is slightly longer/brighter than the initial test to improve phone visibility. Transparent ribbons/puffs render in one pass per side; the active burst raises total draws from 70 to 76 and adds none while idle. Dynamic effects are created after the static car bounds and detail masks, so they cannot alter framing. Their resources are owned/disposed by the exhaust helper.

A separate drive response integrates distance from velocity. A smooth pulse raises speed to about 1.7× cruise and eases back over 2.4 seconds. Road grain, markings, rails, roadside posts/stones, raised pavement splashes, wheel spin and wake birth positions all use that integrated distance. Wake/rain-impact aging, lightning cooldown, clouds and lunar motion retain real time. Rain/spray advection uses a partially accelerated continuous clock. The car eases 0.18 world units forward at full pulse with a small body response, then returns to its original position. No FOV jump or car-scale change is used. Suspension/reduced motion clears the transient boost and prevents hidden-time catch-up.

Mountain bases and blue crest lighting are stronger but remain subordinate to the moon and car. City window energy and occupancy increase modestly, frame/roof edges gain definition, and two low towers receive small crowns/spires. Existing main skyline heights, depths and glyph resolution remain. The city now uses 36 instanced components in its existing one draw.

A manual bolt casts a ray through its actual protected endpoint. The closest visible solid car, road, rail, post, rock, mountain or city surface determines whether terrain can receive the light; transparent exhaust and shader-displaced pavement drops do not act as false occluders. An actual mountain/city hit supplies the world point and distance-scaled radius for spatially bounded blue storm lighting. A sky miss may select nearby visible landscape using probes at 12 or 24 CSS pixels, choosing the closest screen-radius hit. Probes never skip a closer solid occluder and never move the bolt endpoint. A surface across a large gap does not receive this nearby-hit treatment. Ambient lightning retains its existing broad directional response. Moon routing/protection, logo strikes and manual lightning cooldown remain unchanged.

The first browser pass exposed a shared-gesture focus cancellation between pipe and scenery; this was fixed and the exact transition retested. Final QA distinguishes real native input in desktop browsers from physical-phone testing. No dependency, paid service, asset download, audio, timer or HUD is introduced.

## Twin exhausts and foreground storm clouds

The next refinement makes either exhaust target activate both pipes simultaneously. Both crossed-ribbon jets share one burst clock, with brighter internal knots and narrow curling filaments inside the existing blue-root/amber-tip taper. Twelve smoke instances supply six puffs per pipe in the same single smoke draw. The same meshes enter the existing mirrored reflection; two localized warm pavement pools follow the two outlets. Idle draws remain 70, with 80 during the brief twin burst. This supersedes the selected-pipe behavior described in the previous section. The 48px targets, shared 2.6-second cooldown, short-tap rules and motion preference remain.

Boost amplitude rises from .85 to 1.08 while retaining the existing envelope and distance integration. The measured envelope peak is about 1.898× cruise, rather than the coefficient's theoretical 2.08× upper bound. Car surge rises from .18 to .22 world units at full envelope without changing model scale, framing or field of view. All dependent road, wheel and water movement still follows integrated travel; clouds and lightning use real time.

A fourth, nearer cloud bank uses smooth moving analytic lobes and the same glyph conversion. Scene depth protects the car and nearby objects. Its maximum central-lunar opacity is about 25.8%, retaining crater detail while permitting partial overlap. A local silver-blue source glow and partial bolt-head veil make foreground strikes emerge from within this bank. The existing distant cloud layers remain.

Foreground taps below sky coordinate y=.72 select a dense source using matching CPU/GLSL cloud fields, current time, aspect and steering. A bounded nearby search prefers a source above the target. Independent review found rare edge targets outside this search's lateral coverage, so a wider bounded sweep now runs when necessary. It is performed only on a strike, not every frame. Source selection rejects moon-excluded candidates; existing routed segments still protect the lunar disc. The chosen endpoint is preserved. Upper-sky taps and ambient strikes retain their original source behavior. The source position is fixed for each brief strike rather than chasing the cloud throughout its lifetime.

No new dependency, texture asset, geometry pass, timer or visible control was added for the clouds. The exhaust owns and disposes its four resources. Recoverable prior exhaust/storm baseline: `75be10db2786ce0e59e6165b2da1ab0fda7b9cb5`. See QA-TWIN-CLOUD.md and QA-TWIN-CLOUD-INDEPENDENT.md for final artifact evidence.

## Gentle shadow and midtone lift

The user approved a small overall readability lift while retaining the midnight atmosphere. The final glyph-ink pass now applies a scalar gain of up to14% after its existing color transfer. Gain ramps in between maximum RGB values.012 and.075, stays at1.14 through.38, then smoothly falls to1 by.85. A shared scalar preserves hue. It does not change the character-selection density, glyph shape, detail grids, reveal timing, background floor or smooth bloom. Bright moon, flame and lightning cores remain on the original transfer; their dimmer surrounding glyphs can gain readability.

This is a few arithmetic operations in the existing final pass, with no extra draws, texture fetches, resource allocation or animation loop. Input, layout, steering, boost and weather are unchanged. The prior twin-cloud grade remains recoverable in the hosted source at `0a8ec5cac0d380e6032154732795c0db1aefcd2e` and the GitHub study checkpoint at `68940358a9c8b20e336f5073ae97869cb4969651`. Current diagnostics identify `midtone-lift-v12`.

## Implementation and provenance

Original procedural geometry and shaders. Three.js r186 and Space Mono are copied from the already installed, licensed local study; license files are retained and embedded in the standalone build. No package or external effect suite was installed. The build uses the adjacent pond project's installed esbuild; the published HTML has no runtime dependency on that project and makes no external asset requests.

The shared [UX review playbook](/Users/stevenadkins/Documents/NODEINE%20APP/docs/design/ux-review-playbook.md) and [motion/mobile audit](/Users/stevenadkins/Documents/NODEINE%20APP/docs/research/2026-09-07-motion-mobile-tools.md) informed lifecycle, fallback, reduced-motion, input and actual-viewport checks. No third-party skill runtime was adopted; no pstack installation was attempted.

## Observable completion criteria

Open the real entry URL and see an animated car/road/moon scene, not a poster. Check desktop, 390×844 portrait and narrow/short viewport. Car and moon remain on screen; logo does not overlap the moon; no page overflow. Verify advancing frame/time diagnostics, steering and recentering with native input, keyboard focus, reduced-motion still branch and no current console errors. Complete an independent review and confirm the final hosted entry. Physical iPhone Safari remains a separate test.

## Lotus follow-up

The approved moon/lotus implementation stays unchanged. More visible detail can come from higher geometric detail, improved petal shading/occlusion, crater relief and deliberate glyph density. Smaller glyphs trade character legibility for detail; hybrid solid rendering can increase realism but changes the all-ASCII character. A smaller moon and appropriately narrower, weaker reflection would suggest greater distance. These are follow-up directions, not implemented changes to the lotus study.
