---
title: Provider Migration
description: Move model workloads cleanly across OpenAI, Anthropic, Gemini, Bedrock, Azure, Ollama, and CoreFlow failovers
---

# Provider Migration

Switch primary LLM providers or migrate from legacy API endpoints cleanly without rewriting agent prompts, skills, or channel bindings.

## Zero-Downtime Cutover via `fallbacks` & Aliases

Rather than swapping `agents.defaults.model.primary` blindly across all agents at once:

1. Authenticate the target provider first (`coreblow models auth ...` or configure `SecretRef` in `coreblow.json`).
2. Probe availability with `coreblow models status --probe`.
3. Add the new model as a named alias or fallback before promoting it to `primary`:
   ```json5
   {
     agents: {
       defaults: {
         model: {
           primary: "anthropic/claude-sonnet-4-6",
           fallbacks: ["openai/gpt-5.4", "ollama/qwen3:8b"],
         },
       },
     },
   }
   ```
4. Test high-volume prompts and tool calls in staging or with `--model <target>` overrides on `coreblow agent` / `coreblow cron`.

## Related Pages

- [Models & Providers Overview](/providers/index) — Catalog of supported model backends
- [CLI: models](/cli/models) — Probing auth, aliases, and fallbacks
