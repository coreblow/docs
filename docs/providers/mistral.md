---
title: Mistral Provider
description: Configure Mistral Large and Codestral models via MISTRAL_API_KEY and extensions/mistral in CoreBlow.
---

# Mistral Provider

Connect CoreBlow to Mistral AI models — including `mistral-large-latest` and code-specialized Codestral endpoints (`extensions/mistral`, `src/providers/mistral.ts`).

## Setup (`MISTRAL_API_KEY`)

Export `MISTRAL_API_KEY` cleanly or configure it during `coreblow onboard`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "mistral/mistral-large-latest",
        fallbacks: ["ollama/qwen3:32b"]
      }
    }
  }
}
```

Verify active discovery:

```bash
coreblow models status
```

CoreBlow handles tool-call normalization and streaming deltas cleanly across Mistral API endpoints and falls back automatically along configured chains during transient `429` limits.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [Model Selection Guide](/providers/model-selection-guide)
- [Provider Reliability](/providers/provider-reliability)
