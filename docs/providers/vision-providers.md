---
title: Vision & Multimodal Providers
description: Multimodal image input limits, ChatView paste/drop bounds, OpenAI HTTP 8-image caps, and vision tier routing in CoreBlow.
---

# Vision & Multimodal Providers

CoreBlow supports multimodal image understanding across cloud vision models (`anthropic`, `openai`, `google`, `qwen`, `minimax`, `xai`) and local multimodal Ollama weights via unified `vision` tier routing.

## Input Capabilities & Payload Caps

- **Web Control UI (`chat` tab)**: Supports drag-and-drop and clipboard image paste (`image/png`, `image/jpeg`, `image/webp`, `image/gif`) up to `5 MB` per upload when the selected model declares `input: ["text", "image"]`.
- **OpenAI HTTP (`/v1/chat/completions`, `/v1/responses`)**: Enforces up to `8` image parts per request (`DEFAULT_OPENAI_MAX_IMAGE_PARTS`) within `20 MB` total decoded image bytes (`DEFAULT_OPENAI_MAX_TOTAL_IMAGE_BYTES`).

## Routing Multimodal Turns (`vision` Tier)

Configure multimodal primaries or tier routes cleanly in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["google/gemini-2.5-flash", "openai/gpt-4o"]
      }
    }
  }
}
```

Inspect multimodal capability flags per discovered model anytime inside the Control UI **Models** tab.

## Related Documentation

- [OpenAI HTTP Compatibility](/user-guide/gateway/http-and-openai-api)
- [Web Model Explorer](/user-guide/web-control-ui)
- [Adaptive Decision Router](/user-guide/providers-and-routing)
