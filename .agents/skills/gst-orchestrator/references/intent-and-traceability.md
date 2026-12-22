# Atomic Intent Registry and Traceability

Long conversations lose critical behavioral details during summarization
("lost in the middle"). Instead of summarizing a 100-message chat into a vague
PRD, extract individual atomic records into `intent-registry.yaml` and trace
them directly to working software.

## 1. Atomic Record Schema

```yaml
- id: INT-001
  type: requirement          # requirement | idea | preference | decision | hypothesis | constraint | open_question | deferred | rejected
  container: local-core      # root | <container-id> | unassigned
  maturity: spec             # discovery | validation | spec | build
  status: approved           # proposed | approved | verified | superseded
  statement: "Preserve original behavioral meaning without fluff."
  rationale: "Why this matters or what failure it prevents."
  source: "dump-2026-12-19/line-14"
  unlock_condition: null     # Required if type is deferred
  supersedes: null           # Prior INT-xxx ID if a decision changed
  proof: null                # Exact command, test, or human check proving verification
```

## 2. Hard Anti-Promotion Laws
1. **Ideas are not requirements:** A casual "maybe we could add X" is logged as
   `type: idea`, `status: proposed`—never silently promoted to active build scope.
2. **Hypotheses are not facts:** Unproven assumptions (market demand, user
   behavior, model accuracy) stay `type: hypothesis` until backed by evidence.
3. **Questions are not decisions:** Unresolved trade-offs stay
   `type: open_question` and are surfaced explicitly to the founder.
4. **Deferred / premature-endgame protection:** When the founder explores
   distant endgame mechanics before solving the active bottleneck, preserve all
   findings verbatim as `type: deferred` with an `unlock_condition` so zero
   knowledge is lost and active execution stays unblocked.
5. **Never silently overwrite conflicts:** If a new dump contradicts an older
   approved record, keep both visible, flag the conflict explicitly, and record
   `supersedes: INT-xxx` only after founder confirmation.

## 3. Delta Output After Every Substantive Dump
Whenever you process new founder context, output a compact delta:
- **Added records:** New `INT-xxx` IDs created.
- **Modified / Superseded:** Existing records updated with reason.
- **Conflicts detected:** Contradictions needing founder resolution.
- **Open questions (max 3):** Only questions that materially change the next
  boundary or slice.

## 4. Requirement Traceability (Measuring Real Progress)
Progress is **not** lines of code, commits, or an agent claiming "100% done."
Progress is the ratio of active wave `INT-xxx` records that reach
`status: verified`, where `verified` strictly requires:
- An executable command/check run against real fixtures (recorded in `proof`),
  OR
- Explicit human acceptance after observing live behavior.
