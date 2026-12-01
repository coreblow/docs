---
title: "Tutorial: Your First Agent"
description: Create, configure, and run your first CoreBlow agent with a private workspace, IDENTITY/AGENTS templates, Cory memory, and tool policies.
---

# Tutorial: Your First Agent

Build and run a specialized CoreBlow agent in minutes — complete with its own workspace, curated persona templates (`AGENTS.md`, `SOUL.md`, `IDENTITY.md`), offline-first Cory memory, and least-privilege tool rules.

## 1. Initialize Workspace & Gateway

Start CoreBlow onboarding if you have not already configured a default agent and model provider:

```bash
# Interactive setup wizard
coreblow onboard

# Verify Gateway health
coreblow gateway status
```

## 2. Create a Scoped Agent & Identity Files

Provision a dedicated agent profile (for example `reviewer`) using `coreblow agents`:

```bash
# Create or inspect configured agents
coreblow agents list
coreblow agents add reviewer --workspace ~/workspaces/reviewer
```

Add `AGENTS.md` (repository workflow conventions) and `CONSTRAINTS.md` (hard guardrails) inside that workspace directory so every session starts cleanly with verified boundaries.

## 3. Run Your First Turn

Send a test turn over CLI or open Interactive TUI / Web Control UI (`http://127.0.0.1:18789`):

```bash
coreblow agent --agent reviewer --message "Summarize repository layout and active checks."
```

## Next Steps

- [Agents](/concepts/agents)
- [Tutorial: Your First Skill](/start/first-skill)
- [Workspace Templates](/reference/templates/AGENTS)
