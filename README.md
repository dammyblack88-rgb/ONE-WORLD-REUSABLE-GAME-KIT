# ONE WORLD — Reusable Game Kit & Global World Builder

A standalone local workspace for reusable gameplay modules and scalable geographic preparation. It remains separate from the existing playable ONE WORLD game.

## Included
- Lightweight gameplay systems: event bus, entity registry, needs, economy, traffic and world adapter.
- Nigeria manifest: all 36 states plus FCT Abuja.
- Global geoBoundaries catalog workflow for countries/territories and available ADM0–ADM5 divisions.
- GeoNames populated-place importer for cities, towns and villages.
- Resumable per-country boundary and populated-place downloads.
- Local dashboard, Windows launchers and strict Copilot integration gate.

## Quick start (Windows)
1. Download/extract the repository ZIP.
2. Run `build-nigeria-boundaries.bat` for the Nigeria 37-unit ADM1 foundation.
3. Run `build-global-catalog.bat` to fetch global country/admin-level availability.
4. Run `run-local.bat` to open the local dashboard at `http://localhost:4173`.
5. For detailed commands see [LOCAL_SETUP.md](./LOCAL_SETUP.md) and [GLOBAL_BUILDER.md](./GLOBAL_BUILDER.md).

## Local coding agent (no paid AI tokens)

A local OpenCode + Ollama coding-agent setup is included. On Windows, run `tools\\start-local-agent.ps1` from PowerShell. It creates a separate working branch, launches the local model, runs the repository tests, and asks before committing or pushing. See [LOCAL_AGENT.md](./LOCAL_AGENT.md). The default model is `qwen2.5-coder:7b`; it uses CPU/RAM on the target PC and may be slow. No model is downloaded automatically.

## Global geography
Countries are indexed by ISO-3. Administrative levels ADM0–ADM5 are downloaded only where available; local names may be states, provinces, regions, departments, counties, governorates or other terms. GeoNames supplies populated-place records. Detailed road/building/transport layers are separate regional OSM jobs. Do not confuse boundary polygons or city points with finished playable 3D environments.

## Licensing
- geoBoundaries gbOpen: retain per-layer source metadata and follow each source's license/attribution. https://www.geoboundaries.org/api
- GeoNames: CC BY 4.0; retain attribution. https://www.geonames.org/
- OpenStreetMap: ODbL 1.0; credit contributors and comply with share-alike obligations where applicable. https://www.openstreetmap.org/copyright
- Google Maps/Earth: permitted visual reference only; no scraping, bulk imagery/tiles, tracing, or derivation of distributable offline geometry from restricted content.

## Mandatory integration lock
The main game must not be altered or integrated until all 36 Nigerian states plus FCT have validated geography/place packages, Lagos mainland and Third Mainland Bridge both approaches are complete and playable, Lagos Island, Victoria Island, Ikoyi and Lekki connect continuously, QA and human play-tests pass, and the user explicitly approves. See [COPILOT_HANDOFF.md](./COPILOT_HANDOFF.md).

Built by Afolabi Oluwadamilare Simeon — SimeonJr Studios.


## Tomorrow's coding-agent handoff

Start here before opening Copilot Agent: [Implementation status, what is missing, and safe integration plan](docs/TOMORROW_START_HERE_STATUS_AND_PLAN.md).

Then follow the [Copilot integration prompt](docs/COPILOT_INTEGRATION_PROMPT.md), the [premium open-world blueprint](docs/PREMIUM_OPEN_WORLD_PRODUCT_BLUEPRINT.md), and the [integration handoff](docs/INTEGRATION_HANDOFF.md).

**Important:** this repository is a donor kit, not a replacement for the original ONE WORLD project. Back up and inspect the original project before porting any systems.

## Neighbourhood life and asset production

A tested sanitation simulation is connected to the donor runtime through the in-world phone: toilet condition/cleanliness, household water reserves, waste collection, drain blockage, paid maintenance actions and daily deterioration persist with the local sandbox save. Rain-related standing water is covered by the engine-independent simulation tests but is not yet driven by an in-game weather system. This is a gameplay abstraction, not a public-health or flood prediction model. Physical device QA remains outstanding.

The free GLB/PBR asset workflow, Blender export rules, licence register requirements and mobile optimisation gates are documented in [ASSET_PIPELINE_AND_NEIGHBOURHOOD_LIFE.md](docs/ASSET_PIPELINE_AND_NEIGHBOURHOOD_LIFE.md). Every asset's exact licence must be verified before inclusion; free download does not automatically mean commercial redistribution permission.

Run `npm test` and `npm run build` before proposing integration. Keep the original game untouched until its own backup, architecture inspection and integration approval are complete.


## Lagos geographic-to-3D production pipeline

The visual target and technical contract for converting real Lagos OSM roads and building footprints into streamed 3D world tiles is documented in [LAGOS_GEOGRAPHIC_TO_3D_WORLD_PIPELINE.md](docs/LAGOS_GEOGRAPHIC_TO_3D_WORLD_PIPELINE.md). It defines geographic provenance, deterministic tiling, road/building generation, Lagos asset families, mobile performance gates and safe integration with the original game. This is a production specification; the complete pipeline and photorealistic output are not yet implemented.
