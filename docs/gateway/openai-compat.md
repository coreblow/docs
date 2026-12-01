---
title: OpenAI-Compatible HTTP Endpoints
description: Use CoreBlow Gateway as a drop-in OpenAI /v1/chat/completions, /v1/responses, /v1/models, and /v1/embeddings endpoint.
---

# OpenAI-Compatible HTTP Endpoints

CoreBlow Gateway provides OpenAI-compatible HTTP endpoints so existing SDKs, CLI tools, and local clients can invoke CoreBlow agents and configured providers with standard Bearer authentication.

## Available Endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/v1/chat/completions` | `POST` | Chat completions with optional SSE streaming (`stream: true`) and base64 `image_url` inputs |
| `/v1/responses` | `POST` | OpenResponses HTTP API |
| `/v1/models` | `GET` | List available models from the Gateway model catalog |
| `/v1/embeddings` | `POST` | Generate vector embeddings via configured embedding providers |

## Authentication & Limits

- **Bearer Auth Required:** Pass `Authorization: Bearer $COREBLOW_GATEWAY_TOKEN`. Missing or invalid credentials return `401 Unauthorized`.
- **Payload & Image Caps:** `/v1/chat/completions` defaults to a `20 MB` JSON body limit, up to `8` `image_url` parts per turn (`data:...;base64,...` or allowed URLs when configured), and `20 MB` total decoded image bytes.
- **Usage Accounting:** Returns standard `usage` fields (`prompt_tokens`, `completion_tokens`, `total_tokens`).

## Examples

```bash
# Non-streaming chat completion
curl -sS -X POST http://127.0.0.1:18789/v1/chat/completions \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-4o",
    "messages": [{ "role": "user", "content": "Reply with OK" }]
  }'

# Streaming SSE completion
curl -N -X POST http://127.0.0.1:18789/v1/chat/completions \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-3-7-sonnet",
    "stream": true,
    "messages": [{ "role": "user", "content": "Explain SSE chunk framing." }]
  }'
```

## Related

- [Streaming](/gateway/streaming-gw)
- [Gateway API Reference](/api-reference)
- [Gateway Authentication](/gateway/authentication-gw)
