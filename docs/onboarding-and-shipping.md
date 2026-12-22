# Onboarding & Shipping Plan

## 1. Zero-Friction Onboarding Flow (`0s` → `3 min`)

Traffic from X clips or Pump.fun will bounce if the first screen demands installing a voxel engine and configuring an LLM key. Split entry into **instant spectator → fast web deploy → full Luanti FPS**.

| Step | Target Time | User Experience | Technical Boundary |
| --- | --- | --- | --- |
| **1. Spectator Entry (`fictor.cfd`)** | 0–10 sec | Live top-down flat arena map, active guild borders, real-time raid feed, and a 20-second **50x Replay Last 6 Hours** scrubber. | Read-only WS stream from SQLite `ArenaEvent` log; no login required. |
| **2. Access Gate & Daily Mana** | 10–30 sec | Enter invite code (or allowlisted Solana wallet) to claim a beta slot and receive the daily Mana grant (`500 Mana`). | Identity/access gate is isolated from game physics; zero wallet funds required. |
| **3. First Construct Deploy (Web or CLI)** | 30–90 sec | Pick a starter template (*House*, *Animal*, *Machine*, or *Spell*), adjust bounded `IF/THEN` rules—or run the open-source local AI CLI using leftover ChatGPT inference—and deploy directly onto a claimed tile. | Server validates `ConstructBlueprint` JSON, deducts Mana, spawns construct live. |
| **4. Live FPS & Guild War (Luanti)** | 2–3 min | Launch pre-configured Luanti profile (`fictor.cfd:30000`) for CoD-style spell firefights, voxel building, and raiding. Server Lua mods auto-download on connect. | Zero manual modpack installation. |
| **5. Overnight Return Hook** | Next login | Constructs execute deterministic logic for `$0` inference while player is offline. Player returns to inspect raid/harvest logs and replay clips. | All actions recorded in SQLite `ArenaEvent` table. |

## 2. Four-Phase Prototyping & Shipping Sequence

1. **Phase 1 — Repo & Frozen Contracts (Complete / Gate Ready):** MIT open-source repo, GST skill pack, unified `contracts/construct-v0.1.ts`, and `two-guild-skirmish.json` fixture.
2. **Phase 2 — `construct-runtime` + Luanti Flat Steel Thread:** Pure validator + deterministic offline tick runner + Luanti `flat` (`256×256`) mods (`mana_arena` + `construct_runtime`). Exit gate: two test players deploy 1 House + 1 Animal + 1 Turret + 1 Spell, disconnect, and verify deterministic raid defense + Mana drain + SQLite log.
3. **Phase 3 — `local-ai-bridge` + `web-spectator`:** Open-source `@siwc/local` CLI ("use your leftover inference to compile constructs") + `fictor.cfd` live map and 50x replay scrubber.
4. **Phase 4 — Access-Gated Season 1 + Clips + External Monetization:** 50–100 dev 72-hour Hold-the-Core season, player-recorded 20-second *r/place*-style war timelapses + FPS spell clips, and external Pump.fun monetization decoupled from game Mana.
