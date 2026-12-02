---
title: coreblow model
description: Interactively select or inspect the active AI model and reasoning effort.
read_when:
  - Choosing or switching your primary or session-only AI model
  - Probing ready cloud providers and local Ollama/vLLM endpoints via JSON
---

# coreblow model

Interactively select or inspect the active AI model for CoreBlow. On a fresh installation, CoreBlow ships with no hardcoded default model (`not configured`); `coreblow model` discovers locally available Ollama models and any configured cloud providers so you can choose a model safely.

## Usage

```bash
coreblow model [options]
coreblow model --help
```

## Options

| Flag | Description |
| --- | --- |
| `--provider <name>` | Filter available models by provider ID (e.g., `anthropic`, `openai`, `ollama`) |
| `--json` | Output live model readiness and discovered models as JSON (default: `false`) |
| `-h, --help` | Display help for command |

## Interactive Picker Behavior

When run in an interactive terminal (`TTY`), `coreblow model` opens the adaptive Ink model picker:

- **Adaptive 1-step / 2-step flow:** Selects provider group first when multiple providers are ready, or jumps straight to models when only one provider is active or when typing to filter.
- **`←` / `→`:** Cycle reasoning effort (`off`, `low`, `medium`, `high`, `max`).
- **`Enter`:** Set the selected model as the persistent default (`agents.defaults.model.primary`).
- **`s`:** Use the selected model for the current session only without overwriting config.
- **`Esc`:** Clears active filter -> steps back to the provider list -> closes the picker cleanly.

In non-interactive shells or CI, `coreblow model` prints the current model status and ready count without blocking, and `--json` emits structured readiness data.

## Examples

```bash
# Launch the interactive provider -> model picker
coreblow model

# Filter picker to local Ollama models
coreblow model --provider ollama

# Inspect current model readiness as JSON
coreblow model --json
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Zero ready models reported | No provider API key or local Ollama/vLLM endpoint reachable | Export provider credentials (`coreblow auth`) or start Ollama on `11434` |
| Picker does not open in CI | Non-interactive TTY detected | Run `coreblow models set <provider/model>` directly for scripted workflows |

## Related

- [coreblow models](/cli/models)
- [coreblow auth](/cli/auth)
- [coreblow tui](/cli/tui)
