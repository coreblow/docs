---
title: Deploying CoreBlow on Kubernetes
description: Kubernetes StatefulSet manifest patterns (replicas 1, ReadWriteOnce PVC, UID 1000 fsGroup, /healthz probes, and WebSocket Ingress) for CoreBlow Gateway.
read_when:
  - Deploying CoreBlow onto Kubernetes (EKS, GKE, AKS, k3s, bare metal)
  - Sizing PVCs, securityContext UID 1000, and single-writer probes
---

# Deploying CoreBlow on Kubernetes

Deploy the CoreBlow Gateway cleanly on Kubernetes using a **StatefulSet (`replicas: 1`)** or a **Deployment (`strategy: Recreate`)** attached to a **`ReadWriteOnce` PersistentVolumeClaim (PVC)** mounted at `/home/node/.coreblow`.

> [!IMPORTANT]
> **Single-Writer Rule:** CoreBlow maintains SQLite WAL Cory memory indexes and file-locked pairing/session stores under `~/.coreblow`. Always run exactly one active pod (`replicas: 1`) per PVC; isolate multi-team setups in separate namespaces/PVCs.

## Manifest Baseline

| Field | Recommended Setting | Why |
| --- | --- | --- |
| **Image** | `ghcr.io/coreblow/coreblow:latest` | Prebuilt `node:22-bookworm` container image |
| **Pod `securityContext`** | `runAsUser: 1000`, `fsGroup: 1000` | Matches non-root `node` UID inside container |
| **Container Command** | `["node", "coreblow.mjs", "gateway", "--bind", "lan", "--port", "3000"]` | Exposes Gateway on container port `3000` for Ingress |
| **Liveness & Readiness** | HTTP `GET /healthz` on port `3000` | Zero-auth Kubernetes probe contract |
| **Secrets Injection** | `envFrom` / Kubernetes `Secret` | Injects `COREBLOW_GATEWAY_TOKEN` & LLM API keys safely |

## Ingress & WebSocket Termination

Configure your Ingress Controller (NGINX, Traefik, Envoy Gateway, Gateway API) to:

- Terminate TLS `1.2`/`1.3` externally.
- Forward `Upgrade: websocket` and `Connection: upgrade` headers without aggressive `60s` idle drops for Control UI/Desktop/Node streams.
- Set `gateway.trustedProxies` to cluster ingress CIDR ranges and allowlist the Ingress hostname under `gateway.controlUi.allowedOrigins`.

## Related Documentation

- [Production Deployment Checklist](/guides/deploy/production-checklist)
- [Deploying with Docker](/getting-started/install/docker)
- [Network Hardening & Trusted Proxies](/guides/security/network-hardening)
