---
title: Model Parameters, Sampling, and Thinking Budgets
description: Tune temperature, top_p, frequency/presence penalties, maxTokens, reasoning thinkingDefault budgets, and deterministic vs creative presets in CoreBlow.
read_when:
  - Tuning determinism for coding agents vs diversity for brainstorming
  - Configuring reasoning thinking budgets with /think or config defaults
  - Understanding how maxTokens and context limits interact with compaction
---

# Model Parameters, Sampling, and Thinking Budgets

Model behavior depends as much on decoding parameters and reasoning budgets as on the underlying checkpoint. CoreBlow lets you define global defaults in `~/.coreblow/coreblow.json`, per-agent overrides, or per-turn adjustments via slash commands.

## Core Sampling Parameters

| Parameter | Typical Range | Effect on Generation | Recommended Use Case |
| --- | --- | --- | --- |
| `temperature` | `0.0` – `2.0` | Scales token probability sharpness (`0.0` approaches greedy determinism; higher values increase novelty) | `0.0–0.2` for tool calling, SQL/code edits, JSON extraction; `0.6–0.8` for writing |
| `top_p` | `0.1` – `1.0` | Nucleus sampling; restricts selection to the smallest token set summing to `top_p` probability | Pair `top_p: 0.9` with moderate `temperature`; avoid aggressively lowering both simultaneously |
| `frequency_penalty` | `-2.0` – `2.0` | Penalizes tokens proportionally to how often they already appeared | `0.1–0.3` if long outputs turn repetitive; keep `0.0` for structured code/JSON |
| `presence_penalty` | `-2.0` – `2.0` | Applies a flat penalty if a token has appeared at least once | Encourages topic breadth during brainstorming; keep near `0.0` for strict QA |
| `maxTokens` | Provider-specific | Upper bound on generated completion length per single turn | Leave headroom for multi-step diff patches while protecting context capacity |

## Reasoning & Thinking Budgets (`/think`)

For reasoning-capable models (Anthropic extended thinking, OpenAI `o`-series/`gpt-5` reasoning effort, Gemini thinking budgets, DeepSeek `R1` variants), CoreBlow normalizes thinking effort cleanly across providers:

- Configure system defaults under `agents.defaults.thinkingDefault` (for example `"low"`, `"medium"`, `"high"`).
- Toggle dynamically inside Web Control UI Chat, TUI, or messaging chats using `/think high` or `/reasoning off`.
- Control UI renders model `<think>` traces inside collapsible accordions without polluting copied assistant output.

## Recommended Presets by Role

- **Coding, PR Gates, and Strict JSON Tool Calls**: Keep `temperature <= 0.2`, default penalties at `0.0`, and `thinkingDefault: "medium"` or `"high"` so schema adherence and symbol accuracy remain tight.
- **Research Synthesis & Long-Form Documentation**: Use `temperature: 0.4–0.6` with higher `maxTokens` and clean Cory context budgets.
- **Local Small Models (Ollama 7B–14B)**: Keep `temperature <= 0.3` and explicit tool instructions to avoid JSON argument malformed syntax.

## Related Documentation

- [Model Providers & Decision Router](/user-guide/providers-and-routing)
- [Context Windows & Prompting](/user-guide/context-and-prompting)
- [Models Reference](/reference/config/agent-and-model-schema)
