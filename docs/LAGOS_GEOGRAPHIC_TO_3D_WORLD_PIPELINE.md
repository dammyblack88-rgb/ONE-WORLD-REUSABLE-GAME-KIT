# ONE WORLD — Lagos Geographic-to-3D World Pipeline

Status: production specification and integration contract. This document does not claim that photorealistic Lagos generation is already implemented.

## Visual target

Use the supplied Lagos street reference as the quality direction: recognisable Nigerian street proportions, continuous real road alignments, believable building massing, varied facades and roofs, Lagos transport, shopfronts, utility infrastructure, street furniture, vegetation, construction activity and everyday street life.

The target is a grounded, playable Lagos environment—not a generic city kit with Lagos labels pasted onto it.

## Non-negotiable geographic rules

1. Use OpenStreetMap (OSM) geometry and tags as the geographic base, subject to ODbL attribution and share-alike obligations where applicable.
2. Preserve source OSM element type and ID (node, way, relation) and source version/timestamp where available. Store the source dataset date and extraction bounds in every build manifest.
3. Never move a mapped road or building simply to make a scene look attractive. Any artistic adjustment must be an explicit, documented presentation layer and must not overwrite source geometry.
4. Distinguish mapped facts from inferred details. Building height, roof style, facade, use and condition must carry provenance such as osm-tag, surveyed, licensed-reference, or procedural-inference.
5. Do not claim that OSM alone supplies exact building appearance. Where a building lacks height or architectural tags, use a clearly marked procedural estimate until supported by licensed reference material.
6. Do not scrape Google Maps/Earth imagery, tiles, 3D buildings or proprietary map data. Use only sources whose terms permit the intended processing and distribution.
7. Retain OSM attribution in the game credits and relevant map/data information screens. Keep a per-source licence and attribution register for every external asset and dataset.

## Pipeline stages

### A. Source acquisition

- Acquire regional OSM extracts for the selected Lagos pilot area; support resumable updates rather than repeatedly downloading the whole planet.
- Keep raw source extracts immutable in a dated source cache.
- Record source URL/provider, retrieval timestamp, geographic bounds, licence, checksum and attribution text.
- Allow optional licensed survey/reference datasets to be registered independently. Never silently mix them into OSM provenance.

### B. Geographic normalisation

- Validate and repair geometry without changing source records.
- Transform longitude/latitude into a local metric projected coordinate system appropriate for Lagos (normally UTM zone 31N; validate each extraction extent).
- Retain original WGS84 coordinates alongside projected coordinates.
- Resolve OSM relations and multipolygon building footprints; handle holes, courtyards, invalid rings and duplicated ways.
- Build a road graph from road centre-lines, preserving road class, name, oneway, lanes, surface, bridge, tunnel and access tags when present.
- Preserve real road junctions and connectivity. Do not invent road links to hide missing source data.

### C. Stable world tiling

- Partition the pilot into deterministic metric tiles (initial default 250 m; configurable after profiling).
- Use stable tile IDs derived from projected grid coordinates, not array order.
- Assign each source feature to intersecting tiles with a deterministic ownership rule to prevent duplicate meshes at tile boundaries.
- Keep shared road edges and building footprints seamless across neighbouring tiles.
- Generate a manifest with tile bounds, source date, feature counts, warnings, checksums and build version.
- Support incremental rebuilds: changed source features invalidate only affected tiles and their immediate dependencies.

### D. Roads and public realm

- Generate road surfaces from actual centre-lines and available width/lane tags; where width is absent, use documented class-based estimates.
- Build junctions, kerbs, sidewalks/footpaths, crossings, medians and drainage only where supported by source tags or explicitly labelled procedural rules.
- Preserve named roads and street labels from source data.
- Add Lagos-specific props as a separate authored layer: danfo stops, bus shelters, kiosks, market stalls, utility poles, overhead wires, streetlights, drains, signage and roadside activity.
- Props must not obstruct the mapped drivable corridor or critical pedestrian access.

### E. Buildings and architectural variation

For each mapped building footprint:
- Preserve the footprint and source OSM ID.
- Read available building, building:levels, height, roof:shape, roof:levels, roof:material, building:material, addr:*, name and relevant use tags.
- Prefer explicit measured height; otherwise derive a documented level-based estimate; otherwise use a low-confidence building-type prior.
- Generate a building mass that follows the footprint, including courtyards and holes.
- Use a deterministic architectural style assignment based on neighbourhood context and available tags, not random per rebuild.
- Add facade modules, balconies, window/door patterns, roof parapets, roof tanks, gates, perimeter walls and shopfronts as appropriate.
- Vary residential, mixed-use, commercial, industrial, institutional and religious structures only where source tags or local reference evidence support the classification.
- Never imply a procedural facade is a surveyed photograph of the actual building.

