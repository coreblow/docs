---
title: Deploying on Railway
description: Deploy CoreBlow Gateway on Railway with persistent volumes, environment variables, and WebSocket ingress
---

# Deploying on Railway

Deploy CoreBlow Gateway directly from `ghcr.io/coreblow/coreblow` or a GitHub fork on **Railway**, backed by a mounted Railway Volume so configuration, pairing records, and Cory memory survive redeployments.

## Service Configuration

1. Create a new service using **Docker Image** `ghcr.io/coreblow/coreblow:latest` (or build from the repository `Dockerfile`).
2. Attach a **Railway Volume** mounted at `/home/node/.coreblow` (`replicas = 1`).
3. Configure start command:
   ```text
   node coreblow.mjs gateway --bind lan --port 3000
   ```
4. Set Healthcheck Path to `/healthz` and Service Port to `3000`.
5. Add Variables:
   - `HOME=/home/node`
   - `COREBLOW_GATEWAY_TOKEN=<random-secret>`
   - Provider API keys (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, etc.)

Generate a Railway public domain when exposing webhook channels (Telegram, Slack, Microsoft Teams, or Google Chat) over HTTPS.

## Related Pages

- [Fly.io Deployment](/platforms/fly-io) — Container hosting on Fly.io
- [Render Deployment](/platforms/render) — Container hosting on Render
