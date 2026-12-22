# VISION — Fictor

**Status:** Draft (Ready for Wave 01 Lock)  
**Owner:** Shreyan (`shreyan001`)  
**Domain:** `fictor.cfd`  
**License:** MIT (Open Source)

## 1. Identity (What This System IS)
Fictor is an open-source, access-gated, moddable flat-world voxel sandbox built on **Luanti**, where every player is a summoner-builder competing over scarce land. Instead of hand-authored quests, NPCs, or server-funded LLM bills, every user-generated asset—houses, animals, machines, turrets, and fast FPS spells—is a single **Mana-bound Programmable Construct**. Players use their own leftover AI inference locally to compile voxel blueprints and deterministic `IF/THEN` rules, deploy them using daily Mana, and return after logging off to see how their constructs harvested, defended, or fell in guild wars.

## 2. Core Feedback Loop (What It DOES)
- **Sensor (Input):** Online player drafts a `ConstructBlueprint` (voxel shape + bounded `IF/THEN` rules) via web form or local open-source AI compiler (`@siwc/local`), or engages in fast FPS spell combat and guild diplomacy.
- **Controller (Decision):** The server's deterministic Mana & Bounds Validator computes exact deploy cost and daily upkeep from mass, mobility, sensor tick rate, and spell physics—rejecting anything over budget or outside the sandboxed vocabulary.
- **Action (Effector):** Validated constructs spawn natively on the scarce `256×256` flat Luanti arena, deduct Mana, execute deterministic logic continuously (including after the player logs out), and emit immutable `WorldEvent` logs to SQLite.
- **Proof (Closing the Loop):** Returning players inspect overnight raid/harvest logs and watch 50x top-down **Map Replays** on `fictor.cfd`, giving immediate causal feedback to reprogram constructs, negotiate treaties, or counter-raid rival guilds.

## 3. Hard Fault-Line Non-Goals (What We REFUSE to Become)
1. **Existing Voxel Engine Over Custom Renderer:** We build on **Luanti** (auto-synced server Lua mods, native flat map, free client) rather than writing a 3D engine or netcode from scratch.
2. **One Unified Construct Over Separate Feature Silos:** Houses, animals, machines, and spells share one JSON contract and one Mana formula—never four bespoke engines.
3. **Deterministic Offline Execution Over Server LLM Costs:** Leftover AI inference runs *strictly* in the player's local open-source client on user-initiated turns (OpenAI SIWC Section 3.1 compliant). Offline server constructs run pure bounded `IF/THEN` logic for $0 inference.
4. **Conserved Mana Physics Over Prompt-Injected Superweapons:** No prompt can spawn free blocks, infinite damage, or arbitrary server code. If a guild's Mana runs dry, its constructs power down and become lootable.
5. **External Monetization Over Pay-to-Win Mechanics:** Funding/community monetization (e.g., Pump.fun creator fees) stays strictly external to in-game Mana, combat stats, and SIWC plan usage.

## 4. Current Horizon & Explicit Exclusions
- **Active Horizon (Pareto 20%):**
  1. Freeze `contracts/construct-v0.1.ts` and validate the two-guild skirmish fixture.
  2. Ship the Luanti `flat` server Steel Thread (`mana_arena` + `construct_runtime`) proving deploy, offline patrol/turret combat, Mana drain, and SQLite event logging.
  3. Ship the open-source local AI blueprint compiler (`local-ai-bridge`) and the zero-download `fictor.cfd` live map + replay scrubber.
- **Explicitly Out of Scope Right Now:**
  - Server-side AI NPCs, Mafia/County Zero narrative systems (archived in `shreyan001/fictor` / `fictor-mafia`).
  - Arbitrary Lua/JS code upload by players.
  - On-chain token hooks inside gameplay or pay-to-win Mana sales.
