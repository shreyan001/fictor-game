# DECISIONS — Locked Choices & Reversal Criteria

Record consequential product, boundary, and technical decisions so fresh agent
sessions never re-litigate settled choices.

| ID | Date | Status | Decision | Rationale | Evidence That Would Reverse It |
|---|---|---|---|---|---|
| DEC-001 | 2026-12-22 | Locked | **Build on Luanti (formerly Minetest) with `mg_name = flat`.** | Eliminates engine/FPS/voxel/netcode build time; free client; server-side Lua mods auto-download on join; zero Microsoft EULA/paid-account friction. | Luanti client friction causes >70% drop-off from X/beta traffic despite web spectator onboarding, justifying a browser-native WebGL/Voxel client or Minecraft+Mineflayer port. |
| DEC-002 | 2026-12-22 | Locked | **Unify Houses, Animals, Machines, and Spells into one `Construct` primitive.** | Keeps specs identical across all user-generated assets; enforces one Mana formula and one sandboxed `IF/THEN` runtime. | One construct class (e.g., FPS spells) hits tick-rate latency limits requiring a separate fast-path binary schema. |
| DEC-003 | 2026-12-22 | Locked | **Zero server-side NPCs; Hold-the-Core on a 72-hour season clock (`256×256` scarce map).** | Eliminates idle inference cost and forces player/guild collisions even with 5–20 concurrent devs. | Playtests show empty early-season deadlocks requiring neutral resource guardians. |
| DEC-004 | 2026-12-22 | Locked | **Open-source MIT core + local-only AI compiler (`@siwc/local`).** | Complies with OpenAI SIWC Section 3.1 (no token pooling, no hosted background user-token calls) and turns "use your leftover inference" into a real dev distribution hook. | OpenAI deprecates local SIWC plan-usage allowances (bridge stays provider-agnostic via local Ollama/BYOK fallback). |
| DEC-005 | 2026-12-22 | Locked | **Pump.fun / external monetization stays 100% decoupled from game physics and Mana.** | Avoids pay-to-win collapse, OpenAI ToS violations, and online money-gaming compliance conflicts. | Explicit legal review and community governance vote post-Season 1. |
