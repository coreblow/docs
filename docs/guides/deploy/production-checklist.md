---
title: Production Deployment Checklist
description: Hardening, TLS reverse proxy termination, single-writer SQLite persistence, health probes, and security audits for production CoreBlow Gateways.
read_when:
  - Deploying CoreBlow to a remote VPS, VM, or production container host
  - Terminating HTTPS/WSS in front of loopback Gateway port 19496
  - Verifying zero-leak secrets and OWASP ASI01-ASI10 safeguards before go-live
---

# Production Deployment Checklist

Running CoreBlow continuously in production requires four core guarantees: encrypted ingress transport, single-writer persistence under `~/.coreblow`, fail-closed sandbox/auth rules, and automated health checks.

## 1. Bind Loopback & Terminate TLS at the Edge

Keep the CoreBlow Gateway bound exclusively to loopback (`127.0.0.1:19496`) when co-located with Nginx or Caddy, or bind inside a private container network (`--bind lan --port 3000`) behind an edge TLS proxy:

```bash
coreblow config set gateway.bind loopback
coreblow gateway --bind loopback --port 19496
```

- Set a strong high-entropy `COREBLOW_GATEWAY_TOKEN` (`coreblow gateway token`).
- Never expose plaintext `19496` or `3000` directly on `0.0.0.0` security groups or firewalls.
- Configure `gateway.trustedProxies` strictly to known reverse proxy CIDRs (`["127.0.0.1"]`) and allowlist browser hosts explicitly in `gateway.controlUi.allowedOrigins`.

## 2. Single-Writer State Persistence (`~/.coreblow`)

CoreBlow stores SQLite WAL databases (Cory memory, `rbac.db`), encrypted browser vault files (`vault.enc`), pairing allowlists (`~/.coreblow/credentials/`), and session histories under `COREBLOW_STATE_DIR` (`~/.coreblow`).

- Always run **one active Gateway process/replica** per state volume (`replicas: 1`, Kubernetes `strategy: Recreate`).
- Verify backups before any upgrade or host move using `coreblow backup create --verify`.
- Enforce owner-only file modes (`0600` on config/credentials/vault files, `0700` on `~/.coreblow/credentials`).

## 3. Sandbox, Secrets & RBAC Verification

- Reference upstream LLM keys solely via `${ENV_VAR}` `SecretRef` placeholders inside `coreblow.json`.
- Set tool and channel isolation explicitly (`dmScope: "per-channel-peer"` for multi-user DM channels, `tools.profile` scoped to least privilege, `vm_isolate`/`docker`/`bwrap` sandboxing for untrusted repos).
- Confirm webhook routes (`/hooks/*`) authenticate exclusively with headers (`Authorization: Bearer` or `X-CoreBlow-Token`).

## 4. Pre-Launch Gate Commands

Run these non-interactive checks before opening traffic:

```bash
coreblow config validate --json
coreblow security audit --deep --json
coreblow channels status --probe
curl -fsS http://127.0.0.1:19496/healthz
```

Resolve any reported permission or bind warnings cleanly with `coreblow security audit --fix`.

## Related Documentation

- [Security Overview & Threat Model](/guides/security)
- [Gateway Configuration & Bind Modes](/user-guide/gateway/configuration)
- [Monitoring & Health Probes](/guides/observability/monitoring-and-health)
- [Cloud Platform Deployments](/guides/deploy/aws)
