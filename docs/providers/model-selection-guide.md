---
title: Model Selection Guide
description: Choosing models cleanly from CoreBlow's null unconfigured baseline using coreblow model, coreblow onboard, /model, and 6 task tiers.
---

# Model Selection Guide

CoreBlow starts model-agnostic (`activeModel: null` / `not configured` until selected via `coreblow model` or `coreblow onboard`), letting operators pair the exact right cloud or local model with each agent and task tier.

## Interactive Selection & Live Switching

- **Terminal picker (`coreblow model` / `coreblow models list`)**: Displays live discovered cloud keys (`CLOUD_PROVIDER_ENV_KEYS`), saved OAuth profiles, and local Ollama weights (`/api/tags`).
- **In-session override (`/model <provider/model>`)**: Switches the active session model cleanly inside Interactive TUI or Web Chat without losing conversation history or Cory startup snapshots.

## Matching Models to CoreFlow Tiers (`SubagentRouteTier`)

- **`fast` & `decision`**: Ultra-low-latency classification and turn routing (`groq/llama-3.3-70b-versatile`, `google/gemini-2.5-flash`).
- **`coding`**: High accuracy on patches, refactoring, and tool JSON (`anthropic/claude-sonnet-4-6`, `deepseek/deepseek-chat`, `ollama/qwen2.5-coder`).
- **`deep`**: Complex debugging and multi-file planning (`anthropic/claude-opus-4-6`, `deepseek/deepseek-reasoner`, `openai/o3-mini`).
- **`local`**: Sovereign offline workloads (`ollama/qwen3:32b`).

## Related Documentation

- [Adaptive Decision Router](/user-guide/providers-and-routing)
- [Models Reference](/reference/models-reference)
- [Provider Comparison](/providers/provider-comparison)
