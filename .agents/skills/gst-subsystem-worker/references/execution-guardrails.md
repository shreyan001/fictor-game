# Execution Guardrails for Container Workers

## 1. Five Scales of Real Verification (Anti-Rule-Beating)
Unit tests alone let agents commit **Rule Beating** (green tests on a broken
product). Before marking any `INT-xxx` record `verified` in your receipt, check
the applicable scales:
1. **Component:** Works on real, messy, unscripted sample inputs from
   `contracts/` fixtures.
2. **Integration:** Emits and parses the exact frozen contract payload with zero
   silent coercion or fallback defaults.
3. **Emergent Behavior:** Actually performs the user-visible outcome described
   by the `INT-xxx` statement.
4. **Resilience:** Handles missing files, offline/unavailable services,
   duplicate runs, or invalid inputs with clear error states (zero crashes or
   silent corruption).
5. **Maintainability:** Every new or edited file stays under ~250–300 lines and
   can be explained completely in 60 seconds.

## 2. UI Anti-Slop Discipline (When Touching Frontend / Desktop UI)
If your Slice Packet includes a 5-line UI Screen Spec, honor every line:
- **Layout:** Match the stated structure without adding unsolicited sidebars,
  analytics cards, or decorative chrome.
- **Behavior:** Implement exact state transitions; no invented defaults.
- **Error State:** Render explicit, actionable feedback when a call or file
  operation fails.
- **Keyboard & Focus:** Ensure Tab order, Enter/Escape actions, and visible
  focus states work without a mouse.
- **Prohibited:** Strictly omit banned patterns (e.g., noisy confirmation
  modals, fake scores, auto-activating saved items).

## 3. Borrow-Before-Building Checklist
Before writing >80 lines of custom plumbing (CLI arg parsing, schema
validation, file watching, Markdown parsing, HTTP routing):
1. Check if the runtime's built-in standard library already solves it (e.g.,
   Node `util.parseArgs`, `node:fs`, `node:http`).
2. Otherwise pick one small, mature, permissively licensed (MIT / Apache-2.0 /
   ISC) library—never copy AGPL or NC-licensed code into commercial builds.

## 4. Delegating Internally to Subagents / `firstmate`
A container worker may split its internal modules across subagents (e.g., via
`firstmate` or local parallel helpers) under three strict laws:
1. Every subagent is locked to a non-overlapping subfolder inside this
   container's allowed write paths.
2. No subagent may touch `contracts/` or peer containers.
3. The container worker itself runs the final real-input verification command
   and consolidates everything into one single ≤12-line Handback Receipt for
   the Main Orchestrator.
