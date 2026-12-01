---
title: Few-Shot & Trajectory Examples
description: Packaging verified trajectory examples cleanly inside EvoLoop SKILL.md V2 blueprints and WORKSPACE templates in CoreBlow.
---

# Few-Shot & Trajectory Examples

Instead of hardcoding brittle inline examples into global system prompts, CoreBlow turns concrete execution traces into scoped, reusable **EvoLoop skills** and reference examples loaded only when relevant.

## Structured Few-Shot Conditioning via `SKILL.md`

When an agent repeatedly solves a domain workflow (for example database migrations, release checks, or structured JSON transforms), EvoLoop (`distillTrajectoryToSkillCandidate`) extracts the exact tool sequence and formatting conventions into a versioned `~/.coreblow/skills/<slug>/SKILL.md` file:

- Examples stay out of unrelated conversations, preserving context headroom.
- Bayesian Wilson scoring (`z = 1.28`) tracks whether those examples actually improve real-world turn success rates before promoting candidates to `verified_active`.
- User corrections pasted during interactive sessions guide `userCorrection` refinement cleanly.

## Inline Formatting & Schema Contracts

When instructing agents on deterministic JSON or report shapes, include `1`–`3` minimal counter-example + target-example pairs directly inside task briefs or `AGENTS.md` sections, keeping instructions concise and unambiguous.

## Related Documentation

- [EvoLoop & Cognitive Skills](/concepts/skills)
- [Prompt Engineering](/concepts/prompt-engineering)
- [Zero-Shot Workflows](/concepts/zero-shot)
