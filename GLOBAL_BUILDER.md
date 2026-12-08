# ONE WORLD Global World Builder

This is the global expansion of the standalone ONE WORLD reusable game kit. It is a data-preparation pipeline, not a finished global 3D game.

## Geographic coverage model
- Countries and territories: global geoBoundaries gbOpen ADM0 catalog.
- First- to fifth-level administrative areas: ADM1–ADM5 where the source provides them. Names differ by country (states, provinces, regions, departments, counties, governorates, etc.).
- Populated places: GeoNames country dumps, including cities, towns and villages where catalogued.
- Detailed roads, buildings, transport, water and POIs: add country/region OSM extracts as a later, resumable stage. Do not request planet-scale Overpass data in one job.

## First run
Install Python 3.10+, open PowerShell in this folder, then run:
```powershell
py -3 tools/build_global.py --catalog
py -3 tools/build_global.py --country NGA --levels ADM0 ADM1 ADM2
py -3 tools/build_global.py --places-country NGA
```
The catalog command queries geoBoundaries global availability for ADM0–ADM5 and writes `data/world/catalog/global-admin-catalog.json`. It records availability rather than pretending every country has every administrative level.

## Download another country
Use its ISO-3 code:
```powershell
py -3 tools/build_global.py --country USA --levels ADM0 ADM1 ADM2
py -3 tools/build_global.py --places-country USA
```
Country boundaries are saved under `data/world/boundaries/ISO3/`; populated places are saved under `data/world/places/`.

## Large optional batch jobs
```powershell
py -3 tools/build_global.py --all-country-boundaries --levels ADM0 ADM1
py -3 tools/build_global.py --all-places
```
These jobs can take a long time, consume substantial disk space and be throttled. Run them deliberately, not as the first test. Existing outputs are skipped so interrupted runs can resume. For a low-storage computer, download only the country/region packages currently being built.

## Sources and licensing
- geoBoundaries gbOpen API: https://www.geoboundaries.org/api . Current API offers global availability metadata; coverage and available ADM levels vary. Retain each layer's downloaded source metadata and follow its specific license and attribution. Do not assume every country's layer has identical terms. See [API and documentation](https://www.geoboundaries.org/api). 
- GeoNames: https://www.geonames.org/ and https://www.geonames.org/export/ . Country downloads are CC BY 4.0; retain GeoNames attribution and the license notice.
- OpenStreetMap: https://www.openstreetmap.org/copyright . ODbL 1.0; show attribution and comply with share-alike obligations where applicable.
- Natural Earth can provide small-scale overview context; verify the release and public-domain terms at https://www.naturalearthdata.com/.
- Google Maps/Earth may be used only through permitted workflows for visual/context reference. Do not scrape/bulk-download restricted imagery or tiles, trace road/building geometry from imagery, or derive offline assets from restricted content.

## Accuracy and completeness
A country boundary, administrative polygon or populated-place point is source data, not a finished playable location. Country records and ADM levels must be checked for source coverage, date, geometry validity, boundary disputes, missing subdivisions and local naming. Cities are not automatically full 3D city environments. Use OSM/open-government/field-survey/original assets for detailed game geometry.

## Existing integration lock
The existing main ONE WORLD game must remain untouched until the separately documented Lagos and Nigeria completion gate in [COPILOT_HANDOFF.md](./COPILOT_HANDOFF.md) is passed and the user explicitly approves integration. Global expansion does not waive this gate.
