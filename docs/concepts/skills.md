---
title: EvoLoop & Cognitive Skills
description: Closed-loop EvoLoop skill synthesis (SKILL.md V2), Bayesian Wilson z=1.28 scoring, SKILL_LOCKED protection, 3-gate zero-trust security, and opt-in Skill Curator.
---

# Cory EvoLoop & Cognitive Skills

**EvoLoop** (`src/learning/skill-synthesizer-service.ts` and `src/learning/dop-skill-distiller.ts`) is CoreBlow's self-improving cognitive skill framework. It turns successful agent trajectories into verified `SKILL.md` V2 blueprints under `~/.coreblow/skills/` while enforcing strict mathematical fitness scoring and zero-trust security boundaries.

## Skill Lifecycle & Bayesian Wilson Scoring (`z = 1.28`)

Skills progress safely through a 5-state machine (`candidate` -> `canary` -> `verified_active` -> `deprecated` / `quarantined`):

- **Statistical promotion**: Candidate skills are evaluated using the Wilson lower bound with `z = 1.28` (`computeWilsonLowerBound`), ensuring noisy one-off luck never promotes brittle instructions.
- **Automatic rollback circuit breaker**: `shouldAutoRollbackSkill` reverts a skill revision automatically if `consecutiveFailures >= 2` or `(invocations >= 3 && wilsonScore < 0.35)`.
- **`SKILL_LOCKED` immutability**: Critical or human-certified skills locked via `locked: true` (`/api/corehub/skills/lock`) reject overwrite and automated rollback mutations with `SKILL_LOCKED`.

## 3-Gate Zero-Trust Security Verification

Before any distilled or imported skill enters `learned/`, `CorySkillSynthesizerService` enforces three mandatory gates:

1. **Public Trust Zone Quarantine**: Trajectories from Zone 0 public/group channels (`isZone0PublicTrajectory`) cannot promote untrusted instructions silently.
2. **AST Static Security Guard (`scanSource` / `auditSkillSecurity`)**: Blocks critical threats (`dangerous-exec`, `dynamic-code-execution`, `crypto-mining`, `env-harvesting`, `secret-leak-detected`).
3. **Raw Secret Redaction Guard (`RAW_SECRET_PATTERNS`)**: Rejects skills containing hardcoded API keys or tokens before disk persistence.

## Opt-In Skill Curator (Archive-Only Safety)

CoreBlow's background Skill Curator (`src/agents/skills/curator.ts`) is strictly opt-in and **never deletes skills** from disk — inactive non-pinned/non-locked entries transition safely from `active` to `stale` (`CURATOR_DEFAULT_STALE_AFTER_DAYS = 14`) and then `archived` (`CURATOR_DEFAULT_ARCHIVE_AFTER_DAYS = 30`) with backup snapshots preserved in `curator-state.json`.

## Related Documentation

- [Tutorial: Your First Skill](/start/first-skill)
- [Skill Format Reference](/reference/skill-format)
- [Skill Browser](/web/skill-browser)
