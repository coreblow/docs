---
title: Context Window, System Prompts & Prompting
description: Understand prompt assembly order, context compaction, Trust Isolation across Contexts, and prompting techniques in CoreBlow.
read_when:
  - Optimizing prompt structure, bootstrap context size, or compaction behavior
  - Understanding system prompt layers and untrusted context isolation
---

# Context Window, System Prompts & Prompting

CoreBlow constructs model prompts deterministically so system instructions, workspace guidance, Cory memories, tool schemas, and untrusted external user content stay clearly delineated within model context limits.

## Prompt Assembly Pipeline

1. **Core System Instructions & Runtime Safety:** Execution policies, active tool declarations, and formatting rules.
2. **Workspace Bootstrap & Memory Context:** `AGENTS.md`, `SOUL.md`, `TOOLS.md`, `IDENTITY.md`, `USER.md`, `CONSTRAINTS.md` (`<= 2 MiB` safety ceiling), plus matching `verified_active` EvoLoop skills (`SKILL.md`).
3. **Structured Session History & `UntrustedContext`:** Conversation turns (`chat.history`) and channel `InboundHistory`. External untrusted metadata sits strictly in isolated `UntrustedContext` (`src/auto-reply/templating.ts`), never merged into trusted system directives.
4. **Current Turn Prompt (`BodyForAgent`):** Normalized message text and validated attachment descriptions (`MediaUnderstanding`).

## Managing Long Context Windows (`compaction`)

When multi-hour sessions approach the configured model's context ceiling:

- **Safeguard Automatic Compaction:** Configure `agents.defaults.compaction.mode: "safeguard"` so CoreBlow summarizes older turns automatically via `MemoryCompactor` while keeping `CONSTRAINTS.md` (`immutableConstraint: true`) and durable `fact`/`preference` entries intact.
- **Manual Compaction & Context Inspection:** Use `/context` in interactive TUI to inspect token breakdown per layer, `/compact` to trigger immediate compaction, or `/rewind` / `/new` to reset cleanly.

## Structured Reasoning & Prompting Patterns

- **Chain-of-Thought & Reasoning Effort (`/effort`):** Tune provider reasoning effort (`low`, `medium`, `high`, `xhigh`) cleanly per turn or cron job (`--thinking`).
- **Few-Shot & Structured Examples:** Store reusable repository conventions and input/output examples inside agent `AGENTS.md` or versioned `SKILL.md` blueprints instead of repeating instructions in every user message.
- **Zero-Shot Delegation with `/goal`:** Let CoreFlow decompose complex engineering tasks automatically using repository tooling and deterministic gates rather than stuffing raw file dumps into initial prompts.

## Related Guides

- [Cory 4-Layer Memory & RAG](/user-guide/memory-and-rag)
- [Model Parameters & Inference Tuning](/user-guide/model-parameters)
- [Backups & Performance Tuning](/guides/operations/backup-and-performance)
