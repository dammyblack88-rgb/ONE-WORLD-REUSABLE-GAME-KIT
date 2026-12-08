# ONE WORLD — African Human Character Generator Evaluation

**Decision:** Ara 3D Gen (TuriaArt/3d-gen-TU) is a promising candidate for a local character-authoring tool. It is NOT yet approved as a production dependency and has NOT been installed or tested on the ONE WORLD workstation.

## Why it is worth evaluating

Repository: https://github.com/TuriaArt/3d-gen-TU

The project's published README describes:
- Self-hosted browser/CLI workflow; no per-character credits or account required after setup.
- MakeHuman-derived CC0 character data and MIT-licensed generator code.
- African appearance/skin presets and Yoruba, Maasai, Zulu and Dahomey themed presets.
- Nigerian Police and FRSC uniform presets.
- Hair options including cornrows and box braids, plus facial hair.
- Clothing options including buba, sokoto, wrappers, aso-oke, ankara and adire fabrics.
- Rigged GLB/FBX exports and a set of locomotion, action and vehicle animations.
- Low/medium/high detail levels, with the published low detail target around 5–10k triangles.
- A local setup that downloads approximately 420 MB of source assets and builds approximately 85 MB of generated assets.
- Node 20+ and Git requirements, so it may be suitable for the existing Windows workstation.

These are claims from the project's own README. They are not independent performance or quality verification.

## Critical cautions

1. The repository currently appears to be a small/early-stage project. Do not treat its claims as proven production quality merely because its feature list is extensive.
2. We must inspect source, commit history, dependencies, build scripts, licences and security before running setup scripts.
3. The setup downloads a substantial asset pack. Do this only on the workstation after checking available disk space and confirming the user approves the download. Do not download on the phone or consume paid/cloud resources.
4. Review the actual output models in Blender and in the game camera. A generator's “African” presets do not automatically guarantee believable contemporary Nigerian civilian characters.
5. Avoid using warrior/tribal presets as the default representation of Nigerians. Most of the Lagos population should look like ordinary contemporary residents, commuters, workers, students, traders and families.
6. Verify every bundled garment, texture, hairstyle and animation against its source licence. Preserve licence notices and provenance in the game asset manifest.
7. Check rig compatibility and animation quality in Three.js. A successful GLB export does not prove clean skin deformation, foot contact, facial quality or compatibility with the current player controller.
8. Never add a network dependency or remote model service to the shipped game. Generate assets offline, then bundle optimised GLB files with the game.

## Recommended evaluation sequence

1. On the Windows workstation, inspect the repository without executing setup scripts:
   - README and MIT licence
   - asset licence file
   - package manifest and lockfile
   - setup-assets script and every download URL
   - export and GLB validation scripts
   - recent commit history and open issues
2. Confirm disk space and available Node/Git/Blender versions.
3. If approved, clone to a separate tools folder—not inside the original game repository—and run the setup there.
4. Generate one contemporary Nigerian male civilian and one female civilian. Use restrained, everyday outfits rather than ceremonial or warrior presets.
5. Export low and medium GLB variants with idle, walk and run.
6. Inspect face, hands, hair, clothing fit, topology, rig, animation and texture memory in Blender.
7. Load the exports in a separate Three.js test scene using the same Three.js major version as the game.
8. Measure loading time, file size, draw calls, triangles and frame time on Intel HD 530 and the target Android phone.
9. Only after passing the tests, decide whether to adopt the generator as the team's character production tool.

## Fallback and complementary tools

- MPFB2 / MakeHuman: established human-authoring option. MPFB source code is GPLv3 and bundled graphical assets are CC0; check each asset and output workflow. Official licence details: https://github.com/makehumancommunity/mpfb2/blob/master/LICENSE.md
- Blender: final modelling, cleanup, retopology, clothing edits, rig checks, animation polish and GLB optimisation.
- Original commissioned/sculpted hero characters: use where the generator cannot achieve the required face, clothing or animation quality.

## Acceptance target for the first character pack

- One recognisable player character in contemporary Nigerian everyday clothing.
- A second gender presentation using the same visual quality bar.
- At least 4 distinct civilian NPC identities with varied faces, hair, body proportions and outfits.
- Shared compatible skeleton and tested idle/walk/run animations.
- Low and balanced GLB variants.
- No anime, cartoon, stickman or capsule people in the final playable character population.
- Asset manifest records filename, source, licence, generation parameters, triangle count, texture dimensions, rig and animation clips.

## Integration boundary

Do not replace the existing capsule player/pedestrians in the running game until the real models have been generated, reviewed and tested. Keep the current game playable during development. The original ONE WORLD repository must still be backed up and inspected before any integration changes.
