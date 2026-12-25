# *Conflict: 2025* — M0 design

Status: draft for owner review · 12 Dec 2026
Owner decisions (agreed 12 Dec 2026):
- start in January 2025;
- a strike on Iran's nuclear programme is in, at the strategic level only;
- the content rules stay;
- real states and organisations are named by role;
- this is a new scenario in the same monorepo;
- the 1997 build is frozen at v19.

Confidence: **high**, **moderate**, **low**, **unknown**. Every number here is a first draft for the M1 prototype to test, not a tuned value.

---

## 1. Why this is a new game, not a re-skin

The 1997 build grinds for four reasons, all measured or seen in play (**high**):
- Effects are small and capped.
- The score averages eight axes.
- Most dynamics pull back to the mean.
- Its complexity sits in bookkeeping, not decisions.

The skilled bot beat doing nothing by 1.1 points out of 100.

The modern game inverts each of those:

| 1997 build | *Conflict: 2025* |
|---|---|
| Many small nudges (±0.2), clamped odds | Few big moves; thresholds that flip a situation |
| Mean reversion | Feedback loops: a bad situation feeds itself until you act |
| Weighted average of 8 axes | Named endings; the score is the ending |
| Order economy, slots, composer, allocation tables | 1–3 decision cards a month, 3–4 choices each |
| Effects buried in ledgers | A "because you…" chain on every change, within 2 turns |
| 36 turns, about 3 hours | 24 turns, about 45 minutes |

## 2. Content rules (unchanged, and stricter in a live conflict)

- **People:** offices and roles only. No person is named. Office-holders may be referred to as "he" (owner decision, 12 Dec 2026: all the leaders in this setting are male). No real leader's health, death or fate is scripted. A change of office-holder is an unscripted probabilistic event, told as a change of posture.
- **Casualties:** counts only, never graphic. The hostages and the toll in Gaza are counts and political and legal pressure, never a quantity the player is rewarded for trading.
- **Level:** strategic only, with no operational methods. The Iran strike is a decision with odds and consequences, with no targeting detail.
- **No option deliberately targets civilian infrastructure** (power, water, hospitals). Covert sabotage and assassination programmes stay out.
- **The closure of the crossings is a decision** (owner decision, 25 Dec 2026, reversing the earlier content call). It is played as a dilemma. Its military value runs only through Hamas's take of the aid, a hidden world value the player never sees directly. Its civilian cost is told as UN classifications, counts and legal pressure: the Hague, Europe and Washington. It is never shown graphically and never rewarded. Legal framing: Fourth Geneva Convention Art. 23 allows withholding on serious grounds of diversion; using starvation as a method of war is prohibited (customary law; Rome Statute 8(2)(b)(xxv)). The game's Attorney General voices that line.
- **Divergence:** history after January 2025 is not scripted. Real events of 2025–26 appear only as possibilities that the player's choices make more or less likely.
- **Spelling:** British.

## 3. The situation at turn 1 (January 2025, **high** unless marked)

- **Gaza:** a three-phase ceasefire and hostage deal takes effect in mid-January. Phase one releases hostages in stages over six weeks. Phase two, ending the war and full withdrawal, must still be negotiated. About 100 hostages are still held, roughly a third believed dead (**moderate** on exact counts). Hamas is battered but governs what remains. Who runs Gaza afterwards is unresolved.
- **North:** a ceasefire with Hezbollah has held since late November 2024, and the Israeli withdrawal deadline from southern Lebanon falls in late January. Hezbollah is badly weakened. Lebanon has just chosen a new President and Prime Minister after two years without, and the army is meant to deploy south.
- **Syria:** the old regime fell in December 2024. A transitional government led by a former Islamist armed group holds Damascus. Israel has taken the Golan buffer zone and struck the old army's heavy weapons.
- **Iran:** Iran is enriching to 60%, and its air defences are damaged by the October 2024 strikes. Its proxy network is weakened. A new US administration takes office on 20 January, promising "maximum pressure" and also open to a deal.
- **Houthis:** they fire missiles at Israel and attack Red Sea shipping, pausing while the Gaza ceasefire holds.
- **West Bank:** fighting in the northern camps, settler violence, and annexation pressure from coalition partners. The Palestinian Authority is weak, with an ageing President and no settled succession.
- **Region:** Saudi normalisation is on offer in principle, priced at a credible path to a Palestinian state. Egypt and Qatar mediate. Jordan is anxious about its own stability.
- **International law:** the International Criminal Court has issued warrants (shown as legal pressure only), and the genocide case at the International Court of Justice is pending. Several European states recognise Palestine.
- **Home:**
  - The coalition holds 68 seats and depends on far-right partners who oppose the ceasefire.
  - The budget must pass by the end of March or an election follows automatically.
  - The Haredi draft is a live crisis.
  - Hostage families lead mass protests.
  - There are calls for a state inquiry into 7 October.
  - The scheduled election falls by October 2026, inside the game.

