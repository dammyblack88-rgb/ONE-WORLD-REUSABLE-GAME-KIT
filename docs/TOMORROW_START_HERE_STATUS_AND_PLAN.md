# TOMORROW — Start Here (ONE WORLD)

This file is the handoff checklist for the coding agent. Read it before changing code.

## Repositories and safety

**Donor / reusable kit:** https://github.com/dammyblack88-rgb/ONE-WORLD-REUSABLE-GAME-KIT/tree/factory-foundation  
**Donor branch:** `factory-foundation`  
**Expected existing local game:** `C:\OneWorldGame` (verify this exists; do not assume)  
**Expected existing game engine:** Vite + Three.js + cannon-es, but inspect the actual current files and package versions first.

The donor is a separate foundation. It is NOT the main game and must never replace the original game. The existing game is the source of truth for its Lagos map, player controller, vehicles, save data, assets and current gameplay.

## Current donor implementation inventory

### Present in donor (implemented at starter/foundation level)
| System | Current state | Important limits |
|---|---|---|
| Third-person street scene | Present | Small procedural blockout; not AAA art |
| Desktop movement/camera | Present | Basic keyboard and drag camera |
| Mobile movement | Present | Touch joystick and touch actions |
| Danfo | Present | Basic local enter/drive/exit loop |
| Starting economy | Present | Starts with ₦0 |
| Needs and kiosk | Present | Simplified hunger/thirst and food/water |
| Jobs | Present | Three starter jobs and destination markers; donor coordinates are temporary |
| Opportunity director | Present | Paced optional leads; not a large authored mission system |
| Rent and utilities | Present | Simulated daily rent and grid bill |
| Cooking gas | Present | Refill flag; no detailed consumption yet |
| Solar | Present | Simplified bill avoidance; no battery/wiring simulation |
| House construction | Present | Foundation/walls/roof stages in donor handoff; verify exact current implementation and tests before porting |
| Character creator | Present | Name, skin palette and clothing palette; no photo likeness |
| Save/load | Present | Local browser save; must be migrated into host save system |
| Screenshot capture | Present | PNG and native share sheet where supported |
| PWA/offline shell | Present | Requires first successful load; browser storage dependent |
| Globe/country/state catalogue | Present | Lightweight globe treatment/catalogue; NOT a fully modelled Earth navigation experience |
| Nigeria states data | Present | State catalogue data; not 37 fully playable locations |
| LAN helper | Experimental | WebRTC offer/answer helper only; not connected to game state/UI and not verified on two devices |
| Tests/build | Present | Node tests and Vite production build in CI |

### Exists elsewhere in donor but is not the playable street scene
- `src/core/entity-registry.js`, `src/core/event-bus.js`
- `src/integration/world-adapter.js`
- `src/systems/economy.js`, `needs.js`, `traffic.js`
- `test/systems.test.js`
- `tools/build_global.py`, `tools/build_nigeria.py`
- `data/nigeria/states.json`

Inspect whether these modules are prototypes, tested utilities or connected to runtime before using them. Do not assume the global builder produces complete playable countries.

## Not implemented / not production-ready
- Premium cinematic visual quality or GTA-level fidelity.
- A genuinely detailed, touch-rotatable 3D Earth with country-to-city-to-street zoom and transitions.
- Full, verified Lagos coverage in this donor; it is only a compact procedural scene.
- Complete 36 states + FCT as playable, authored regions; global cities/countries as playable worlds.
- A fully authored default story campaign, branching cast and cinematic missions.
- A full endless simulation with deep NPC schedules, relationships, traffic AI, economy, property market and emergent events.
- Story Exchange: publish, download and replay another player's story run.
- Achievement/progression service.
- Guest-first profile architecture with optional secure account, cloud save and account recovery.
- Real-money creator rewards, payout, KYC/tax/fraud/legal systems. Do not advertise cash earning as available.
- Full weapon inventory/combat system. Any future weapons are fictional in-game equipment only, age/rating-aware, balanced and never a real-world marketplace.
- Aircraft, airport/airline systems, ships and complete transport network.
- Working LAN multiplayer; internet multiplayer; authoritative server; anti-cheat; moderation.
- Video recording, replay editor, livestreaming and direct social API posting/replies. Current capture is screenshot-only.
- High quality interiors, custom character animation, voice acting, soundscape and cinematics.

