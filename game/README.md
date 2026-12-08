# ONE WORLD — Standalone Game Foundation

A separate, low-end-friendly browser game build intended to be integrated into the existing ONE WORLD project after that project has been backed up and inspected.

## Run on desktop
1. Install Node.js 22 or newer.
2. In this repository folder run `npm install`.
3. Run `npm run dev` and open the local address printed by Vite.
4. To create the installable/offline build run `npm run build`; output is in `dist/`.
5. Serve `dist/` over localhost or HTTPS for service-worker/offline installation. On Android, open the served address in Chrome and use Add to Home screen after the first successful load.

The game now bundles Three.js locally. The built app does not need a remote Three.js CDN. A first online/local-network load is required to cache the app shell and assets; after that, offline use depends on browser storage and device support.

## Implemented foundation
- Lightweight Three.js third-person street scene, mobile touch controls, camera look and danfo driving.
- Zero-cash start, needs, kiosk food/water, rent, electricity bills and cooking gas.
- Three starter jobs with destinations, deadlines and wages.
- Paced opportunity drops: leads arrive over time, remain optional and can be accepted when the player chooses.
- Staged home construction using sand, cement and blocks.
- Solar installation as a simplified alternative to grid bills.
- Local save/load and autosave.
- Manual character creator with saved display name, skin-tone and clothing palettes. Photo-based likeness is not yet implemented.
- Experimental WebRTC local Wi-Fi session module is available for integration/testing; it exchanges offer/answer codes manually and has not yet been wired into the game UI or validated across devices.
- Screenshot capture with native device share sheet where supported; otherwise saves a PNG for the player to share manually.
- Country/state navigation catalogue and a lightweight globe visual.
- PWA manifest and service-worker cache for offline app-shell use after initial loading.

## Controls
- Desktop: WASD/arrows move; drag to look; E interact; F enter/exit danfo; Shift run; M world.
- Mobile: left joystick moves; drag scene to look; INTERACT and ENTER DANFO buttons.

## Honest scope and known limitations
This is a playable starter foundation, not a finished AAA/global game. The current neighbourhood is a compact procedural blockout, not a full real-world Lagos map. The globe and destination catalogue are navigation previews, not playable countries. The three jobs use temporary blockout coordinates. The NPCs are ambient moving pedestrians, not advanced autonomous characters. House ownership is a starter family plot, not a property market. Utilities and economy are simplified game rules. Solar does not yet model batteries or wiring; NEPA outages, generator fuel and gas consumption are not yet simulated. There is no finished story campaign, LAN multiplayer, online multiplayer, aircraft gameplay, vehicle fleet, livestream pipeline, or direct WhatsApp/Instagram/X account integration. Screenshot export/share is the first creator feature; livestreaming and platform APIs require separate implementation and testing.

## Integration
Read [the integration handoff](../docs/INTEGRATION_HANDOFF.md) and [the experience/connectivity vision](../docs/EXPERIENCE_AND_CONNECTIVITY_VISION.md). Preserve the existing game, maps, save data and assets. Port reusable systems and adapt them to the host engine; do not replace the existing project wholesale.
