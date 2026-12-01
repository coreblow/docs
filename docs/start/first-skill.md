---
title: "Tutorial: Your First Skill"
description: Author and validate a SKILL.md V2 cognitive skill under ~/.coreblow/skills/, inspect AST security checks, and run it in CoreBlow.
---

# Tutorial: Your First Skill

Package recurring instructions, commands, and verification steps into a portable `SKILL.md` V2 cognitive skill managed by Cory EvoLoop (`~/.coreblow/skills/<slug>/SKILL.md`).

## 1. Create a Skill File (`SKILL.md`)

Create a new directory `~/.coreblow/skills/release-check/` with a structured `SKILL.md` manifest:

```markdown
---
name: release-check
description: Verify typecheck, lint, tests, and clean git status before cutting a release.
version: 1.0.0
locked: false
tags: [release, verification]
---

## Workflow Steps

1. Run `pnpm check` and verify exit code `0`.
2. Run `pnpm test` across target suites.
3. Confirm clean `git status --short` before tagging.
```

## 2. Verify AST Guard & Status

Inspect loaded skills via CLI or open the **Skills** tab in the Web Control UI (`POST /api/corehub/skills/audit`):

```bash
# List discovered workspace and learned skills
coreblow skills list

# Run detailed eligibility and AST safety diagnostics
coreblow skills check
```

## 3. Invoke & Lock Trusted Skills

Call `/release-check` directly inside Interactive TUI or Web Chat (`commands.list` with `includeSkills: true`). Once verified in production runs, set `locked: true` (`SKILL_LOCKED`) so automated EvoLoop revisions never overwrite your certified workflow.

## Related Documentation

- [EvoLoop & Cognitive Skills](/concepts/skills)
- [Skill Format Reference](/reference/skill-format)
- [Web Skill Browser](/web/skill-browser)
