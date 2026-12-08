# Copilot handoff — ONE WORLD Global Builder (STRICT BUILD / INTEGRATION GATE)

## Mission
Expand the standalone reusable kit from Nigeria to a scalable global geography pipeline: every country/territory, its available administrative divisions (states/provinces/regions/counties/departments and equivalents), and populated places (cities/towns/villages). Then prepare detailed regional packages from licensed geographic sources. This repository is NOT the playable game.

## Phase A — global builder development (allowed now; this repo only)
1. Work only in this repository. Never clone files into, merge with, or modify the existing main game.
2. Complete and test the global catalog workflow using geoBoundaries gbOpen ADM0–ADM5 availability. Record country ISO codes, names, available levels, source dates, source URLs, license and attribution. Do not assume every country has every level or call administrative areas "states" where another local term is correct.
3. Support resumable, country-by-country boundary downloads and validation. Detect empty, invalid, duplicate, missing or unexpected features. Preserve each source metadata record. Respect rate limits and use retry/backoff.
4. Build city/town/village data using GeoNames country extracts (CC BY 4.0) or another clearly licensed source. Preserve source IDs, names, coordinates, feature codes, admin codes, population metadata and attribution. Never present city points as completed 3D cities.
5. Build staged regional map processing: download -> checksum/source manifest -> validate -> clip to admin polygon -> clean -> classify roads/buildings/water/landuse/rail/transport/POIs -> tile -> low-poly/Three.js-ready export -> preview -> QA report.
6. Add detailed OSM regional extracts only as country/region jobs, never a single unbounded planet Overpass query. Store query bounds, timestamps, endpoint, attribution and ODbL notices. Handle retries, throttling, caching and resume safely.
7. Keep data modular: world overview, country, admin region, city and local district packages. Stream/load only nearby packages; never load the whole world into memory. Use low-end Intel HD 530 as a hard target.
8. Use no paid APIs, subscriptions, cloud provisioning, new heavy dependencies or unapproved spending. Prefer Python standard library and small optional local tools.
9. Google Maps/Earth can be used only in their permitted products/workflows as visual/context checks. Never scrape, bulk-download, cache/rehost restricted imagery/tiles, trace roads/buildings from satellite imagery, or derive distributable/offline geometry from restricted Google content. Use OSM, geoBoundaries, GeoNames, open-government data, field survey and original modelling.
10. Add automated tests and a truthful per-country/region progress report. Missing source coverage must be labelled unavailable/partial, never silently complete.

## Phase A priority — finish Nigeria before broad global asset generation
- Preserve and validate all 36 Nigerian states plus FCT as a mandatory first national milestone.
- Build each Nigerian state's geographic package and city/settlement index; report gaps honestly.
- Highest quality playable benchmark is Lagos: Maryland, Ikeja/mainland districts, Third Mainland Bridge with both approaches, Lagos Island, Victoria Island, Ikoyi and Lekki. Verify real alignment, road continuity, water crossing, bridge collision, traffic pathing, district connections, streaming and low-end performance.
- Third Mainland Bridge must connect the mainland and island as a continuous traversable route, not a visual-only bridge or disconnected map chunks.
- Keep global catalog/data engineering moving in this separate repo, but prioritize Nigeria package validation and the Lagos playable benchmark before declaring nationwide gameplay complete.

## Phase B — main-game integration (HARD LOCK)
Do not start integration, copy assets into the main game, alter its files, or connect runtime systems until ALL of these are actually complete and verified:
1. All 36 Nigerian states AND FCT have validated geographic packages and populated-place indexes, with coverage/provenance reports.
2. The Lagos mainland is detailed, playable and connected.
3. Third Mainland Bridge and both approaches are traversable with correct collision and working traffic flow.
4. Lagos Island, Victoria Island, Ikoyi and Lekki are detailed, playable and connected to one another and the mainland.
5. Road graph continuity, scale/orientation, waterways, boundaries, streaming, browser stability and Intel HD 530 performance tests pass.
6. A human play-test report and automated QA report are saved in this repository.
7. The user explicitly confirms that the gate is accepted.

A downloaded boundary or OSM file, a catalog entry, a city point, a procedural placeholder, or a successful build command is NOT proof that a state or district is a completed playable world.

## After the gate — only with user approval
1. Ask the user to confirm the gate.
2. Inspect the actual main game repository and local project before proposing any changes. Identify its existing Three.js renderer, map pipeline, coordinate conventions, OSM/Google integration, clock, NPC/vehicle systems, physics/collision and save format.
3. Create a separate integration branch and rollback point.
4. Integrate verified packages in small steps without replacing working systems or saves.
5. Test and report every change. Never claim integration succeeded unless it was actually run and verified.

## Required deliverables
Global country/admin catalog; resumable boundary downloads; GeoNames populated-place import; per-country provenance/license records; Nigeria 37-unit package reports; staged regional OSM processor; tile/export pipeline; low-end preview; automated tests; Lagos mainland–bridge–island QA report; and explicit locked/unlocked integration status.

Built by Afolabi Oluwadamilare Simeon — SimeonJr Studios.
