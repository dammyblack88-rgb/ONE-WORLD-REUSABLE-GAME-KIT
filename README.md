# ONE WORLD — Reusable Game Kit & Nigeria World Builder

A standalone, locally runnable workspace for preparing reusable gameplay systems and Nigeria's geographic foundation. It is deliberately separate from the existing playable ONE WORLD game.

## What is in this repository
- Lightweight gameplay modules: EventBus, EntityRegistry, NeedsSystem, EconomySystem, TrafficSystem and WorldAdapter.
- A 37-unit Nigeria manifest: all 36 states plus the Federal Capital Territory.
- A local builder for downloading geoBoundaries ADM1 boundaries and optional OpenStreetMap extracts.
- Windows launchers and a local dashboard.
- A strict Copilot integration gate: do not connect this workspace to the main game until the specified Lagos areas are complete and verified.

## Run it on Windows
1. Download ZIP from GitHub and extract it.
2. Double-click `build-nigeria-boundaries.bat` to download/validate the 37 administrative boundaries.
3. Double-click `run-local.bat` to open the local dashboard at `http://localhost:4173`.
4. To fetch Lagos OSM features, run `py -3 tools/build_nigeria.py --state Lagos` in PowerShell.
5. To fetch all states plus FCT, run `py -3 tools/build_nigeria.py --all-osm`. This is a large, rate-limited download job; let it finish and rerun to resume.

Full instructions: [LOCAL_SETUP.md](./LOCAL_SETUP.md).

## Nigeria coverage
The manifest contains all 36 states and FCT Abuja. The boundary builder uses geoBoundaries' open Nigeria ADM1 layer and verifies that all 37 units match before marking the boundary stage complete. OSM extracts are initially state bounding-box downloads, not final clipped/cleaned game maps. See [data/nigeria/states.json](./data/nigeria/states.json).

## Geographic source and licensing rules
- OpenStreetMap supplies independently usable geographic features under ODbL 1.0. Preserve attribution to OpenStreetMap contributors and comply with ODbL/share-alike obligations where applicable.
- geoBoundaries gbOpen Nigeria ADM1 metadata currently identifies a CC BY 4.0 boundary layer sourced from GRID3. Retain the downloaded metadata and attribution; verify the current source terms whenever refreshing.
- Google Maps and Google Earth can be used as visual/context references in their own permitted interfaces. Do not scrape/bulk-download their imagery or tiles, export restricted map content, trace roads/buildings from satellite imagery, or derive offline game geometry from Google imagery/content. Use OSM, open-government datasets, field survey, and original modelling for distributable game geometry. See the Google Maps Platform terms and FAQ.

## Integration gate — MUST NOT BE BYPASSED
Copilot must not connect this kit to the main game until all of the following are completed and play-tested as one continuous Lagos world:
1. Maryland district is geographically aligned, detailed, playable and tested.
2. Third Mainland Bridge is modelled as a traversable connection with correct approaches, collision, traffic flow and mainland/island continuity.
3. Lagos Island is completed.
4. Victoria Island is completed.
5. Ikoyi is completed.
6. Lekki is completed.
7. All Island districts connect correctly to each other and to the mainland through the bridge/road network; no floating, disconnected or placeholder zones.
8. The map is validated against independent geographic sources, and the build passes on the target low-end PC.

Until the gate is satisfied, Copilot may build and test this repository independently, but must not merge, copy into, or alter the existing game project. Do not interpret the existence of a boundary file or generated OSM extract as a completed playable district.

## Local performance target
Keep the pipeline data-first and offline-friendly after downloads. Avoid heavy rendering, paid APIs, cloud services and unnecessary dependencies. Existing game hardware target includes Intel HD 530 integrated graphics.

## Tests
Run gameplay module tests with `npm test` (Node.js 18+). Python builder uses the standard library and needs Python 3.10+.

Built for ONE WORLD by SimeonJr Studios.
