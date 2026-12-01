---
title: Zero-Shot Execution & Tier 0 Routing
description: When CoreBlow Tier 0 auto-bypass zero-shot execution runs, and when tasks escalate to CoreFlow verification gates.
---

# Zero-Shot Execution & Tier 0 Routing

For self-contained questions, single-step explanations, and tiny low-risk edits, CoreBlow executes lightweight zero-shot turns directly via `CognitiveCoordinator` without spawning subagents or multi-gate pipelines.

## Tier 0 Auto-Bypass Behavior (`tier-router.ts`)

`classifyExecutionTier` routes a turn to `auto_bypass_single_agent` (`Tier 0`) automatically whenever either condition holds:

- `isQuestionOnly === true` (read-only Q&A and explanations), or
- `touchedFiles.length <= 2` AND `totalLocChanged < 50` with zero sensitive paths matched.

In Tier 0, CoreBlow still attaches clean `USER.md` / `MEMORY.md` snapshots and read-only tools while skipping CoreFlow War Room setup and PR gate subprocesses (`skipCoreFlow: true`).

## Automatic Escalation Beyond Zero-Shot

As soon as a turn touches `> 2` files, `>= 50` LOC, untrusted execution (`untrustedExecution`), or security-critical surfaces (`src/security/`, `src/auth/`, `.github/workflows/`, `package.json`), the router automatically promotes execution to **Tier 1** (`verified_single_agent` with Gates 1–4) or **Tier 2** (`isolated_coreflow` with Gates 1–5).

## Related Documentation

- [CoreFlow Orchestration](/concepts/war-room)
- [Agent Lifecycle Design](/design/agent-lifecycle)
- [Few-Shot & Trajectory Examples](/concepts/few-shot)