## 4. The model: eight gauges and their thresholds

Each gauge runs from 0 to 100 and is always visible, with a one-line plain reading. Crossing a threshold fires a **crisis** (a scripted event with its own card). Gauges are linked by **loops**, so neglect compounds.

| Gauge | Start | Danger threshold → crisis | Good threshold → opening |
|---|---|---|---|
| **Coalition**: seats and partner patience | 68 seats, patience 55 | Patience of a partner ≤ 20 → partner walks; seats < 61 → government falls | ≥ 75 → room for a big move without walkouts |
| **Home front**: public trust, economy, protest | 45 | ≤ 25 → mass protest wave and credit downgrade; ≤ 10 → calls for early election become unstoppable | ≥ 65 → rally: one big move costs no trust |
| **Washington**: support and patience | 70 | ≤ 40 → arms delays, public rebuke; ≤ 20 → **US break** | ≥ 80 → US joins or covers a big move |
| **Iran clock**: months to a bomb if Iran decides | 12 | ≤ 6 → Iran crisis card; 0 → **breakout** | ≥ 30 → Iran set back for the game |
| **North**: Hezbollah threat and Lebanon's control of the south | 35 (threat) | ≥ 60 → rocket war resumes; ≥ 85 → **northern war** | ≤ 15 → Lebanese army holds the south; a border deal is possible |
| **Gaza**: Hamas control versus an alternative governance | Hamas 60 | Fighting resumes and lasts more than 6 months → **forever war** pressure | Hamas ≤ 20 with an alternative governance ≥ 50 → "day after" achieved |
| **Isolation**: legal and diplomatic pressure | 55 | ≥ 75 → sanctions and arms embargoes from Europe; ≥ 90 → **pariah** | ≤ 30 → isolation eases and normalisation unlocks |
| **Normalisation**: the Saudi track | 15 | – | ≥ 70 → a treaty is offered; signing is a big move |

Separate counters: **hostages held**, plus months to the scheduled election.

**Loops** (the anti-grind engine; each runs every month):
- **Resumed war in Gaza** raises isolation, drains Washington and the home front, and freezes normalisation. Hostage deaths drain the home front.
- **High isolation:** Washington drains faster, and Europe's moves become crisis cards.
- **Iran clock low:** Iran's proxies grow bolder (North and Houthis up), and Washington offers a deal or a strike.
- **Low coalition patience:** the partners demand annexation steps or an end to the ceasefire, and the demands escalate each month.
- **Low home front:** the coalition panics, and partners leave to save themselves before an election.
- **Northern quiet plus Lebanese army deployment:** the Hezbollah threat keeps falling on its own, so it rewards patience.
- **Normalisation progress:** it lowers isolation and steadies Washington, but drains coalition patience.

The game moves by **thresholds and loops, not averages**. A neglected front gets worse each month until something gives. A front that is handled well keeps improving on its own.

## 5. The turn

1. **The Brief** (150 words or fewer): the three most important changes and why, the gauges, and what is coming next month.
2. **Decisions**: 1 to 3 cards, the most urgent first. Each card has 3 or 4 choices. Each choice shows a **forecast in plain words with arrows** ("Washington ▲▲, Coalition ▼, Hostages: 8 released if Hamas complies, likely"). The forecast uses public information only; hidden truth stays hidden.
3. **Resolution**: a "because you…" chain names the cause of every gauge change, this month's and last month's delayed ones. Crises fire, and the newspaper front page shows the month.

There are no order costs, slots, composer or allocation screens. Standing policies ("our line on Hezbollah") are set on a card when they arise, and shown as one line.

## 6. Big moves (once per game, and they cannot be undone)

Each one is a choice on a card, behind a gate. Each swings 2–4 gauges by 20–40 points and changes which crises can fire.

