---
title: Top-P (Nucleus) Sampling
description: Controlling cumulative probability nucleus sampling (top_p) alongside temperature across CoreBlow OpenAI HTTP and provider adapters.
---

# Top-P (Nucleus) Sampling

`top_p` restricts token generation to the smallest cumulative probability set summing to `p` (for example `0.9` considers only tokens comprising the top `90%` probability mass).

## Usage with `temperature`

Most CoreBlow deployments configure `temperature` **or** `top_p` rather than tuning both simultaneously, preventing overly constrained or unstable tails:

```json
{
  "model": "openai/gpt-4o",
  "temperature": 0.2,
  "top_p": 1.0
}
```

For structured diff editing, SQL generation, or schema-bound JSON tool invocations (`tool_call`), keeping `top_p` at `1.0` with a low `temperature` (`0.0`–`0.2`) produces the most reliable formatting.

## Provider Normalization

Adapters in `src/providers/` pass `top_p` cleanly to providers that accept both sampling knobs (OpenAI, Ollama, vLLM, DeepSeek) while stripping unsupported combinations on providers that disallow setting `temperature` and `top_p` together.

## Related Documentation

- [Temperature Sampling](/concepts/temperature)
- [Frequency Penalty](/concepts/frequency-penalty)
- [OpenAI Compatibility](/gateway/openai-compat)
