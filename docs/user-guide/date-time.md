---
title: "Date & Time Handling"
description: "How CoreBlow injects userTimezone into system prompts cleanly while preserving prompt caches and timezone-aware cron and commitments."
read_when:
  - Configuring userTimezone without breaking KV prompt caching
---

# Date & Time Handling

CoreBlow keeps timestamps consistent across prompt assembly, cron schedules, background commitment extraction, and JSONL diagnostic logs without breaking upstream LLM prompt prefix caching.

## Prompt-Cache-Safe `userTimezone` Injection

In `src/agents/system-prompt.ts`, `buildTimeSection(userTimezone)` appends a stable timezone declaration rather than embedding ticking per-second wall clocks into static system prefixes:

```markdown
## Current Date & Time
Time zone: Asia/Jakarta
```

This keeps `userTimezone` available for reasoning and scheduling while preserving byte-identical system prefixes across multi-turn conversations.

## Cron & Commitment Scheduling Timezones

- **Cron scheduler (`cron.add` / `cron` tab)**: Evaluates standard cron expressions against the operator's configured timezone or UTC when omitted.
- **Commitments extraction (`resolveCommitmentTimezone`)**: Anchors extracted relative deadlines (`tomorrow`, `next Monday`) cleanly using the configured agent or user timezone (`USER.md`).
- **Logs & Transcripts (`gateway.log`, `daily/YYYY-MM-DD.md`)**: Persists timestamps as ISO-8601 UTC strings alongside local date-bucketed episodic memory files under `daily/`.

## Related Documentation

- [System Prompts](/user-guide/agent-workspaces)
- [Configuration Overview](/user-guide/configuration)
- [USER Template](/reference/templates/USER)
