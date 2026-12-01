---
title: Temperature Sampling
description: Configuring decoding temperature in CoreBlow agents, coding determinism recommendations, and reasoning model compatibility.
---

# Temperature Sampling

`temperature` controls the randomness of token sampling across model responses — trading off deterministic precision for creative diversity.

## Configuring Temperature in CoreBlow

Set default temperature in `~/.coreblow/coreblow.json` under `agents.defaults` or per request on `/v1/chat/completions`:

```json5
{
  agents: {
    defaults: {
      temperature: 0.2
    }
  }
}
```

## Recommended Ranges by Task Tier

| Tier / Task | Suggested `temperature` | Rationale |
| :--- | :--- | :--- |
| `coding`, `decision`, tool JSON calls | `0.0` – `0.3` | Minimizes syntax drift, hallucinated tool arguments, and nondeterministic diffs |
| General assistant & support Q&A | `0.5` – `0.7` | Balances clarity with natural conversational phrasing |
| Brainstorming & prose drafting | `0.8` – `1.0` | Increases lexical variation when generating options |

Note that reasoning models (such as `openai/o3-mini` and extended thinking adapters) ignore or restrict `temperature` automatically inside provider request builders.

## Related Documentation

- [Top-P Nucleus Sampling](/concepts/top-p)
- [Configuration Reference](/reference/config-reference)
- [Adaptive Decision Router](/concepts/routing)
