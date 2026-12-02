---
title: "FAQ: Channels, Pairing & Connections"
description: Fix unknown DM pairing blocks, quiet group bots, multi-instance polling races, WebSocket ECONNREFUSED, and reverse proxy upgrades.
read_when:
  - Debugging DM pairing approvals, quiet group bots, or channel errors
  - Fixing WebSocket ECONNREFUSED, reverse proxy upgrades, or Node Host disconnects
---

# FAQ: Channels, Pairing & Connections

## Why does my bot return an 8-character code instead of answering DMs?
CoreBlow enables **DM Pairing Guard** (`dmPolicy: "pairing"`) by default across external transports (`src/pairing/pairing-store.ts`). Unapproved direct-message senders receive an 8-character code (valid for `3600000` ms / `1` hour, max `3` pending per channel/account) until an operator approves them:

```bash
coreblow pairing list --channel telegram
coreblow pairing approve telegram <CODE>
```

## Why is my bot silent inside group channels or servers?
1. Mention gating (`requireMention: true`) keeps bots quiet unless explicitly `@mentioned`, replied to (`reply_to_bot`), or inside an active bot-participating thread.
2. Check platform permissions: Discord **Message Content Intent**, Telegram `@BotFather` `/setprivacy` settings, or Slack event subscriptions.
3. Verify only **one** Gateway instance polls a given bot token—running two local/staging instances against one token causes intermittent event drops.

```bash
coreblow channels status --probe
coreblow channels logs --channel <id> --lines 100
```

## Why do Desktop, Control UI, `corechat`, or Node Hosts get `ECONNREFUSED` or WebSocket drops?
1. Confirm the Gateway is active and listening on expected port (`18789` native / `3000` Compose default):
   ```bash
   coreblow gateway status
   curl -fsS http://127.0.0.1:18789/healthz
   coreblow doctor --net
   ```
2. Verify `COREBLOW_GATEWAY_TOKEN` matches between the Gateway server and client.
3. Behind Nginx, Caddy, or a cloud load balancer, verify WebSocket **`Upgrade`** and **`Connection: upgrade`** headers pass through cleanly with generous idle read timeouts (`>= 60s`).
4. On headless Linux hosts, run `sudo loginctl enable-linger "$USER"` so user systemd daemons do not die when SSH closes.

## Related Pages

- [Channel Overview & Routing](/user-guide/channels-overview)
- [Channel Security & Pairing](/integrations/channels/security-and-pairing)
- [Remote Access & Tailscale](/user-guide/gateway/remote-and-tailscale)
