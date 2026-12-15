# World of Magic v2.1 · Phase 2

An illustrated, single-player fantasy school RPG set in Azdas. A student from Earth arrives at Lumora Magic Academy in June, with a gift that should be impossible. Every mage has a lifetime limit on Magic Fusion. Yours never runs out.

## Play

Open [World-of-Magic.html](dist/World-of-Magic.html) in a recent desktop browser. For a second computer, extract [the portable bundle](dist/World-of-Magic-portable.zip) first and keep the two HTML files together. The game runs locally without an account, a network connection or an AI service.

Choose **New Campaign**, select a portrait and trait, name your mage and assign ten points. Auto-assign gives you a balanced start. Your first campaign opens on May 27. Follow Alice Bael for five days, learn to fight, fuse Fire with Wind and enter Lumora on June 1. Becoming a student keeps Alice’s romance available. Scenes open in full by default. After a choice, the result and rewards appear together. You can switch to line-by-line reading in Settings. Later campaigns let you select the prologue decisions and jump to June. The book button opens the field guide. On narrow screens swipe the navigation bar sideways to reach the remaining tabs.

### A first day

1. Open Magic to inspect Scorching, your first fusion. Equip the Bael artifact under Inventory. Your first Spend Time visit with each heroine opens a separate outing.
2. Pick a Daily life activity at Home. Hover or use keyboard focus for the location, cost and benefit. Try Spell practice for five proficiency. A class follows the morning action. There may be a question.
3. In People, or from a portrait on the campus Map, choose a classmate and Talk. Talk, Gift and Insult each have a separate daily limit per person. They use no period. Gift preferences are hidden.
4. Study, gather ingredients or try the practice yard. At night your final action ends the day. Sleep restores HP and Ert in full. **End day** gives up the remaining periods. A skipped morning still resolves its class.
5. Home shows recent events, dialogue, your choices and the outcomes. Use **Full log** to search earlier entries. The Journal tracks active and completed quests.

## Phase 2 · Creator Mode

Open Settings from the main menu, enter **ROLAN** and select **Unlock**. Open **Creator Mode**. Read [the workshop guide](docs/CREATOR.md) for a first encounter, character creation, map editing, playtests, backups and distribution.

Your working project is stored separately from campaign saves. **Apply to game** updates this browser only. **Save & share** exports an editable project, selected changes, a Developer Edition with tools or a standalone Player Edition for local play or web hosting.

## Phase 1.2

- **Alchemy** opens with learned recipes sorted from F to S. Reverse the order, sort by name, put craftable recipes first or filter by rank and availability. You can still track ingredients and brew batches.
- **Event results** keep the event backdrop, illustration or portrait, your choice, the outcome and rewards together. Use Minimize or Esc to look around. Restore the window and select Continue to resume play. Reloading a pending result keeps the rewards you earned once.
- **Dungeon routes** open with a normal fight. All paths meet at camp halfway through and again just before the boss or return vault. Across the ten regions the minimum number of marked fights rises from 4 to 14. The boss and any ambushes in mystery rooms are extra. Regular encounters are shorter, especially on deep floors.
- **Blue enemy icons** mark regular battles. **Red horned icons** mark optional elites. Elites pay more gold, always drop an ingredient and have a 25% chance to drop a grimoire or artifact. There is always a route around them.

## Phase 1.1

- **Pending decisions.** Minimize an event with its top-right button or Esc. Use Expand or Esc to return to the same choice and scroll position. You can inspect your records and save while the event is minimized. Gameplay remains paused. Reloading opens the unresolved choice again.
- **Recipe scrolls.** Your two starter formulas and previously learned recipes stay learned. Collect scrolls from professors, class, events and laboratories. Use them under Inventory → Recipes. Reading a scroll permanently adds a formula to Academy → Alchemy. Known scrolls can be sold in bulk. Pin anything you want to keep. Selling an unlearned one-off reward can permanently cost you that formula.
- **Brewing.** Bag actions and brewing cost no period. Combat items still use a turn. Track three recipes and look for ◆ by their ingredients. Codex → Discoveries records sources you have encountered. Batch sizes include 1, 5, 10 and Max. Only the first brew each day can prompt a brewing encounter. The first potion of each type gives three bonus points. Familiar recipes yield less training after five and twelve potions. Batch and single brews grant identical progress.
- **The dungeon.** Search hidden labs for scrolls you lack. A normal search risks a fight. Knowledge 80 can silence the alarm. Brewing 100 lets you take extra reagents. A dangerous search pays out only after victory. Decisions and discoveries appear in the Codex. Investigate inscriptions to follow The downward post and its successor, The salt watch.
- **People and journal.** NPC titles are separate from names. Academy positions update after ladder duels and a hidden title appears after its story reveal. The choice and reward ledger appears only for completed stories.

