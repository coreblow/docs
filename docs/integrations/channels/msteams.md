---
title: "Microsoft Teams"
description: "Connect CoreBlow to Microsoft Teams via Azure Bot Framework credentials and Bot webhook ingress"
read_when:
  - Connecting or configuring CoreBlow with Microsoft Teams
  - Troubleshooting msteams setup or pairing issues
---

# Microsoft Teams

The `msteams` channel plugin integrates CoreBlow into Microsoft Teams chats and channels using Azure Bot credentials (`MSTEAMS_APP_ID`, `MSTEAMS_APP_PASSWORD`, `MSTEAMS_TENANT_ID`) and an authenticated HTTP Bot Framework webhook endpoint.

## Prerequisites

1. Register an **Azure Bot** resource in Azure Portal (Single Tenant or Multi-Tenant as required by your organization).
2. Copy the **Microsoft App ID** (`MSTEAMS_APP_ID`), **Directory (Tenant) ID** (`MSTEAMS_TENANT_ID`), and create a client secret (`MSTEAMS_APP_PASSWORD`).
3. Set the bot's **Messaging endpoint** to your Gateway's public HTTPS URL (for example `https://gateway.example.com/api/messages` or configured `--webhook-path`).

## Quick Setup

### Environment Variables

```bash
export MSTEAMS_APP_ID="<azure-app-id>"
export MSTEAMS_APP_PASSWORD="<azure-client-secret>"
export MSTEAMS_TENANT_ID="<azure-tenant-id>"
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    msteams: {
      enabled: true,
      appId: { source: "env", provider: "default", id: "MSTEAMS_APP_ID" },
      appPassword: { source: "env", provider: "default", id: "MSTEAMS_APP_PASSWORD" },
      tenantId: { source: "env", provider: "default", id: "MSTEAMS_TENANT_ID" },
      dmPolicy: "pairing",
    },
  },
}
```

## Capabilities & Limits

- **Media upload limit**: `MSTEAMS_MAX_MEDIA_BYTES = 100 MiB` (`100 * 1024 * 1024`) enforced in `extensions/msteams/src/send.ts` unless overridden by `mediaMaxBytes`.
- **Supported message reactions**: Teams restricts bot reactions (`MSTEAMS_REACTION_TYPES` in `extensions/msteams/src/channel.ts`) to `"like"`, `"heart"`, `"laugh"`, `"surprised"`, `"sad"`, and `"angry"`.
- **Webhook timeouts**: `30s` request/inactivity timeout and `15s` header timeout (`extensions/msteams/src/webhook-timeouts.ts`).

## Failure & Recovery

| Symptom | Root Cause | Recovery Action |
| --- | --- | --- |
| Bot Framework webhook returns `401` | App ID / tenant / secret mismatch or expired credential | Rotate `AppPassword` `SecretRef` and verify public HTTPS endpoint |

## Related Pages

- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Webhook routing and reverse proxy TLS termination
- [Channel Security](/integrations/channels/security-and-pairing) — Tenant isolation and pairing rules
- [Channel Media Handling](/integrations/channels/media-and-reactions) — Attachment validation and limits
