# Run ONE WORLD World Builder locally

This is a standalone data-preparation workspace. It does not launch or modify the main ONE WORLD game.

## Requirements
- Windows 10/11
- Python 3.10 or newer
- Internet connection for first-time boundary/OSM downloads
- No paid API key required for the geoBoundaries Open boundary endpoint or the public Overpass API

## First run
1. Download this repository as a ZIP and extract it, or clone it with Git.
2. Open the extracted folder.
3. Double-click `build-nigeria-boundaries.bat`. It downloads Nigeria's 37 first-level administrative boundaries and creates a local state index.
4. To preview the workspace locally, double-click `run-local.bat`, then open `http://localhost:4173` in your browser. Stop the server with Ctrl+C.

## Download OSM map features
Open PowerShell in this folder:
```powershell
py -3 tools/build_nigeria.py --state Lagos
```
To fetch all 36 states and FCT (may take a long time and public Overpass services may rate-limit requests):
```powershell
py -3 tools/build_nigeria.py --all-osm
```
The script resumes by skipping state extracts that already exist. To refresh boundaries:
```powershell
py -3 tools/build_nigeria.py --force-boundaries
```

## Output folders
- `data/nigeria/boundaries/nigeria-adm1.geojson` — downloaded administrative polygons.
- `data/nigeria/boundaries/source-metadata.json` — boundary source metadata and licensing details.
- `data/nigeria/boundaries/state-index.json` — matched 37-unit index and bounding boxes.
- `data/nigeria/osm/raw/` — per-state Overpass JSON extracts.

The OSM files are state bounding-box extracts and may include nearby features outside the actual state border. They are not final clipped game maps. A later processing stage must clip/clean, simplify, classify, tile and validate the data before Three.js use.

## Geographic-source rules
- Use OpenStreetMap for downloadable roads, buildings, waterways, land use, public transport and POIs; preserve OSM attribution and comply with ODbL.
- geoBoundaries gbOpen provides administrative boundaries; inspect the downloaded metadata and retain its specific source/license attribution.
- Google Maps and Google Earth may be used as visual/contextual references inside their permitted products and workflows. Do not scrape or bulk-download their imagery/tiles, trace roads/building footprints from satellite imagery, or use their restricted content to create offline game geometry. Build distributable geometry from independently licensed sources such as OSM, open government data, field surveys, or original modelling.
- Do not commit downloaded raw map datasets to Git unless their size and license have been reviewed. Keep generated local data out of version control.

Useful policy references: [OpenStreetMap copyright and ODbL](https://www.openstreetmap.org/copyright), [Google Maps Platform terms](https://developers.google.com/maps/terms), and [Google Maps Platform FAQ](https://developers.google.com/maps/faq). Google Maps content generally cannot be bulk exported, cached/rehosted, or used to derive offline road/building geometry; use Google products only in the permitted manner. Google Earth imagery also remains subject to its applicable licensing/attribution terms.