## Required order of work tomorrow

### Phase 0 — Preserve and inspect (mandatory; no feature coding yet)
1. Confirm the real existing game path. If `C:\OneWorldGame` is absent, ask the owner to locate it; do not create an empty replacement.
2. Record `git status`, current branch, latest commit, package files, project structure and uncommitted changes.
3. Make a timestamped full backup outside the project folder. Include uncommitted work and local map data. Do not overwrite an earlier backup.
4. If the original folder is not a Git repository, preserve it as a full backup first; initialize Git only on a separate copy if needed and with owner approval.
5. Create a separate integration branch in the original repository (never work directly on main).
6. Read `docs/INTEGRATION_HANDOFF.md`, `docs/PREMIUM_OPEN_WORLD_PRODUCT_BLUEPRINT.md`, this file and `docs/COPILOT_INTEGRATION_PROMPT.md`.
7. Produce a concise architecture report and a file-by-file integration plan. Wait for approval before any destructive or broad edits.

### Phase 1 — Port the safest reusable gameplay systems
Priority order:
1. Save migration adapter (preserve all old saves; backup and rollback).
2. Economy/needs/jobs as engine-independent modules where possible.
3. Optional paced opportunity director connected to real map POIs and existing interaction system.
4. Construction stages and rent/utilities, using the real world/property interaction system.
5. Avatar appearance settings (do not add photo/biometric capture).
6. Screenshot capture.
7. Tests and desktop/mobile smoke checks.

Do not copy donor `game/main.js`, `game/index.html` or `game/style.css` over the original. Adapt the logic and UI to the existing game architecture.

### Phase 2 — Replace generic UI with the product experience
- Keep normal play full-screen and world-first.
- No generic web dashboard or permanent generic tab bar.
- Use contextual in-world interactions: phone, wallet, map, vehicle dashboard, wardrobe, property documents, noticeboard/radio and pause settings.
- Build the rotating globe as a dedicated 3D navigation scene with touch drag, inertia, zoom and country/region/city selection.
- Mark only built and tested regions as playable.
- Use premium composition, materials, lighting, animation and sound while preserving the Intel HD 530 / 12GB performance budget.

### Phase 3 — New content systems (separate milestones)
- Story Mode and Living Sandbox as separate selectable modes/save slots.
- Author a short, high-quality opening story chapter; story remains optional.
- Achievements and meaningful non-pay-to-win unlocks.
- Consent-based story replay packages sandboxed from the recipient's primary save.
- LAN multiplayer only after real two-device tests.
- Online features/accounts/rewards only after security, privacy, moderation and compliance design.

## Tomorrow's first test gate
Before merging anything, demonstrate:
- Existing game launches and the original Lagos map is still present.
- Existing save loads unchanged.
- A new player can start with ₦0.
- A job can be accepted, physically completed at a real POI and paid once.
- Rent/utility/material transactions persist across reload.
- Old save migration and rollback are tested.
- Build and tests pass.
- No material FPS regression on the target desktop.

## Agent rules
- Work in small, reviewable commits. One system at a time.
- No paid services, subscriptions, hosted AI, cloud spending or model downloads.
- No huge asset/model downloads without approval.
- No fake UI, fake playable countries, fake multiplayer, fake payouts or placeholder features represented as complete.
- No Google Maps/Earth tile or 3D asset scraping. Follow OSM ODbL attribution and source licences.
- Never delete/replace original maps, files, save keys or dependencies without explaining the reason and receiving approval.
- After each phase, report changed files, tests run, failures, remaining gaps and exact next step.


## Phone-session additions (2026-12-08)

The following systems were added after the original inventory above. Check the latest Actions run before treating the combined build as validated.

