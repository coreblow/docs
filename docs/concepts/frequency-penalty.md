---
title: Frequency Penalty
description: Reducing repetitive phrasing in long completions via frequency_penalty on OpenAI-compatible and local CoreBlow providers.
---

# Frequency Penalty

`frequency_penalty` (typically `-2.0` to `2.0`, default `0.0`) penalizes tokens proportionally to how many times they have already appeared in the completion so far — discouraging verbatim loops.

## When to Enable (and When to Avoid)

- **Long-form writing & summaries**: Mild positive penalties (`0.1`–`0.4`) reduce repetitive transitions.
- **Code generation & structured JSON (`coding` tier)**: Keep `frequency_penalty: 0.0` so recurring syntax tokens (`}`, `const`, `return`, JSON field keys) are never penalized during long file edits.

## Passing via OpenAI HTTP API

```json
{
  "model": "openai/gpt-4o",
  "frequency_penalty": 0.2,
  "messages": [{ "role": "user", "content": "Draft concise release highlights." }]
}
```

Provider adapters automatically omit unsupported penalty parameters when targeting endpoints (such as Anthropic Messages or reasoning models) that do not expose frequency penalties.

## Related Documentation

- [Presence Penalty](/concepts/presence-penalty)
- [Temperature Sampling](/concepts/temperature)
- [OpenAI Compatibility](/gateway/openai-compat)