### F. Lagos asset and life layer

Create modular, licence-tracked asset families for:
- Compound houses, face-me-I-face-you blocks, tenements, room-and-parlour houses and bungalows.
- Shops, kiosks, markets, workshops, filling stations and commercial frontages.
- Danfo buses, BRT-style buses, keke, motorcycles, cars, trucks and construction vehicles.
- Water tanks, boreholes, generators, AC units, satellite dishes, laundry, bins, drains and utility equipment.
- Roadside signs, billboards, traffic lights, streetlights, poles and overhead cables.
- Pedestrians, vendors, conductors, drivers, customers and construction workers.

Use authored or properly licensed GLB assets. Record asset author, source URL, exact licence, attribution, modification status, texture dependencies and redistribution permissions. “Free download” is not proof of commercial redistribution rights.

### G. Rendering and performance

- Target low-end integrated graphics and Android first; desktop quality may scale upward.
- Use instancing for repeated props, shared materials, texture atlases, LODs, frustum/occlusion culling and chunk streaming.
- Prefer baked lighting and lightweight materials; shadows and expensive effects are optional quality tiers.
- Avoid loading the entire city at once. Stream tiles around the player and release distant tile resources.
- Keep collision geometry separate and simpler than render geometry.
- Define measurable budgets per active tile for draw calls, triangles, texture memory, GLB bytes and CPU build time. Record actual profiling results before raising budgets.
- Ensure a missing optional asset never prevents the tile or game from loading.

## Data contract

Each generated feature should retain:
- source: provider, dataset date, element type, element ID, source version and licence.
- geometry: source WGS84 geometry plus normalised local geometry reference.
- properties: original relevant source tags, without silently rewriting them.
- inference: generated values, method, confidence and rule/version.
- render: asset/style key, LOD references and material family.
- tile: stable tile ID and neighbouring tile dependencies.

Each tile manifest should include schema version, world/build version, projection, geographic bounds, source manifests, feature counts by type, warnings, generated asset references and checksums.

## Quality gates

A Lagos tile is not considered production-ready until:
1. Road geometry aligns with the source within a documented tolerance.
2. Building footprints preserve source geometry and do not overlap due to triangulation errors.
3. Road graph connectivity and one-way direction are validated.
4. Tile boundaries join without visible cracks or duplicate geometry.
5. Names and source attribution survive export.
6. Inferred building heights and categories are clearly identified in metadata.
7. The tile loads and unloads without leaks or save corruption.
8. Performance is measured on the target low-end desktop and representative Android device.
9. Human review compares the result against permitted ground-reference material for the same location.

## Pilot order

Build and validate one compact, connected mainland pilot before expanding:
1. Maryland and its connected road network.
2. Adjacent Ikeja/Ojota corridors as source coverage permits.
3. Continuous mainland corridors and their bridges/approaches.
4. Lagos Island, Victoria Island, Ikoyi and Lekki connections.
5. Expand to the remaining Lagos area only after the pilot passes the quality gates.

Do not label a district complete merely because its boundary polygon or place-name record exists. Completion means roads, building footprints, tile continuity, attribution, rendering and gameplay checks have passed.

## Integration with the existing ONE WORLD game

- This pipeline remains in the reusable kit until the original project is backed up and inspected.
- Do not replace the original map generator, scene, saves, controls or asset paths.
- First produce an adapter that maps generated tile manifests into the existing game's world/chunk interface.
- Keep the current OSM generator available until the new adapter has passed side-by-side comparisons.
- Import one pilot tile behind a feature flag; test collision, player movement, vehicle navigation, save/load and mobile performance.
- Preserve a rollback path and never migrate user saves as part of a map-rendering change.
- Respect the repository's existing mandatory integration lock and obtain explicit user approval before modifying the original project.

## Current implementation truth

The reusable repository already contains geography catalogues and a separate donor gameplay foundation. This document defines the next pipeline work; it does not mean that the complete Lagos OSM-to-photorealistic 3D conversion, licensed asset library, or original-game integration has been completed.

## Implemented variation foundation (2026-12-08)

