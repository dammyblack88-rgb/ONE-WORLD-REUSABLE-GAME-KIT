#!/usr/bin/env python3
"""Download Nigeria's ADM1 boundaries and optional OSM state extracts.

Boundary source: geoBoundaries gbOpen (check the downloaded metadata/license).
OSM source: OpenStreetMap Overpass API (ODbL; attribution required).
Google Maps/Earth content is deliberately not downloaded or converted by this tool.
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "data/nigeria/states.json"
BOUNDARY_DIR = ROOT / "data/nigeria/boundaries"
OSM_DIR = ROOT / "data/nigeria/osm/raw"
USER_AGENT = "ONE-WORLD-Nigeria-World-Builder/0.1 (local development)"
OVERPASS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
]

def request_json(url, timeout=120, data=None):
    headers = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    body = None
    if data is not None:
        body = urllib.parse.urlencode({"data": data}).encode()
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    req = urllib.request.Request(url, data=body, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as response:
        return json.loads(response.read().decode("utf-8"))

def norm(value):
    return re.sub(r"[^a-z0-9]+", "", str(value).lower())

def geometry_points(geometry):
    if not geometry:
        return
    coords = geometry.get("coordinates", [])
    stack = [coords]
    while stack:
        item = stack.pop()
        if isinstance(item, (list, tuple)) and len(item) >= 2 and all(isinstance(v, (int, float)) for v in item[:2]):
            yield item[0], item[1]
        elif isinstance(item, (list, tuple)):
            stack.extend(item)

def bbox_for(feature):
    points = list(geometry_points(feature.get("geometry")))
    if not points:
        raise ValueError("Boundary feature has no coordinates")
    xs, ys = zip(*points)
    return min(ys), min(xs), max(ys), max(xs)

def feature_name(feature):
    props = feature.get("properties") or {}
    for key in ("shapeName", "ADM1_NAME", "admin1Name", "name", "NAME_1", "state"):
        if props.get(key):
            return str(props[key])
    for value in props.values():
        if isinstance(value, str) and value.strip():
            return value
    return ""

def download_boundaries():
    print("Fetching geoBoundaries metadata for Nigeria ADM1…")
    meta = request_json("https://www.geoboundaries.org/api/current/gbOpen/NGA/ADM1/")
    url = meta.get("gjDownloadURL")
    if not url:
        raise RuntimeError("geoBoundaries response did not include gjDownloadURL")
    BOUNDARY_DIR.mkdir(parents=True, exist_ok=True)
    geojson = request_json(url)
    features = geojson.get("features", [])
    if not features:
        raise RuntimeError("No boundary features found in downloaded GeoJSON")
    (BOUNDARY_DIR / "nigeria-adm1.geojson").write_text(json.dumps(geojson), encoding="utf-8")
    (BOUNDARY_DIR / "source-metadata.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    print(f"Saved {len(features)} administrative polygons.")
    return features

def match_state(feature, units):
    candidate = norm(feature_name(feature))
    aliases = {
        "fct": "federalcapitalterritory",
        "abuja": "federalcapitalterritory",
        "federalcapitalterritoryabuja": "federalcapitalterritory",
    }
    candidate = aliases.get(candidate, candidate)
    if "federalcapitalterritory" in candidate:
        candidate = "federalcapitalterritory"
    for unit in units:
        wanted = norm(unit["name"])
        if candidate == wanted or (unit["slug"] == "fct-abuja" and candidate in {"fct", "abuja", "federalcapitalterritory"}):
            return unit
    return None

def build_index(features, units):
    found = {}
    for feature in features:
        unit = match_state(feature, units)
        if unit:
            found[unit["slug"]] = {
                "name": unit["name"], "capital": unit["capital"], "slug": unit["slug"],
                "region": unit["region"], "bbox_south_west_north_east": bbox_for(feature),
                "boundary_properties": feature.get("properties", {})
            }
    missing = [u["name"] for u in units if u["slug"] not in found]
    index_path = BOUNDARY_DIR / "state-index.json"
    index_path.write_text(json.dumps({"source":"geoBoundaries gbOpen NGA ADM1","states":found,"missing":missing}, indent=2), encoding="utf-8")
    print(f"Matched {len(found)}/{len(units)} state/territory boundaries.")
    if missing:
        print("Unmatched boundary names:", ", ".join(missing))
    if len(found) != len(units):
        raise RuntimeError("Boundary coverage is incomplete. Inspect state-index.json; do not silently mark missing units complete.")
    return found

def osm_query(bbox):
    south, west, north, east = bbox
    box = f"({south},{west},{north},{east})"
    return f"""[out:json][timeout:180];
