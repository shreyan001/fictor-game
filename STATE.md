# STATE — External Memory Snapshot

**Last Updated:** 2026-12-23  
**Current Wave:** Wave 00 (Mode 2 — Contract Freeze Gate)  
**Leading Part:** `construct-runtime`  
**Current Limiting Factor:** `contracts/construct-v0.1.ts` needs v0.2 update (dynamic VFX, country cartogram/resources, guild protection contracts, balancing math, scheduled war pacts) and founder freeze before building the Luanti Steel Thread.

## Verified Working Reality
- [x] Public MIT repository live at `shreyan001/fictor-game` (old Mafia archive moved to private `shreyan001/fictor-mafia`).
- [x] GST agent skills pack vendored and pinned (`2ec5032d4f4b6b94c60f48310fcf9c6e58e38e7e`).
- [x] Atomic intents updated through `INT-029` (`intents/intent-registry.yaml`) covering mathematical compile-fail-improve loop, zero-restart runtime VFX/spell injection, distorted-box country cartogram + frontier capture, guild Mana contracts, dual trophy/country leaderboards, and Tritone-powered auto-wiki.
- [x] Unified `Construct` contract (`contracts/construct-v0.1.ts`) and edge-case fixture (`contracts/fixtures/two-guild-skirmish.json`) committed.
- [ ] `INT-001` / `INT-004` — Luanti `flat` server boots scarce arena with country spawn boxes + upper frontier.
- [ ] `INT-006` / `INT-019` / `INT-028` — Mathematical compiler catches logic loops, computes exact Mana/cooldown costs, and passes/rejects real spell fixtures.
- [ ] `INT-020` — Data-driven Luanti spell/VFX injector executes a newly compiled spell live with zero server restart.
- [ ] `INT-009` / `INT-023` — Deployed constructs/agents execute autonomous defense & scheduled attack agreements after player disconnect and log to SQLite.

## Active Parallel Tracks
- **Container 1 — `construct-runtime` (Leading Part):** Mathematical compiler (loop checker + balancing script), Mana pricer, sandboxed `IF/THEN` executor, SQLite event log — `parked` (awaiting contract freeze)
- **Container 2 — `mana-arena` (Luanti Lua Mods):** Distorted-box country map + frontier, opt-in guild barrier contracts, runtime spell/VFX interpreter (`add_particlespawner` + `dynamic_add_media`), FPS combat — `parked`
- **Container 3 — `local-ai-bridge` (Open-Source CLI):** `@siwc/local` + OpenRouter/DeepSeek prompt-to-spec compiler with compile-fail-improve retry loop — `parked`
- **Container 4 — `web-spectator` (`fictor.cfd`):** Live 2D/Mapserver spectator, 1-click clipper, dual trophy/country leaderboards, Tritone-rendered Auto-Wiki — `parked`

## Open Blockers & Contract Change Requests
- **Wave 01 Freeze Gate:** Bump `contracts/construct-v0.1.ts` to include `VfxSpec`, `CountryZone`, `GuildContract`, and `ScheduledAttackPact`, then freeze before dispatching workers.

## Exact Next Action on Resume
1. Freeze the mathematical compiler + runtime spell/VFX contract, then ship the Luanti `flat` server Steel Thread proving live zero-restart spell injection on a $5–$10/mo VPS.