- `game/systems/achievements.js`: event-driven achievement catalogue, counters, unlock state and progress. Connected to the donor runtime for first start, first paid job, first rent payment, completed home and first story chapter. State is saved with the local sandbox save.
- `game/systems/story-mode.js`: optional authored Lagos opening chapter with branching choices and multiple outcomes. It is not forced on sandbox players.
- `game/systems/story-replay.js`: validated, bounded replay export/import format containing chapter/scene/choice IDs only; no player profile or private identity fields.
- `game/main.js` and `game/index.html`: a diegetic phone panel exposes the optional story and achievement list. Story slot is stored separately from sandbox progress. Completed story can export a JSON replay file.
- `game/systems/globe-scene.js`: real Three.js sphere scene with procedural Earth map texture, atmosphere, star field, drag rotation and inertia. It reuses the existing renderer rather than creating a second WebGL context, important for mobile devices.
- World panel now moves the existing renderer canvas into the globe viewport and switches render scenes. Needs real Samsung A06 touch testing and visual QA; do not call the globe fully geographic or satellite-accurate. Its texture is an original stylised procedural illustration, not a GIS map.

### New limitations to keep explicit
- Story Replay is a portable choice-log package, not yet a full deterministic recording of NPC/world simulation, and there is no public upload/download service or moderation pipeline.
- Achievements are local-save achievements only; no server verification, cross-device sync, leaderboards or payout programme.
- The globe is now an actual 3D rotating sphere but country selection is still the existing catalogue UI; no real country boundary data, city-level globe picking, satellite imagery or travel streaming is connected yet.
- Story UI currently uses simple buttons in a phone panel; it still needs authored cinematic presentation, audio and integration into the main game's interaction language.


## Guest save portability added (2026-12-08)

- `game/systems/guest-backup.js`: versioned JSON backup envelope for the local Living Sandbox save and separate optional story slot. It validates the save shape, caps file size, and rejects unknown formats.
- `game/tests/guest-backup.test.js`: round-trip, invalid format/save and oversized-file tests.
- `game/index.html` + `game/main.js`: phone controls export a full guest backup or restore one from a selected JSON file. Before import, the current device save and story slot are copied to a timestamped local safety key. Failed imports restore the prior values. No account or cloud service is required.
- Important limitation: this is a manual file transfer between devices, not cloud sync or account recovery. The player must keep the exported file somewhere safe. Browser storage can still be cleared by the user or operating system; the export is the portable backup.
- Device QA is still required, including Android file picker behavior on Samsung A06. CI passing does not prove the phone UI works.


## Shared story replay viewer added (2026-12-08)

- `game/systems/story-replay.js` now validates every imported choice against the authored chapter graph and confirms the final ending. A replay with impossible/out-of-order choices or a mismatched ending is rejected.
- `game/tests/story-replay.test.js` covers valid paths, unavailable choices and ending mismatch.
- `game/main.js` + `game/index.html` + `game/style.css` add an in-phone import and read-through viewer for another player's replay file. It displays the authored scene text and the choices in sequence; it does not overwrite the recipient's story or Living Sandbox.
- This is a portable narrative replay viewer only. It does not reproduce another player's real-time movement, NPC simulation, combat or full gameplay world. There is no public story hosting, discovery feed, moderation or multiplayer service yet.


## Latest phone-session validation

- Latest validated commit: `ecb29640ab1e55d8c030cdbac8903965a1ec6624`
- GitHub Actions run 87: https://github.com/dammyblack88-rgb/ONE-WORLD-REUSABLE-GAME-KIT/actions/runs/48152407155
- JavaScript syntax check: passed.
- Repository tests: passed.
- Production/offline-ready build: passed.
- Standalone artifact: `one-world-standalone-build` (available from the Actions run; expires 2026-12-22).
- This validates syntax, unit tests and build in GitHub CI. It does not validate the Android file picker, Samsung A06 performance, touch behavior or visual quality on a physical device.


## Geographic destination navigation milestone (2026-12-08)

- Added `game/systems/world-geography.js` with a curated list of 10 country-centre coordinates and all 36 Nigerian states plus FCT (37 approximate state-centre coordinates).
- Added tests in `game/tests/world-geography.test.js` for catalogue coverage, coordinate ranges, fallback behavior and clear availability labels.
- The globe now has `focusOn(latitude, longitude)`: selecting a country/state rotates the 3D sphere toward its approximate centre, changes zoom slightly and displays a highlighted marker.
- The world selector is connected to the country/state catalogue. Lagos is the initial Nigeria selection. A status notice explicitly distinguishes the starter-scene catalogue from destinations that are not playable.
- These are approximate geographic centres for navigation previews, not official administrative boundaries, surveyed coordinates, street data or satellite imagery. The globe's land texture is still a stylised illustration; it is not an accurate country-boundary map.
- Selecting a destination does not teleport the player or claim the destination is playable. Full state/city packages, licensed boundary datasets, GIS-to-globe mapping, street navigation and world streaming remain future work.
- Physical Android touch/performance QA remains outstanding.


