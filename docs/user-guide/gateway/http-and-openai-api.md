---
title: Gateway HTTP, OpenAI API, and Streaming
description: Drop-in OpenAI-compatible HTTP endpoints, SSE streaming, WebSocket delta events, /tools/invoke, A2A JSON-RPC, and CoreHub microkernel routes.
read_when:
  - Integrating OpenAI SDKs or external HTTP clients with CoreBlow Gateway
  - Streaming real-time chat deltas over SSE or WebSocket
  - Inspecting HTTP request routing precedence and payload limits
---

# Gateway HTTP, OpenAI API, and Streaming

In addition to the primary WebSocket JSON-RPC control plane, the CoreBlow Gateway exposes drop-in **OpenAI-compatible HTTP endpoints**, direct tool execution (`POST /tools/invoke`), Agent-to-Agent (**A2A**) JSON-RPC, and CoreHub/Cory management APIs on the same port (`19496`).

## HTTP Request Precedence (`handleRequest`)

Every inbound HTTP request passes through a deterministic routing order before falling back to static Web Control UI assets (`dist/control-ui/`):

1. **CoreHub & System Endpoints**: `/api/corehub/*`, `/api/cory/*`, `/api/nodes`, `/api/memory/*`.
2. **Ingress Hooks**: `/hooks/wake`, `/hooks/agent`, and custom `hooks.mappings` under `/hooks/<mapping>`.
3. **OpenAI-Compatible Endpoints**: `/v1/models`, `/v1/embeddings`, `/v1/responses`, `/v1/chat/completions`.
4. **Tool & Session Media Helpers**: `/tools/invoke`, managed images, and session media assets.
5. **Plugin & A2A Protocol Routes**: Extension HTTP routes including `GET /.well-known/agent.json` and `POST /a2a`.
6. **Canvas & Control UI**: Canvas asset/A2UI endpoints followed by bundled browser UI files.
7. **Health Probes**: `/health`, `/healthz`, `/ready`, and `/readyz`.

## OpenAI-Compatible Surface

Existing OpenAI SDKs and HTTP clients can call CoreBlow directly with standard Bearer authentication (`Authorization: Bearer $COREBLOW_GATEWAY_TOKEN`):

| Endpoint | Method | Capability |
| --- | --- | --- |
| `/v1/chat/completions` | `POST` | Chat completions with SSE streaming (`stream: true`) and multimodal `image_url` parts |
| `/v1/responses` | `POST` | OpenResponses HTTP API |
| `/v1/models` | `GET` | Enumerate configured Gateway models from `models.list` |
| `/v1/embeddings` | `POST` | Vector embeddings via configured embedding providers |

```bash
curl -N -X POST http://127.0.0.1:19496/v1/chat/completions \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-4-6",
    "stream": true,
    "messages": [{ "role": "user", "content": "Summarize active tasks." }]
  }'
```

## Streaming Protocols (SSE & WebSocket)

### HTTP Server-Sent Events (SSE)

Setting `"stream": true` on `POST /v1/chat/completions` or `POST /v1/responses` returns `Content-Type: text/event-stream; charset=utf-8` frames (`data: {"object":"chat.completion.chunk",...}`) ending with `data: [DONE]`. Closing the client HTTP socket cancels the active agent run cleanly so upstream tokens do not continue burning.

### WebSocket Real-Time Events

Connected WebSocket clients invoke `chat.send` and observe structured stream frames:

| Event | Payload Summary | Role |
| --- | --- | --- |
| `chat` | `{ runId, sessionKey, state, delta, message }` | Incremental assistant text deltas and final turn completion |
| `agent` | `{ runId, phase, toolName, args, result }` | Real-time tool start, argument preview, and completion telemetry |
| `exec.approval.requested` | `{ id, toolCallId, name, args, riskLevel, expiresAtMs }` | Operator prompt before sensitive host execution |

Abort an in-flight turn anytime with `chat.abort` (`{ sessionKey, runId }`).

## Payload Ceilings, Hooks & Rate Limiting

To protect local inference engines and upstream API quotas, the HTTP layer enforces strict request caps and sliding-window throttling:

- **OpenAI chat payload limits**: `20 MB` maximum JSON body (`DEFAULT_OPENAI_CHAT_COMPLETIONS_BODY_BYTES`), at most `8` `image_url` parts per turn (`DEFAULT_OPENAI_MAX_IMAGE_PARTS`), and `20 MB` total decoded image bytes (`DEFAULT_OPENAI_MAX_TOTAL_IMAGE_BYTES`).
- **Direct tool invoke (`POST /tools/invoke`)**: Capped at a `2 MB` body ceiling.
- **A2A JSON-RPC (`POST /a2a`)**: Capped at `256 KB` per request with `A2ATaskStore` tracking up to `maxTasks = 1000` active task records by default.
- **Ingress hooks (`/hooks/*`)**: Authenticated exclusively via `Authorization: Bearer <hooksToken>` or `X-CoreBlow-Token` (query-string `?token=` fails with `400 Bad Request`), rate-limited to `20` failures per `60 s` window per IP (`429 Too Many Requests`), wrapped with `externalContentSource` (`"webhook"` or `"gmail"`), and deduplicated via an idempotency LRU cache.

## Related Documentation

- [Gateway Architecture & Lifecycle](/user-guide/gateway)
- [Gateway Configuration & Bind Modes](/user-guide/gateway/configuration)
- [Webhooks & Inbound Triggers](/guides/automation/webhooks)
- [REST & OpenAI API Reference](/reference/api/websocket-and-rest)
