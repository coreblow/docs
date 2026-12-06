---
title: "HEARTBEAT.md Template"
summary: "Workspace template for HEARTBEAT.md"
read_when:
  - Bootstrapping a workspace manually
---

# HEARTBEAT.md Template

Periodic background check checklist read on Gateway heartbeat intervals. Keep this file empty (or with only comments) when you want to skip periodic heartbeat model turns cleanly.

## Periodic Checklist

```markdown
# Keep this file empty (or with only comments) to skip periodic heartbeat runs.

# Add explicit monitoring tasks below when you want CoreBlow to check something periodically.
```

## Notes

- Save as `HEARTBEAT.md` at your workspace root; remove active lines (comments, empty list markers, markdown code fences, and standalone `HEARTBEAT_OK` lines are ignored) to skip scheduled heartbeat turns without changing `coreblow.json`.
