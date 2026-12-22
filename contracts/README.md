# Fictor Contracts Layer (`construct-v0.1`)

**Status:** DRAFT — Ready for Wave 01 Freeze Gate.  
Once frozen, this folder becomes **READ-ONLY** during active implementation waves. Workers encountering missing fields or impossible edge cases must raise a `CONTRACT_CHANGE_REQUEST` instead of editing these files mid-wave.

## Files
- `construct-v0.1.ts` — The single unified contract for all user-generated assets (`HOUSE`, `MACHINE`, `ANIMAL`, `SPELL`), the fixed sandboxed `IF/THEN` trigger/action vocabulary, the deterministic Mana cost & upkeep calculator, and the SQLite `WorldEvent` log schema for post-logout inspection & 50x map replay.
- `fixtures/two-guild-skirmish.json` — Real edge-case acceptance fixture containing two guilds (`guild_iron`, `guild_spark`), 4 valid constructs (1 House, 1 Patrol Animal, 1 Turret Machine, 1 Bolt Spell), and 1 deliberately illegal over-budget/exploit spell to verify hard validator rejection.

## Hard Invariants
1. **Zero Arbitrary Code:** Every construct behavior compiles strictly into `LogicRule[]` using the closed `TriggerKind` and `ActionKind` enums.
2. **Server-Computed Mana Only:** Client blueprints never supply their own Mana price; `computeConstructMana()` in `construct-runtime` is the sole authority.
3. **Zero Offline Inference:** Post-logout ticks run deterministically from `LogicRule[]` only—never invoking external LLMs or user SIWC tokens.
