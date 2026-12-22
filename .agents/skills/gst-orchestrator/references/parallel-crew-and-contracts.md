# Parallel Crew Orchestration & Contract Governance

How one Main Orchestrator (e.g., Astra) coordinates parallel container workers
across heterogeneous tools (Antigravity, Codex, Helium, Claude Code, OpenClaw,
or `firstmate` subagent crews) without merge chaos or silent integration drift.

## 1. The Topology: 1 Orchestrator + N Parallel Containers
- **Main Orchestrator (dormant between check-ins):** Holds canonical context,
  `VISION.md`, `intent-registry.yaml`, `system-graph.json`, `contracts/`, and
  `STATE.md`. Only the founder dumps raw context here.
- **Parallel Container Workers (typically 2–4 concurrent tracks):** Each worker
  owns exactly one container directory (and optionally its own git worktree).
  You can freely mix harnesses—e.g., Antigravity on Container A, Codex on
  Container B, Helium on Container C.
- **Nested Subagents (`firstmate` or local crew):** Any container worker may
  delegate internal module tasks to its own subagents, *provided* all subagents
  stay strictly inside that container's directory wall and obey the frozen
  contract.

## 2. The Frozen Contract Law (Eliminating Mid-Wave Thrash)
Contracts are never "automatically unified" by magic while 3–4 agents write
code simultaneously. Enforce this two-phase rhythm:
1. **During a Wave (`contracts/` = READ-ONLY):**
   - No worker may edit any schema, type, route, or fixture in `contracts/`.
   - If Worker A discovers a genuinely missing field or impossible payload, it
     writes a concise `CONTRACT_CHANGE_REQUEST` (see
     `gst-subsystem-worker/assets/contract-change-request.template.md`), cleanly
     halts that edge, and reports it in its Handback Receipt.
2. **Post-Wave Check-In (Unification & Live Smoke Check):**
   - Collect all worker Handback Receipts (≤12 lines each).
   - Resolve every `CONTRACT_CHANGE_REQUEST` once with the founder and bump the
     contract version cleanly if needed.
   - Run the **1-command live integration smoke check** across real boundaries
     (real processes, real files, real HTTP/IPC payloads—never mocks alone) to
     catch race conditions, CORS/sandbox errors, and partial-write bugs.
   - Flip passing containers to `verified` in `system-graph.json` and run:
     ```bash
     node scripts/render-excalidraw.mjs system-graph.json SYSTEM_LIVE.excalidraw
     ```

## 3. Compact Slice Packet Protocol (≤25 Lines)
Never paste whole chat logs or full PRDs into a worker session. Use
`assets/slice-packet.template.md` to send only:
1. Container name + 3-line Micro-Vision (owns / strictly refuses to do).
2. Allowed write paths (directory wall).
3. Approved `INT-xxx` IDs for this Pareto 20% slice.
4. Exact frozen `contracts/` files + real sample fixtures to honor.
5. Optional 5-line UI Screen Spec (layout, behavior, error state, keyboard,
   prohibited) if the slice touches user interface.
6. Exact verification command + expected real-world output.

## 4. Keeping Manual Parallel Chats Clean
If running 3–4 parallel agent windows manually instead of an automated crew:
- Paste one fresh Slice Packet into each fresh worker window.
- Never answer cross-container architecture questions inside a worker window—
  bring them back to the Main Orchestrator.
- Paste each worker's ≤12-line Handback Receipt back to the Main Orchestrator
  at check-in, then close/reset the worker windows before starting the next
  wave.
