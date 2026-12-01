---
title: Kubernetes Deployment
description: Deploy CoreBlow Gateway on Kubernetes using a single-replica StatefulSet, PVC state storage, and /healthz probes
---

# Kubernetes Deployment

Deploy CoreBlow Gateway cleanly on Kubernetes using a **StatefulSet (`replicas: 1`)** or **Deployment (`strategy: Recreate`)** paired with a **ReadWriteOnce PersistentVolumeClaim** mounted at `/home/node/.coreblow`.

> **Single-Writer Rule:** CoreBlow maintains SQLite Cory memory indexes and file-locked session/pairing stores under `~/.coreblow`. Always run a single active pod (`replicas: 1`) per PVC or isolate multiple teams into separate namespaces/PVCs.

## Manifest Highlights

- **Image:** `ghcr.io/coreblow/coreblow:latest` (run as UID `1000`, `fsGroup: 1000`).
- **Command:** `["node", "coreblow.mjs", "gateway", "--bind", "lan", "--port", "3000"]`.
- **Probes:** HTTP `GET /healthz` on port `3000` for both `readinessProbe` and `livenessProbe`.
- **Secrets:** Inject `COREBLOW_GATEWAY_TOKEN` and provider API keys from a Kubernetes `Secret` (`envFrom` or mounted secret files).
- **Ingress:** Terminate TLS at your Ingress Controller (NGINX, Traefik, Envoy Gateway) with WebSocket upgrade support enabled.

## Related Pages

- [Scaling Guide](/start/scaling-guide) — Horizontal isolation vs. vertical Gateway tuning
- [Health Checks](/diagnostics/health-checks) — `/healthz` and `coreblow health` contracts
