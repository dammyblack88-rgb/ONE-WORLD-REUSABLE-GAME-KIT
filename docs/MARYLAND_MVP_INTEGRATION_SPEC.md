# Maryland Life Simulation MVP — Integration Specification

Date: 2026-12-08

## Purpose

Deliver the first convincing, playable Maryland-to-Ikeja slice of ONE WORLD by selectively integrating compatible systems into the owner's existing Lagos Life Simulation repository.

**The existing desktop repository is the source of truth.** The reusable kit is a donor only. This document is a handoff/specification; it does not claim that the original repository has been inspected, modified, merged, or tested.

## Non-negotiable preservation rules

1. Do not start a new game or replace the existing project.
2. Preserve the existing NEPA light, NEPA poles, existing working systems, map data, save data, and useful assets.
3. Replace only cartoon building assets explicitly identified for replacement after inspection.
4. Never overwrite the original map generator, player controller, vehicle controller, save keys, package files, or entry point blindly.
5. Back up the complete original folder, including uncommitted work and local map assets, before edits.
6. Work on a separate integration branch or disposable copy. Keep rollback commits.
7. Do not deploy publicly until the owner approves after desktop and phone QA.
8. No paid services, subscriptions, cloud runtime, model downloads, or spending without explicit approval.

## Requested playable MVP

### Player
- Third-person character can walk, run, turn, and interact.
- Controls work with keyboard/mouse and touch.
- Preserve the existing controller where possible; do not add duplicate movement systems.

### Vehicles
- Player can approach, enter, drive, stop, exit and re-enter a Keke and Danfo.
- Reuse the existing vehicle and physics implementation where compatible.
- Dynamic physics only for the player and active vehicles where practical.
- Buildings, roads, curbs, poles, fences and other static environment objects use lightweight geometry and static/simple collision only where needed.
- Avoid heavy rigid-body physics for static scenery.

### Mission: Maryland to Ikeja
1. Mission can be accepted in-world.
2. Passenger pickup is at a verified Maryland location.
3. Destination is a verified Ikeja location.
4. Player can complete the trip in a Keke or Danfo (choose suitable route/distance and mission logic).
5. Passenger drop-off is detected at the destination.
6. Fare is paid exactly once and persists through reload.
7. Mission can be repeated without duplicating rewards.
8. Use real route geometry/data when available; do not invent turn-by-turn routing or claim road accuracy without validation.

### Environment
Preserve the existing NEPA light and poles. Replace selected cartoon buildings with varied Nigerian/Lagos building types:
- Face-me-I-face-you / tenement compounds
- Room-and-parlour and bungalows
- Duplexes and mixed residential streets
- Mama Put / roadside food shops and kiosks
- Small commercial frontages and market stalls
- Uncompleted concrete buildings
- Fenced compounds, gates, balconies, rooftop tanks, generators, satellite dishes, AC units and laundry details
- Varied condition states: maintained, weathered, stained, damaged and unfinished

Do not duplicate one building mesh everywhere. Use deterministic variation, shared materials and reusable geometry while keeping distinct silhouettes and facade details.

### Roads and street details
- Preserve existing road geometry and map pipeline unless inspection proves a targeted fix is needed.
- Improve asphalt, road edges, yellow-black curb paint, drains, culverts, manholes, potholes and junction transitions.
- Keep road surfaces and static props lightweight.
- Do not add decorative details that obstruct navigation or create excessive draw calls.

## Geographic and imagery workflow

- Use OpenStreetMap for permitted road/building geometry and tags, with required OSM attribution and ODbL obligations.
- Satellite imagery may be used as a visual/reference layer only where the provider's terms permit the intended use. Do not scrape or redistribute Google Maps/Earth tiles, 3D meshes, or proprietary assets as game content.
- Blender is the offline authoring tool for reskinning, modelling, UVs, materials, optimisation and GLB export when desktop access is available.
- Keep textures at or below 1024px unless a measured, justified exception is approved. Prefer atlases/shared materials and compressed textures where the pipeline supports them.
- Prefer GLB for runtime asset delivery. Validate file size, materials, pivots, scale, orientation, UVs and texture paths before integration.
- Preserve OSM source IDs/tags and geographic provenance in generated data where practical.
- Maryland must be recognisable from verified local street geometry and landmarks, not merely a generic scene labelled Maryland.

## Performance and mobile constraints

