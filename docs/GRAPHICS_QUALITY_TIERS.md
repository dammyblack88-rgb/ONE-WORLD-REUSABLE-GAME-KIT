# ONE WORLD — Scalable Graphics Quality Tiers

Status: implemented profile foundation; scene-wide integration and device profiling remain outstanding.

## Design target

ONE WORLD must remain playable on the current Intel HD 530 desktop and modest Android phones, while allowing better GPUs to render denser scenes and higher-quality effects later. Graphics-card purchasing is a separate future decision and is not required for this work.

## Implemented

`game/systems/graphics-quality.js` provides four immutable profiles:

| Tier | Pixel-ratio cap | Target FPS | Shadows | Active tile budget |
|---|---:|---:|---|---:|
| Low | 1.0 | 30 | Off | 4 |
| Balanced | 1.25 | 30 | Off | 6 |
| High | 1.5 | 60 | On | 9 |
| Ultra | 2.0 | 60 | On | 12 |

Each profile also exposes building-detail, prop-density, vegetation-density, texture-scale and fog-distance targets for future scene/asset consumers. `applyGraphicsQuality(renderer, tier, devicePixelRatio)` applies the safe renderer-level subset: capped pixel ratio and shadow-map enablement. Unknown tiers fall back to Low. Antialiasing is not changed because it must be selected when the WebGL renderer is constructed.

## Important limitations

- These profiles are a shared settings contract, not proof that every scene system already consumes every density/LOD setting.
- Shadow enablement does not create shadow-casting lights or objects; scene integration must be profiled separately.
- The 30/60 FPS values are targets, not measured performance guarantees.
- The active-tile values are budgets for future streaming integration, not an existing streaming guarantee.
- The current renderer should default to Low or Balanced on Intel HD 530 and modest mobile devices. High/Ultra should be user-selectable only after device profiling.

## Next integration steps

1. Connect profile selection to the existing renderer creation path without replacing the current scene or controls.
2. Feed density, building-detail and tile-budget values into the relevant scene systems.
3. Add visible graphics settings to the in-world settings/phone interface, not a permanent generic dashboard.
4. Profile Maryland on Intel HD 530 and Samsung Galaxy A06; tune defaults from measured frame time and memory.
5. Keep expensive effects optional and preserve graceful fallback when assets are missing.
