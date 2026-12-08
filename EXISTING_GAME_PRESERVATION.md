# ONE WORLD — Existing Game Preservation and Integration Rules

This repository contains a separate mobile-first playable slice. It is NOT the authoritative source for the existing full game.

## Non-negotiable rule

Do not replace, rebuild, reset, or overwrite the existing game in `C:\OneWorldGame`. The existing project is the source of truth for its map, gameplay systems, NPCs, missions, saves, and performance work. Work from a copy or a dedicated Git branch when the project is brought into this repository.

## Existing Lagos map work to preserve

The previously developed map pipeline was identified in the existing local project as:

- `tools/build-lagos-map.mjs` — builds chunked Lagos map data.
- `public/data/lagos/index.json` and `public/data/lagos/chunks/<cx>_<cz>.json` — generated map index and chunks.
- `src/world/lagosMapData.js` — map data loader.
- `src/world/cityGraphics.js` — streamed city rendering integration.
- `src/systems/queuedStreamer.js` — queued streaming/disposal support.
- `src/main.js` — world preload/integration entry point.

The local project was previously described as having OSM-derived roads, buildings and POI markers, chunk streaming, procedural fallback, asynchronous cancellation/disposal, and a verified production build. Re-check the actual files and tests before changing anything.

## Existing gameplay foundations to preserve

The earlier FRA-GAMES development branch also contains shared-player-identity and NPC foundations, including:

- `src/core/ideas.js`
- `test/ideas.test.js`
- `docs/NPC_IDEA_GENERATION_FOUNDATION.md`
- `docs/GLOBAL_GAME_VISION.md`

These systems are foundations, not a claim that the complete global world, character creator, multiplayer, or complete GTA-style game is finished.

## Safe integration sequence

1. Bring the actual current `C:\OneWorldGame` source into a separate staging branch/repository without deleting or renaming its files.
2. Inventory its package scripts, map chunks, world loader, gameplay systems, saves, tests, and current Git status.
3. Run its existing tests and production build before edits; record the baseline.
4. Compare the mobile-first slice against the existing project. Reuse only components that add value; do not duplicate or substitute the existing Lagos map.
5. Integrate in small commits. Preserve generated map data and save formats. Never regenerate or delete map chunks without an explicit, reviewed reason.
6. Test map loading, chunk transitions, disposal, collision, controls, and performance on the target Intel HD 530 / 12 GB machine.
7. Do not merge into the main branch or combine projects until the user has reviewed the comparison and explicitly approved it.

## Constraints

- Keep the game lightweight and compatible with integrated graphics.
- Prefer free, locally runnable tools and properly licensed assets.
- Do not introduce paid APIs, subscriptions, hosted services, cloud spending, or credit purchases without explicit approval.
- Do not claim a feature is tested until the test was actually run.
- The small procedural street in `playable/` is only a temporary test scene; it must not replace the existing GTA-style Lagos map.
