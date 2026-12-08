# ONE WORLD — Political Life, Elections and Public Office

## Product goal

Politics is a full life path in ONE WORLD, not a menu-only minigame. A player may begin as an ordinary resident, volunteer, community organiser, party member, councillor, local-government chair, state legislator, senator, governor or head of state in the fictionalised game world. The path should be systemic, reactive and playable alongside ordinary jobs, family, property, transport and neighbourhood life.

## Public offices and levels

- Community: residents' association, youth leader, market association, community advocate.
- Local government: ward councillor and local-government chair.
- State: state assembly member and governor.
- Federal: House of Representatives member, senator and president.
- Public service: appointed adviser, commissioner, minister, agency head and other roles.

Offices, names, districts, term lengths and eligibility rules must be configured per fictional game jurisdiction. If real Nigerian institutions or current legal rules are represented, verify the law and clearly label the simulation's simplifications. Do not silently present invented rules as actual Nigerian law.

## Becoming a candidate

1. Build a public life before politics: work history, community participation, reputation and relationships.
2. Join or create a political party, become independent where the scenario allows, and build a local support network.
3. Select a constituency and office the character is eligible to contest in the scenario.
4. Develop a public manifesto with policy choices, budget trade-offs and measurable promises.
5. Register a campaign, recruit volunteers, choose a running mate/team where applicable, and manage lawful campaign finances.
6. Hold town halls, answer interviews, attend community events, debate opponents and respond to local problems.
7. Face an election with simulated turnout, public sentiment, campaign reach, debate performance, scandals, alliances and election administration.
8. If elected, take office and govern. If defeated, accept the result, challenge irregularities through the game's legal process, rebuild support or contest again when permitted.

## Campaign gameplay

Campaign activity should be playable in the world: door-to-door conversations, rallies, radio and television interviews, town halls, policy debates, volunteer coordination, poster placement where permitted, fundraising, transport logistics and crisis response. NPCs should remember promises and compare them with the player's record.

Campaign money must be accounted for. Bribery, intimidation, vote buying, misuse of public resources, disinformation and coercion can appear as fictional misconduct choices with visible risks and consequences, not as recommended real-world tactics. Use fictional candidates, parties and campaign organisations by default; do not generate targeted real-world political persuasion.

## Governing after election

Winning office changes the simulation rather than ending it. The player inherits a budget, staff, institutions, public expectations and competing priorities.

Potential governing systems:
- Public budget: roads, drainage, water, sanitation, schools, clinics, transport, housing, power and emergency response.
- Cabinet and appointments: choose officials, delegate responsibilities and face performance reviews.
- Legislature: negotiate bills, budgets, hearings, committees and coalition support.
- Constituency work: petitions, town halls, public works and casework.
- Public accountability: audits, investigative journalism, court challenges, legislative oversight and peaceful protest.
- Emergencies: floods, outages, disease outbreaks, transport disruption and economic shocks.
- Term and succession: approval is not guaranteed; elections, term limits and lawful succession depend on the configured scenario.

Policies must have trade-offs. For example, a drainage project consumes funds and time but may reduce standing-water events in affected neighbourhoods; sanitation programmes need maintenance budgets and reliable collection; transport projects affect travel and business access. Avoid a single 'good leader' score that hides these consequences.

## Political relationships and institutions

Create factions and relationships among parties, legislators, civil servants, community leaders, journalists, unions, businesses, courts, security institutions and residents. NPC positions should be based on their own interests and experiences, not a single universal approval meter. The world should react to peaceful protest, public scrutiny, policy results, coalition changes and court decisions.

## Crime, assassination and political violence — fictional treatment

ONE WORLD may include a dark political-crime storyline in which a character faces threats, attempted attacks, political killings or the aftermath of an assassination. This must remain a fictional narrative system, not a practical guide to harming a real person.

Safe game treatment:
- Represent an assassination attempt or political killing as an abstract, non-instructional event, cutscene or investigation outcome.
- Do not provide operational instructions, weapon selection, attack planning, target surveillance, evasion, security bypass or real-world tactical detail.
- Focus gameplay on consequences: a public crisis, grief, witnesses, investigation, court proceedings, public trust, party instability, succession and the safety of other characters.
- A player who chooses a violent criminal path faces serious in-game consequences, including investigation, arrest, prosecution, prison, loss of office, public backlash and permanent relationship changes.
- Offer meaningful nonviolent alternatives: elections, coalition-building, debate, legal challenges, whistleblowing, peaceful protest and policy competition.
- Do not reward political murder as a shortcut to office or portray it as a reliable way to gain power.

## World-first presentation

Do not add a permanent generic Politics tab. Introduce political life through believable places and objects: community meetings, party offices, campaign buses, local radio, noticeboards, constituency offices, legislative chambers, governor's offices and presidential buildings. A phone may hold campaign messages, appointment notices and election results, but the player should experience the important moments in the world.

## Data model proposal

- `PoliticalProfile`: character ID, party ID, public reputation, offices held, eligibility flags and declared interests.
- `PoliticalParty`: name, platform, membership, internal factions, treasury and leadership.
- `Constituency`: jurisdiction ID, electorate, local issues, polling districts and elected office configuration.
- `Campaign`: candidate, office, manifesto, volunteers, permitted funding ledger, events, debates and status.
- `Election`: candidates, turnout model, polling-station results, observers, disputes and certified outcome.
- `PublicOffice`: office holder, term state, staff, budget, powers and oversight links.
- `Policy`: cost, delivery time, affected areas, expected effects, uncertainty and observed outcomes.
- `PoliticalIncident`: incident category, affected characters, investigation state, legal process and consequences. Sensitive violent details are not stored as procedural instructions.

Persist political progression separately from ordinary story replay. Validate all imported/shared player-created campaign content and moderate public multiplayer content before publication.

## Implementation order

1. Offline single-player political profile, community reputation and party membership.
2. Local-government campaign and election loop, with deterministic tests and save migration.
3. Public-office budget and service delivery connected to sanitation, housing, transport and power systems.
4. State and federal offices, legislative negotiations and national election scenario.
5. Media, factions, legal disputes, investigations and political-crisis storylines.
6. Multiplayer elections only after server authority, anti-cheat, moderation, identity protections and election-integrity design exist.

## Release and realism gate

Use fictional political parties, candidates and scenario outcomes by default. If real Nigerian institutions are named, research current structures and laws from reliable primary sources before representing them. Make clear which rules are simplified for gameplay. Do not simulate or publish real election results as predictions. Keep the political system neutral: players may choose their own platforms, and the game should model consequences without promoting a real party, candidate or ideology.

## Current status

This file is a design specification only. No political gameplay, election logic, office progression, NPC campaign AI or assassination storyline has been implemented in the runtime yet. Implement incrementally, add automated tests, and integrate only after inspecting the original game's architecture and save format.