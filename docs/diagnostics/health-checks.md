---
title: Health Checks
description: Verify Gateway readiness, HTTP /healthz endpoints, coreblow health CLI, and channel probes
---

# Health Checks

CoreBlow provides multiple layers of health checking suitable for local operators, container orchestrators (Docker Compose, Kubernetes), and load balancers.

## 1. HTTP Liveness & Readiness (`GET /healthz`)

The Gateway exposes `GET /healthz` returning HTTP `200` when the control plane is responsive. `docker-compose.yml` configures this check out of the box every `30s`:

```bash
curl -sf http://127.0.0.1:18789/healthz
```

## 2. CLI Health & Status Commands

```bash
# Quick Gateway + channel reachability check
coreblow health --json

# Deep probe testing live bot credentials against upstream APIs
coreblow channels status --probe

# Comprehensive config, UI freshness, and network check
coreblow doctor
coreblow doctor --net
```

## 3. Desktop & Menu Bar Monitoring

- **CoreBlow Studio Desktop (`apps/desktop/`):** Shows live Gateway Online/Offline status directly inside the macOS Menu Bar / System Tray.
- **CoreBar (`coreblow/corebar`):** Lightweight native SwiftUI macOS menu bar monitor polling Gateway connectivity and latency.

## Related Pages

- [CLI: health](/cli/health) — Full `coreblow health` command options
- [Docker Platform Guide](/platforms/docker) — Healthcheck configuration
- [Kubernetes Deployment](/platforms/kubernetes) — Liveness and readiness probes
