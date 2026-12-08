# ONE WORLD integration handoff

## Purpose
This repository is a separate feature foundation for integration into the existing ONE WORLD project. It is not a replacement for that project. Keep the original project and its assets intact.

## Current branch
- Branch: `factory-foundation`
- Game entry: `game/index.html`
- Runtime: Vite build, browser ES modules, Three.js 0.180 bundled locally
- Game systems: `game/main.js`, `game/systems/life-sim.js`, `game/systems/jobs.js`, `game/systems/mission-director.js`, `game/systems/capture.js`
- Automated tests: `game/tests/*.test.js`

## Current feature foundation
- Third-person mobile/desktop street movement, camera look and local danfo driving.
- Zero-cash start, hunger/thirst, local kiosk food and water purchases.
- Three starter jobs with destination markers, deadlines and in-game wages.
- Paced, optional opportunity drops and screenshot capture through the device share sheet or PNG download.
- Vite build with locally bundled Three.js and a service-worker app shell for offline use after the first successful load.
- Family plot and staged house construction: foundation, walls, roof; materials are consumed per stage.
- Daily rent and NEPA grid bills; solar removes simulated grid bills; cooking gas refill.
- Local browser save/load, country/state destination selector and rotating globe treatment.

## Safe integration procedure
1. Make a full copy/backup of the existing game repository and its uncommitted work.
2. Create a new integration branch from the existing game's current working branch. Do not merge directly into main.
3. Inspect its engine, package versions, entry points, input bindings, save format, world coordinates, map streamer, asset pipeline and UI before copying anything.
4. Port the systems, not the standalone demo shell: start with `game/systems/life-sim.js` and its tests, then adapt the job/economy logic in `game/main.js` to the existing engine.
5. Preserve existing Lagos map chunks, roads, buildings, POIs, player controller, vehicle physics and user data. Avoid replacing existing files wholesale.
6. Resolve dependencies through the existing package manager. The standalone game now bundles Three.js through Vite. Do not duplicate Three.js if the host project already bundles it; adapt imports to the host project's dependency setup.
7. Map the new system's save fields into the host game's save/version migration. Never overwrite the host save key or discard existing player data.
8. Run unit tests, syntax/build checks and a browser smoke test on desktop and Android. Test zero cash, purchases, job completion/expiry, bills, solar, construction stages, reload and old-save migration.
9. Review the diff and get explicit approval before merging the integration branch.

## Compatibility notes
- The demo is a lightweight reference implementation, not production-ready simulation.
- Job destinations are temporary coordinates in the demo blockout. Rebind them to verified map POIs/road navigation in the host game.
- Prices, salaries, bills and job timers are balancing placeholders, not real-world financial claims.
- Rent currently accrues as a simulated daily charge; landlord NPC/tenancy contracts are not implemented.
- Electricity bills and solar are simplified; actual NEPA outage schedules, meters, batteries, generator/fuel simulation and household wiring remain future work.
- Gas is a simple refillable household flag; usage/consumption simulation remains future work.
- Family plot is a starter entitlement, not a land registry or property-market system.
- LocalStorage saves are demo-only. Integrate into the existing save system with a migration, backup and validation strategy.
- No real payments, external ads, multiplayer services or paid cloud dependencies are required by these starter systems. The local screenshot share feature uses browser/device sharing support where available; actual livestreaming and platform account integrations are not implemented.

## Data ownership and licensing
Keep the host project's existing licenses and attributions. For future geography, use appropriately licensed sources such as OpenStreetMap with required ODbL attribution and other datasets only under their actual terms. Do not scrape or redistribute Google Maps/Earth tiles or 3D assets.
