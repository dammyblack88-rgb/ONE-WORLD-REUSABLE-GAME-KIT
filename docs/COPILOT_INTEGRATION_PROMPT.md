# STOP — Start with the current handoff status

Before doing anything, read `docs/TOMORROW_START_HERE_STATUS_AND_PLAN.md`. It is the current implementation inventory and step-by-step integration order. Then read `docs/PREMIUM_OPEN_WORLD_PRODUCT_BLUEPRINT.md` and `docs/INTEGRATION_HANDOFF.md`.

**First task is inspection and backup, not coding.** The original game is the source of truth. Do not overwrite it, replace its entry point, or merge the donor wholesale. Return an architecture report and proposed file-by-file plan before editing. Keep all work on a separate integration branch and preserve all existing saves, map chunks, dependencies and uncommitted work.

---

# Copilot Agent prompt — integrate ONE WORLD standalone systems safely

You are working inside the user's EXISTING ONE WORLD game repository. The existing project is the source of truth. The separate reusable game kit is only a donor of systems and reference implementations.

Donor repository:
https://github.com/dammyblack88-rgb/ONE-WORLD-REUSABLE-GAME-KIT/tree/factory-foundation

## Absolute safety rules
1. Do not rebuild, replace, reset, re-scaffold or overwrite the existing game.
2. Before edits, inspect git status, current branch, all project entry points, package files, current map/world system, player controller, save system and assets.
3. Make a full timestamped backup of the project and all uncommitted changes.
4. Create a new integration branch. Never commit integration work directly to the existing main branch.
5. Preserve the existing Lagos OSM map packages, chunks, roads, buildings, POIs, player controller, vehicle physics, UI and saved player data.
6. Do not remove or replace existing dependencies without proving they are unused.
7. Do not add paid APIs, cloud services, subscriptions, AI tokens or recurring spend.
8. Do not claim a feature is integrated or working until it has been run and tested.

## First inspect and report
- Identify framework, engine, bundler, Three.js version, physics, input, world coordinates and asset pipeline.
- Identify current save keys/schema and create a migration plan that preserves existing saves.
- Identify current Lagos map streaming API and coordinate reference.
- Identify current player/NPC/vehicle systems.
- Compare donor files and list conflicts before changing anything.

## Donor files and systems
- `game/systems/life-sim.js`: pure economy, daily bills and staged construction rules.
- `game/systems/jobs.js`: job catalogue, deadlines, destination checks.
- `game/systems/mission-director.js`: paced optional opportunity drops.
- `game/systems/avatar.js`: manual avatar profile and palette data.
- `game/systems/capture.js`: screenshot capture and device share-sheet helper.
- `game/systems/lan-session.js`: experimental WebRTC LAN handshake helper. It is not yet connected to gameplay or tested between devices; do not expose it as a finished multiplayer feature.
- `game/main.js`, `game/index.html`, `game/style.css`: standalone demonstration only. Do not copy these over the host game.
- `docs/EXPERIENCE_AND_CONNECTIVITY_VISION.md`: product direction.
- `docs/INTEGRATION_HANDOFF.md`: compatibility notes.

## Integration order
1. Add and test pure economy/job/mission/avatar modules in the host project's own module conventions.
2. Adapt them to the existing player, interaction, UI and map APIs.
3. Rebind job destinations to verified Lagos POIs and real road routes. Never reuse the demo's blockout coordinates as final map coordinates.
4. Add save migration: retain old values, add new optional fields, validate data and keep a rollback copy.
5. Integrate screenshot capture only after checking browser support and privacy.
6. Keep the current game fully playable after every small integration step.
7. Add LAN multiplayer only as a separate experiment after single-player is stable. Test two devices on the same Wi-Fi, no mobile data, with clear host/join and failure handling.
8. Keep optional story mode separate from free-life sandbox. Do not force story missions on players.
9. Do not attempt to add global countries, aircraft, social account posting or livestreaming as fake placeholders. Build and test each system in a separate milestone.

