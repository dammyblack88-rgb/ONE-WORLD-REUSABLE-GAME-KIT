# ONE WORLD — Realistic African Human Character Pipeline

**Status:** Production specification; not yet integrated into the original game.
**Visual rule:** Realistic African human characters only. No anime, manga, chibi, stick figures, cartoon people, or generic low-detail humanoid NPCs.

## Target
Create an original, believable African open-world population with grounded human proportions and premium modern third-person game presentation. This is a target, not a claim that the current build already has these assets.

Represent African identity through thoughtful variation in faces, skin tones, hair, clothing, age, body shape, occupation and behaviour—not stereotypes or one repeated template.

## Non-negotiable art direction
- Human anatomy and proportions; realistic head, hands, feet, joints and facial structure.
- Physically plausible skin, hair, eyes and fabric. No plastic skin, oversized eyes, exaggerated heads or toy-like proportions.
- Broad range of natural African skin tones, facial structures, ages, heights and body types.
- Natural hairstyles including low cuts, fades, waves, afros, braids, twists, locs and head coverings.
- Contemporary Nigerian clothing: streetwear, office wear, native wear, market/work clothing, school uniforms, appropriate work uniforms and weather-appropriate outfits.
- Clothing varies by role, income, age, neighbourhood, weather and personal taste. Avoid stereotypes.
- Natural posture, gait, weight shift, gestures, facial expressions and interactions.
- NPCs must not all share the same face, hairstyle, outfit, height, voice or walk cycle.
- Player and NPCs share the same visual quality standard.

## First-slice character groups
1. Player: male and female adult options, face/body presets, hair, clothing and footwear.
2. Maryland/Ikeja residents: varied adults, older people and young adults.
3. Transport workers: danfo drivers, conductors, keke operators, passengers and private drivers.
4. Market/street workers: traders, food sellers, hawkers, mechanics, cleaners, security staff and delivery workers.
5. Office/service workers: office staff, shop attendants and relevant uniformed workers.
6. Families and community life, represented safely and age-appropriately.
7. Visitors and commuters with varied appearances without caricature.

Start with a small, excellent cast: player, passenger, driver, conductor, pedestrians and shopkeepers. Quality before crowd size.

## Blender and asset workflow
- Blender is the primary authoring and optimisation tool on the Windows workstation.
- Use original models or properly licensed human base meshes. Record source, licence, attribution and modification rights for every external asset.
- Verify commercial use and redistribution rights; “free download” does not automatically mean reusable.
- Establish consistent scale, skeleton, naming, materials and export presets.
- Use deformation-friendly topology around shoulders, elbows, hips, knees, neck and face.
- Use a compatible shared skeleton where practical; validate retargeted animation for each body shape.
- Export optimised GLB/glTF for Three.js. Keep authoring files separate from runtime exports.
- Use efficient materials, texture atlases and LOD variants.
- Initial texture budget: generally 512–1024 px per map for low/balanced devices; reserve larger maps for hero characters only when measured performance allows.
- Avoid expensive real-time hair strands and excessive material slots on low-end devices. Prefer optimised hair cards or mesh hairstyles.
- Measure polygon counts, draw calls, memory and frame time. Use LODs, animation distance culling and crowd density controls.
- Do not make the pipeline unusable on Intel HD 530 or target Android devices.

## Animation requirements
First slice: idle with breathing/weight shift; walk; jog/run; start/stop/turn; sit/stand; pickup/carry; conversation gestures; enter/exit vehicle; driver/passenger seated poses; basic shop and mission interactions.
Later: facial animation, lip-sync, emotion sets, work-specific tasks, uneven-ground locomotion, crowd avoidance and paired interactions.
Transitions must avoid foot sliding and snapping. No placeholder stick-figure or anime animation.

## Identity and variation
- Stable identity/seed so recurring NPCs remain recognisable.
- Data-driven appearance: face preset, skin tone, body type, hair, facial hair, clothing, accessories and footwear.
- Outfit rules based on role, time, weather, neighbourhood and context.
- Curated combinations to prevent clipping and unsuitable combinations.
- Named mission characters remain authored and consistent; background pedestrians use validated variation sets.
- Save player appearance and important NPC identities.

## Performance tiers
The art direction stays realistic at every tier. Lower settings reduce crowd density, LOD distance, animation update rate and material cost; they must not turn people into cartoons.
- Low: fewer visible NPCs, simpler materials, aggressive LOD/culling and reduced animation update frequency.
- Balanced: moderate crowd density, standard LODs and efficient materials.
- High/Ultra: greater crowd density, longer animation/LOD range and optional higher-quality materials.
- No dependence on ray tracing, expensive post-processing or high-end GPU features for basic play.
Measure on the actual Intel HD 530 desktop and Samsung Galaxy A06 before setting final budgets.

## Quality gates
An asset is accepted only when anatomy/materials look believable from front, side, back and close-up; hands, face, clothing and hair have no obvious clipping; core animations deform correctly; it reads as a real human at gameplay distance; it is not anime/cartoon/mannequin-like or an obvious duplicate; it loads in the existing runtime without a second renderer; target hardware performance is measured; and asset provenance/licence is recorded.

## Integration safety
Do not replace the existing player, renderer, controls, physics, save system or NEPA content until the original repository has been inspected and backed up. Integrate one tested capability at a time. This document stays in the reusable kit until the original project is available for a file-by-file integration plan.

## First deliverable
One polished, realistic African adult player character with male and female presentation options, curated face/hair/skin/clothing variations, compatible skeleton, idle/walk/run animations, optimised GLB export and a separate Three.js preview scene. Only after this passes quality gates should the wider NPC population be built.
