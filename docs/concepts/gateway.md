---
title: Gateway Architecture Concept
description: How the CoreBlow Gateway unifies CLI, Web Control UI, companion nodes, channels, CoreFlow orchestration, and local state into one daemon.
---

# Gateway Architecture Concept

The CoreBlow Gateway is the single persistent control plane behind every CoreBlow experience — unifying terminal CLI clients, the Web Control UI, macOS/iOS/Android companion apps, messaging channel adapters, and CoreFlow background workers on one loopback-first daemon (`ws://127.0.0.1:18789`).

## Single-Process Control Plane

Running one cohesive Gateway process solves state fragmentation across agents, tools, and channels:

- **Shared WebSocket & HTTP server**: Handles Control UI delivery, OpenAI-compatible HTTP endpoints, webhooks, A2A federation, and typed JSON-RPC over a single port (`18789` default, `19001` under `--dev`).
- **Session lane serialization**: Concurrent user threads, cron triggers, and CoreFlow subagents execute simultaneously across distinct sessions while turns inside any single session execute strictly in order.
- **Sovereign local persistence**: Transcripts, scheduled cron jobs, Cory Markdown + SQLite FTS5 memory, and `GoalContractStore` / Kanban state live directly on disk under `~/.coreblow/`.

## Security & Trust Model

1. **Loopback by default**: Binding defaults to `loopback` so local workspaces never expose ports to untrusted LANs accidentally.
2. **Scoped RPC authorization**: Every WebSocket method belongs explicitly to an `operator.read`, `operator.write`, `operator.admin`, `operator.approvals`, or `operator.pairing` capability group — unclassified methods deny by default.
3. **Origin & proxy hardening**: Non-loopback deployments require explicit auth, strict `allowedOrigins`, and verified `trustedProxies` before honoring forwarded client IP headers.

## Related Documentation

- [Gateway Overview](/gateway/overview)
- [Gateway Deployment](/gateway/deployment)
- [Data Flow](/design/data-flow)
