# Modernising *Conflict: Middle East Political Simulator* (1990) — plan

Status: research complete, decisions pending · 24 Sep 2026
Confidence labels: **high** (primary source or several independent ones), **moderate** (one decent source), **low** (inference or weak source), **unknown**.

---

## 1. The short answer

We rebuild it rather than port it: new code, new text, new art, and a new name. The engine is a small deterministic TypeScript simulation that runs in the browser and later ships on Steam. Two things run in parallel:

1. **Rights track.** Approach the original authors, David J. Eastman and Shahid (Kamal) Ahmad, for a blessing or licence. A licence makes it an official successor and allows a "Classic" mode. Without one, it is still a legally sound spiritual successor.
2. **Build track.** Document the original's rules from the manual and from observed play. Prototype the loop on paper, build the simulation core, then a web client, then a Steam release.

"Abandonware" is not a legal status. The game is still in copyright, and we cannot reuse its code, text, art or name without permission. Its **rules and mechanics are not protected**, so a faithful-in-spirit remake is fine (**high**).

---

## 2. What we're remaking (facts)

| | |
|---|---|
| Credits | Design and programming: David J. Eastman. Graphics library: Shahid Ahmad. Developer: PSI Software. Publisher: Virgin Mastertronic (UK budget label, 1990). DOS, Amiga, Atari ST. (**high**) |
| Premise | The Israeli PM is assassinated on 29 Dec 1996. You take over, and turn 1 is January 1997. One turn is one month. (**high**, manual) |
| Goal | Make the four bordering states collapse (Egypt, Syria, Jordan, Lebanon), by invasion (anyone's) or by destabilisation. Iran, Iraq and Libya are AI states that fight each other and never have to be beaten. (**high**) |
| Turn loop | Newspaper headlines → per-country diplomacy and Mossad covert actions → policy (arms purchases from 4 suppliers, border actions, nuclear programme, Palestinian territories). A UN summit every July and a US budget/aid meeting every December. (**high**) |
| State model | 8 states. Discrete word scales instead of numbers: relations, stability, opposition, prestige, tension. 19 weapon systems and 15 insurgent groups. Leaders are never named. (**high**) |
| Ending | A "Leadership Analysis" score, a rating, and a leadership-style label driven by a violence tally that never goes down. Nuclear escalation can end the game. (**high** for structure, **moderate** for the numbers) |
| Tech | About 118 KB DOS executable, C (Zortech runtime). All text is inside the EXE. The **source code is lost**, and the original author has asked people not to request it. (**high**) |
| Reception | Budget release. Reviewers liked the dark humour, the emergent chaos from simple rules, and starting weak so you have to scheme. It predated Rabin's 1995 assassination, which made it look prescient. (**moderate**) |

The best primary source is [newzealandpaul/Conflict-For-Mac](https://github.com/newzealandpaul/Conflict-For-Mac): a DOSBox wrapper built around 2006–10 with Eastman's stated permission. It includes the scanned manual and the DOS game files, and is the source of the archive.org copy.

---

## 3. The rights reality

- **Who owns it: unclear (moderate).** The EXE says "COPYRIGHT VIRGIN MASTERTRONIC 1990". The Mac wrapper calls Eastman "the current copyright holder", and its credits name Eastman and Ahmad. Virgin's successors form two possible lines: Sega Europe, which bought Mastertronic in 1991, and Virgin Interactive → Avalon/Titus → (reportedly) Interplay. Only a lawyer checking the chain of title can settle this.
- **Term.** In SA, copyright in a computer program runs 50 years from publication, so to at least 2040. The UK and US run longer (**high**).
- **Mechanics are free to use.** In the US that follows from 17 USC 102(b), *Tetris v Xio* and *Spry Fox v 6waves*. The UK/EU and SA follow the same idea/expression split. Close copying of look-and-feel is **not** safe (*Tetris v Xio*) (**high**).
- **Decompiling the original to extract rules** is legally grey without a licence. UK/EU decompilation is limited to interoperability, and SA's 1978 Act has no decompilation exception. SA's Copyright Amendment Bill, which adds fair use, is still not in force after the Constitutional Court ruling of 26 June 2026 (**moderate**). Observing the game and reading the manual are fine.
- **Name.** "Conflict" is a crowded, trademarked games name (the SCi/Square Enix *Conflict: Desert Storm* line). Square Enix opposed the "Conflict of Nations" mark in 2018. **Use a new title** and credit the original as the inspiration (**moderate**).
- **Hosting the original** in a browser (js-dos), as playclassic.games does, needs a licence from every rights holder. Linking to archive.org is fine (**high**).
- **The authors are reachable and have done this before.** Eastman and Ahmad revived their other Virgin-era game as *Floor 13: Deep State* (Humble Games, 2020, produced by Ahmad). Eastman also reportedly authorised a 2009 freeware remake by Marco Fera (**moderate**). eastman.me.uk no longer resolves. Practical routes are Shahid Kamal Ahmad (X @shahidkamal, LinkedIn, the *Dancing Monkeys* Substack), X @davidjeastman1, and Paul William (newzealandpaul) (**moderate**).

**Hygiene note.** While researching this plan, agents read the EXE's text and disassembled small parts of it (save/load, RNG, new-game setup). None of that is in this repo. If we go without a licence, keep those notes out of the implementation. Write the rules spec from the manual and observed play, and implement in a fresh session that sees only the spec. That is cheap insurance.

---

## 4. Decisions for you (my recommendation first)

| # | Decision | My recommendation | Confidence |
|---|---|---|---|
| D1 | **Purpose**: free tribute, commercial product, or portfolio/AI-build showcase | Build it as a **free web game first**, designed so it *can* become a paid Steam release. Commercial upside is modest (see §7), so don't bet money on it up front. | moderate |
| D2 | **Rights route** | **Do both.** Contact Eastman and Ahmad now. Build as a clean-room spiritual successor regardless, and upgrade to "official" if they agree. | high |
| D3 | **Setting**: (a) Classic 1997 alt-history with real states, (b) the real 2026 Middle East, (c) a fictional analogue region | **(c) for the flagship**, recognisably the same region and dynamics but fictional states (the *Suzerain* model). **(a) as a "Classic" scenario** only if licensed or blessed. **Avoid (b)**: it dates within months, collides with Apple rules 1.1.2 and 1.1.7, and invites the most backlash. | moderate |
| D4 | **Perspective and win condition** | MVP: one playable seat (the Israel analogue, as in the original), with the architecture ready for any seat. Add **graded endings** (survival, dominance, peace, catastrophe) rather than only "topple the neighbours". Add more seats after launch (the *PeaceMaker* / *Balance of Power* lesson). | moderate |
| D5 | **Fidelity** | **Faithful core, modern wrapper.** Keep the original's loop, scales and pillars, and modernise feedback, UX and geopolitics. Don't chase bit-level parity unless licensed. | moderate |
| D6 | **Tone** | Keep the dry, dark satire. Drop the original's religious-extremist joke factions, the real person's name in the faction list, the song lyrics and the "South African accent" dealer line. Budget for sensitivity readers from several sides. | moderate |
| D7 | **LLM features** | **Not in the MVP.** Later, add an optional narrative layer (headlines, leader messages) where the rules engine decides every outcome. Several 2026 fan remakes already use LLM events, so this is not a differentiator. | moderate |
| D8 | **Platform order** | Web (PWA) → itch.io → Steam (Electron) → mobile (Capacitor, with the fictional setting to pass Apple review). | moderate |
| D9 | **Name** | A new title, not "Conflict". Subtitle or credit: "inspired by *Conflict* (1990) by David J. Eastman". | moderate |

For you as a South Africa-based developer, D3 and D6 carry reputational weight. A real-world "Israel topples its Arab neighbours" game released while South Africa's ICJ case against Israel is live will draw attention whichever side critics come from.

---

## 5. Recommended approach

### 5.1 Understanding the original's rules (clean-room)

1. **Read** the 8-page manual. It covers the rules in words with only a few numbers.
2. **Play** it in DOSBox-X or DOSBox Staging 5–10 times. Save every turn and log what each action did to each scale. A [GameFAQs mechanics guide](https://gamefaqs.gamespot.com/pc/376993-conflict-the-middle-east-simulator/faqs/80181) has numeric estimates (**moderate**, not fully verified).
3. **Write a behavioural spec in our own words**: variables, scales, actions, turn order, AI tendencies, events, endings, and a list of *deliberate* changes. No original text, art or tables verbatim.
4. **Only under a licence:** instrument the original (DOSBox-X debugger, Ghidra 16-bit, save-file diffing, a pinned RNG seed) for exact formulas and golden-master parity tests in a "Classic" mode. The DOS build is an unusually easy target: unpacked, small, plain C, all state in one save block (**high**). Rough effort is 2–4 weeks with AI help (**low**).

### 5.2 Design: keep, change, add

**Keep (the pillars).** Monthly turns. Neighbours who fight and topple each other. A weak start that rewards scheming. Discrete word-scales rather than raw numbers. Arms suppliers who can embargo you. The nuclear programme as a gamble that can end the game. Newspaper headlines. A violence tally feeding a darkly comic "legacy" verdict.

**Change.**
- Replace Cold War arms vendors with 2–3 **great-power patrons plus a financier**, whose aid comes with conditions and can be withdrawn.
- Rebuild Knesset disapproval as **coalition confidence** across 3–4 domestic factions.
- Make every outcome readable: **odds on actions**, a **"why this happened" log**, and biased advisors.

**Add, sparingly.**
- One **covert-ops layer** (spies, proxies, cyber, drones) built on deniability and blowback, with proxies able to go rogue.
- A separate **escalation track**, where catastrophe overrides the score.
- A **world-opinion** meter.
- **Humanitarian/refugee** spill-over.
- A 3–4-line budget with an energy-price modifier.

Say no to full economic, logistics and trade sims.

**Core loop (one month).**
1. **Briefing**: headlines, intelligence of varying reliability, advisor notes.
2. **Decide**: spend a limited budget and actions across diplomacy, covert ops, arms and patrons, domestic politics, and military posture, with odds and escalation cost shown.
3. **Resolve**: AI states, proxies and patrons act, and events fire.
4. **Consequences**: updated meters, the why-log, and news of the fallout.

**MVP scope.**
- One region of 8 states plus 2–3 non-state actors.
- One playable seat.
- A 24–36-turn campaign lasting 60–120 minutes.
- Covert ops with odds, patrons with arms and embargoes, and a nuclear programme with an escalation track.
- Coalition confidence and world opinion.
- AI neighbours with distinct personalities.
- A news feed, the why-log, advisors and a guided tutorial.
- Ironman autosave with no undo.
- Graded endings plus the leadership-style verdict.
- All content as data (YAML + schema).

Out of the MVP: LLM features, multiplayer, extra seats, the scenario editor, and the Classic scenario.

**Validate before coding.** Build a spreadsheet or paper prototype with ~4 meters, 6–8 actions and 3 AI neighbours. The original's charm came from simple rules interacting, and that is cheap to test by hand.

### 5.3 Technical architecture

| Layer | Choice | Why |
|---|---|---|
| Language/build | TypeScript (strict), pnpm monorepo, Vite | Web-first, agent-friendly, one codebase for every platform |
| Simulation core | Pure, deterministic package: seeded PRNG streams (`pure-rand`), integer maths, serialisable state, `Command → (State, Events)` | Saves are a seed plus a command log, which doubles as replays and regression tests. Easy to balance headlessly. |
| Worker | Simulation and AI turns in a Web Worker (Comlink) | Keeps the UI responsive |
| UI | React 19 (or Svelte 5), DOM-first | The game is mostly text, menus and tables. The DOM gives accessibility and RTL support for free. |
| Map | Hand-drawn stylised SVG (fictional region), or d3-geo + Natural Earth TopoJSON (real region; choose disputed-border POV layers deliberately) | Crisp, styleable, keyboard- and screen-reader-accessible |
| Content | YAML validated by Zod, compiled to JSON and JSON Schema. inkjs for branching events. | Moddable from day one |
| i18n / a11y | Paraglide JS, RTL-ready (Arabic/Hebrew), WCAG 2.2 AA, ARIA live regions for turn results | Middle East audience, text-heavy game |
| Saves | IndexedDB (idb-keyval or Dexie) + `navigator.storage.persist()` + JSON export/import. Cloud saves later on Cloudflare Durable Objects. | Browser storage can be evicted, so exports matter |
| Hosting | Cloudflare Workers Static Assets. Opt-in telemetry through Workers Analytics Engine. | Cheap/free, global, already connected to your account |
| Desktop / Steam | Electron, with Steamworks called only in the main process behind our own adapter | Consistent Chromium everywhere and a working Steam overlay. Tauri's system webviews and lack of an overlay are a risk. |
| Mobile | Capacitor wrapping the same web build | Later, after an Apple review pre-check |
| Testing | Vitest (rules), fast-check (property/model tests), headless Monte Carlo balance runs with scripted AI, golden replay hashes in CI, Playwright + axe | Balance and determinism are the product |
| LLM (later) | A separate narrative package: text only, schema-validated, cached, with template fallback, behind a Worker gateway with spend limits | It can never change game state |

Tool versions were current as of Sept 2026 per the research (**moderate**). Pin them when we scaffold.

```
/AGENTS.md
/packages/core        pure sim: state, commands, rng streams, state hash (no DOM/Math.random/Date)
/packages/content     YAML + Zod schemas → JSON + JSON Schema
/packages/ai          scripted AI personalities
/packages/narrative   headline templates / ink; TextGenerator interface (template | LLM)
/apps/web             React UI, SVG map, PWA, worker bridge
/apps/desktop         Electron shell + SteamAdapter (no-op on web)
/apps/worker          Cloudflare Worker: saves, telemetry, (later) narrative proxy
/tools/sim-cli        headless runner + Monte Carlo balance report
/tests/golden         committed replays + expected hashes
```

---

## 6. Roadmap and effort

Assumes one full-time developer using AI coding agents, plus freelance art and audio. **Low confidence**: scope, art and writing volume dominate.

| Phase | Work | Duration |
|---|---|---|
| 0 | Decisions D1–D9. Outreach to Eastman/Ahmad. IP attorney consult (chain of title; name clearance on USPTO/UKIPO/EUIPO/CIPC; SA Film and Publication Board obligations) | 1–3 wks (overlaps) |
| 1 | Play and document the original → behavioural spec + list of deliberate changes | 2–3 wks |
| 2 | Paper/spreadsheet prototype of the core loop | 1–2 wks |
| 3 | Simulation core, AI personalities, CLI-playable, Monte Carlo balance harness, golden replays | 4–6 wks |
| 4 | Web MVP: UI, map, news, why-log, advisors, tutorial, saves, PWA, Cloudflare deploy | 6–8 wks |
| → | **Public web demo** (itch.io + own site) to test demand | **~4–5 months in** |
| 5 | Content writing, art direction, music, sensitivity review | 6–10 wks (overlaps 3–4) |
| 6 | Playtesting and balance | 4–6 wks |
| 7 | Electron/Steam build: achievements, Steam Cloud, Steam Deck check, store page, launch | 3–4 wks |
| → | **Steam release** | **~9–12 months in** |

Known fixed costs (**high**): Steam Direct US$100 per app, Apple Developer US$99/yr, Google Play US$25 one-off. Variable: attorney, illustrator (map, UI, portraits; no real leaders), music, sensitivity readers.

---

## 7. Market and risk

- **Competition already exists (high).** At least four hobby remakes appeared on GitHub in 2026, several using the "Conflict" name, real leader names and LLM events, and none showing a licence. They include [nimrodtalmon/conflict2000](https://github.com/nimrodtalmon/conflict2000) (playable in the browser, created 3 Sep 2026), [rshaham/conflict_remake](https://github.com/rshaham/conflict_remake), [emanuelshalev/WorldConflict](https://github.com/emanuelshalev/WorldConflict) and [conflict-iran-2026](https://github.com/vetrinarbatyam-dotcor/conflict-iran-2026). Differentiate on design quality, readability, polish and legitimacy (the authors' blessing), not on AI. *Clean-room: don't read their code.*
- **Commercial upside is modest (moderate; estimates are ±50% or worse).** Political sims on Steam: Kremlingames titles ~6.5k–84k copies, Democracy 4 ~206k, Suzerain ~306k. The same authors' *Floor 13: Deep State* sold ~775 copies. Nostalgia for a 1990 budget title is not a sales hook. Base case is 5k–50k copies at US$10–20.
- **Platform rules.** Apple 1.1.2 bars game "enemies" that solely target a real government; *Endgame: Syria* was blocked until reskinned as *Endgame: Eurasia*. Apple 1.1.7 bars profiting from current violent conflicts. Steam is permissive but acts country by country (*Fursan al-Aqsa* was pulled in the UK in 2024). Expect a 16+/18+ rating (**high** for Apple; **moderate** for others).
- **Precedent that a fair design works.** *PeaceMaker* (2007) let you play either side, made peace a win path, shipped in Hebrew and Arabic, and sold ~100k copies (**moderate**).
- **Scope creep** is the main internal risk. The original's appeal was a handful of interacting rules.
- **The authors could decline, or revive it themselves.** They did exactly that with *Floor 13*. That is another reason to keep the spiritual-successor track independent of the licence.

---

## 8. Open questions (unverified or unresearched)

- Chain of title (Virgin Mastertronic vs Eastman/Ahmad), and whether a licence from the authors alone is enough.
- Amiga/ST and v2.0 differences, and which version is "canonical".
- Exact formulas: score, US aid, AI war/coup thresholds, nuclear odds. GameFAQs numbers were seen only in snippets.
- SA-specific compliance: Film and Publication Board registration for online distribution, and data protection (POPIA/GDPR) for telemetry, cloud saves and any LLM text.
- Demand signals specific to *Conflict*: archive.org and playclassic.games play counts, YouTube and Reddit interest.
- The quality and traction of the existing 2026 remakes (e.g. play them, don't read their code).

---

## 9. Key sources

- Manual, DOS files and permission statement: https://github.com/newzealandpaul/Conflict-For-Mac
- Wikipedia: https://en.wikipedia.org/wiki/Conflict:_Middle_East_Political_Simulator
- GameFAQs mechanics guide: https://gamefaqs.gamespot.com/pc/376993-conflict-the-middle-east-simulator/faqs/80181
- Retrospective: https://jasonlefkowitz.net/2014/11/playing-machiavelli-in-the-middle-east-in-conflict-middle-east-political-simulator/
- Floor 13: Deep State (authors' prior revival): https://store.steampowered.com/app/1263990/Floor_13_Deep_State/ · https://dancingmonkeys.substack.com/p/floor-13-deep-state · https://www.relay.fm/mpu/577
- 2009 remake: http://ilfera.blogspot.com/2009/02/end.html
- US law: https://uscode.house.gov/view.xhtml?req=granuleid%3AUSC-prelim-title17-section102&num=0&edition=prelim · https://www.copyright.gov/fls/fl108.pdf
- SA Copyright Act 1978: https://www.saflii.org/za/legis/consol_act/ca1978133/
- EU Software Directive (decompilation): https://eur-lex.europa.eu/eli/dir/2009/24/oj
- Apple App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- Endgame: Syria rejection: https://www.theguardian.com/technology/appsblog/2013/jan/08/endgame-syria-apple-rejection
- Liyla rejection: https://toucharcade.com/2016/05/18/apple-says-liyla-and-the-shadows-of-war-is-not-a-game/
- Steam content policy (2018): https://steamcommunity.com/games/593110/announcements/detail/1666776116200553082
- DOSBox-X debugger: https://github.com/joncampbell123/dosbox-x · Ghidra MZ loader: https://github.com/NationalSecurityAgency/ghidra
- Stack: https://github.com/dubzzz/pure-rand · https://github.com/d3/d3/blob/main/docs/d3-geo.md · https://github.com/nvkelso/natural-earth-vector · https://github.com/vite-pwa/vite-plugin-pwa · https://github.com/opral/paraglide-js · https://github.com/dubzzz/fast-check · https://github.com/ceifa/steamworks.js · https://github.com/caiiiycuk/js-dos
- CICERO (LLM + separate strategy engine): https://www.science.org/doi/10.1126/science.ade9097
