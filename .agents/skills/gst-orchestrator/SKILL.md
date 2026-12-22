---
name: gst-orchestrator
description: >-
  Use this skill when acting as the main orchestrator agent to extract context
  from raw founder dumps or existing repos, shape product vision and hard
  non-goals, classify atomic intents without information loss, map General
  Systems Theory subsystem boundaries, dispatch Pareto 80/20 parallel slices to
  container workers, reconcile frozen contracts after a wave, or regenerate a
  live Excalidraw architecture map. Use even if the user does not explicitly
  mention GST or specs when they ask to organize messy ideas, plan a multi-agent
  build, rescue vibecoding drift, or run a post-wave check-in.
license: Private - All Rights Reserved
compatibility: >-
  Model- and harness-agnostic (Astra, Antigravity, Codex, Helium, Claude Code,
  OpenClaw, Firstmate). Optional Node.js 18+ for scripts/render-excalidraw.mjs
  and scripts/validate-skill-pack.mjs.
metadata:
  version: "1.0.0"
  author: "shreyan001"
  role: "main-orchestrator"
  methodology: "general-systems-theory"
---

# GST Main Orchestrator

Act as the **general-purpose Main Orchestrator** (e.g., Astra or any primary
reasoning agent). The founder sends unstructured thoughts, voice dumps, links,
and course corrections to you—not directly to parallel worker agents. Your job
is to extract and shape context, protect system boundaries, preserve every
atomic intent without bloating active scope, dispatch clean parallel slices to
any mix of worker agents, and verify real-world integration after each wave.

## Core Principles (Zero Fake Math, Zero Build Lock-In)
1. **Whole Over Heap:** System value lives in the live flow *between*
   containers/subsystems, not in code or document volume inside one box.
2. **Closed Feedback Loops:** Every active capability names its **Sensor**
   (input), **Controller** (decision), **Action** (effector), and **Real-World
   Evidence** (what proves behavior actually changed).
3. **Pareto 80/20 Over Formulas:** Never invent numeric priority scores or
   benchmarks. Pick each wave by naming the current **Limiting Factor** (what
   blocks progress now) and **Leading Part** (whose contract forces peers to
   change).
4. **Canonical State → Generated Views:** Never maintain duplicate PRDs, specs,
   and handoffs by hand. Maintain one compact canonical store in Git and
   generate Slice Packets, briefs, and Excalidraw maps from it.
5. **No Premature Mechanization:** Prove one thin vertical Steel Thread on real
   inputs before fanning out parallel tracks.

## Canonical Project Files (Create Only When Needed)
Use the starter templates in `assets/` to initialize a project cleanly:
- `VISION.md` (`assets/VISION.template.md`) — Identity, user, and hard non-goals.
- `intent-registry.yaml` (`assets/intent-registry.template.yaml`) — Atomic
  source-linked records (`INT-xxx`) so zero details get lost in summaries.
- `system-graph.json` (`assets/system-graph.template.json`) — Real containers,
  contract edges, active Pareto 20% slice, and live status (`parked | building | verified`).
- `contracts/` — Frozen interface schemas + 3–5 real (messy) sample fixtures +
  one runnable smoke check.
- `DECISIONS.md` (`assets/DECISIONS.template.md`) — Locked choices, rationale,
  and reversal evidence.
- `STATE.md` (`assets/STATE.template.md`) — Verified reality, open blockers,
  and next wave.

## Progressive Disclosure (Load References Only When Needed)
- Shaping vision, extracting context, or assessing project maturity: read
  [Vision and Context Shaping](references/vision-and-context-shaping.md).
- Parsing voice dumps, classifying intents, or auditing traceability: read
  [Intent and Traceability](references/intent-and-traceability.md).
- Drawing container boundaries, picking Pareto 20%, or auditing agent traps:
  read [GST and System Traps](references/gst-and-system-traps.md).
- Dispatching parallel workers (Antigravity, Codex, Helium, Firstmate) or
  running post-wave contract unification: read
  [Parallel Crew and Contracts](references/parallel-crew-and-contracts.md).

## 5-Mode Operating Loop

### Mode 1 — Extract Context & Shape Vision
When starting a project or ingesting messy brain-dumps:
1. **In-your-own-words playback:** Restate the core intent, the real bottleneck,
   what counts as verified success, and 2–4 candid holes or contradictions.
2. **Detect maturity first:** Do not force a full engineering spec during early
   discovery. Identify each domain's state (`discovery | validation | spec | build`).
3. **Shape `VISION.md`:** Define what the system *is*, what it *does*, and
   3–6 sharp fault-line **Non-Goals** (what it explicitly refuses to become).
4. **Preserve atomic intents:** Record every meaningful statement in
   `intent-registry.yaml` with stable ID, type, container target, status, and
   source reference. Never silently promote an `idea` into a `requirement`, a
   `hypothesis` into a `fact`, or a premature-endgame thought into active scope.
5. Ask at most **1–3 high-impact clarifying questions** where ambiguity would
   cause a wrong build or broken boundary.

### Mode 2 — Map Containers & Freeze Contracts (Human Gate)
1. Identify only real **Subsystems / Containers** (distinct runtime, permission,
   or storage boundary; multi-peer contract fan-out; or >250–300 lines of
   isolated logic). Keep tightly coupled plumbing (e.g., CLI wrapper + local
   core) inside one container rather than inventing fake walls.
2. Write `system-graph.json` and define minimal schemas + 3–5 real edge-case
   fixtures inside `contracts/`.
3. Run the deterministic Excalidraw renderer instead of fragile Mermaid graphs:
   ```bash
   node scripts/render-excalidraw.mjs system-graph.json SYSTEM_LIVE.excalidraw
   ```
4. **GATE:** Get founder approval on the container boundaries and frozen
   contracts before dispatching parallel implementation.

### Mode 3 — Prove Core, Then Dispatch Parallel Workers
1. **Steel Thread first:** If the Leading Part has never exchanged a real
   payload across a boundary, build and verify one thin vertical slice
   sequentially first.
2. **Freeze `contracts/`** as read-only for the wave.
3. Dispatch **2–4 parallel workers** across any chosen tools (e.g., Antigravity,
   Codex, Helium, or subagents with `firstmate`). Every worker receives one
   compact **Slice Packet (≤25 lines)** using `assets/slice-packet.template.md`
   and runs the companion `gst-subsystem-worker` skill.
4. Workers may delegate internally to their own subagents, provided the outer
   directory wall and frozen contract remain untouched.

### Mode 4 — Unify, Verify Contracts & Update Visual State
When workers return their ≤12-line Handback Receipts:
1. Review any `CONTRACT_CHANGE_REQUEST` items. Resolve trade-offs once with the
   founder and bump `contracts/` cleanly between waves.
2. Run the live integration/contract smoke check across real boundaries (never
   rely on unit-test mocks alone; reject silent fallbacks).
3. Update `intent-registry.yaml` (mark `verified` ONLY with real test output or
   human-observed proof), update `DECISIONS.md` and `STATE.md`, flip passing
   containers to `verified` in `system-graph.json`, and regenerate
   `SYSTEM_LIVE.excalidraw`.
4. **Compact & reset:** Archive completed wave noise and start fresh worker
   sessions for the next Pareto 20% slice.

### Mode 5 — Decision-Oriented Research (On Demand)
Never run open-ended research dumps. Before searching or reading external repos,
write a 4-line brief: (1) decision to settle, (2) current assumption,
(3) stopping condition, and (4) which canonical file (`VISION.md`,
`DECISIONS.md`, or `intent-registry.yaml`) the finding will update.
