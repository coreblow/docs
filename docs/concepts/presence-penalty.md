---
title: Presence Penalty
description: Encouraging topic breadth with presence_penalty across OpenAI-compatible and self-hosted vLLM/Ollama models in CoreBlow.
---

# Presence Penalty

`presence_penalty` (`-2.0` to `2.0`, default `0.0`) applies a flat penalty to any token that has appeared at least once in the generated output, nudging models toward unexplored concepts rather than repeating identical topics.

## Practical Guidelines

- **`0.0` (Default — recommended for tools & coding)**: Ensures predictable tool calls, exact identifiers, and faithful repetition of repository symbol names.
- **`0.2` – `0.6` (Exploration & brainstorming)**: Useful when listing diverse test scenarios, edge cases, or architectural alternatives.

Pass `presence_penalty` cleanly on `/v1/chat/completions` payloads or custom provider configurations (`models.providers`) targeting OpenAI, DeepSeek, Groq, or vLLM backends:

```json
{
  "model": "deepseek/deepseek-chat",
  "presence_penalty": 0.3,
  "messages": [{ "role": "user", "content": "List orthogonal failure modes for queue workers." }]
}
```

## Related Documentation

- [Frequency Penalty](/concepts/frequency-penalty)
- [Top-P (Nucleus) Sampling](/concepts/top-p)
- [OpenAI Compatibility](/gateway/openai-compat)
