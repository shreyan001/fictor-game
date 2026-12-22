/**
 * Fictor Unified Construct & Arena Contract — v0.1 DRAFT
 * Covers: INT-004, INT-005, INT-006, INT-007, INT-009, INT-010, INT-011, INT-012.
 *
 * Every user-generated asset in Fictor — House, Machine, Animal, or Spell —
 * conforms to this exact schema and Mana pricing law.
 */

export type ConstructKind = "HOUSE" | "MACHINE" | "ANIMAL" | "SPELL";

export type VoxelMaterial =
  | "STONE"
  | "TIMBER"
  | "IRON"
  | "GLASS"
  | "MANA_CONDUIT"
  | "TRAP_SPIKE";

export interface VoxelBlock {
  x: number; // Relative integer coordinate within kind bounds
  y: number;
  z: number;
  material: VoxelMaterial;
}

/**
 * Closed sandboxed trigger vocabulary (INT-007).
 * Zero arbitrary code execution allowed.
 */
export type TriggerKind =
  | "ON_TICK_INTERVAL"
  | "ON_SEE_ENEMY"
  | "ON_SEE_ALLY"
  | "ON_DAMAGE_TAKEN"
  | "ON_LOW_HP"
  | "ON_STORAGE_FULL"
  | "ON_MANA_LOW"
  | "ON_INTERACT";

/**
 * Closed sandboxed action vocabulary (INT-007).
 */
export type ActionKind =
  | "MOVE_PATROL"
  | "MOVE_RETREAT"
  | "HARVEST_NODE"
  | "DEPOSIT_VAULT"
  | "CAST_SPELL"
  | "REPAIR_SELF"
  | "LOCK_ACCESS"
  | "EMIT_GUILD_ALERT";

export interface LogicRule {
  ruleId: string;
  priority: number; // 1 (highest) .. 10 (lowest)
  trigger: TriggerKind;
  threshold?: number; // e.g., range in blocks, HP %, or interval seconds
  action: ActionKind;
  targetRef?: string; // e.g., spellBlueprintId, vaultId, or waypoint tag
}

export interface SpellPhysicsSpec {
  shape: "RAYCAST" | "PROJECTILE" | "SHIELD" | "BLINK" | "WALL" | "HARVEST_BEAM";
  damage: number; // 0 .. 100
  rangeBlocks: number; // 1 .. 64
  radiusBlocks: number; // 0 .. 8
  cooldownSec: number; // >= 0.25
}

export interface ConstructBlueprint {
  blueprintId: string;
  name: string;
  kind: ConstructKind;
  ownerPlayerId: string;
  guildId?: string;
  /**
   * Max bounding box enforced by server:
   * - HOUSE: up to 16x16x16 (max 512 blocks)
   * - MACHINE / ANIMAL: up to 8x8x8 (max 64 blocks)
   * - SPELL: 0 blocks (uses spellPhysics)
   */
  voxels: VoxelBlock[];
  mobilitySpeed: number; // 0 for HOUSE/MACHINE/SPELL, 1..6 blocks/sec for ANIMAL
  sensorTickSec: number; // Min 1s; faster ticks cost higher upkeep Mana
  maxHp: number;
  rules: LogicRule[]; // Max 8 rules per construct
  spellPhysics?: SpellPhysicsSpec; // Required iff kind === "SPELL"
  compiledBy: "WEB_TEMPLATE" | "SIWC_LOCAL_CLI" | "LOCAL_LLM" | "MANUAL_JSON";
}

export interface ManaQuote {
  valid: boolean;
  rejectionReasons: string[];
  deployManaCost: number; // One-time Mana to spawn (or per-cast cost for SPELL)
  dailyUpkeepMana: number; // Recurring daily Mana drain (0 for SPELL)
}

/**
 * Hard server bounds — mirrored across construct-runtime and local-ai-bridge.
 */
export const CONSTRUCT_LIMITS = {
  DAILY_BASE_MANA_GRANT: 500,
  ARENA_SIZE_BLOCKS: 256,
  SEASON_DURATION_HOURS: 72,
  MAX_RULES_PER_CONSTRUCT: 8,
  MAX_VOXELS: {
    HOUSE: 512,
    MACHINE: 64,
    ANIMAL: 64,
    SPELL: 0
  },
  MAX_SPELL: {
    DAMAGE: 100,
    RANGE_BLOCKS: 64,
    RADIUS_BLOCKS: 8,
    MIN_COOLDOWN_SEC: 0.25,
    MAX_SINGLE_CAST_MANA: 250
  }
} as const;

export type ArenaEventType =
  | "TILE_CLAIMED"
  | "CONSTRUCT_DEPLOYED"
  | "CONSTRUCT_DORMANT"
  | "CONSTRUCT_DESTROYED"
  | "SPELL_CAST"
  | "RESOURCE_HARVESTED"
  | "GUILD_ALERT"
  | "PUBLIC_CHAT"
  | "PLAYER_DISCONNECTED"
  | "OFFLINE_ACTION";

/**
 * Immutable event row written to SQLite for post-logout debrief + 50x web replay.
 */
export interface ArenaEvent {
  id: string; // evt_000001
  timestampMs: number;
  tick: number;
  type: ArenaEventType;
  actorId: string; // Player ID or Construct instance ID
  guildId?: string;
  position: { x: number; y: number; z: number };
  manaDelta: number;
  causedByEventId?: string;
  summary: string;
  payload: Record<string, unknown>;
}
