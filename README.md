# Fictor (`fictor.cfd`)

> *Fictor* (Latin): sculptor, maker, fashioner.

**An open-source, moddable, flat-world voxel sandbox where players use their leftover local AI inference to compile programmable constructs—houses, animals, machines, and spells—deploy them with daily Mana, and wage guild wars on scarce land.**

Zero server-side NPCs. Zero lore walls. Your tokens compile the logic locally; your daily Mana deploys and sustains it; everything stays alive and fights deterministically after you log off.

## Core Loop
1. **Compile locally (`local-ai-bridge`):** Use your leftover ChatGPT plan allowance (via open-source local Sign in with ChatGPT) or any local LLM to draft bounded voxel blueprints and `IF / THEN` behavior rules—never spending server inference.
2. **Deploy with Daily Mana (`construct-runtime`):** Every user-generated asset—a fortified **House**, a patrolling **Animal**, a mining/turret **Machine**, or a fast FPS **Spell**—is one unified Mana-bound Construct priced deterministically by mass, mobility, sensor rate, and damage.
3. **Hold the Core (`mana-arena`):** A scarce `256×256` flat city arena built on **Luanti** (open-source voxel engine) with high-yield Mana cores at the center and a **72-hour season clock**.
4. **Post-Logout Continuity:** When you disconnect, your animals, machines, and defenses keep running deterministic logic for **$0 inference**. Return to inspect logs, replay raids on the `fictor.cfd` spectator map, and reprogram your constructs.

## Repository Structure (GST Control Plane)
- `VISION.md` — Product identity, closed feedback loop, and fault-line non-goals.
- `DECISIONS.md` — Locked architectural choices and reversal conditions.
- `STATE.md` — Live wave progress, verified checks, and exact next action.
- `system-graph.json` — Container and contract graph (render via `node .agents/skills/gst-orchestrator/scripts/render-excalidraw.mjs system-graph.json SYSTEM_LIVE.excalidraw`).
- `intents/intent-registry.yaml` — Atomic source-linked intents (`INT-001`–`INT-018`).
- `contracts/` — Unified `Construct` schema (`construct-v0.1.ts`) and real edge-case skirmish fixture (`fixtures/two-guild-skirmish.json`).
- `docs/onboarding-and-shipping.md` — Zero-friction onboarding flow and 4-phase shipping plan.
- `.agents/skills/` — Vendored GST orchestration & subsystem worker skills (`GST-SKILLS.lock.json`).

## Contributing & Modding
Fictor is MIT-licensed and built to be modded. New voxel palettes, bounded triggers/actions, and arena templates belong in pull requests that preserve strict Mana conservation and zero arbitrary server-side code execution.
