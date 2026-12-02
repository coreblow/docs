---
title: Skill Format Reference
description: Canonical SKILL.md V2 YAML frontmatter, Bayesian fitness ledger fields, locked immutability flags, and AST scan rules in CoreBlow.
---

# Skill Format Reference (`SKILL.md` V2)

CoreBlow skills live in directory bundles containing a `SKILL.md` file with structured YAML frontmatter and concise Markdown execution instructions, managed cleanly by EvoLoop (`src/learning/dop-skill-distiller.ts`).

## Canonical `SKILL.md` V2 Anatomy

```markdown
---
name: api-contract-check
description: Validate HTTP schemas, OpenAPI specs, and scope boundaries before commits.
version: 1.0.2
locked: false
status: verified_active
tags: [api, testing]
---

## Trigger & Prerequisites

Run whenever gateway routes or RPC method scopes change.

## Instructions

1. Verify `METHOD_SCOPE_GROUPS` covers every newly added WebSocket method.
2. Run repository unit tests and typecheck before reporting completion.
```

## Metadata & Fitness Fields

| Field | Type | Semantics |
| :--- | :--- | :--- |
| `name` | `string` | Kebab-case skill slug used for discovery and `/slug` invocation |
| `description` | `string` | Concise matcher summary evaluated during pre-LLM skill selection |
| `version` | `string` | Semantic version bumped automatically on EvoLoop refinements |
| `locked` | `boolean` | When `true`, raises `SKILL_LOCKED` to block auto-overwrites or rollbacks |
| `status` | `SkillLifecycleStatus` | `candidate`, `canary`, `verified_active`, `deprecated`, or `quarantined` |

Metrics (`invocations`, `successes`, `wilsonScore` with `z = 1.28`) persist in `~/.coreblow/skills/fitness-ledger.json` alongside `.revisions/` history and Curator archive snapshots.

## Related Documentation

- [EvoLoop & Cognitive Skills](/user-guide/tools-and-skills)
- [Tutorial: Your First Skill](/user-guide/tools-and-skills)
- [Plugin API](/api/plugin-api)
