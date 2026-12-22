# Vision and Context Shaping

Before writing code or decomposing tasks, extract clear context from the
founder's raw inputs and shape a durable identity that filters every future
decision.

## 1. Two-Part Vision Structure
Keep `VISION.md` to one crisp page (under ~80 lines) split into two parts:
1. **Identity & Core Loop (What it IS and DOES):**
   - Who this system serves and the concrete pain it removes.
   - The single closed feedback loop (`Sensor -> Controller -> Action -> Evidence`)
     that makes the product real.
   - What observable proof distinguishes a real win from busywork.
2. **Fault-Line Non-Goals (What it REFUSES to become):**
   - Ban generic virtues ("fast, clean, intuitive, scalable"). Every team claims
     those; they give agents zero filtering power.
   - Write 3–6 sharp trade-offs where a reasonable builder might choose the
     opposite—and lock which side this project takes (e.g., *"Local-first files
     even if cross-device sync takes longer"*, *"Never turn a saved bookmark
     into an active commitment without human confirmation"*).
   - When working on an existing repo, mine real commit/PR history for actual
     trade-offs already made rather than inventing aspirational slogans.

## 2. Extracting Context Without Losing Nuance
When the founder provides a long voice transcript, chat export, or messy doc:
1. **Playback in your own words** before organizing:
   - What is the founder actually trying to achieve?
   - What is the real underlying obstacle?
   - What proves this worked in reality?
   - What 2–4 structural holes, contradictions, or premature-endgame rabbit holes
     are visible right now?
2. **Preserve dictation ambiguity:** Voice tools (e.g., Wispr Flow) frequently
   garble technical terms. Record the raw wording alongside your proposed
   interpretation and flag uncertain terms instead of silently rewriting them.
3. **Never force a premature PRD:** A single voice dump often mixes:
   - Discovery questions
   - Validation hypotheses
   - Approved product constraints
   - Concrete UI details
   - Long-horizon or endgame ideas (e.g., future monetization or scaling)
   Route each fragment to its proper maturity stage rather than flattening all
   of them into one "must-build-now" specification.

## 3. Maturity States (Per Container, Not Global Waterfall)
Different containers in the same system can sit at different maturity stages at
the same time:
- `discovery`: Problem, user, or core mechanism still being clarified.
- `validation`: Riskiest assumption being tested with a tiny throwaway proof.
- `spec`: Boundaries, frozen contracts, and real fixtures locked for build.
- `build`: Active Pareto 20% slice under implementation and verification.

Do not write production contracts for a container still in `discovery`, and do
not let throwaway validation code quietly harden into production architecture.

## 4. Micro-Vision Inside Each Container
Do **not** create separate full `VISION.md` + `PRD.md` + `SRS.md` bundles inside
every subsystem—multiple heavy vision documents dilute agent attention and breed
silent contradictions. Keep one root `VISION.md` and give each active container
a 3-line **Micro-Vision** inside its Slice Packet:
- One sentence on what this container owns.
- Two hard things this container strictly refuses to do.
