---
title: Custom Provider Setup Tutorial
description: Step-by-step guide to adding a custom OpenAI-compatible or Anthropic-compatible provider in coreblow.json and verifying streaming & tool calls.
---

# Custom Provider Setup Tutorial

Add any self-hosted LLM server, internal enterprise proxy, or new OpenAI-compatible provider cleanly to CoreBlow in three steps.

## 1. Add the Provider Entry in `~/.coreblow/coreblow.json`

Declare `baseUrl`, `${ENV_VAR}` API key substitution, API protocol (`openai-completions`, `openai-responses`, or `anthropic-messages`), and supported models:

```json5
{
  models: {
    providers: {
      "my-gateway": {
        baseUrl: "https://llm.internal.example.com/v1",
        apiKey: "${MY_LLM_GATEWAY_KEY}",
        api: "openai-completions",
        models: [
          {
            id: "enterprise-coder-70b",
            name: "Enterprise Coder 70B",
            contextWindow: 131072
          }
        ]
      }
    }
  }
}
```

## 2. Select as Primary or Tier Fallback Model

Export `MY_LLM_GATEWAY_KEY`, select the new model via `coreblow model`, or configure it inside `agents.defaults.model.primary`.

## 3. Verify Discovery & Live Streaming Turn

```bash
coreblow models status
coreblow agent --model my-gateway/enterprise-coder-70b --message "Reply with READY."
```

## Related Documentation

- [Custom Models & OpenAI-Compatible Endpoints](/custom-models)
- [Provider Format Reference](/reference/provider-format)
- [Provider Debugging](/debug/provider-debug)
