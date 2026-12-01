---
title: Web Skill Browser
description: Discover, AST-audit, enable, and lock CoreBlow agent skills cleanly from the Control UI Skills tab.
---

# Web Skill Browser

The **Skills** tab (`skills`) gives operators a visual catalog of built-in capabilities, workspace skills, and learned skill workflows — backed by CoreBlow's `AST Skill Guard` security scanner.

## Inspecting & Enabling Skills (`skills`)

From the **Skills** view you can:

- Inspect each skill's eligibility requirements (required binaries, environment keys, OS compatibility) and current enablement status.
- Configure scoped API keys or toggle availability for **Chat** (`/`) slash autocomplete (`commands.list` with `includeSkills: true`).
- Review learned skills synthesized by `CorySkillSynthesizerService` (`GET /api/corehub/skills/learned`) and lock validated versions (`/api/corehub/skills/lock`).

## AST Skill Guard (`auditSkillSecurity`)

Before third-party or newly ingested skill code runs inside a workspace, CoreBlow inspects source files via `POST /api/corehub/skills/audit` (`auditSkillSecurity`) to detect unsafe shell execution, hidden network exfiltration, or obfuscated patterns — surfacing audit verdicts directly in the UI.

## Related Documentation

- [Plugin API](/api/plugin-api)
- [Web Chat Interface](/web/chat-interface)
- [Web Control UI](/web/web-ui)
