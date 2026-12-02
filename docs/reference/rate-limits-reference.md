---
title: Rate Limits Reference
description: Complete table of default HTTP body limits, image upload bounds, webhook rates, workspace preview caps, and WebSocket framing ceilings in CoreBlow.
---

# Rate Limits Reference

Summary of built-in Gateway payload ceilings, request windows, and bounded read quotas enforced across CoreBlow interfaces.

## Endpoint Payload & Frequency Caps

| Surface / Endpoint | Limit / Bound | Constant / Mechanism |
| :--- | :--- | :--- |
| `POST /v1/chat/completions`, `/v1/responses` | `20 MB` request body | `DEFAULT_OPENAI_CHAT_COMPLETIONS_BODY_BYTES` |
| OpenAI vision image parts | `8` images max, `20 MB` total | `DEFAULT_OPENAI_MAX_IMAGE_PARTS`, `DEFAULT_OPENAI_MAX_TOTAL_IMAGE_BYTES` |
| Web UI chat image attachments | `5 MB` max (`png`, `jpeg`, `webp`, `gif`) | Web ChatView attachment validator |
| `POST /tools/invoke` | `2 MB` request body | `DEFAULT_BODY_BYTES` |
| `POST /hooks/*` | `20` requests / `60` seconds + dedupe | `createHooksRequestHandler` |
| `POST /a2a` | `256 KB` body, `1000` retained tasks | A2A JSON-RPC server & `A2ATaskStore` |
| `chat.history` RPC | `128 KB` max single message | `CHAT_HISTORY_MAX_SINGLE_MESSAGE_BYTES` |
| `workspace.files` RPC | `120` entries max, depth `2` | `WORKSPACE_LIST_MAX_ENTRIES`, `WORKSPACE_LIST_MAX_DEPTH` |
| `workspace.read` RPC | `64 KB` max preview payload | `WORKSPACE_PREVIEW_MAX_BYTES` |

## Authentication & Upgrade Throttling

Repeated invalid Bearer tokens or failed WebSocket `connect` handshakes trigger sliding-window IP lockouts (`429 Too Many Requests`), while `attachGatewayUpgradeHandler` bounds concurrent unauthenticated WebSocket upgrades.

## Related Documentation

- [Gateway Rate Limiting](/guides/security/network-hardening)
- [Rate Limit Format Reference](/reference/rate-limit-format)
- [HTTP Status Codes](/reference/status-codes)
