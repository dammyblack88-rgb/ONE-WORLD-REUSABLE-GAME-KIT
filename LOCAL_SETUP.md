# Run ONE WORLD World Builder locally

Standalone data-preparation workspace. It does not launch or modify the main ONE WORLD game.

## Requirements
- Windows 10/11
- Python 3.10 or newer
- Internet connection for first-time geographic downloads
- No paid API key required for the geoBoundaries Open API or GeoNames country dumps

## Nigeria
```powershell
py -3 tools/build_nigeria.py --boundaries-only
py -3 tools/build_nigeria.py --state Lagos
py -3 tools/build_nigeria.py --all-osm
```
The Nigeria script downloads the 36 states plus FCT boundary layer. OSM extracts are currently bounding-box source extracts, not final clipped game maps.

## Global
First fetch the worldwide country and administrative-level availability catalog:
```powershell
py -3 tools/build_global.py --catalog
```
Download Nigeria's administrative boundary levels and populated places:
```powershell
py -3 tools/build_global.py --country NGA --levels ADM0 ADM1 ADM2
py -3 tools/build_global.py --places-country NGA
```
Try another country (ISO-3 code):
```powershell
py -3 tools/build_global.py --country USA --levels ADM0 ADM1 ADM2
py -3 tools/build_global.py --places-country USA
```
Large optional batches:
```powershell
py -3 tools/build_global.py --all-country-boundaries --levels ADM0 ADM1
py -3 tools/build_global.py --all-places
```
These are large, slow, resumable jobs. Avoid running all countries at once on a low-storage PC; build only needed regions and keep generated files out of Git.

## Launch dashboard
Double-click `run-local.bat`, then open `http://localhost:4173`. The global builder is run from PowerShell commands shown in [GLOBAL_BUILDER.md](./GLOBAL_BUILDER.md).

## Geographic sources and licensing
- geoBoundaries gbOpen: global ADM0–ADM5 availability varies by country and level. Retain each layer's source metadata, date, license and attribution. https://www.geoboundaries.org/api
- GeoNames country extracts: CC BY 4.0; preserve attribution. https://www.geonames.org/export/
- OpenStreetMap: ODbL 1.0; provide attribution and comply with share-alike obligations where applicable. https://www.openstreetmap.org/copyright
- Google Maps/Earth: use only permitted workflows for visual/context reference. Do not scrape/bulk-download restricted imagery or tiles, trace roads/buildings from imagery, or derive offline geometry from restricted content.

## Output layout
- `data/nigeria/`: existing Nigeria ADM1 boundaries and state OSM extracts.
- `data/world/catalog/`: global country and ADM0–ADM5 availability catalog.
- `data/world/boundaries/ISO3/`: per-country administrative GeoJSON and source metadata.
- `data/world/places/`: per-country GeoNames populated-place GeoJSON.
- Large generated data are excluded from Git; source code, manifests and instructions stay in Git.

A boundary or city point is not a completed 3D game environment. See [COPILOT_HANDOFF.md](./COPILOT_HANDOFF.md) for the strict integration lock.
