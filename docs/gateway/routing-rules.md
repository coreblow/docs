---
title: Gateway Routing Rules
description: HTTP dispatch precedence, WebSocket upgrade handling, webhook mappings, and multi-agent session routing in the CoreBlow Gateway.
---

# Gateway Routing Rules

Every inbound request entering the CoreBlow Gateway on port `18789` (or `--dev` port `19001`) passes through a deterministic dispatch pipeline before reaching Control UI assets, REST endpoints, or agent sessions.

## HTTP Request Precedence

`handleRequest` evaluates paths in strict order:

1. **CoreHub & System Endpoints**: `/api/corehub/*`, `/api/cory/*`, `/api/nodes`, `/api/memory/*`.
2. **Ingress Hooks**: `/hooks/wake`, `/hooks/agent`, and custom mappings under `/hooks/<mapping>`.
3. **OpenAI-Compatible Surfaces**: `/v1/models`, `/v1/embeddings`, `/v1/responses`, `/v1/chat/completions`.
4. **Tool & Session APIs**: `/tools/invoke`, managed images, and session media helpers.
5. **Plugin & A2A Routes**: Extension HTTP routes including `GET /.well-known/agent.json` and `POST /a2a`.
6. **Canvas & Control UI**: Canvas asset/A2UI routes followed by static Control UI bundles from `dist/control-ui/`.
7. **Health Probes**: `/health`, `/healthz`, `/ready`, and `/readyz`.

## Webhook Mapping Rules

Configure custom webhook mappings under `hooks.mappings` to translate external payloads into agent runs or wakeups without opening raw WebSocket access:

```json5
{
  hooks: {
    enabled: true,
    token: "${COREBLOW_HOOKS_TOKEN}",
    mappings: [
      {
        match: { path: "github-pr" },
        action: "agent",
        agentId: "reviewer",
        deliver: true
      }
    ]
  }
}
```

Query-string tokens (`?token=`) on `/hooks/*` are rejected with `400 Bad Request`; callers must send `Authorization: Bearer <token>` or `X-CoreBlow-Token`.

## Channel & Agent Binding Routes

Inbound channel messages and WebSocket `chat.send` calls resolve target agents using channel bindings and session keys (`agent:<agentId>:<scope>`). Direct messages default to `dmScope: "per-channel-peer"` to isolate external senders cleanly across channels.

## Related Documentation

- [Message Pipeline](/design/message-pipeline)
- [Gateway Webhooks](/gateway/webhooks-gw)
- [Session Management](/concepts/sessions)
