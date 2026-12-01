---
title: Cloud & Host Migration
description: Relocate a running CoreBlow Gateway cleanly from local desktop to VPS, Docker, Fly.io, Render, Railway, or Kubernetes
---

# Cloud & Host Migration

Because all CoreBlow runtime state lives cleanly inside `~/.coreblow` (`COREBLOW_STATE_DIR`) and your configured agent workspace directories, moving between laptops, VPS hosts, and cloud containers is deterministic.

## Migration Checklist

1. **Snapshot Source State:** Stop active cron/channel writes briefly and run `coreblow backup create --verify`.
2. **Transfer State Volume:** Unpack `~/.coreblow` onto the destination server or cloud volume (`/home/node/.coreblow` in containers).
3. **Transfer Environment Secrets:** Migrate `COREBLOW_GATEWAY_TOKEN` and provider API keys into host secrets (systemd `EnvironmentFile`, Fly Secrets, Render/Railway env vars, or Kubernetes `Secret`).
4. **Update Webhook URLs (If Applicable):** Point Telegram, Slack Webhook, Microsoft Teams, LINE, or Google Chat webhook endpoints to the new public HTTPS ingress domain.
5. **Decommission Old Instance Before Starting New One:** Prevent two Gateways from polling the same bot tokens simultaneously.
6. **Verify Health:** Run `coreblow doctor --net` and `coreblow channels status --probe`.

## Related Pages

- [VPS Deployment](/vps) — Setting up a new Linux VPS target
- [Kubernetes Deployment](/platforms/kubernetes) — StatefulSet & PVC layout
