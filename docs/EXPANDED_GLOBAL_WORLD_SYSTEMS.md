# ONE WORLD — Expanded Global Systems & Asset Factory

Status: design/build specification for the separate factory branch. This is not a claim that these systems or world assets are already implemented.

## Product scope

ONE WORLD is intended to support a persistent, expandable life-simulation world across countries. The factory must produce modular, licensed, versioned game content rather than one enormous download.

### Global geography and identity
- World globe with country outlines, country names, borders where appropriate, oceans, major terrain forms and selectable regions.
- Every country and territory represented in a global country registry using ISO identifiers, localized/common names where available, continent/region, flag metadata, currency and administrative hierarchy.
- Nigeria is the first national milestone: 36 states plus FCT, then validated cities, towns, roads, buildings, transport, water, landmarks and districts.
- Administrative names and divisions must reflect each country's own structure. Do not label every country's subdivisions as states.
- Country flags are data-driven assets with source, licence and attribution metadata. Use original vector artwork or properly licensed public datasets; preserve flag proportions and avoid political alteration.
- Globe is a navigation/control element, not a static decoration. It should rotate smoothly, respond to drag/touch, highlight the active country/region, and animate a short rotation/transition when the player switches the world/map tab. Respect reduced-motion settings and low-end device performance. Use a lightweight shader/material or pre-generated low-poly globe; avoid expensive real-time Earth rendering.

### World transportation
- Road, rail, ferry, airport and air-route layers, built from licensed/open datasets and validated per region.
- Airports include identifiers, names, runway/terminal metadata where available, approach/ground access, passenger facilities and source provenance.
- Flight system can include scheduled route data only when the data source permits game use; otherwise use fictional schedules/routes generated from real airport geography.
- Aircraft catalogue: original or correctly licensed game-ready models (commercial, regional, cargo, private and emergency aircraft), with LODs, PBR materials, collision proxies, animation rigs for landing gear/doors/propellers where needed, sound metadata and performance budgets.
- Aircraft gameplay: boarding, ticketing, airport check-in/security gameplay, departure/arrival, route selection, flight time, cargo and passenger transport. Start with simplified flight simulation; do not imply a full flight simulator until implemented and tested.
- Include ships, ferries, buses, trains, taxis, motorcycles and other regionally appropriate transport as modular asset families.

### Equipment and fictional game combat content
- The content pipeline may support fictional or appropriately licensed game-world equipment and non-operational weapon props as entertainment assets.
- Asset records must include category, fictional/real-world status, source/licence, platform compatibility, polycount, texture budget, LODs, collision proxy and age/content rating.
- Do not create real-world weapon construction, modification, acquisition or tactical-use instructions. Game mechanics should be abstracted and designed around age rating, player safety and local law.
- Include non-violent alternatives and everyday tools/equipment; do not make weapons the centre of the life-simulation experience.

### Global asset catalogue
Each generated/imported asset should have:
- Stable asset ID, display name, country/region relevance, category and tags.
- Source URL, author, licence, attribution text, date acquired and modification history.
- GLB/glTF where suitable; optimized meshes, UVs, PBR base-colour/normal/roughness/metallic maps as appropriate.
- Collision proxy, LOD chain, scale/orientation metadata, pivot, animation metadata and target platform budgets.
- Thumbnail/preview, validation report, checksum, dependency list and asset version.
- No unlicensed extraction of Google Maps/Earth imagery, tiles, 3D buildings or proprietary models. Google products may only be used within their permitted terms and workflows; do not scrape or repackage their content.

Asset families include buildings, homes, shops, street furniture, roads, bridges, vegetation, terrain, landmarks, people, clothing, animals, vehicles, aircraft, vessels, airport equipment, signage, flags, interiors, tools, sports/recreation props and sound/ambience metadata.

## Factory production architecture

1. Discover source and licence.
2. Download or generate one bounded country/region package.
3. Preserve provenance and checksum.
4. Validate geometry, names, coordinate system, scale and topology.
5. Generate or import optimized meshes/materials and collision.
6. Produce LODs and platform variants.
7. Build chunk manifest and dependency graph.
8. Run automated data, asset, performance and compatibility tests.
9. Create preview and QA report.
10. Publish a versioned package to configured hosting only after approval.
11. Keep the active player version immutable; deliver updates as staged versions with rollback.

The factory should support queue, pause, resume, retry, cancel, priority, logs, progress, resource limits and safe recovery after interruption. Continuous background work must never replace a chunk currently in use.

## AI builder and local hardware strategy

- Provider-neutral agent interface: Ollama first if available, LM Studio as an alternate local OpenAI-compatible endpoint, and llama.cpp-compatible local endpoints where practical.
- Detect installed providers, test model health, check available memory and context limits, then select a configured model.
- Do not assume that one local model matches the reasoning quality of hosted Copilot models.
- Use small models for bounded edits and deterministic tools for downloads, validation, builds, tests, packaging and Git operations.
- Keep human approval for destructive edits, external publishing, payments, credentials, model downloads and cloud spending.
- Target the user's Intel Core i7-6700, 12GB RAM and Intel HD Graphics 530: low-poly assets, compressed textures, capped resolution, no mandatory ray tracing, limited shadows, streamed chunks and graceful fallback.

## Monetisation and in-world advertising

- Separate free community placements, standard paid placements and premium sponsorship inventory.
- Inventory can include billboards, bus shelters, shop signs, building façades, transport wraps, stadiums, events and public noticeboards.
- Provide an ad-free player option where appropriate. Ads must not interrupt core play or create pay-to-win advantages.
- Business portal: upload creative, select permitted placements/regions, choose campaign dates, preview, submit for moderation, pay through an approved payment provider, and view verified delivery metrics.
- Player-owned businesses may rent approved ad surfaces under clear rules and revenue accounting.
- Include ad safety, prohibited categories, age/region restrictions, moderation, consent/privacy, fraud detection, billing records, refunds and campaign pause controls.
- No payment processing or real-money revenue claims until a payment provider, compliance checks and backend verification are implemented.

## Quality gates and truthful progress

A country registry entry, boundary polygon, city point, flag, or downloaded map extract is not a completed playable country. Track distinct states:
- catalogued
- source available
- downloaded
- validated
- populated-place index ready
- regional map processed
- assets generated/imported
- playable chunk built
- gameplay QA passed
- performance QA passed
- approved for release

Never mark a country, aircraft, weapon/equipment asset, or feature "ready" without its required source, licence, validation and QA evidence.

## Integration lock

This specification belongs to the separate reusable factory. Do not alter or merge into the user's existing game until its repository is supplied, inspected, backed up, and the user explicitly approves a staged integration.
