---
title: Deployment Issues FAQ
description: Resolve systemd service crashes, EACCES permissions, multi-replica SQLite lock contention, and webhook ingress failures
---

# Deployment Issues FAQ

## Problem
CoreBlow fails to stay online in production on a VPS, PaaS, or Kubernetes cluster, or stops handling scheduled tasks after terminal logout.

## Solution
1. **Gateway stops when SSH closes (Linux):** Enable systemd user lingering:
   ```bash
   sudo loginctl enable-linger "$USER"
   ```
2. **SQLite lock errors (`SQLITE_BUSY`):** Ensure only **one** active Gateway replica (`replicas: 1`) writes to `~/.coreblow`. Never share one state directory across multiple live containers.
3. **Public webhooks return `401`/`404`:** Check that `hooks.token` or `plugins.entries.webhooks.routes.<id>.secret` matches the sender and TLS terminates cleanly at HTTPS ingress.

## Prevention
Follow [Production Deployment Guide](/start/deploy-to-prod) and run `coreblow security audit` before opening traffic.

## Related Pages
- [Production Deployment Guide](/start/deploy-to-prod) — Production checklist
- [Kubernetes Deployment](/platforms/kubernetes) — Single-replica StatefulSet guidance
