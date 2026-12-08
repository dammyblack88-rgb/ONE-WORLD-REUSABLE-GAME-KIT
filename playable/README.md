# ONE WORLD — Lagos First Steps

This is the first mobile-friendly playable slice in the separate reusable kit. It is deliberately a small, low-poly procedural test street, not a claim that Lagos is complete or that this is ready for release.

## Run on a computer
From the repository root:
```powershell
py -m http.server 4173
```
Open `http://localhost:4173/playable/` in a browser. Three.js is loaded from jsDelivr, so the first run requires internet access.

## Controls
- Desktop: WASD or arrow keys to walk; drag/touch to look; E or INTERACT to talk to the danfo.
- Phone: left virtual joystick to walk; drag the scene to look; INTERACT button to talk to the danfo.

## Included in this first slice
- Lightweight Three.js scene with capped device pixel ratio and shadows disabled.
- Procedural Lagos-inspired street block, buildings, trees, kiosk, pedestrians and a yellow danfo.
- Basic movement, camera look, simple needs/time/cash HUD and proximity interaction.
- PBR-capable MeshStandardMaterial surfaces with conservative roughness settings.

## Known limitations
- Placeholder procedural geometry only: no surveyed Lagos road network, no real character rigs, no final PBR texture sets, no vehicle driving, no collision system, no save system, no audio and no multiplayer.
- The danfo interaction is currently dialogue-only.
- Needs and world time are an initial UI simulation, not a complete economy or life system.
- This file has been committed remotely; it has not yet been executed on the target desktop or mobile browser. Test before merging or integrating.
- This uses a CDN dependency for Three.js; a later offline build should vendor or bundle a pinned dependency after reviewing license and size.

## Next build milestones
1. Verify the slice on desktop and Android; fix console errors and input.
2. Add real collision, road/sidewalk navigation and an enter/exit vehicle loop.
3. Add reusable character rigs and animation retargeting.
4. Add licensed PBR material library and texture size/LOD rules.
5. Replace the blockout with verified Lagos map packages and expand the mainland-to-island route.

Never copy this into the existing main game until the integration gate in `COPILOT_HANDOFF.md` has passed and the user approves.
