# ONE WORLD Local Agent Rules

## Project boundaries
- This repository is the standalone ONE WORLD reusable game kit.
- Never modify, clone into, merge with, or overwrite the separate main game project.
- Do not remove or rewrite existing systems just to make a task easier.
- Inspect relevant files before editing. Make the smallest complete change.
- Do not download large datasets or models unless the user explicitly approves.
- Never use paid APIs, cloud services, subscriptions, or paid credits.
- Keep generated geographic datasets, model files, caches, and build outputs out of Git.

## Hardware
- Target Windows: Intel Core i7-6700, 12 GB RAM, Intel HD 530, 238 GB SSD.
- Assume CPU-only local AI. Keep context modest and avoid several heavy tools together.
- Target low-end integrated graphics: avoid expensive shaders, real-time shadows, high-poly assets, huge textures and unnecessary dependencies.
- Prefer small GLB assets, compressed textures, LODs, instancing, streaming and simple PBR materials.

## Quality and safety
- A boundary, place point or placeholder is not proof of a playable region.
- Preserve source licenses, attribution and provenance.
- Never scrape Google Maps/Earth imagery or derive distributable geometry from restricted imagery.
- Run relevant tests and report exactly what passed and failed.
- Never commit secrets, tokens, private local paths, downloaded datasets or model weights.
- Show changed files and test results before commit. Commit only after user confirmation.
- Push only to configured GitHub origin and only after explicit confirmation.

## Integration lock
The separate main game remains untouched until every condition in COPILOT_HANDOFF.md Phase B is verified and the user explicitly approves integration.
