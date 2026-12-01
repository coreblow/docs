---
title: Prompt Engineering & Skill Distillation
description: Authoring reliable instructions in CoreBlow using AGENTS.md, SKILL.md V2 blueprints, /goal contracts, and Role-Scoped prompts.
---

# Prompt Engineering in CoreBlow

Effective prompting in CoreBlow replaces brittle mega-prompts with composable, version-controlled Markdown instructions verified continuously by EvoLoop metrics and CoreFlow gates.

## Separation of Concerns

Split agent instructions cleanly across dedicated artifacts:

- **`AGENTS.md` / `CONSTRAINTS.md`**: Repository conventions, coding standards, security rules, and immutable constraints injected across every turn.
- **`SOUL.md` & `IDENTITY.md`**: Agent voice, persona boundaries, and role identity.
- **`SKILL.md` V2 blueprints**: Procedural workflows synthesized or authored under `~/.coreblow/skills/<slug>/SKILL.md` and activated automatically only when task intents match.
- **Standing `/goal` Contracts**: Iterative verification criteria (`done` / `continue` / `wait`) evaluated across multi-turn CoreFlow loops.

## Verification-First Patterns

1. State concrete verification commands (`pnpm check`, `pnpm test`, `tsgo --noEmit`) inside `/goal` objectives or `AGENTS.md` rather than asking models for subjective self-assessments.
2. Isolate research, coding, auditing, and verification steps across distinct `WarRoomRole` personas (`ROLE_ALLOWED_TOOLSETS`) so prompts stay concise and tool surfaces stay tight.
3. Lock battle-tested workflow skills (`locked: true` -> `SKILL_LOCKED`) once verified against regressions.

## Related Documentation

- [System Prompts](/concepts/system-prompts)
- [EvoLoop & Cognitive Skills](/concepts/skills)
- [Workspace Templates](/reference/templates/AGENTS)
