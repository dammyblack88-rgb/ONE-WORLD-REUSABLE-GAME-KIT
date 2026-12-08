# ONE WORLD — Living Lagos (Game Foundation)

A separate, playable game build inside the reusable kit. It does not modify the user's existing game.

## Run
Serve the repository root with a static web server, then open `/game/`. Three.js is loaded from jsDelivr, so an internet connection is required for this build.

## Implemented in this build
- Lightweight Three.js third-person street scene with procedural buildings, sidewalks, trees, kiosk, pedestrians and Lagos danfo.
- Player movement, keyboard controls, touch joystick, drag camera look and proximity interactions.
- Enter/exit the danfo and basic vehicle driving/steering.
- New character starts with ₦0; earn wages by travelling to job destinations and interacting to complete delivery, market-loading and street-cleaning jobs. Jobs expire if not completed in time.
- Rent accrues each in-game day until the player builds a home; electricity bills accrue while relying on the NEPA grid.
- Buy sand, cement and blocks for a starter house on the family plot; build foundation, walls and roof in separate material-consuming stages. Completing the house ends rent payments.
- Refill cooking gas or save for a one-time solar installation to avoid grid electricity bills.
- Cash, energy, hunger, thirst and time HUD with gradual needs depletion.
- Neighbourhood kiosk shop: purchase a meal (₦300 in-game) or water (₦150 in-game) to restore needs; purchases use game cash only.
- Local save/load buttons with periodic autosave to this browser's local storage.
- Basic player collision against the kiosk and parked danfo, plus street boundary limits.
- Kiosk proximity interaction opens a mobile-friendly in-game supply shop.
- Work-board and family-plot interactions open the life-management panel for jobs, rent, NEPA bills, gas, solar and house construction.
- Lightweight ambient pedestrian movement to make the street feel inhabited.
- World navigation panel with rotating globe treatment, country selection and Nigeria's 36 states plus FCT destination list.
- Mobile-responsive interface, capped pixel ratio and disabled shadows for low-end hardware.

## Controls
- Desktop: WASD/arrows move; drag to look; E interact; F enter/exit danfo; Shift run; M world map.
- Mobile: left joystick moves; drag the scene to look; INTERACT and ENTER DANFO buttons.

## Important status
This is a real playable foundation, not a completed open-world game. The world is a procedural blockout; the globe is a lightweight visual/navigation control, not yet a geographically accurate rendered Earth. Country destinations are catalogue/navigation placeholders until verified regional map packages exist. The vehicle system is an initial arcade handling loop, not production traffic simulation. No production collision mesh, advanced NPC AI, multiplayer, aircraft gameplay, final character rigs, real payments or advertising delivery is claimed. Jobs use local destination markers and deadlines; wages are paid only when the player reaches and interacts at the job destination. Housing/utility costs are simulated game rules. Save data is local to the current browser/device and is not cloud-synchronised.

## Next build sequence
1. Browser smoke test on Android and desktop; fix errors and input issues.
2. Add collision/navigation mesh and save/load.
3. Connect verified Nigeria state and Lagos map chunks.
4. Expand employment into multiple jobs, delivery routes and player-owned businesses; add NEPA outage events and deeper household simulation.
5. Add real globe geometry and sourced country boundaries; keep country licensing/attribution.
6. Build transport, aircraft, business advertising and asset pipeline in tested modules.

Do not merge into the existing game until its repository is inspected, backed up, and a separate integration branch is approved by the user.
