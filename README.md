# ONE WORLD — Reusable Game Kit

Lightweight, engine-independent gameplay foundations for the existing ONE WORLD Three.js game.

## Included modules
- **EventBus** — small synchronous publish/subscribe event system.
- **EntityRegistry** — runtime actor registration and tag queries.
- **NeedsSystem** — hunger, thirst and energy simulation using game-time delta.
- **EconomySystem** — in-memory wallets, transaction history and overdraft protection.
- **TrafficSystem** — data-only waypoint route helper; the host game supplies movement.
- **WorldAdapter** — one integration entry point that does not create a renderer or scene.

## Requirements
- JavaScript ES modules
- Node.js 18+ for the included test runner
- No runtime dependencies

## Quick start
```js
import { createOneWorldKit } from './src/integration/world-adapter.js';

const kit = createOneWorldKit({ startingBalance: 500 });
kit.needs.addActor('player');
kit.economy.createWallet('player', 500);

// Call from the existing game update loop. Use game delta, not wall-clock time.
kit.update(deltaSeconds);
console.log(kit.needs.get('player'));
```

Run tests with `npm test`.

## Safe integration rule
This repository is a reusable kit, not a replacement game. Inspect the existing project first. Reuse its player, NPC, vehicle, economy, clock, save/load and rendering systems wherever they are already stronger. Do not duplicate or delete working systems. Read [COPILOT_HANDOFF.md](./COPILOT_HANDOFF.md) before integrating.

## Performance intent
The systems are data-only. They do not create Three.js meshes, textures, physics bodies, timers, DOM elements, renderers, scenes or cameras. Call update methods from the host game's existing loop and throttle distant NPC updates in the host game.

## Project
Built for ONE WORLD by SimeonJr Studios.
