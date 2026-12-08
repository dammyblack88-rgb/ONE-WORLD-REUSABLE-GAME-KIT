# Copilot handoff — ONE WORLD kit integration

This is a separate reusable kit, not a replacement game.

1. Inspect the existing game first: update loop, player/NPC/vehicle systems, clock, economy, saves, map pipeline and renderer.
2. Record overlap before changing anything. Preserve working systems and create a rollback point.
3. Import this kit only where it adds value. Never spawn duplicate player/NPCs or duplicate wallets.
4. Connect needs to the existing in-game clock, not wall-clock time. Connect economy to existing wallet/save/UI.
5. Use TrafficSystem only if existing traffic lacks route following; reuse existing vehicle meshes, physics and roads.
6. Do not create a new Three.js renderer, scene, camera, controls or map.
7. Maintain Intel HD 530 constraints: no new heavy effects, shadows, physics engines, dependencies, cloud services or paid APIs.
8. Serialize new state through the existing save system and preserve old-save compatibility.
9. Run existing tests/build before and after each small integration stage. Verify console, movement, NPCs, traffic and save/load.
10. Report what was reused, integrated, tested, not integrated and how to roll back. Never claim an unwired feature is complete.
