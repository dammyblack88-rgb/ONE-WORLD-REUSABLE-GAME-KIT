#!/usr/bin/env python3
"""Global ONE WORLD geography catalog and country package downloader.

Boundaries: geoBoundaries gbOpen (per-layer source/license metadata is retained).
Populated places: GeoNames country dumps (CC BY 4.0; attribution required).
This script downloads source data only. It does not create finished 3D game worlds.
"""
import argparse
import csv
import io
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "data" / "world"
CATALOG = BASE / "catalog"
BOUNDARIES = BASE / "boundaries"
PLACES = BASE / "places"
GEO_API = "https://www.geoboundaries.org/api/current/gbOpen"
GEONAMES = "https://download.geonames.org/export/dump"
USER_AGENT = "ONE-WORLD-Global-World-Builder/0.1 (local development)"
LEVELS = ("ADM0", "ADM1", "ADM2", "ADM3", "ADM4", "ADM5")


def get_bytes(url, timeout=180):
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.read()


def get_json(url):
    return json.loads(get_bytes(url).decode("utf-8"))


def slug(value):
    value = re.sub(r"[^a-z0-9]+", "-", str(value).lower()).strip("-")
    return value or "unnamed"


def iso3_of(record):
    return str(record.get("boundaryISO") or record.get("boundaryISO3") or "").upper()


def name_of(record):
    return str(record.get("boundaryName") or record.get("shapeName") or record.get("name") or iso3_of(record))


