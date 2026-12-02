---
title: Provider Format Reference
description: Schema for custom models.providers entries, API dialects, SecretRefs, and model metadata objects in ~/.coreblow/coreblow.json.
---

# Provider Format Reference

JSON5 configuration schema for `models.providers` entries inside `~/.coreblow/coreblow.json`.

## Provider Entry Schema

```json5
{
  models: {
    mode: "merge",
    providers: {
      "custom-openai": {
        baseUrl: "https://api.example.com/v1",
        apiKey: "${CUSTOM_PROVIDER_KEY}",
        api: "openai-completions",
        headers: {
          "X-Org-Id": "engineering"
        },
        models: [
          {
            id: "coder-large",
            name: "Coder Large",
            reasoning: true,
            input: ["text", "image"],
            contextWindow: 131072,
            maxTokens: 16384
          }
        ]
      }
    }
  }
}
```

## Supported API Dialects & Fields

- `api`: Supported adapters include `"openai-completions"`, `"openai-responses"`, `"anthropic-messages"`, and provider-specific formats (`bedrock-converse-stream`, `google-generative-ai`).
- `apiKey`: Accepts plain SecretRef env placeholders (`${VAR}`) resolved cleanly on startup and `secrets.reload`.
- `models[].input`: Declares supported input modalities (`"text"`, `"image"`) consumed cleanly by ChatView and `vision` tier routing.

## Related Documentation

- [Custom Provider Setup](/guides/custom-provider)
- [Custom Models & Endpoints](/custom-models)
- [Models Reference](/reference/models-reference)
