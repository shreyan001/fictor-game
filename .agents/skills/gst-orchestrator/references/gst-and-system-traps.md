# General Systems Theory & Meadows Guardrails

Plain-English systems engineering rules adapted from Ludwig von Bertalanffy's
*General System Theory* and Donella Meadows's *Thinking in Systems*. Zero
equations, zero invented scoring matrices.

## 1. Core Structural Rules
- **Open System Flow:** Name what enters from the outside world (user inputs,
  files, events, external APIs), what exits (UI actions, files, state updates),
  and how real usage feeds back to correct the system.
- **Hierarchy (One Zoom Level at a Time):** Navigate cleanly between
  `System -> Container/Subsystem -> Internal Module`. Never mix whole-product
  vision with low-level implementation trivia in the same file.
- **Near-Decomposability:** Containers should be able to evolve and fail
  independently without collapsing sibling containers, as long as their outer
  Interface Contract holds.
- **Avoid Premature Mechanization:** Do not lock rigid abstractions or fan out
  parallel work before one live end-to-end loop proves the contract on real,
  messy data.

## 2. When Does a Piece Earn Its Own Container / Subsystem?
Promote an internal module into a separate container in `system-graph.json`
**only** when at least one trigger holds:
1. **Runtime / Permission / Storage Wall:** Different process, sandbox, or
   trust boundary (e.g., Browser Extension vs. Local Server; Public Static Site
   vs. Private Local Vault).
2. **Multi-Peer Contract Fan-Out:** Two or more containers depend on its exact
   schema or protocol.
3. **Cognitive Ceiling:** Logic grows past ~250–300 lines and benefits from an
   isolated parallel owner.

Tightly coupled layers sharing the same runtime and disk (e.g., a thin CLI
wrapper invoking local core functions) belong as **modules inside one
container**, not separate subsystems with artificial contracts.

## 3. Dynamic Priority Without Math (Pareto 80/20 Lenses)
Never multiply made-up weights to rank work. Before each wave, inspect five
plain-English lenses and pick the **20% slice that unlocks 80% of real outcome**:
1. **Leading Part:** Which container's state machine or contract forces every
   other container to change? *(Stabilize this first.)*
2. **Limiting Factor:** What single bottleneck is capping real-world results
   *this week*? *(Attack this before polishing anything else.)*
3. **Leverage Point:** What small change to rules, information flow, or
   contracts eliminates an entire class of bugs?
4. **Dominant Loop:** Which loop is currently winning—a real shipping/evidence
   loop or a re-research/refactor spiral?
5. **Critical Path:** What external gate (store review, payment compliance,
   live data access) determines real delivery timing?

Re-evaluate after every wave—yesterday's Leading Part may not be today's
Limiting Factor.

## 4. Meadows System Traps in AI-Assisted Engineering
Audit every wave plan and worker receipt against these six traps:
- **Seeking the Wrong Goal:** Optimizing code volume, spec count, or diagram
  polish instead of verified user outcomes.
- **Rule Beating / Drift to Low Performance:** Weakening acceptance criteria,
  passing mock-only unit tests while live integration fails, or hiding errors
  behind silent fallbacks (`hash_fallback`, fake scores).
- **Shifting the Burden:** Letting AI patch symptoms with tangled abstractions
  the founder can no longer explain in 60 seconds.
- **Tragedy of the Commons:** Parallel agents colliding on shared files,
  mutating shared contracts mid-wave, or exhausting context/merge capacity.
- **Success to the Successful:** Repeatedly polishing an already-working
  container while the actual Limiting Factor sits broken.
- **Policy Resistance:** Adding more prompt rules on top of a broken boundary
  instead of fixing the boundary itself.
