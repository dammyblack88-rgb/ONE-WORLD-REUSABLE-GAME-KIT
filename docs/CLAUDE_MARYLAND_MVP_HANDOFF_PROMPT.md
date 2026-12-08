# Claude / Coding Agent Prompt — Maryland MVP Integration

You are working on ONE WORLD's Maryland Life Simulation MVP.

## First instruction: stop and inspect
The owner's existing local repository is the master project. It already contains NEPA light, NEPA poles, cartoon buildings and other work that must be preserved. Do not create a new game. Do not replace the existing project with this donor kit.

Read `docs/MARYLAND_MVP_INTEGRATION_SPEC.md` in the reusable kit before making changes.

## Mandatory first session
1. Confirm the actual local project path and repository URL with the owner. Expected path may be `C:\OneWorldGame`, but verify it.
2. Run `git status`, identify the current branch and latest commit, inspect all uncommitted changes.
3. Make and verify a dated full backup outside the source folder. Include map data, assets, NEPA assets, saves and uncommitted files.
4. Run the existing project's baseline tests and production build before editing.
5. Inspect package versions, entry points, player controller, vehicle controllers, physics, OSM/map pipeline, asset loading, save system, NEPA light/pole assets and deployment configuration.
6. Write an architecture report and a file-by-file donor integration plan.
7. Stop and show the report to the owner before any destructive, broad or irreversible changes.

## Project goal
Create a playable Maryland-to-Ikeja mission:
- Walk and run as the player.
- Enter, drive and exit a Keke and Danfo.
- Pick up a passenger in a verified Maryland location.
- Drive to a verified Ikeja destination.
- Drop off the passenger and receive the fare exactly once.
- Persist mission completion safely.
- Preserve the original NEPA lights, poles, map, saves and all unrelated working features.

## Donor integration rules
- Treat the reusable kit as a source of selectively reusable modules, not a replacement application.
- Reuse existing host player/vehicle/physics systems if they already work.
- Do not import a second Three.js renderer, second physics world, duplicate input manager or duplicate save system.
- Do not wholesale copy donor `main.js`, `index.html`, `style.css`, package files or lockfiles.
- Port one small module at a time; adapt interfaces to the host project.
- Static scenery should use lightweight meshes and simple static collision only where needed. Dynamic physics is reserved for active vehicles/player where practical.
- Replace only cartoon building assets selected after inspection. Do not delete NEPA assets.
- Use varied Nigerian building forms: face-me-I-face-you, tenement, bungalows, duplexes, Mama Put shops, unfinished buildings, compound walls, gates, tanks, generators, balconies and varied maintenance conditions.
- Keep textures at or below 1024px, prefer shared materials/atlases, and export optimised GLB assets.
- Use OSM with attribution and respect ODbL. Do not scrape or redistribute proprietary Google satellite/3D tiles as game assets.
- Do not claim full Maryland accuracy until map geometry and landmarks are checked against reliable permitted references.
- Target Intel HD 530 and Samsung Galaxy A06. Begin with 30 FPS, DPR 1–1.25, no expensive post-processing, limited active chunks and LOD.
- GitHub Pages/static hosting only for this MVP; no paid backend/cloud services.
- Do not publish without the owner's explicit approval.

## Definition of done
A feature is done only when:
- Integrated into the original project (not merely present in donor files).
- Its tests pass.
- Production build passes.
- Existing features and saves remain intact.
- Relevant desktop and Android checks have actually been performed.
- The owner receives changed-file list, test evidence, limitations and commit SHA.

## Work style
Make small reviewable commits. Ask before deleting, replacing, migrating or changing save formats. Never fake tests, screenshots, FPS results, device verification or geographic accuracy. If a repository or asset cannot be accessed, report that limitation and stop rather than guessing.

## First response expected from the agent
Return only:
1. Confirmed project path/repository/branch.
2. Backup location and verification.
3. Baseline test/build results.
4. Architecture summary.
5. Proposed file-by-file integration plan.
6. Risks and questions requiring owner approval.

Do not start implementation until the owner has reviewed the first-session report.
