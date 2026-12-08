# ONE WORLD — Asset Pipeline and Neighbourhood Life

This document defines two reusable production tracks: a licence-aware GLB/PBR asset workflow and a grounded neighbourhood sanitation simulation. These are foundations, not claims that every feature is already connected to the playable game.

## 1. Free, human-made asset sources

Candidate libraries:
- Open Source 3D Assets: https://www.opensource3dassets.com/
- Poly Haven: https://polyhaven.com/
- ambientCG: https://ambientcg.com/
- CGAxis Free: https://cgaxis.com/free/
- itch.io free 3D/GLB assets: https://itch.io/game-assets/free/tag-3d/tag-glb
- klyo free game assets: https://games.klyo.pl/free-game-assets/
- Blender: https://www.blender.org/

These are discovery sources, not blanket permission to redistribute every file. Verify the exact asset's current licence, attribution and commercial-use terms before downloading or committing it. A marketplace's free filter does not establish that every item is CC0. Keep asset files and licences together.

## 2. Asset intake and quality gate

For every asset, record:
- Stable asset ID and descriptive name.
- Original download page and creator.
- Exact licence/version, commercial-use permission and attribution text.
- Download date and original filename.
- Whether modifications are permitted and whether redistribution/source-file sharing is restricted.
- Target platform, approximate triangle count, texture dimensions and file size.
- Source maps supplied: base colour, normal, roughness, metallic, ambient occlusion and emissive where applicable.
- Validation status and the commit/package that introduced it.

Do not commit an asset until its licence is verified. If terms are unclear, keep it out of the distributable build and record it as unapproved.

## 3. Blender-to-GLB workflow

1. Import or create the source mesh in Blender.
2. Apply transforms; use metres consistently; set sensible origin/pivot and forward direction.
3. Remove hidden/internal geometry and unnecessary modifiers.
4. Create a simple collision proxy separately from the render mesh.
5. Use Principled BSDF materials with correctly assigned PBR maps.
6. Pack or correctly reference textures before export; test the exported GLB in a clean folder.
7. Export glTF 2.0 GLB and inspect material, scale, orientation and animation.
8. Generate a lower-detail/mobile variant for larger assets.
9. Add the asset and licence record to the project manifest.

## 4. Mobile and integrated-GPU budget

- Prefer reusable modular pieces, shared materials, instancing and texture atlases.
- Use 1K or smaller textures for ordinary props; reserve larger maps for hero assets where measurable value justifies memory.
- Avoid expensive transparency, dense foliage, excessive material slots and unnecessary real-time shadows.
- Create LODs for buildings, vehicles and large props; use simple collision meshes.
- Keep optional high-detail variants separate from the default low-end path.
- Measure actual draw calls, triangles, texture memory, load time and frame rate on target devices. Do not infer performance from file size alone.
- Never download a large asset pack or add a paid dependency without the owner's approval.

## 5. ONE WORLD asset categories

Initial Lagos priorities:
- Compound architecture: face-me-I-face-you rooms, tenements, room-and-parlour, bungalows, gates and perimeter walls.
- Sanitation: toilet pans/fixtures, broken doors, taps, buckets, drains, manholes, water tanks, handwashing points and cleaning tools.
- Street infrastructure: gutters, refuse bins, collection carts, streetlights, poles, kiosks, market stalls and road surfaces.
- Transport: danfo, keke, buses, cars, motorcycles and transit props.
- Interiors: beds, kitchens, shops, offices, school and clinic furniture.
- Environment: trees, lagoon edges, wet ground, puddles, sand, concrete and vegetation.

The asset catalogue must distinguish authored assets, licensed third-party assets, procedural geometry and temporary placeholders.

## 6. Neighbourhood sanitation simulation

game/systems/sanitation-system.js provides an engine-independent, deterministic daily simulation:
- Toilet fixture condition and cleanliness are separate values.
- Water reserve changes with deliveries and household demand.
- Drain blockage, waste load and standing water evolve over time.
- Rain can worsen standing water, especially where drainage is blocked.
- Cleaning, repair, water refill, drain clearing and waste collection are explicit paid maintenance actions.
- The summary reports readable statuses and event notices.

game/tests/sanitation-system.test.js covers deterioration, improvement, flooding pressure, maintenance costs, bounds and invalid state handling.

### Current limitations

This is a gameplay model, not a public-health prediction or civil-engineering model. Values are abstract game indicators. It does not diagnose disease, model pathogens, or claim real flood forecasts. The donor runtime now exposes sanitation status and five paid maintenance actions inside the in-world phone, advances the simulation on each in-game day, and stores the state in the local sandbox save. New compounds start with a broken-and-dirty shared facility, low water reserve, partly blocked drainage and overdue waste. It is still not connected to NPC schedules, player health/needs, property ownership, real plumbing meshes, animated maintenance workers, weather simulation or the original game's map. Physical desktop and Samsung A06 QA remain outstanding.

## 7. Respectful representation

Show neglected infrastructure as part of the environment and as a solvable community challenge, not as a caricature of residents. Provide meaningful paths for cleaners, plumbers, landlords, waste collectors, water vendors and community groups. Avoid graphic waste close-ups; convey conditions through environmental details, dialogue, maintenance tasks and gameplay consequences.

## 8. Release quality and contribution standards

Before a system or asset is described as complete:
- Tests pass and the production build succeeds.
- Licence/attribution is recorded.
- No original-game files or save keys were overwritten.
- Mobile performance has been measured on actual target hardware.
- UI is contextual and world-first rather than a generic permanent dashboard.
- Known limitations are documented honestly.

Contributions should be small, reviewable and reproducible. Include tests, screenshots or a short capture where visual changes are involved, and a clear note of any device QA that has or has not been performed.