def download_catalog():
    CATALOG.mkdir(parents=True, exist_ok=True)
    catalog = {"source": "geoBoundaries gbOpen current API", "levels": {}, "countries": {}, "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
    for level in LEVELS:
        print(f"Loading global {level} availability…")
        payload = get_json(f"{GEO_API}/ALL/{level}/")
        records = payload if isinstance(payload, list) else payload.get("data", [])
        catalog["levels"][level] = records
        if level == "ADM0":
            for record in records:
                code = iso3_of(record)
                if code and len(code) == 3:
                    catalog["countries"][code] = {
                        "iso3": code,
                        "name": name_of(record),
                        "slug": slug(name_of(record)),
                        "available_levels": []
                    }
        for record in records:
            code = iso3_of(record)
            if code in catalog["countries"]:
                catalog["countries"][code]["available_levels"].append(level)
        print(f"  {len(records)} records")
        time.sleep(1)
    path = CATALOG / "global-admin-catalog.json"
    path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved {len(catalog['countries'])} country/territory records to {path}")
    return catalog


def load_catalog(refresh=False):
    path = CATALOG / "global-admin-catalog.json"
    if refresh or not path.exists():
        return download_catalog()
    return json.loads(path.read_text(encoding="utf-8"))


def boundary_metadata(iso3, level):
    url = f"{GEO_API}/{urllib.parse.quote(iso3)}/{level}/"
    try:
        result = get_json(url)
    except urllib.error.HTTPError as exc:
        if exc.code == 404:
            return None
        raise
    return result if isinstance(result, dict) else None


def download_country_boundaries(iso3, levels, catalog):
    country = catalog["countries"].get(iso3)
    if not country:
        raise RuntimeError(f"{iso3} is not in the current global ADM0 catalog. Refresh the catalog.")
    folder = BOUNDARIES / iso3
    folder.mkdir(parents=True, exist_ok=True)
    completed = []
    for level in levels:
        destination = folder / f"{level.lower()}.geojson"
        metadata_path = folder / f"{level.lower()}-source-metadata.json"
        if destination.exists() and destination.stat().st_size > 100 and metadata_path.exists():
            print(f"Already downloaded: {iso3} {level}")
            completed.append(level)
            continue
        metadata = boundary_metadata(iso3, level)
        if not metadata:
            print(f"Not available: {iso3} {level}")
            continue
        url = metadata.get("gjDownloadURL")
        if not url:
            print(f"No GeoJSON download URL: {iso3} {level}")
            continue
        print(f"Downloading {country['name']} {level}…")
        raw = get_bytes(url, timeout=300)
        geojson = json.loads(raw.decode("utf-8"))
        if geojson.get("type") not in ("FeatureCollection", "Feature") or not geojson.get("features", [geojson] if geojson.get("type") == "Feature" else []):
            raise RuntimeError(f"Invalid/empty GeoJSON for {iso3} {level}")
        destination.write_text(json.dumps(geojson, ensure_ascii=False), encoding="utf-8")
        metadata_path.write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding="utf-8")
        completed.append(level)
        print(f"  Saved {destination}")
        time.sleep(1)
    report = {"iso3": iso3, "country": country["name"], "requested_levels": list(levels), "downloaded_levels": completed, "missing_levels": [x for x in levels if x not in completed], "status": "complete" if len(completed) == len(levels) else "partial"}
    (folder / "build-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


def geonames_country_codes():
    text = get_bytes(f"{GEONAMES}/countryInfo.txt").decode("utf-8")
    result = {}
    for line in text.splitlines():
        if not line or line.startswith("#"):
            continue
        fields = line.split("\t")
        if len(fields) > 2:
            result[fields[2].upper()] = {"iso2": fields[0].upper(), "name": fields[4]}
    return result


def download_places(iso3, iso2, country_name):
    PLACES.mkdir(parents=True, exist_ok=True)
    destination = PLACES / f"{iso3}.geojson"
    if destination.exists() and destination.stat().st_size > 100:
        print(f"Already present: {destination}")
        return destination
    archive = get_bytes(f"{GEONAMES}/{iso2}.zip", timeout=300)
    features = []
    with zipfile.ZipFile(io.BytesIO(archive)) as zf:
        txt_name = next((n for n in zf.namelist() if n.lower().endswith(".txt")), None)
        if not txt_name:
            raise RuntimeError(f"GeoNames archive for {iso2} has no text data")
        with zf.open(txt_name) as stream:
            wrapper = io.TextIOWrapper(stream, encoding="utf-8")
            for row in csv.reader(wrapper, delimiter="\t"):
                if len(row) < 19 or row[6] != "P":
                    continue
                try:
                    lon, lat = float(row[5]), float(row[4])
                except ValueError:
                    continue
                features.append({
                    "type": "Feature",
                    "id": row[0],
                    "geometry": {"type": "Point", "coordinates": [lon, lat]},
                    "properties": {
                        "geonameid": row[0], "name": row[1], "ascii_name": row[2],
                        "feature_code": row[7], "country_code": row[8],
                        "admin1_code": row[10], "admin2_code": row[11],
                        "population": int(row[14]) if row[14].isdigit() else None,
                        "timezone": row[17], "source": "GeoNames"
                    }
                })
    collection = {"type": "FeatureCollection", "name": country_name, "features": features,
                  "metadata": {"source": "GeoNames country dump", "license": "CC BY 4.0",
                               "attribution": "GeoNames (https://www.geonames.org/)", "iso3": iso3, "iso2": iso2}}
    destination.write_text(json.dumps(collection, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {len(features)} populated-place points: {destination}")
    return destination


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--catalog", action="store_true", help="Fetch global country and ADM0–ADM5 availability catalog.")
    parser.add_argument("--refresh-catalog", action="store_true", help="Refresh the global availability catalog.")
    parser.add_argument("--country", help="Download administrative boundary levels for one ISO-3 country code, e.g. NGA, USA, GBR.")
    parser.add_argument("--levels", nargs="+", choices=LEVELS, default=["ADM0", "ADM1", "ADM2"], help="Boundary levels to download (default: ADM0 ADM1 ADM2).")
    parser.add_argument("--all-country-boundaries", action="store_true", help="Download requested levels for every catalog country/territory; very large and slow.")
    parser.add_argument("--places-country", help="Download populated places for one ISO-3 country code using GeoNames.")
    parser.add_argument("--all-places", action="store_true", help="Download populated-place files for all countries with GeoNames ISO mappings; very large.")
    args = parser.parse_args()

    if args.catalog or args.refresh_catalog:
        download_catalog()
        return
    catalog = load_catalog()
    if args.country:
        code = args.country.upper()
        report = download_country_boundaries(code, args.levels, catalog)
        print(json.dumps(report, indent=2))
    elif args.all_country_boundaries:
        for code in sorted(catalog["countries"]):
            try:
                report = download_country_boundaries(code, args.levels, catalog)
                print(f"{code}: {report['status']}")
            except Exception as exc:
                print(f"FAILED {code}: {exc}", file=sys.stderr)
            time.sleep(3)
    if args.places_country or args.all_places:
        mappings = geonames_country_codes()
        selected = [args.places_country.upper()] if args.places_country else sorted(catalog["countries"])
        for code in selected:
            country = catalog["countries"].get(code)
            if not country:
                print(f"Unknown ISO-3 code: {code}", file=sys.stderr)
                continue
            mapping = mappings.get(code)
            if not mapping:
                print(f"No GeoNames country mapping for {code}; skipping")
                continue
            try:
                download_places(code, mapping["iso2"], country["name"])
            except Exception as exc:
                print(f"FAILED places {code}: {exc}", file=sys.stderr)
            time.sleep(2)
    if not any((args.country, args.all_country_boundaries, args.places_country, args.all_places)):
        print("Catalog ready. Try --country NGA --levels ADM0 ADM1 ADM2 or --places-country NGA.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"GLOBAL BUILD FAILED: {exc}", file=sys.stderr)
        raise SystemExit(1)
