---
title: Adding a Custom OpenAI or Anthropic-Compatible Provider
description: Register self-hosted vLLM/Ollama servers, enterprise model proxies, and custom OpenAI/Anthropic-compatible endpoints via ~/.coreblow/coreblow.json and SecretRefs.
read_when:
  - Connecting internal enterprise LLM gateways or self-hosted inference servers
  - Configuring openai-completions, openai-responses, or anthropic-messages custom adapters
  - Verifying custom model discovery and streaming turns via CLI
---

# Adding a Custom OpenAI or Anthropic-Compatible Provider

Connect any self-hosted LLM server, corporate proxy, or specialized fine-tuned endpoint cleanly without custom code by declaring a provider entry under `models.providers` in `~/.coreblow/coreblow.json`.

## 1. Declare Provider & Model Catalog Entry

Configure `baseUrl`, a `${ENV_VAR}` `SecretRef` placeholder for `apiKey`, wire protocol (`openai-completions`, `openai-responses`, or `anthropic-messages`), and advertised model metadata:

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

## 2. Export Credentials & Set Active Model

Export your provider token cleanly in your shell environment or systemd `EnvironmentFile`, then select the model interactively with `coreblow model` or configure `agents.defaults.model.primary`:

```bash
export MY_LLM_GATEWAY_KEY="<secret-token>"
coreblow models status
```

Add fallback candidates under `agents.defaults.model.fallbacks` if you want automatic failover when internal capacity saturates.

## 3. Verify Discovery, Streaming & Tool Calling

```bash
coreblow agent \
  --model my-gateway/enterprise-coder-70b \
  --message "Reply with READY."
```

Ensure `temperature <= 0.2` and verified JSON tool schema compatibility when pairing custom self-hosted checkpoints with CoreBlow's native tool runner.

## Related Documentation

- [Model Providers & Decision Router](/user-guide/providers-and-routing)
- [Custom Models & Local Endpoints](/integrations/providers/custom-models)
- [Provider Format Reference](/reference/config/agent-and-model-schema)
