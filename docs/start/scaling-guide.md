---
title: Scaling Guide
description: Size single-writer Gateway instances, distribute execution to Node Hosts, and segregate multi-team workloads
---

# Scaling Guide

CoreBlow separates the lightweight **Gateway control plane** (routing, sessions, cron, WebSocket JSON-RPC, Cory SQLite WAL index) from heavy tool execution workers (**Docker sandboxes**, **Node Hosts**, and **ACP subagents**).

## 1. Keep One Primary Writer Per State Directory

Because Cory 4-layer memory, pairing stores, and cron job state live under `~/.coreblow` using local file locks and SQLite WAL, **scale vertically on the Gateway control plane** (`replicas: 1`) rather than pointing multiple writer processes at the same filesystem directory.

## 2. Offload Heavy Execution to Node Hosts

Keep your core Gateway small and responsive (`1–2 vCPU`, `2–4 GB RAM`) while pairing dedicated compute workers via `coreblow nodes` (`device pairing`):

- Offload browser automation (`sandbox-browser`), local GPU inference, or OS-specific build runners onto remote Node Hosts.
- Isolate untrusted tool calls cleanly inside ephemeral Docker containers or `corebox` OS sandboxes so tool CPU spikes never starve channel WebSockets.

## 3. Multi-Tenant & Multi-Team Separation

Run isolated per-team Gateway instances on separate state directories (`COREBLOW_STATE_DIR`) or separate Kubernetes namespaces/PVCs, rather than sharing secrets or Cory memory graphs across organizational trust boundaries.

## Related Pages

- [Kubernetes Deployment](/platforms/kubernetes) — Single-writer StatefulSet configuration
- [Production Deployment Guide](/start/deploy-to-prod) — Security & resource hardening
- [Performance Tuning](/start/performance-tuning) — Optimizing context and latency