- Target Samsung Galaxy A06 and Intel HD 530 as low-end baseline devices.
- Start with a 30 FPS target, DPR cap around 1.0–1.25, shadows disabled on low/balanced tiers, no expensive post-processing, limited active chunks and shared materials.
- Use LOD or simplified meshes for distant buildings and props.
- Keep static environment collision simple; use broad-phase/simple colliders rather than detailed triangle collision for every building.
- Test touch joystick, camera drag, enter/exit actions, mission interaction, portrait and landscape layouts.
- Do not claim smooth performance until tested on the actual A06 and desktop.

## GitHub Pages / offline delivery

- Target a static Vite production build suitable for GitHub Pages.
- Verify the correct Vite base path, asset paths, SPA fallback expectations, and PWA service-worker scope.
- Use local browser persistence for MVP progress; clearly warn that browser storage can be cleared and provide a manual export/backup if supported.
- No cloud backend is required for this single-player MVP.
- Do not trigger a public deployment without explicit approval.

## Safe integration workflow

### Phase 0 — Inspect and protect
1. Confirm the original repository URL and local path.
2. Inspect Git status, branch, latest commit, package.json, lockfile, entry points, public assets, OSM data, save code, player controller, vehicle code and NEPA assets.
3. Record baseline tests/build and capture a baseline screenshot/performance note.
4. Create a dated full backup and verify file count and size.
5. Produce an architecture map and exact file-by-file port plan.
6. Do not begin broad edits until the owner has reviewed the plan.

### Phase 1 — Minimal integration spike
1. Create an integration branch/disposable copy.
2. Confirm Three.js and physics versions and coordinate conventions.
3. Port one independent, tested system at a time.
4. Integrate one representative Nigerian building and one compound without deleting the existing NEPA assets.
5. Compare screenshots and performance with the baseline.
6. Run original tests/build after each meaningful change.

### Phase 2 — Playable loop
1. Verify player walk/run.
2. Verify Keke enter/drive/exit.
3. Verify Danfo enter/drive/exit.
4. Implement mission state machine: available → accepted → passenger picked up → passenger dropped off → paid.
5. Persist completion safely and ensure exactly-once payment.
6. Verify Maryland pickup and Ikeja destination against the actual map.

### Phase 3 — Environment and optimisation
1. Replace selected cartoon buildings in controlled batches.
2. Add varied building families and street details.
3. Add road/curb/drain/pothole visuals only where they align with map geometry.
4. Profile draw calls, triangles, texture memory, JS heap and frame rate.
5. Test Android touch, browser storage, offline reload and GitHub Pages paths.

### Phase 4 — Release gate
- Original NEPA lights and poles remain.
- Existing map and saves still work.
- Player walk/run works.
- Keke and Danfo enter/drive/exit work.
- Maryland-to-Ikeja mission completes and pays exactly once.
- No major console errors or missing assets.
- Tests and production build pass.
- A06 and desktop smoke tests pass.
- OSM attribution and asset licences are documented.
- Owner explicitly approves public release.

## Donor kit modules to evaluate (not copy blindly)

The reusable kit contains candidate systems including:
- `game/systems/lagos-building-appearance.js`
- `game/systems/lagos-osm-world.js`
- `game/systems/lagos-osm-tile-visual.js`
- `game/systems/lagos-compound-layout.js`
- `game/systems/lagos-compound-visual.js`
- `game/systems/graphics-quality.js`
- Existing basic movement, Danfo, save and touch input systems

These are donor candidates only. Verify exact current files, interfaces, tests, dependencies and runtime connections before porting. Do not copy donor `main.js`, `index.html`, `style.css`, package manifests or lockfiles over the original.

## Known access limitation at specification time

The GitHub connector could identify the original repository as `dammyblack88-rgb/oneworldgame` (default branch reported as `main`), but attempts to fetch common files returned 404. Therefore the original source has not yet been inspected. At the next desktop session, confirm the exact repository URL and local folder before making changes. Do not infer its architecture from the donor kit.

## Required coding-agent report format

After every work session report:
- Files changed
- Why each change was necessary
- Tests/build commands run and exact results
- Desktop/mobile checks actually performed
- Known defects and remaining work
- Commit SHA and branch
- Whether the original NEPA assets, map and saves were preserved
- One exact next action

Never describe a planned, donor-only, untested or partially integrated feature as complete.