The reusable kit now includes `game/systems/lagos-building-appearance.js` and automated tests. It deterministically infers a building category, facade palette, accent, roof type/material, window pattern, optional balcony/shopfront/roof tank/satellite dish/AC, condition, floors and estimated height from a stable source ID, OSM tags, neighbourhood and seed. Explicit OSM height and level tags take precedence. Every inferred property carries provenance and a confidence label; procedural appearance is never labelled surveyed truth.

The procedural compound visual adapter now consumes this appearance system for its individual room facades, varying paint, roof, windows and selected wear/details, and exposes the generated appearance metadata for inspection. Its test checks that the rendered compound has multiple facade colours. This is a first variation foundation, not yet the full OSM-footprint city renderer: building extrusion from arbitrary mapped polygons, neighbourhood-wide architecture rules, high-quality licensed GLB facade assets and the complete Lagos street pipeline remain future work.

## OSM tile builder foundation (2026-12-08)

Added `game/systems/lagos-osm-world.js`. It accepts an OSM-derived GeoJSON FeatureCollection and builds deterministic metric tile manifests (default 250 m) containing mapped building polygon rings and road centre-line segments. It retains OSM element IDs/tags, emits OSM attribution/licence metadata, uses explicit building levels/heights when present, attaches the deterministic building-appearance inference, and records road-width provenance (tagged width, lane-derived estimate or road-class estimate). It validates tile manifests and reports malformed building rings as warnings.

Automated tests were added in `game/tests/lagos-osm-world.test.js` for deterministic output, footprint/source-ID retention, road width provenance and invalid input. The builder is currently a data-preparation layer: it does not yet create Three.js meshes for arbitrary OSM footprints, implement cross-tile road clipping/ownership, fetch OSM extracts, or connect to the original game's map loader. A real Maryland extract and side-by-side comparison are still required before claiming geographic coverage or visual fidelity.


## Three.js OSM tile rendering foundation (2026-12-08)

Implemented in `game/systems/lagos-osm-tile-visual.js`:
- Extrudes mapped building outer footprints into lightweight Three.js meshes using inferred or mapped height.
- Carries inner footprint rings as shape holes where supplied by the tile manifest.
- Uses shared Lambert materials keyed by facade/roof colour; no shadows, textures, or post-processing.
- Builds road ribbon geometry from each mapped centre-line and its width metadata.
- Retains OSM source IDs, road names/classes, width provenance, and building appearance metadata on mesh userData.
- Exposes explicit geometry/material disposal and options to omit roads or buildings.

Validation added in `game/tests/lagos-osm-tile-visual.test.js`. GitHub Actions run for the renderer commit passed. The subsequent test commit is still running at the time of this documentation update.

Known limitations remain: road segments are currently independent ribbons without junction caps, lane markings, pavements, kerbs, drains, or intersection stitching; buildings are simple extrusions without detailed facade openings, balconies, compound walls, or asset dressing; tile ownership is centroid-based and no neighbour streaming/culling or collision/navigation integration exists. The current local projection is equirectangular and intended for a small pilot area, not a city-wide metric coordinate system. MultiPolygon support currently selects its first polygon component. A production import adapter, robust clipping/seam handling, UTM/local projection policy, and real-world validation against reference imagery are still required.


## Road junction and pavement rendering increment (2026-12-08)

The OSM tile renderer now adds lightweight pavement strips to both sides of each rendered road ribbon and creates small road-surface patches where different mapped road centre-lines intersect. Junction candidates are deduplicated, and bridge/tunnel/layer metadata is used to avoid joining grade-separated crossings. Endpoint intersections are included because OSM road ways often meet at shared nodes. Pavements are deliberately separate meshes and carry source-road metadata.

This is a first geometry pass, not finished road engineering: pavement strips currently use segment quads and are not yet trimmed or miter-joined at corners and junctions; junction patches are circular approximations rather than lane-aware intersection polygons; crossings, kerbs, tactile paving, drains, markings and traffic control are not implemented. The renderer still needs visual review against an actual Maryland OSM extract and performance profiling on the target desktop and Android phone.


## Road-grade metadata preservation (2026-12-08)

The OSM tile builder now carries bridge, tunnel, numeric layer, access and lane-count metadata into each road record. This is required by the renderer's grade-separation check; without it, bridge/tunnel distinctions in the source tags would be lost before junction generation. Automated builder coverage checks that these fields survive conversion. Missing tags remain unknown/default rather than being treated as surveyed facts.
