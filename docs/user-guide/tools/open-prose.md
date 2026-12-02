---
title: "OpenProse (`/prose`) Workflow Runtime"
description: "CoreBlow's bundled OpenProse VM skill pack (`extensions/open-prose`) providing deterministic multi-step `/prose` workflows across models."
read_when:
  - Running structured OpenProse /prose agent workflows cleanly
---

# OpenProse (`/prose`) Workflow Runtime

CoreBlow bundles **OpenProse** (`extensions/open-prose`, plugin ID `open-prose`) — an agentic workflow and skill pack registering the `/prose` slash command so teams can execute structured natural-language programs reliably across any configured provider.

## How `/prose` Works

Instead of ad-hoc conversational prompting for repeatable multi-phase tasks, OpenProse runs declarative step blocks interpreted cleanly by the active model runtime (`CognitiveCoordinator` + `ToolExecutor`):

```bash
# Inspect registered plugin & slash command status
coreblow plugins list
coreblow commands --surface tui
```

Inside Interactive TUI or Web Chat, type `/prose <program-or-workflow>` to start an OpenProse execution session with standard tool approvals, Cory memory grounding, and Daybreak model failover intact.

## Model & Cost Compatibility

Because OpenProse runs above CoreBlow's `ProviderRegistry` and `Adaptive Decision Router`, teams can pair heavy synthesis steps with frontier `deep` models while executing fast verification steps on `fast` or `local` Ollama backends seamlessly.

## Related Documentation

- [Slash Commands](/cli/slash-commands)
- [Model Providers Overview](/integrations/providers)
- [Adaptive Decision Router](/user-guide/providers-and-routing)
