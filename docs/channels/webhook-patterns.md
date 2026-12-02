---
title: Webhook Patterns for Channels & Integrations
description: HMAC-verified inbound HTTP adapters, extensions/webhooks TaskFlow bindings, and Gmail Pub/Sub push setup
---

# Webhook Patterns for Channels & Integrations

CoreBlow supports three complementary webhook integration patterns depending on whether you are connecting a custom messaging bridge, triggering stateful [TaskFlows](/guides/automation/workflows-and-taskflows), or streaming Gmail push notifications.

## 1. TaskFlow Webhooks Plugin (`extensions/webhooks`)

The bundled `webhooks` plugin (`extensions/webhooks/index.ts`) activates on Gateway startup and exposes exact-match authenticated HTTP routes (`auth: "plugin"`) bound directly to persistent CoreBlow `sessionKey` TaskFlows:

```json5
{
  plugins: {
    entries: {
      webhooks: {
        enabled: true,
        routes: {
          "github-ci": {
            path: "/webhooks/github-ci",
            sessionKey: "agent:main:main",
            secret: { source: "env", provider: "default", id: "GITHUB_WEBHOOK_SECRET" },
            controllerId: "ci-triage",
          },
        },
      },
    },
  },
}
```

Incoming requests are verified against `secret` (SecretRef supported) and dispatched into the bound `managedFlows` session controller (`route.controllerId`).

## 2. Generic Webhook Adapter (`src/channels/webhook-adapter.ts`)

For custom internal chat tools or notification bridges that cannot speak native bot APIs, `WebhookAdapter` normalizes HTTP POST bodies into `WebhookInboundMessage` (`id`, `senderId`, `senderName`, `channelId`, `text`, `timestamp`, `metadata`) and dispatches replies to `outboundUrl`:

- **HMAC Signature Verification** — Validates incoming payloads when `secret` and `signatureHeader` are configured, throwing `Invalid webhook signature` on mismatch.
- **Custom Payload Transforms** — Accepts `inboundTransform(payload)` to adapt arbitrary third-party JSON payloads.

## 3. Gmail Pub/Sub Push Webhooks (`coreblow webhooks gmail`)

The `coreblow webhooks` CLI (`src/cli/webhooks-cli.ts`) provides first-class Gmail push integration via Google Cloud Pub/Sub (`gog` watcher + Gateway webhook hook):

```bash
# Configure Pub/Sub topic, subscription, and watch on the mailbox
coreblow webhooks gmail setup --account ops@example.com --project my-gcp-project

# Run the local Gmail Pub/Sub relay targeting the Gateway hook
coreblow webhooks gmail run
```

Common flags on `coreblow webhooks gmail setup` and `run` include `--label` (default `INBOX`), `--topic` (`coreblow-gmail-watch`), `--subscription` (`coreblow-gmail-watch-push`), `--hook-url`, `--hook-token`, and `--push-endpoint`.

## 4. Platform-Native Webhook Transports

Several bundled channel plugins natively support webhook ingress instead of or alongside WebSocket/long-polling listeners (configurable via `coreblow channels add --webhook-path <path> --webhook-url <url>`), including **Telegram**, **Slack**, **Google Chat**, **Feishu**, **LINE**, **Microsoft Teams**, and **Synology Chat**.

## Related Pages

- [Webhooks Automation](/guides/automation/webhooks) — Event-driven automation pipelines and security best practices
- [Gateway HTTP & Tool Endpoints](/user-guide/gateway/http-and-openai-api) — Built-in Gateway `/tools/invoke`, OpenAI-compatible routes, and webhooks
- [Channel Security](/channels/channel-security) — Inbound authentication, allowlists, and rate limits
