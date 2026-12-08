# ONE WORLD: experience, realism and connectivity direction

## Product promise
ONE WORLD is an original, persistent-feeling open-world life sandbox. Its ambition is high visual and systemic quality, with performance tiers that can scale down to integrated graphics. It must not claim GTA asset, engine, map, character or story ownership. Build original identity, missions, characters, audio and world assets.

## Play styles
- Free Life / Endless Sandbox: no compulsory main story, no forced ending. Players choose their own goals and build a life.
- Optional Story Mode: a default, authored campaign with original characters, mysteries, rivalries and consequential choices. Players can ignore it and continue free play.
- World simulation: neighbourhoods, jobs, businesses, transport, household needs, weather and civic events continue to create play opportunities.
- Player-driven progression: meaningful world access and opportunities grow from play, skills, reputation, money, relationships and exploration.

## Suspense and mission delivery
- Avoid dumping every mission on the player at once.
- Seed rumours, phone calls, radio reports, conversations, flyers, social contacts and environmental clues.
- Use authored mission chains plus a director that selects suitable activities based on location, time, player history, reputation and cooldowns.
- Use anticipation, foreshadowing, partial information, optional leads and consequences. Do not artificially stall every mission; players should retain agency.
- Keep a mission journal and clear objective hints so suspense never becomes confusion.
- Ensure the endless sandbox remains enjoyable if the player never starts the optional story.

## Visual and performance direction
- Aim for grounded, cinematic, believable visuals: human-scale streets, coherent architecture, convincing lighting, animation, traffic, pedestrians, weather, interiors, sound and environmental storytelling.
- Original art direction; no copying GTA maps, characters, missions, UI, logos or proprietary assets.
- Performance tiers: integrated-GPU mode with modest geometry, capped resolution/DPR, limited dynamic lights, baked/simple lighting, LODs, occlusion and streaming; higher settings can improve detail on stronger hardware.
- Use a consistent asset pipeline, quality review and real reference photography where licensed/authorized.
- Never promise AAA/GTA parity until measured and demonstrated. Keep the current lightweight prototype separate from the future quality target.

## Player identity and avatars
- Let players create avatars with body, face, hair, clothing, voice and accessories options.
- Optional self-likeness: user-controlled photo/scan import only with explicit consent and clear privacy disclosure; provide local processing where feasible, preview, delete/export controls and no public sharing by default.
- Do not infer identity or upload biometric data without informed consent. Offer a fully manual avatar creator for players who do not want to use a photo.

## Multiplayer
- Offline single-player must work without internet.
- Local multiplayer should support same-LAN Wi-Fi discovery and direct room join, with no mobile data requirement when devices are on the same local network.
- Design a host-authoritative local session, clear host migration/reconnect behaviour where feasible, LAN-only privacy and safeguards against corrupted or malicious packets.
- Internet multiplayer is a separate later service; never imply LAN play works across different networks without internet or a VPN-like connection.
- Synchronize compact gameplay state, not entire map assets; each client loads the same versioned local content.

## Recording, livestreaming and creator tools
- Offline recording/replay and screenshot capture should work without internet where device/browser support permits.
- Provide camera modes, HUD hiding, replay markers, safe spectator/cinematic camera and creator-friendly controls.
- Livestreaming requires internet and a supported streaming pipeline or external streaming software; do not promise direct built-in streaming until bandwidth, encoding and platform requirements are implemented and tested.
- Allow export/share of clips and screenshots using the device share sheet where supported.

## WhatsApp, Instagram and X
- Build a player-controlled in-game social phone/feed as an original fictional feature, separate from real accounts.
- Real WhatsApp, Instagram and X actions must use official supported sharing or platform APIs and explicit account authorization. Do not scrape, automate private sessions, collect passwords or bypass platform rules.
- First safe milestone: export a screenshot/clip and open the operating system share sheet so the player can choose WhatsApp, Instagram or another installed app.
- Later, investigate each platform's current official API capabilities, app review requirements, permissions, rate limits and posting/reply eligibility separately. Some actions may not be supported for all account types.
- Posting or replying must always show the exact content and destination for player confirmation; no silent auto-posting or auto-replies.
- Messaging/posting needs internet. It cannot be performed offline.

## Build order for integration
1. Preserve host project and existing map/engine; inspect and back up before any port.
2. Integrate tested life-simulation rules, job system and save migration.
3. Improve character animation, NPC routines, traffic and mission director using lightweight deterministic systems.
4. Establish art direction, asset budgets, LODs and quality tiers; benchmark on the user's Intel HD 530 / 12GB target.
5. Add avatar creator and optional consent-based likeness import.
6. Add offline recording/export and LAN session prototype.
7. Add official social sharing first; only later implement reviewed platform API connections.
8. Add authored optional story content and ongoing procedural activities with content QA.

## Non-negotiable constraints
- Preserve the existing game, maps, player saves and assets.
- Do not add paid APIs, cloud hosting, subscriptions or recurring spending without explicit approval.
- Offline features must remain usable offline; clearly label features that require internet.
- No real-world payment integration or external posting without clear user action and confirmation.
- This document is a product direction and integration plan, not a claim that these systems already exist.
