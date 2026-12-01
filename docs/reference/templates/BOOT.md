---
title: "BOOT.md Template"
summary: "Workspace template for BOOT.md"
read_when:
  - Adding a BOOT.md checklist
---

# BOOT.md

Add short, explicit instructions for what CoreBlow should execute on Gateway startup when internal boot hooks are enabled (`hooks.internal.enabled`).

## Startup Checklist Template

```markdown
# BOOT.md

- Verify repository or workspace health status cleanly on startup.
- If the startup task sends an external status message, invoke the message tool and reply with NO_REPLY.
```

## Notes

- Keep boot instructions short, idempotent, and side-effect-safe across daemon restarts.
- Store `BOOT.md` directly at your agent workspace root.
