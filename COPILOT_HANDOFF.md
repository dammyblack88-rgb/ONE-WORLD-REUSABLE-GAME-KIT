# Copilot handoff — Nigeria World Builder (STRICT TWO-PHASE WORKFLOW)

## Project intent
This repository is a standalone local world-building workspace for ONE WORLD. It is not the playable game and must not replace it. It should make map preparation repeatable: download, validate, process, preview and export geographic packages locally.

## Phase A — build independently (allowed now)
1. Work only inside this repository. Do not clone files into, merge with, or modify the existing main game repository.
2. Make the local Windows workflow reliable: ZIP download, extract, run launchers, build boundaries, fetch OSM data, validate outputs, resume interrupted downloads and show clear errors.
3. Cover all 36 Nigerian states plus FCT Abuja using the 37-unit manifest. Verify all 37 boundary matches; never silently mark a missing state complete.
4. Build a staged pipeline: source download -> validation -> cleaning/clipping -> road/building/water/landuse/transport/POI classification -> geographic tiling -> lightweight Three.js-ready export -> preview and QA report.
5. Keep source provenance and licenses with each output. OSM data must retain ODbL attribution/obligations. geoBoundaries source metadata must be retained and credited.
6. Use Google Maps/Google Earth only within their applicable permitted products/workflows for visual/context checks. Never scrape, bulk-download, cache/rehost restricted imagery/tiles, trace roads/building outlines from satellite imagery, or derive offline game geometry from restricted Google content. Build distributable geometry from OSM, open government data, field surveys and original modelling.
7. Do not require paid APIs, subscriptions, cloud provisioning or new heavy dependencies. Prefer Python standard library and small optional tools.
8. Keep outputs resumable and out of Git when they are large generated datasets. Provide a clear local progress/status report.

## Lagos quality milestone — highest priority
Build Lagos as a connected, accurate and playable quality benchmark before treating the other states as game-ready. At minimum the current integration gate includes:
- Maryland district
- Third Mainland Bridge and both approaches
- Lagos Island
- Victoria Island
- Ikoyi
- Lekki
- Continuous, verified roads/bridges between these places and the mainland

For these areas, verify road connectivity, scale/orientation, water crossings, bridge approaches, collision, traffic routing, landmarks, district boundaries, streaming, performance and browser stability. Use real geographic data where licensed. Generic procedural buildings must never be labelled as exact landmarks.

## Phase B — integration (LOCKED until gate passes)
Do not start Phase B just because the user asks to build all states or because OSM files exist. Do not connect this repo to the main game until every Lagos quality milestone above is complete, playable, tested and explicitly documented.

Only after the gate passes:
1. Ask the user to confirm that the Lagos gate is accepted.
2. Inspect the current main game repository and identify its actual map pipeline, OSM/Google integrations, coordinate conventions, tile schema, player/NPC/vehicle systems and save format.
3. Create a separate integration branch and rollback point.
4. Export only verified, compatible assets/packages; do not overwrite the main game's map, renderer, controls or saves.
5. Integrate in small tested steps and report exactly what changed.

## Performance and safety
- Target low-end Intel HD 530 integrated graphics.
- No new heavy post-processing, real-time global shadows, large physics engines, cloud runtime or paid services.
- Do not generate duplicate NPCs/vehicles or duplicate economy/save systems.
- Preserve current main-game work and existing user data.
- Never claim a district, bridge, state, test or integration is complete unless the artifact exists and the test was actually run.

## Required deliverables
A locally runnable builder; all 37 administrative boundary records; repeatable OSM extraction; per-state progress and provenance; a Lagos quality report; lightweight export packages; automated validation; and a clear list of unfinished districts. Keep Phase B explicitly locked until the user-approved gate.
