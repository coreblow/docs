---
title: Model & Provider Issues FAQ
description: Troubleshoot unknown model IDs, context window overflow, unsupported tool calls, and fallback chains
---

# Model & Provider Issues FAQ

## Problem
Model turns fail with `model not found`, context length exceeded, streaming tool errors, or unexpected fallback hops.

## Solution
1. Validate available models, aliases, and auth status:
   ```bash
   coreblow models list
   coreblow models status --probe
   ```
2. Ensure the model ID includes its provider prefix (e.g. `openai/gpt-5.4`, `anthropic/claude-sonnet-4-6`, `ollama/qwen3:8b`) or resolves through `agents.defaults.models` aliases.
3. For local Ollama/vLLM models, verify tool-calling capability and set `contextWindow` accurately so auto-compaction triggers before context overflows.

## Prevention
Configure ordered `agents.defaults.model.fallbacks` across at least two independent providers or local backups.

## Related Pages
- [Models & Providers](/providers/index) — Supported provider adapters
- [Provider Debugging](/debug/provider-debug) — Inspecting model resolution and auth cooldowns