| Big move | Gate | Typical swing (draft) |
|---|---|---|
| **Strike Iran's nuclear programme alone** | Iran clock ≤ 12 | Iran clock +12 to +24 (odds shown); Washington −15 (or +10 if the US was asked first); North and Houthis +25; risk of a regional war |
| **Strike with the US** | Washington ≥ 80 and the US offer card | Iran clock +20 to +36; smaller blowback |
| **Sign an Iran deal through Washington** | US talks card | Iran clock frozen; Coalition −25; Washington +15 |
| **Full hostage deal and end the war in Gaza** | Phase 2 card | Hostages all released over 2–3 months; Home front +30; Coalition −30 (partners may walk); Isolation −20 |
| **Reoccupy and govern Gaza** | Fighting resumed | Hamas control −30 over time; Isolation +30; Washington −20; Home front −15; forever-war loop on |
| **Arab-backed governance for Gaza with a Palestinian Authority role** | Egypt card plus Washington ≥ 60 | Governance alternative +40; Normalisation +25; Coalition −30 |
| **Apply sovereignty to parts of the West Bank** | Coalition demand card | Coalition +30; Isolation +35; Normalisation −50 (locks the Saudi track for the game); Jordan crisis |
| **Renewed war in Lebanon** | North ≥ 60 or a strike card | North threat −30 then rebounds; Home front −20 (the north displaced again); Isolation +15 |
| **Accept the Saudi treaty** (path to a Palestinian state) | Normalisation ≥ 70 | Normalisation ending unlocked; Isolation −30; Coalition −40 (very likely to fall: the deal versus the government is the dilemma) |
| **Call an early election** | Any month | Election in 3 months; the gauges decide the result |

## 7. Decision cards (first set, 25)

Recurring cards come back when their gauge or loop calls for them. Events are dealt by the gauges, not on a timetable.

**Gaza and the hostages**
1. **Phase two of the hostage deal**: negotiate an end of war; extend phase one; let it lapse and resume fighting; hold and stall.
2. **Who runs Gaza after?**: an Arab-backed force with a Palestinian Authority role; local administrators under Israeli security control; Israeli military government; no decision yet (Hamas fills the gap).
3. **Humanitarian access**: the agreed level; expanded through new crossings; a new distribution scheme with partners. (No restricting option; see §2.)
4. **Washington's plan for Gaza**: accept and shape it; counter-propose; stall.
5. *Event*: **Hostage families march**. Meet them and commit; meet them without commitment; decline.

**North and Syria**
6. **The withdrawal deadline in Lebanon**: withdraw on time; keep five hilltop posts; extend with Washington's backing.
7. *Event*: **Hezbollah rearms**. Strike the rearming; protest to the monitoring committee; back the Lebanese army's deployment with US aid.
8. **The new government in Damascus**: hold the buffer zone; open quiet contacts; press for a demilitarised south.
9. *Event*: **Clashes in Syria's Druze south**. Intervene to protect the Druze; warn Damascus; stay out.

**Iran and the Houthis**
10. **Washington opens talks with Iran**: back the talks with red lines; lobby against them; prepare a strike in parallel.
11. *Crisis (clock ≤ 6)*: **Iran nears the threshold**. Strike alone (big move); ask Washington to strike with us; accept a deal (big move); wait.
12. *Event*: **Houthi missile on central Israel**. Strike military targets in Yemen; leave it to the US-led coalition; absorb and warn.

**West Bank and the Authority**
13. **Operations in the northern camps**: a large sustained operation; targeted raids; hand security to the Authority's forces.
14. **Settler violence**: enforce the law; condemn but avoid confrontation; ignore it (partners pleased).
15. *Event*: **The Authority's succession**. Back the designated deputy; stay silent; deal with whoever emerges.
16. *Coalition demand*: **Sovereignty bill**. Support it (big move); shelve it; trade a smaller step.

**Region and Washington**
17. **The Saudi track**: offer a settlement freeze and Palestinian state "pathway" language; ask for normalisation without conditions; put it off.
18. *Event*: **Jordan under strain**. Back Amman publicly; offer water and gas; stay quiet.
19. **Egypt and Qatar's mediation**: rely on Cairo; rely on Doha; go through Washington only.
20. *Crisis (Washington ≤ 40)*: **Arms delays**. Concede on Gaza; lobby Congress; go public against the administration.

**Home**
21. **The budget by 31 March**: buy the partners' votes; cut and face them; let it fail (an election follows).
22. **The Haredi draft**: a law with broad exemptions; enforce the court's ruling; a phased compromise.
23. **Inquiry into 7 October**: a state commission; a government-appointed panel; refuse for now.
24. *Crisis (Home front ≤ 25)*: **The street turns**. Concede to the protesters' main demand; call an early election (big move); hold firm.

**Courts and Europe**
25. **The International Criminal Court and Europe**: cooperate in part; defy and rely on Washington; lobby for sanctions on the court.

Each card names which gauges each choice moves, how strongly, and whether the effect is immediate or delayed. Those tables are M1 work.

## 8. Endings

The game ends at the scheduled election (by month 22) or earlier through a collapse. The ending is the **family**, chosen by priority from the gauges, plus a short epilogue per front. There is **no averaged score**. Each family has a rank (best to worst) so runs can be compared.

