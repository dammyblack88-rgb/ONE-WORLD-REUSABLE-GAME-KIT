# ONE WORLD — Remaining Production Roadmap

**Status:** Planning baseline for selective integration. This is not a claim that listed features are already implemented.
**Immediate playable target:** Maryland neighbourhood slice with a complete Maryland-to-Ikeja passenger mission.

## Stage 0 — Protect and understand the existing project
- Confirm the original repository and local working directory.
- Inspect branch, working tree, uncommitted changes, scripts, dependencies and current build.
- Create and verify a dated full backup before edits.
- Record existing NEPA lights/poles, buildings, maps, controls, player, physics, vehicles, saves and assets.
- Run baseline tests/build and preserve results.
- Create an integration branch or disposable copy.
- Produce a file-by-file architecture report before porting anything.
**Exit gate:** Verified backup, baseline result and approved integration map.

## Stage 1 — Maryland playable vertical slice
- Validate Maryland geographic data and road network.
- Preserve existing NEPA poles and lights.
- Replace cartoon buildings selectively with varied Nigerian building assets.
- Support walking, running, camera control and reliable collision.
- Add Keke/Danfo interaction: approach, enter, ride and exit.
- Implement one passenger fare mission from a verified Maryland pickup to a verified Ikeja destination.
- Ensure fare is paid once, mission state saves and interruption recovery works.
- Provide responsive desktop and mobile controls.
**Exit gate:** A new player can start, complete the mission and reload without losing mission/economy state.

## Stage 2 — Realistic African people
- Follow the REALISTIC_AFRICAN_CHARACTER_PIPELINE specification.
- Build male and female player options before mass NPC production.
- Validate skeleton, idle/walk/run, clothing deformation and GLB loading.
- Create a small varied Maryland cast: residents, commuters, drivers, conductors, traders and shopkeepers.
- Add persistent identity and curated variation to avoid clones.
**Exit gate:** Distinct, believable humans work in the live slice on target hardware.

## Stage 3 — Living neighbourhood
- NPC routines: home, work, shops, transport and rest.
- Pedestrian navigation, avoidance and safe road crossing.
- Traffic flow and vehicle spawning/despawning around the active area.
- Shops, market stalls, service locations and usable interaction points.
- Day/night, rain and selected environmental events.
- NEPA power state and street/building light behaviour.
- Traffic, people, shops, weather, vehicle and local ambience.
**Exit gate:** The neighbourhood feels active without simulating every NPC and vehicle at full cost.

## Stage 4 — Life simulation and progression
- Player needs and wellbeing that are engaging rather than tedious.
- Jobs, wages, business ownership, inventory and balanced economy.
- Housing, rent, utilities, construction and property interactions.
- Food, shopping, services and local travel.
- Missions, relationships, reputation and consequences.
- Save/load, recovery, settings and accessibility.
**Exit gate:** The player can complete meaningful gameplay loops beyond the first fare mission.

## Stage 5 — Geographic expansion
- Expand from Maryland to connected Lagos districts in verified geographic order.
- Stream and unload world tiles; do not load the whole city at once.
- Validate roads, building footprints, names and points of interest.
- Add Lagos Island, Ikeja, Surulere, Oshodi, Apapa, Lekki and other areas in planned packages.
- Add Nigerian states and FCT after the Lagos pipeline is stable.
- Add international regions only after the Nigeria pipeline is proven.
**Exit gate:** Each region is data-driven, tested and attributable; do not claim exact coverage without evidence.

## Stage 6 — Deeper systems
- Public transport networks and longer-distance travel.
- Airports/flights when world streaming and vehicle systems support them.
- Government, civic participation, campaigns and political careers as a researched simulation.
- Businesses, social systems, crime/police consequences and emergency services with appropriate safety and gameplay boundaries.
- Optional LAN/online multiplayer only after offline saves and authority/anti-cheat architecture are defined.
**Exit gate:** Each system has a working gameplay loop, persistence, UI and tests—not just a menu or placeholder.

## Stage 7 — Production polish and release
- Graphics profiles with real quality scaling and frame-time measurement.
- Audio mix, accessibility, onboarding, settings and controller support.
- Device compatibility and memory testing.
- Automated tests, asset validation and build checks.
- Credits, licences, attribution, privacy and save-data documentation.
- Release-candidate testing on desktop and actual Android devices.
- Publish only after explicit owner approval.

## Global engineering rules
- Preserve existing NEPA work and proven systems.
- Do not introduce duplicate renderers, physics engines, input managers or save systems.
- Use OpenStreetMap with required attribution/licence compliance. Do not scrape or redistribute proprietary Google Maps/Earth tiles or 3D assets as game assets; use permitted imagery only as reference.
- Use Blender for original or appropriately licensed assets; record provenance and licences.
- Use GLB/glTF runtime assets and mobile-conscious texture/material budgets.
- Build one feature, test it, record results, then proceed.
- Never claim GTA-level completion, exact city coverage, multiplayer readiness or device performance without evidence.
- No paid services, subscriptions, cloud spending or deployment without explicit approval.

## Immediate workstation actions
1. Confirm original repo URL and local folder.
2. Inspect status and baseline.
3. Back up and verify.
4. Read the Maryland MVP spec, Claude handoff and character pipeline.
5. Compare architecture and write the integration report.
6. Get owner approval for first file-level changes.