| Rank | Brewing required | Base gain per potion | Training limit | Ingredient Merit | Recipe Merit |
| --- | ---: | ---: | ---: | ---: | ---: |
| F | 0 | 1 | 30 | — | — |
| E | 30 | 1 | 76 | 6 | 20 |
| D | 65 | 2 | 110 | 10 | 35 |
| C | 100 | 2 | 148 | 16 | 55 |
| B | 140 | 3 | 186 | 25 | 85 |
| A | 180 | 4 | 220 | 40 | 130 |
| S | 215 | 5 | 250 | — | 200 |

The restricted library costs 15 Merit and one period. Professor Sen restocks every seven days. Professor Mirelle sells selected scrolls once per campaign. Eran’s breath is exclusive to Alchemy mastery. Permanent stat potions require two measures of a rare catalyst.

## Phase 1

- See both ranks, spell count and proficiency before using a grimoire. Check the Fusion archive for earlier spells. Six new stories unlock after 1, 5, 10, 25, 50 and 100 fusions. They arrive the next morning during the school term.
- Campus encounters follow the place you visited. Try a night visit to the Grand Library. Some stories continue automatically. Others ask you to meet someone. Only those meetings appear in Journal → Appointments, with directions to the right map marker.
- The dungeon keeps your explored path visible. At camp, restore half of maximum HP and Ert, train for eight technique proficiency or leave. Mystery rooms can offer a spring, a tutor or a guarded reliquary. Its keeper is optional.
- Inventory sorts by sale price with pinned items first. Ranked contacts show their academy position separately from their names.
- Map pins, schedules, scenes, recipes and other content now live in [project.json](dist/v2/project.json). Follow the [editing guide](docs/CONTENT.md) to check and share a custom build. Creator Mode provides a visual editor in Phase 2. The guided tutorial is planned for a later phase.

## Seven months at Lumora

The calendar runs from June 1 to December 31, 1000 EA. Morning, Noon, Afternoon and Night each allow one main activity. December 31 opens the treaty finale. Make a manual save on December 30 if you want to explore different conclusions.

- **School.** Five subjects rotate automatically. Answer class questions and exams to earn marks and Merit. Exam weeks have one paper per day. June, September and December use the more valuable midterm prizes. December papers run from the 26th through the 30th. Subject mastery brings rewards at 30, 50 and 100. One private lesson per day costs 95 G and a period for 4 mastery. The last rewards include three artifacts, a legendary recipe and permission to gather a legendary herb.
- **Two rankings.** Standings compare academic performance. The duel ladder begins at #100. Only the person directly above you can be challenged for a promotion. Victory swaps places. Choose People → Veyra → Request audience to claim outstanding awards in one period.
- **Market and alchemy.** Stock refreshes each morning. Shopping costs no period. Look for a rotating premium gift among 24 gifts, inexpensive Stonecrag equipment and a chance meeting with a wood elf at night. Spend Merit on restricted study, materials from Sen or recipes from Mirelle. Only learned recipes appear. Brewing proficiency is distinct from subject mastery. Brewing is free outside combat.
- **Relationships.** Complete the activity named in a personal quest, then return to the contact to resolve it. Heroines have five chapters. Professors offer two tutorials and a personal quest. Other important characters have three quests and ordinary students have two. You can forget ordinary contacts. Completing a milestone lets Bond grow past it.
- **Personality.** The character sheet displays qualitative levels. Your responses can raise or lower them. After the bell offers a daily reflection. At 300 Bond you can date a heroine. A confession requires the corresponding chapter and a Strong personality quality. A heroine’s last chapter requires Deep. Multiple romances are possible. You can choose one companion for the final battle or stand alone.
- **Magic.** Each of the nine attributes contributes to Mage Rank, including equipment bonuses. A technique has its own Magic Rank. Ranks run from F through E, D, C, B and A to S. Meditation Rank sets the number and tiers of spells. Magic Rank controls power. Reading a Meditation grimoire fuses magic, sets both ranks to the grimoire’s rank and carries over half of technique proficiency, rounded down. A direct Magic grimoire replaces the technique and resets its proficiency while preserving Meditation and its spell count. Proficiency caps at 300. Rank C has three regular spells and a Super. B adds a fourth regular spell. A adds an Ultimate, and S adds a second Super. The Codex records discoveries, the bestiary and titles. Artifacts roll from 50 forms. New C, B, A and S items give two, three, four and five distinct bonuses respectively.
- **Solomon’s Dungeon.** One period buys an expedition on a floor. Choose one of three entrances, then follow the highlighted paths as they branch and rejoin. Question marks conceal the room until you enter it. Paths grow from 10 to 30 encounters, with a common boss or vault. Retreat ends the expedition. Your next entry generates a new layout. The last floor requires clearing 99 and reaching the treaty ceremony. Completing the dungeon is optional.
- **Combat.** Select a target freely. Attack costs no Ert. Guard cuts the next hit by 25%. Some defensive spells reduce it by 30–70%. Other spells inflict lingering damage. Use items for healing, buffs and debuffs. Meditate restores 16 Ert. Each defeated foe gives one to five proficiency. Allies join only in scripted fights.
- **Endings.** Decisions, relationships, items and personality can change what happens at the ceremony. The Ending Gallery is local to your browser. New Game + carries titles and discovery records from completed campaigns. Your stats, equipment and relationships begin afresh.

