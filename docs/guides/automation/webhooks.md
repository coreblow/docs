---
title: Webhooks, TaskFlow Ingress, and Gmail Pub/Sub Relays
description: Trigger CoreBlow agent runs and durable TaskFlows over authenticated /hooks/* endpoints, managed extensions/webhooks routes, Gmail Pub/Sub relays, and custom WebhookAdapter transforms.
read_when:
  - Wiring CI systems, issue trackers, or webhooks to POST /hooks/wake or /hooks/agent
  - Configuring managed TaskFlow webhook routes via extensions/webhooks
  - Setting up Google Cloud Gmail Pub/Sub push notifications with coreblow webhooks gmail
---

# Webhooks, TaskFlow Ingress, and Gmail Pub/Sub Relays

CoreBlow converts signed external HTTP callbacks into immediate wakeups, isolated agent runs, or durable **TaskFlows**.

## 1. Gateway Hook Endpoints (`/hooks/*`)

Authenticate requests using `Authorization: Bearer <hooksToken>` or `X-CoreBlow-Token` (query-string `?token=` fails with `400 Bad Request`). Built-in routes evaluate in strict precedence:

- `POST /hooks/wake`: Triggers immediate (`"now"`) or deferred (`"next-heartbeat"`) heartbeat checks.
- `POST /hooks/agent`: Dispatches an agent turn with optional `agentId`, `sessionKey`, `deliver`, `channel`, and `model`.
- `POST /hooks/<mapping>`: Runs custom `hooks.mappings` transformations (`externalContentSource: "webhook"`, bounded at `20` auth failures/`60 s`, LRU replay cache).

```bash
curl -sS -X POST http://127.0.0.1:19496/hooks/agent \
  -H "X-CoreBlow-Token: $COREBLOW_HOOKS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Inspect latest CI failure and summarize root cause.",
    "agentId": "ops",
    "wakeMode": "now"
  }'
```

## 2. Managed TaskFlow Webhooks (`extensions/webhooks`)

Bind exact HTTP paths directly to persistent `sessionKey` TaskFlows backed by `SecretRef` secrets:

```json5
{
  plugins: {
    entries: {
      webhooks: {
        enabled: true,
        routes: {
          "deploy-hook": {
            path: "/webhooks/deploy",
            sessionKey: "agent:ops:main",
            secret: { source: "env", provider: "default", id: "DEPLOY_WEBHOOK_SECRET" },
            controllerId: "release-verifier"
          }
        }
      }
    }
  }
}
```

## 3. Gmail Pub/Sub & Custom `WebhookAdapter`

- **Gmail Push Relays (`coreblow webhooks gmail`)**: Bridge Google Cloud Pub/Sub topics into Gateway hooks cleanly (`src/cli/webhooks-cli.ts`):
  ```bash
  coreblow webhooks gmail setup \
    --account alerts@example.com \
    --project my-gcp-project \
    --topic coreblow-gmail-watch \
    --subscription coreblow-gmail-watch-push \
    --hook-url "http://127.0.0.1:19496/hooks/agent" \
    --hook-token "$COREBLOW_HOOK_TOKEN"
  coreblow webhooks gmail run
  ```
- **Custom HMAC Payloads (`WebhookAdapter`)**: Verify `signatureHeader` HMAC proofs and normalize arbitrary JSON schemas via `inboundTransform(payload)` into `WebhookInboundMessage` (`src/channels/webhook-adapter.ts`).

## Related Documentation

- [Workflows & TaskFlows](/guides/automation/workflows-and-taskflows)
- [Gateway HTTP & OpenAI API](/user-guide/gateway/http-and-openai-api)
- [Webhooks CLI Reference](/cli/webhooks)
