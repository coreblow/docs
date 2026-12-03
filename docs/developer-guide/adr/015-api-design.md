---
title: "ADR-015: WebSocket JSON-RPC & OpenAI HTTP Control Plane"
description: "Architectural Decision Record unifying CLI, Desktop, Control UI, and external clients over WS JSON-RPC v3 and OpenAI HTTP routes"
read_when:
  - Reviewing architectural rationale for ADR-015: WebSocket JSON-RPC & OpenAI HTTP Control Plane
---

# ADR-015: WebSocket JSON-RPC & OpenAI HTTP Control Plane

## Status
Accepted

## Context
CoreBlow serves Web Control UI, Electron Desktop (`apps/desktop/`), Android (`apps/android/`), Go `corechat`, Node Hosts, CI scripts, and OpenAI-compatible SDKs concurrently.

## Decision
Expose a multiplexed **Gateway WebSocket JSON-RPC control plane** on port `19496` (paired with Ed25519 device/session auth and scoped permissions) alongside authenticated HTTP endpoints (`/v1/chat/completions`, `/tools/invoke`, `/healthz`, plugin webhooks) rather than maintaining bespoke private IPC sockets per client.

## Consequences

### Positive
- All official and third-party UI clients (`ui/`, `apps/desktop/`, `corechat`, `corebar`, `apps/android/`) share identical protocol semantics and live session state.
- Standard OpenAI SDKs work out of the box via `/v1`.

### Negative
- Protocol changes must maintain strict UI/client version compatibility (`doctor-ui.ts`).