## Household power simulation foundation added (2026-12-08)

- Added `game/systems/power-system.js`, an engine-independent deterministic simulation for grid availability, solar generation, generator fuel use, battery charge/discharge, outage duration and unserved household demand.
- Includes explicit installation costs for solar, generator and battery; installation does not grant free fuel or battery charge. Generator refuelling is an explicit separate action.
- Includes bounded inputs and a summary API for later in-world phone/property UI integration.
- Added `game/tests/power-system.test.js` covering installation, duplicate installs, daytime solar, battery outage bridging, exhausted batteries, generator fuel consumption/refuelling and invalid inputs.
- Important: this is a tested simulation module, not yet connected to the playable UI, save format, appliance loads, electrical wiring or the existing solar button. Do not claim a functioning in-game generator/battery system until those integrations and device tests are completed.
- Next integration step: inspect and adapt the donor's existing rent/solar/gas save fields; migrate without losing old saves; then add contextual property/phone controls for installation, refuelling and household load priorities.


## Lagos household life and UNILAG reference milestone (2026-12-08)

- Added `game/systems/neighborhood-grid.js`: deterministic NEPA outage, restoration and voltage-flicker events; outage reactions; delayed automatic generator start; delayed generator shutdown when public power returns; manual/automatic generator mode. Text reactions include compound/neighbour chatter, including a neighbour calling out that NEPA has restored power. This is a simulation module, not yet connected to the runtime, NPC voice/audio, street lights or power assets.
- Added `game/tests/neighborhood-grid.test.js` for outage, restoration, delayed switching, flicker and manual mode.
- Added `game/systems/lagos-housing.js`: face-me-I-face-you, room-and-parlour, bungalow and tenement profiles; shared courtyard/facilities; shared outdoor flush toilets and pit latrines; private toilet variants; queue and cleanliness state.
- Added `game/tests/lagos-housing.test.js` for housing profiles and shared sanitation.
- Added `game/data/lagos-reference-places.js` with UNILAG/ Akoka reference points: university, main gate area, Senate Building area, Sports Centre area and Lagoon Front area. Coordinates are approximate reference seeds, not surveyed building footprints or verified routing. All entries are explicitly `reference-only`, not playable locations.
- The next world-building phase must use open/licensed geospatial sources and attribution, then generate roads, parcels, building footprints, landmarks, transit stops and walkable interiors in small streamed chunks. Do not claim that this catalogue is a clone of Lagos or that UNILAG is playable yet.
- Integration still pending: persist grid/housing state; connect NEPA events to street and interior lighting, appliances, generator audio and NPC reactions; link toilet/water access to needs and sanitation; build actual face-me-I-face-you compound geometry and interactions; connect UNILAG to a verified map package.


## Deterministic Lagos compound layout milestone (2026-12-08)

- Added `game/systems/lagos-compound-layout.js`, an engine-independent site-plan generator that turns the housing catalogue into deterministic metre-based placements for room blocks, private units, courtyards, toilets, bathrooms, water points, generator pads, waste points, optional frontage kiosks, perimeter drains, utility poles and a compound gate.
- Supports face-me-I-face-you, tenement, room-and-parlour and bungalow layouts. Inputs are bounded; a seed makes the layout reproducible; household counts are clamped to a safe range.
- Added `validateLagosCompoundLayout` and tests in `game/tests/lagos-compound-layout.test.js` for deterministic output, housing variants, bounds, required facilities and malformed data.
- Important: this is a procedural placement/site-plan data layer only. It does not yet create Three.js meshes, textures, collision, road connections, NPC routines, functional plumbing/electricity or walkable building interiors. The current layout rules are generic archetypes, not surveyed real Lagos parcels. Renderer integration and visual/device QA remain separate milestones.
- Next: add a Three.js adapter that consumes these placement records using shared geometry/materials and instancing, then connect generated compounds to real OSM parcel/road chunks without overwriting the original game's map pipeline.


## Playable compound integration + release preparation (2026-12-08)

