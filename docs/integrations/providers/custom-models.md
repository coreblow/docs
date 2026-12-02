---
title: "Custom Models & OpenAI-Compatible Endpoints"
description: "Configure self-hosted vLLM, LM Studio, SGLang, llama.cpp, or custom OpenAI-compatible HTTP endpoints under models.providers in coreblow.json."
read_when:
  - Connecting custom OpenAI-compatible or Anthropic-compatible LLM gateways
---

# Custom Models & OpenAI-Compatible Endpoints

Connect any OpenAI-compatible or Anthropic-compatible inference server (`vLLM`, `LM Studio`, `SGLang`, `LiteLLM`, local GPU clusters, or enterprise gateways) cleanly via `models.providers` in `~/.coreblow/coreblow.json`.

## Registering a Custom Provider Block

Define base URL, API dialect (`openai-completions`, `openai-responses`, or `anthropic-messages`), authentication header SecretRef, and discovered model descriptors:

```json5
{
  models: {
    providers: {
      "local-vllm": {
        baseUrl: "http://127.0.0.1:8000/v1",
        apiKey: "${VLLM_API_KEY}",
        api: "openai-completions",
        models: [
          {
            id: "qwen3-coder-32b",
            name: "Qwen3 Coder 32B",
            contextWindow: 65536,
            reasoning: false
          }
        ]
      }
    }
  },
  agents: {
    defaults: {
      model: {
        primary: "local-vllm/qwen3-coder-32b"
      }
    }
  }
}
```

## Discovering & Switching Custom Models

Once saved, verify registration via `coreblow models status` or switch dynamically inside any conversation with `/model local-vllm/qwen3-coder-32b`. Custom endpoints also appear automatically in the Web Control UI `Models` tab (`models.list`).

## Related Documentation

- [Tutorial: Custom Provider Setup](/guides/custom-provider)
- [Local Models Guide](/integrations/providers/local-models)
- [Models Reference](/reference/config/agent-and-model-schema)
