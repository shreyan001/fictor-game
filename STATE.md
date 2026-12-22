# STATE — External Memory Snapshot

**Last Updated:** 2026-12-22  
**Current Wave:** Wave 00 (Mode 2 — Contract Freeze Gate)  
**Leading Part:** `construct-runtime`  
**Current Limiting Factor:** `contracts/construct-v0.1.ts` is drafted and needs founder freeze before spinning up the Luanti flat-server Steel Thread.

## Verified Working Reality
- [x] Public MIT repository initialized (`shreyan001/fictor-name`; renameable to `shreyan001/fictor` after archiving the Mafia repo).
- [x] GST agent skills pack vendored and pinned (`2ec5032d4f4b6b94c60f48310fcf9c6e58e38e7e`).
- [x] Unified `Construct` contract (`contracts/construct-v0.1.ts`) and edge-case fixture (`contracts/fixtures/two-guild-skirmish.json`) committed.
- [ ] `INT-001` / `INT-004` — Luanti `flat` server boots `256×256` scarce arena with central Mana core.
- [ ] `INT-006` / `INT-007` — Validator accepts valid House/Animal/Machine/Spell blueprints and rejects over-Mana exploits on real fixture.
- [ ] `INT-009` — Deployed patrol Animal + Turret Machine execute deterministic logic after player disconnect and write SQLite events.
- [ ] `INT-012` — Local AI CLI compiles natural-language prompt into a valid `ConstructBlueprint` JSON and deploys via HTTP bridge.

## Active Parallel Tracks
- **Container 1 — `construct-runtime` (Leading Part):** Deterministic Mana pricer, blueprint validator, sandboxed `IF/THEN` executor, SQLite event log — `parked` (awaiting contract freeze)
- **Container 2 — `mana-arena` (Luanti Lua Mods):** `256×256` flat border, central Mana nodes, daily Mana grant, guild claims, FPS spell casting — `parked`
- **Container 3 — `local-ai-bridge` (Open-Source CLI):** `@siwc/local` + local LLM prompt-to-JSON Construct compiler & post-logout debrief chat — `parked`
- **Container 4 — `web-spectator` (`fictor.cfd`):** Zero-download live top-down map, 50x replay scrubber, invite/wallet access gate, starter template deployer — `parked`

## Open Blockers & Contract Change Requests
- **Repo Naming (Optional Hygiene):** Rename old private `shreyan001/fictor` to `fictor-mafia` and rename `shreyan001/fictor-name` to `fictor` via `gh repo rename` whenever ready.
- **Wave 01 Freeze Gate:** Confirm `contracts/construct-v0.1.ts` bounds (voxel grid limits, daily Mana budget, 10 bounded triggers/actions) before dispatching workers.

## Exact Next Action on Resume
1. Freeze `contracts/construct-v0.1.ts`, build the `construct-runtime` validator + deterministic tick runner against `contracts/fixtures/two-guild-skirmish.json`, and wire it into a local Luanti `flat` server.
