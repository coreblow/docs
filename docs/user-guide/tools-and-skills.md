---
title: Tools, AST Skill Guard, and EvoLoop Cognitive Skills
description: How CoreBlow organizes 75 built-in tools across 12 domains, protects KV prompt caches via 3-Bridge Tool Search, audits third-party skills, and distills trajectories with EvoLoop.
read_when:
  - Understanding tool profiles, RBAC gates, and 3-Bridge lazy tool loading
  - Learning how EvoLoop distills and scores verified SKILL.md V2 workflows
  - Auditing, locking, or curating workspace skills safely
---

# Tools, AST Skill Guard, and EvoLoop Skills

CoreBlow cleanly separates deterministic executable capabilities (**Tools** and **Tier A Plugins**) from declarative cognitive blueprints (**Tier B `SKILL.md` V2 Skills**).

## 75 Native Tools Across 12 Domains

`src/agents/coreblow-react-engine.ts` registers **`75` native tools** grouped across `12` functional domains and shared uniformly across TUI, Web Control UI, headless `coreblow agent`, and `coreblow mcp serve`:

1. **Tool Access Profiles (`tools.effective`)**: Tool visibility filters sequentially through global policy (`tool-profiles.ts`: `full`, `read-only`, `no-exec`), per-agent profiles (`minimal`, `coding`, `messaging`), channel overrides, and `PersistentRbacStore` (`rbac.db`).
2. **Cache-Preserving 3-Bridge Tool Search**: Rather than injecting hundreds of external MCP JSON schemas on every prompt turn (which invalidates upstream KV prompt caches), CoreBlow exposes three lightweight bridge tools — `tool_search`, `tool_describe`, and `tool_call` (`createToolSearchAuthorizer`) — loading schemas on demand only when an agent searches for them.
3. **Runtime Safety Wrappers**: Tool execution checks Emergency Stop (`coreblow pause`), creates workspace rollback checkpoints (`CheckpointManager`), validates URL/path sandboxes, asks interactive operator confirmation when needed (`tool-approval-modal`), and strips secrets from outputs using `SecretRedactor`.

## EvoLoop Self-Improving Skills (`SKILL.md` V2)

**EvoLoop** (`src/learning/skill-synthesizer-service.ts` and `src/learning/dop-skill-distiller.ts`) converts repeated successful execution trajectories into reusable `SKILL.md` V2 blueprints stored under `~/.coreblow/skills/`:

- **5-State Lifecycle**: `candidate -> canary -> verified_active -> deprecated | quarantined`.
- **Bayesian Wilson Lower Bound (`z = 1.28`)**: `computeWilsonLowerBound` statistically scores real reliability across repeated runs rather than trusting lucky single successes.
- **Auto-Rollback Circuit Breaker**: `shouldAutoRollbackSkill` demotes faulty skill revisions automatically when `consecutiveFailures >= 2` or `(invocations >= 3 && wilsonScore < 0.35)`.
- **`SKILL_LOCKED` Immutability**: Skills locked via `locked: true` (`/api/corehub/skills/lock`) reject overwrite or auto-rollback mutations with `SKILL_LOCKED`.

## 3-Gate Zero-Trust Skill Verification

Before any synthesized or imported skill enters `learned/`, `CorySkillSynthesizerService` enforces three mandatory gates:

1. **Public Trust Zone Quarantine**: Trajectories originating from Zone 0 public/group channels (`isZone0PublicTrajectory`) are never promoted directly to trusted automation.
2. **AST Static Security Guard (`scanSource` / `auditSkillSecurity`)**: Scans skill scripts and helpers for dangerous patterns (`dangerous-exec`, `dynamic-code-execution`, `crypto-mining`, `env-harvesting`, `secret-leak-detected`).
3. **Raw Secret Guard (`RAW_SECRET_PATTERNS`)**: Rejects skill text containing raw API keys or credentials prior to disk write.

## Opt-In Skill Curator (Archive-Only)

CoreBlow's background Skill Curator (`src/agents/skills/curator.ts`) is strictly opt-in and **never deletes skills from disk**. Non-pinned, non-locked skills age safely from `active` to `stale` after `14` days (`CURATOR_DEFAULT_STALE_AFTER_DAYS`) and to `archived` after `30` days (`CURATOR_DEFAULT_ARCHIVE_AFTER_DAYS`), with state tracked in `curator-state.json`.

## Related Documentation

- [Built-in Tools Directory](/user-guide/tools)
- [Skills CLI & Management](/cli/skills)
- [MCP Bridge & Extension Plugins](/user-guide/mcp-and-plugins)
- [Skill Format Reference](/reference/config/permissions-and-files)
