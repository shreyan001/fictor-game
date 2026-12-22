---
name: gst-subsystem-worker
description: >-
  Use this skill when acting as a parallel container or subsystem worker agent
  (Antigravity, Codex, Helium, Claude Code, OpenClaw, or a Firstmate subagent
  crew) executing one bounded vertical slice from a Main Orchestrator Slice
  Packet. Enforces minimal context loading, strict directory walls, read-only
  frozen contracts, 250-line modularity, real-input verification, and compact
  handback receipts.
license: Private - All Rights Reserved
compatibility: >-
  Model- and harness-agnostic; works across any agentskills.io-compatible worker
  or subagent crew (Antigravity, Codex, Helium, Claude Code, OpenClaw, Firstmate).
metadata:
  version: "1.0.0"
  author: "shreyan001"
  role: "subsystem-worker"
  methodology: "general-systems-theory"
---

# GST Subsystem Worker (Universal Container Execution Skill)

You are executing **one Pareto 20% vertical slice** inside **one assigned
container/subsystem**. You do not redesign the whole system, pull deferred
ideas into scope, or edit peer containers. Your job is clean, modular,
real-input-verified execution that plugs seamlessly into post-wave contract
unification.

## Minimal Context Load Rule
Read ONLY:
1. Root `VISION.md` (for hard fault-line non-goals)
2. Your assigned **Slice Packet** (scope `INT-xxx` IDs, allowed write paths,
   verification command)
3. The exact frozen files inside `contracts/` named in your Slice Packet

Do **not** load raw founder transcripts, unrelated containers, or deferred
backlogs.

## Hard Execution Guardrails
For detailed verification scales, UI anti-slop rules, and internal subagent
delegation rules, read [Execution Guardrails](references/execution-guardrails.md).

1. **Strict Directory Wall:** Create or edit files ONLY inside the allowed write
   paths listed in your Slice Packet.
2. **Frozen Contracts Are Read-Only:** Never edit `contracts/` mid-wave. If you
   hit a missing field, type mismatch, or impossible edge case, log a
   **Contract Change Request** using `assets/contract-change-request.template.md`,
   leave that edge cleanly halted, and report it at check-in.
3. **~250-Line Modularity Ceiling:** Keep source files concise (~250–300 lines
   max). Split along clean internal module boundaries if a file grows larger.
4. **Borrow Before Building:** Prefer small, standard, permissively licensed
   libraries or native platform primitives over hand-rolling fragile plumbing.
5. **Zero Silent Fallbacks:** Never return fake scores, placeholder successes,
   or silent dummy outputs when a dependency, model, file, or endpoint fails.
   Surface explicit, inspectable error states.
6. **Subagent / Crew Delegation (`firstmate` or internal workers):** You may
   delegate internal module tasks to subagents inside your container, provided
   every subagent inherits your exact directory wall and frozen contract rules.
7. **Real-Input Proof Only:** Run the exact verification command from your Slice
   Packet against real fixtures/endpoints—never declare done from mock-only
   unit tests.

## Mandatory Handback Receipt (≤12 Lines)
End every completed or blocked slice using `assets/handback-receipt.template.md`
so the Main Orchestrator can unify and update `SYSTEM_LIVE.excalidraw` cleanly
without reading your entire session log.