(
  way["highway"]{box};
  way["building"]{box};
  way["landuse"]{box};
  way["natural"]{box};
  way["waterway"]{box};
  way["amenity"]{box};
  way["public_transport"]{box};
  way["railway"]{box};
  way["shop"]{box};
  way["tourism"]{box};
  relation["public_transport"]{box};
);
out body geom;"""

def download_osm_for_state(unit, boundary):
    OSM_DIR.mkdir(parents=True, exist_ok=True)
    destination = OSM_DIR / f"{unit['slug']}.json"
    if destination.exists() and destination.stat().st_size > 100:
        print(f"Already present, skipping {unit['name']}: {destination.name}")
        return
    query = osm_query(boundary["bbox_south_west_north_east"])
    last_error = None
    for endpoint in OVERPASS:
        try:
            print(f"Requesting OSM features for {unit['name']} (bounding-box extract)…")
            result = request_json(endpoint, timeout=240, data=query)
            result["_one_world_extract"] = {
                "unit": unit["name"], "method": "state bounding box; not polygon-clipped",
                "source": "OpenStreetMap contributors", "license": "ODbL 1.0",
                "overpass_endpoint": endpoint
            }
            destination.write_text(json.dumps(result), encoding="utf-8")
            print(f"Saved {len(result.get('elements', []))} OSM elements to {destination}")
            return
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError) as exc:
            last_error = exc
            print(f"Endpoint failed: {exc}", file=sys.stderr)
    raise RuntimeError(f"All Overpass endpoints failed for {unit['name']}: {last_error}")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--boundaries-only", action="store_true", help="Download and validate all 37 ADM1 boundaries (default).")
    parser.add_argument("--state", help="Download one state's OSM bounding-box extract after boundaries exist.")
    parser.add_argument("--all-osm", action="store_true", help="Download OSM extracts for all 37 units; can take a long time and may be rate-limited.")
    parser.add_argument("--force-boundaries", action="store_true", help="Re-download the boundary source.")
    args = parser.parse_args()
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    units = manifest["units"]
    if len(units) != 37:
        raise RuntimeError(f"Manifest should contain 37 units; found {len(units)}")
    index_file = BOUNDARY_DIR / "state-index.json"
    if args.force_boundaries or not index_file.exists():
        features = download_boundaries()
        index = build_index(features, units)
    else:
        index = json.loads(index_file.read_text(encoding="utf-8"))["states"]
        print(f"Using existing boundary index ({len(index)}/37 units).")
    if args.state:
        target = next((u for u in units if norm(u["name"]) == norm(args.state) or u["slug"] == args.state.lower()), None)
        if not target:
            raise SystemExit(f"Unknown state/territory: {args.state}")
        if target["slug"] not in index:
            raise SystemExit(f"No verified boundary available for {target['name']}. Run boundary download first.")
        download_osm_for_state(target, index[target["slug"]])
    elif args.all_osm:
        for unit in units:
            if unit["slug"] in index:
                download_osm_for_state(unit, index[unit["slug"]])
                time.sleep(8)  # polite pause between public Overpass requests
    else:
        print("Boundary foundation ready. Use --state Lagos to fetch one OSM extract, or --all-osm for all units.")

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"BUILD FAILED: {exc}", file=sys.stderr)
        raise SystemExit(1)
