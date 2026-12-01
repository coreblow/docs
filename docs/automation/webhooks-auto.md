---
title: Webhooks Automation
description: Bind authenticated HTTP webhook routes to CoreBlow TaskFlows, custom WebhookAdapter receivers, and Gmail Pub/Sub push relays
---

# Webhooks Automation

CoreBlow turns external HTTP events (CI webhooks, issue trackers, IoT relays, and Gmail Pub/Sub push notifications) into authenticated Gateway runs and durable [TaskFlows](/automation/workflows).

## 1. Managed TaskFlow Webhooks (`extensions/webhooks`)

The bundled `webhooks` plugin (`extensions/webhooks/index.ts`) binds exact HTTP paths (`auth: "plugin"`) directly to persistent `sessionKey` TaskFlows using `SecretRef`-backed shared secrets:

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
            controllerId: "release-verifier",
          },
        },
      },
    },
  },
}
```

Each incoming request passes signature verification against `routes.<routeId>.secret` before dispatching to `managedFlows.bindSession({ sessionKey })` with `controllerId`.

## 2. Gmail Push Webhooks (`coreblow webhooks gmail`)

Use `coreblow webhooks gmail` (`src/cli/webhooks-cli.ts`) to bridge Google Cloud Pub/Sub notifications into Gateway hooks:

```bash
coreblow webhooks gmail setup \
  --account alerts@example.com \
  --project my-gcp-project \
  --topic coreblow-gmail-watch \
  --subscription coreblow-gmail-watch-push \
  --hook-url "http://127.0.0.1:18789/hooks/agent" \
  --hook-token "$COREBLOW_HOOK_TOKEN"

coreblow webhooks gmail run
```

## 3. Custom Adapter Ingestion (`WebhookAdapter`)

For non-standard JSON payloads, `WebhookAdapter` (`src/channels/webhook-adapter.ts`) verifies HMAC headers (`signatureHeader`), runs custom `inboundTransform(payload)` functions, normalizes messages into `WebhookInboundMessage`, and tracks outbound responses in `deliveryLog`.

## Related Pages

- [Webhook Patterns](/channels/webhook-patterns) — Channel webhook endpoints & transport comparison
- [Gateway Webhooks](/gateway/webhooks-gw) — Gateway `/hooks` ingress configuration
- [CLI: webhooks](/cli/webhooks) — Full `coreblow webhooks` command reference