## Save compatibility

**World of Magic v2.0, v2.1 preview, Phase 1, Phase 1.1 and Phase 1.2 saves load in Phase 2.** An expedition already in progress keeps its layout. New route rules apply the next time you enter a floor. Existing characters keep their dates, stats, gear and relationships, and skip the new prologue. Technique proficiency above 300 is capped during migration. Previously fused magic that kept a higher rank is corrected to the active Meditation Rank. Its name and earned proficiency remain. An independently learned Magic grimoire can still have a different rank. Imported characters skip fusion milestones already passed. On the first overwrite of an old slot the game keeps the original under original-2.0, original-preview, original-phase1, original-phase1.1 or original-phase1.2. Keep your original exported JSON for use in v2.0. Checkpoints rotate by scene type, including the most recent side story choice, regional guardian and treaty eve.

Progress is stored in the current browser. The save button provides eight named slots per campaign, autosave, quick save, backups, JSON export and import. F5 quick saves during play and F9 asks to quick load. Use **As new** for a separate campaign. Export a JSON copy before moving files, switching browsers, clearing browser data or moving between the local and hosted editions. Browser settings and the ending gallery are separate from campaign exports.

**Existing Azdas characters remain playable in v1.4.** Choose Azdas v1.4 on the title screen or open [Azdas.html](dist/Azdas.html). Use the same browser and original site address for existing local progress, or import your old JSON in that edition. The old calendar, cast and progression are preserved there. A v2 campaign starts before the June term with a different cast and calendar. There is no automatic conversion from Azdas v1.4. The original edition uses IndexedDB `azdas-local` and v2 uses `world-of-magic`.

## Content and scope

The v2.1 collection now contains **113 authored scenes** with 248 options, including the 100 from the preview. The additions cover six Fusion milestones, two time-specific encounters, a two-part library story and a three-part dungeon story. Mystery room variants are counted separately. **The 1,200-event goal remains open.** The measured total is 14,745 words of narrative and dialogue or 23,752 words with choices and results. The count follows the first path into each chapter and excludes alternate passages, titles, reward text, greetings, quizzes and the existing campaign. A chapter with multiple endings counts once. See [the scene count](docs/count-scenes.mjs).

- Study, train, visit places, eat, rest, explore, brew or read a dungeon inscription to encounter side stories. Talking, giving gifts and spending time can also lead to new stories. Romance chapters require a confession. The Journal records choices, rewards and appointments. A question mark on the Calendar marks an unlocked appointment.
- The retained v2.0 campaign includes 22 scheduled chapters, 35 heroine quests, 35 letters, 33 faculty and important-character quests, 36 location scenes, 60 classroom questions and 35 exam questions. Some repeatable dates, daily conversations, requests and dungeon events still use short or shared passages.
- New art includes three prologue illustrations, seven heroine expression sets, Aelira’s second appearance, a campus map, ten dungeon environments and an illustrated roster of 150 creatures including regional bosses. The full set of additional story illustrations, greetings and narrative revisions is unfinished.