## Quality gates
- Run existing tests before edits and after every integration milestone.
- Run production build.
- Test keyboard, touch, camera, collisions, vehicle and Lagos streaming.
- Test existing save load before and after migration.
- Test economy at zero cash, job completion and expiry, bills, solar and all construction stages.
- Test old save migration and rollback.
- Test screenshot export on desktop and Android.
- Measure frame rate and memory on Intel HD 530 / 12GB RAM class hardware.
- Report exact files changed, test outputs, known limitations and remaining work.

## Required first response from the agent
Do not edit immediately. First give a concise architecture report, backup plan, conflicts and integration sequence. Then implement the smallest safe milestone and test it before continuing.

## Product experience direction — read before implementation
Read `docs/PREMIUM_OPEN_WORLD_PRODUCT_BLUEPRINT.md` fully. This is the product direction and takes priority over generic web-game patterns.
- The world, not a dashboard, is the interface. No generic tab bar or admin-style UI.
- Build the rotating 3D globe as a signature touch/drag navigation scene, but only mark verified content packs playable.
- Preserve both optional authored Story Mode and endless Living Sandbox with separate save slots.
- Keep mission/opportunity delivery paced and optional.
- Guest play must work without registration. Accounts are optional for cloud sync, online features and any eligible rewards.
- Separate in-game currency from real money; do not promise cash payouts for routine tasks. Any creator/partner payout requires compliance, fraud prevention and explicit terms.
- Weapons are fictional in-game equipment only, never a real-world marketplace. No operational real-weapon guidance. Add non-combat approaches and multiplayer safety.
- Player story sharing/replay must be consent-based and sandboxed from the recipient's main save.
- Photo/video capture, social sharing and livestreaming must respect permissions. No scraping social inboxes, collecting passwords or auto-posting/replying.
- High visual ambition must be balanced with Intel HD 530-class performance through LOD, streaming, baked lighting, instancing and quality presets.
- Never represent an unbuilt country, feature, or multiplayer mode as playable.


## New donor milestone — generated Lagos compound
The donor now includes:
- `game/systems/lagos-compound-layout.js`: deterministic metre-based placement data.
- `game/systems/lagos-compound-visual.js`: low-cost Three.js scene adapter using shared geometries and Lambert materials.
- `game/tests/lagos-compound-layout.test.js` and `game/tests/lagos-compound-visual.test.js`.
- The donor demo's `game/main.js` contains one generated compound beside its demo street. This is proof of integration inside the donor only; it is NOT yet integrated into the original `C:\OneWorldGame`.

When adapting it to the original game, do not transplant demo coordinates, collision assumptions, renderer settings or entry point. First map the layout in local compound coordinates onto one verified OSM parcel/road chunk. Reuse the original world's streaming, collision and material/LOD conventions. Keep the new visual behind a feature flag or test scene until verified.

## Safe preparation script for the office PC
The donor includes `tools/prepare-tomorrow.ps1`. From PowerShell on the office PC:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
& "C:\OneWorldGame-DonorKit\tools\prepare-tomorrow.ps1"
```

Important: the script expects the original project at `C:\OneWorldGame`. It makes a timestamped full backup, verifies file count and byte count, and clones the donor to `C:\OneWorldGame-DonorKit` only if that destination does not already exist. It does not edit the original project. If it reports a mismatch or insufficient disk space, stop and resolve that before any integration. If the donor folder already exists, the script deliberately does not pull or overwrite it.

If the donor is not cloned yet, first clone it manually into the expected folder, then run the script to verify the original backup; or update only the donor destination after confirming the actual folder path. Never point the script's source at the donor.

## Publishing safety
A manual-only GitHub Pages workflow now exists at `.github/workflows/publish-pages.yml`. It defaults to no publication and requires an explicit approval input. Do not run it until the user has tested the build on desktop and Samsung Galaxy A06 and explicitly approves public release. Configure repository Pages source to GitHub Actions first.