| # | Ending | Trigger (draft) | Rank |
|---|---|---|---|
| 1 | **The new Middle East**: the Saudi treaty signed, hostages home, Iran contained | Normalisation signed and Iran clock ≥ 12 | A |
| 2 | **Iran set back, region steady** | Iran clock ≥ 30, no regional war, Isolation < 75 | A− |
| 3 | **Managed quiet**: hostages home, fronts calm, no grand deal | All hostages released, North < 40, no war fronts | B |
| 4 | **Iran contained by a deal** | Deal signed, clock frozen ≥ 12 | B |
| 5 | **Re-elected on a war footing**: you won, but the region didn't move | Won the election, none of 1–4 | C |
| 6 | **The government falls**: an election lost or forced early | Seats < 61 or lost the election | C− (or worse, combined with fronts) |
| 7 | **Forever war**: Gaza reoccupied, isolation deep | Gaza fighting > 12 months, or military government | D |
| 8 | **Pariah**: annexation and sanctions | Sovereignty applied and Isolation ≥ 90 | D |
| 9 | **West Bank collapse**: the Authority falls | Authority collapse crisis unanswered | D |
| 10 | **Washington breaks** | Washington ≤ 20 | D− |
| 11 | **Northern war**: a multi-front war | North ≥ 85, or a regional war after a strike | E |
| 12 | **Iran breaks out** | Iran clock reaches 0 | E |

**Doing nothing** (holding every card) should land in 5, 6, 7 or 12 in at least 80% of seeds. That is a required test.

## 9. What carries over from the 1997 build

- **Keep:**
  - the deterministic kernel and the record of every effect by rule id (this powers the "because you…" chain);
  - the separation between what the player sees and the hidden truth, with its swap-the-truth test;
  - scenario data and words in YAML;
  - session, saves and the worker;
  - the web shell and the visual identity (backdrops, the flag, insignia);
  - the bot sweep harness and the Playwright walks.
- **Leave behind:** the 1997 rules modules, the order economy, the intelligence tables, the par field, the K-stage deals, the composer and desk, and the 8-axis score.
- **Layout:** `packages/scenarios/modern_2025` (data) and a new, small rules layer, `packages/core/src/modern/` (gauges, loops, cards, endings). The rules layer goes behind the existing kernel interface so the web shell can reuse its screens where they fit. The prototype (M1) may run on a thin version of that layer before the full port (M2).

## 10. Phases and gates

| Phase | Content | Gate |
|---|---|---|
| **M0** (this doc) | Pillars, gauges, loops, big moves, 25 cards, endings | **Owner review** |
| **M1 Fun prototype** | Thin browser build: 8 gauges, 25 cards with effect tables, 12 endings, Brief, forecast, "because you…" chain. Bots: null (holds), hawk, dove, dealmaker, random. | Bot measures below plus **owner plays 3 games** |
| **M2 Full engine** | Port to the kernel: effect record, player-view separation, saves, words in YAML, salience | Walks pass, swap-the-truth test passes |
| **M3 Breadth** | 50–70 cards, crisis chains, scenario variants (e.g. "after the June 2025 war"), visuals | Owner playtest |
| **M4 Tuning** | Calibrate to the measures, then the "deeper" pass (sensitivity, sources, backtest against 2025 events) | Measures hold |

**Fun measures (M1 acceptance; bots check them, the owner judges):**
1. Different bot strategies end in different ending families, and at least 2 ranks apart on average.
2. Doing nothing ends in 5, 6, 7 or 12 in at least 80% of seeds.
3. Every game has at least 1 threshold crisis by month 6 and at least 3 by the end.
4. Every gauge change is explained by a named cause within 2 turns.
5. Brief ≤ 150 words, ≤ 3 cards a month, a whole game ≤ 45 minutes.
6. Each of the 12 endings is reachable by some bot in a 200-seed sweep. None takes more than 30% of runs across all bots.

## 11. Open questions for the owner (answered for M1 unless you say otherwise)

1. **Content call:** humanitarian access has no restricting option (§2). The default is as written.
2. **Turn length:** monthly, ending at the scheduled election (about 22 turns). The default is as written.
3. **Score display:** the ending family and rank only, or also a 0–100 number for comparing runs? The default is the family and rank, with the number hidden.
4. **Party names:** real Israeli parties are named, as in 1997, or blocs are used ("the far-right partners", "the Haredi parties"). The default is **blocs**, for simplicity and to keep the game durable.
5. **Where the M1 prototype lives:** in the monorepo under `apps/modern`. The game repository needs re-attaching to this session first.