## Running the source

The [source archive](dist/World-of-Magic-source.zip) includes both editions. Extract it, open a terminal at the project root, and run the following commands as needed. Node 24 and Python 3 were used to verify this build. No package installation is required.

| Command | Purpose |
| --- | --- |
| `node --test` | Run the regression suites for both editions |
| `node docs/check-routes.mjs` | Check every path through 10,000 layouts across 100 floors, including repeat visits |
| `node docs/brewing-balance.mjs` | Simulate three occasional and three dedicated brewers. Prints monthly proficiency, potions, expeditions, floors and recipes |
| `node docs/check-project.mjs` | Validate the game content before packaging |
| `node docs/count-scenes.mjs --list` | Show the new scenes, word counts and options |
| `python make-offline.py` | Rebuild both offline pages and all three ZIP archives |
| `python -m http.server 8080 --bind 127.0.0.1 --directory dist` | Serve the module version at [localhost](http://127.0.0.1:8080/) |

The hosted pages are `dist/index.html` and `dist/legacy.html`. Use the bundled HTML files for direct file access. The packager resolves local module imports and embeds local images and the licensed typeface. It expects single-quoted relative imports and named exports. Rebuild after source edits.

### Source map

- [Creator Mode](dist/v2/studio.js) and [forms](dist/v2/fields.js) edit the [workshop model](dist/v2/workshop.js). [Local projects](dist/v2/vault.js), [HTML and pack exports](dist/v2/publish.js), [story rules](dist/v2/directives.js) and [tests](tests/phase2.test.js) support the editor.

- [Dungeon generation](dist/v2/bestiary.js) and [Phase 1.2 tests](tests/phase12.test.js) cover route constraints, battle icons, drops, event results and recipe sorting.

- [Alchemy](dist/v2/alchemy.js), [mystery rooms](dist/v2/rooms.js) and [Phase 1.1 tests](tests/phase11.test.js) cover training, exchanges, pending rewards and room discoveries.

- [Content validation](dist/v2/catalog.js), [spell generation](dist/v2/magic.js) and [Phase 1 tests](tests/phase1.test.js) cover project editing, both rank systems and campaign compatibility.

- [Design notes](docs/DESIGN.md) cover the calendar, economy, relationships and narrative goals.
- [Game state and actions](dist/v2/game.js) manage period changes, pending actions, exams, economy, encounters and endings. [World rules](dist/v2/world.js) define the cast, ranks, gear, recipes, activities and progression.
- [Prologue](dist/v2/may.js), [daily events](dist/v2/daily.js), [first outings](dist/v2/visits.js), [story registry](dist/v2/writing.js) and [story progression](dist/v2/threads.js) implement the new scenes. [Update tests](tests/update.test.js) traverse their branches and exercise migration.
- [Event logic](dist/v2/events.js) draws from [chapters and heroine arcs](dist/v2/stories.js), [follow-ups](dist/v2/letters.js), [personal requests](dist/v2/requests.js), [encounters](dist/v2/encounters.js) and [lessons](dist/v2/lessons.js).
- [Combat](dist/v2/battle.js) handles dungeon layout, actors, spells, effects, targeting and turn resolution. [Saves](dist/v2/saves.js) contains the v2 JSON format and local storage.
- [Application controls](dist/v2/app.js), [views](dist/v2/views.js) and [styles](dist/v2/style.css) render the interface. Artwork and the [font license](dist/art/OFL.txt) ship with the game.
- [v2 tests](tests/world.test.js) cover multi-month runs, all 99 ladder promotions, the seven-romance route, the final dungeon gate, saved battles, quests and progression. The original tests still exercise the v1.4 modules.
- [Original guide](docs/v1.4.md) and [original v1.4 source](dist/Azdas-source.zip) preserve the baseline. The folders `dist/engine`, `dist/data`, `dist/art` and `dist/ui` are shared with that edition. Keep their historical behavior covered by tests when making future changes.