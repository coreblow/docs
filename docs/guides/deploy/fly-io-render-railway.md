---
title: Deploying on Fly.io, Render, and Railway
description: Managed container hosting blueprints for CoreBlow Gateway across Fly.io, Render, and Railway with persistent volumes and /healthz checks.
read_when:
  - Deploying CoreBlow to PaaS container hosts (Fly.io, Render, Railway)
  - Configuring single-replica persistent volumes and secrets on PaaS hosts
---

# Deploying on Fly.io, Render, and Railway

Run `ghcr.io/coreblow/coreblow:latest` on managed container platforms with a single persistent volume mounted at `/home/node/.coreblow` (`replicas = 1`).

## Fly.io

Use the reference repository manifests under `deploy/examples/`:

- `deploy/examples/fly.toml` — standard TLS-terminated HTTPS/WSS service.
- `deploy/examples/fly.private.toml` — private WireGuard/internal tailnet deployment.

```bash
fly secrets set COREBLOW_GATEWAY_TOKEN="<strong-random-token>"
fly deploy --config deploy/examples/fly.toml
coreblow doctor --net
```

## Railway

1. Create a service from **Docker Image** `ghcr.io/coreblow/coreblow:latest` (or build from the repo `Dockerfile`).
2. Attach a **Railway Volume** mounted at `/home/node/.coreblow` and keep **replicas at `1`**.
3. Configure start command `node coreblow.mjs gateway --bind lan --port 3000`, healthcheck path `/healthz`, and port `3000`.
4. Set environment variables: `HOME=/home/node`, `COREBLOW_GATEWAY_TOKEN`, and upstream provider keys (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, etc.).
5. Generate a public Railway HTTPS domain if using Telegram/Slack/Teams/Google Chat webhook callbacks.

## Render

1. Deploy from the blueprint manifest `deploy/examples/render.yaml` in the CoreBlow repository.
2. Attach a persistent Render Disk for `/home/node/.coreblow`.
3. Set `COREBLOW_GATEWAY_TOKEN` and model provider API keys in Render Environment settings.
4. Verify `/health` (or `/healthz`) returns HTTP `200` and confirm `coreblow doctor` passes inside the shell/logs.

## Related Documentation

- [Docker Installation](/getting-started/install/docker)
- [Production Deployment Checklist](/guides/deploy/production-checklist)
- [Kubernetes Deployment](/guides/deploy/kubernetes)