### Implemented in the donor kit
- `game/systems/lagos-compound-visual.js` converts the deterministic compound plan into lightweight Three.js meshes using shared geometries and Lambert materials, with shadows/post-processing avoided.
- `game/main.js` now creates a face-me-I-face-you compound at the edge of the existing street scene, adds an access path aligned with the open gate, extends walking bounds, adds basic room/perimeter collision checks and a gate-area interaction message.
- The compound visual includes room blocks, roof surfaces, gate and perimeter walls, shared courtyard, toilet/bathroom blocks, water point, generator pad, waste point, optional kiosk, drainage, utility poles, elevated water storage, laundry line, seating and planter details.
- `game/tests/lagos-compound-visual.test.js` checks the Three.js scene adapter. Latest completed CI for the compound visual integration passed syntax, tests, production build and artifact upload: run 48155396443.
- Follow-up commits align the access path with the compound gate and add lived-in details. Their checks are running; do not call those newest commits green until their Actions runs complete.

### Known limitations — do not overstate
- This is a low-poly procedural scene addition, not AAA graphics or a finished GTA-scale world. It has no photorealistic textures, detailed human animation, interior room traversal, dynamic traffic, combat, aircraft, multiplayer service, online accounts, cloud saves or full Lagos GIS integration.
- The new compound uses approximate archetype dimensions, not surveyed parcels or verified building footprints. It is one demonstrator compound, not a full generated Lagos district.
- The existing globe and global/state catalogues are previews. Selecting a country/state does not make that place playable.
- Browser/Android performance, touch navigation around the new compound, save/restore, and PWA offline behavior still require physical QA on the Samsung Galaxy A06 and the office PC. CI is not device QA.

### Public deployment is prepared but NOT triggered
- Added `.github/workflows/publish-pages.yml`, a manual GitHub Pages deployment workflow. It requires the operator to explicitly tick `confirm_public_release`; the default is false.
- Before publishing: set repository Settings → Pages → Build and deployment → Source to GitHub Actions; run the test/build workflow; test the site on desktop and Android; verify no debug errors, missing assets or broken save behavior; then manually run “Publish ONE WORLD to GitHub Pages” and explicitly approve public release.
- Do not run the publish workflow until the user approves after testing. A public URL is not available yet.

### Tomorrow's safe integration sequence
1. On the office PC, make a dated full backup of `C:\OneWorldGame`, including `src`, `public\data\lagos`, `tools`, package files, local assets, saves and uncommitted changes. Verify backup size and file count.
2. Inspect original game's current branch/status and run its existing tests/build before touching anything. Keep it as the authoritative playable project.
3. Clone this donor kit into a separate folder and compare module interfaces. Do not copy donor `main.js`, package lockfiles or entire `game/` over the original project.
4. Selectively port the compound generator and adapter only after confirming Three.js version/material conventions, coordinate scale, collision/streaming architecture and existing Lagos OSM chunk schema.
5. Integrate one compound in a disposable test branch, run original tests/build, then compare screenshots and frame rate. Keep a rollback commit and the untouched backup.
6. Only after successful desktop and A06 checks, decide whether to publish this donor demo or the integrated original game. Never describe the globe's unplayable destinations as travel-ready.

### Immediate manual smoke test
- Open the Vite preview on a desktop browser and walk left from the main street along the new access path to the compound gate.
- Enter the courtyard through the central opening; check that room blocks and boundary walls do not trap the player or block the entrance.
- Walk back to the street; enter and drive the danfo; verify existing kiosk, jobs, plot, phone, globe and save controls still work.
- Test portrait and landscape on Android. Check that the joystick, action buttons, phone, map and capture UI do not cover one another.
- Capture before/after screenshots and note any visual glitches. No automated screenshot or physical-device validation has been completed yet.


- Presentation polish: moved the ordinary SAVE/LOAD actions out of the persistent HUD and into the in-world phone panel. The persistent top HUD now keeps the phone, character and rotating world-map entry points rather than exposing every utility as a dashboard button.
- Donor preview on the office PC (after safe backup): open PowerShell, run `cd C:\OneWorldGame-DonorKit`, then `npm install` and `npm run dev`. Open the local Vite URL printed in the terminal. Stop with Ctrl+C. This preview does not alter `C:\OneWorldGame`.
