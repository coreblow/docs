---
title: Gateway Control Plane
description: Architecture, security defaults, HTTP/WebSocket interfaces, and operational lifecycle of the CoreBlow Gateway.
---

# Gateway Control Plane

The **CoreBlow Gateway** is the central control plane connecting terminal clients, the Web Control UI, CoreBlow Studio Desktop, paired nodes, and 24/7 messaging channels over a single authenticated WebSocket and HTTP server (`127.0.0.1:18789` by default).

## Key Responsibilities

- **Loopback-First Security:** Binds to `127.0.0.1:18789` by default (`19001` in `--dev` mode), enforcing shared-token or passphrase authentication, strict CORS/Origin validation, and `trustedProxies` deny-by-default IP resolution.
- **WebSocket Control Plane:** Serves `hello-ok` protocol v3 handshakes, Ed25519 device identity verification, operator RBAC scopes (`operator.read`, `operator.write`, `operator.approvals`, `operator.pairing`, `operator.admin`), and real-time streaming events (`chat`, `agent`, `exec.approval.requested`, `presence`, `health`).
- **HTTP & Agent APIs:** Exposes `/health`, `/ready`, OpenAI-compatible `/v1/chat/completions`, `/v1/responses`, `/v1/models`, `/v1/embeddings`, `/tools/invoke`, A2A (`/.well-known/agent.json`, `/a2a`), inbound `/hooks/*`, and `/api/corehub/*` + `/api/cory/*` microkernel routes.
- **Web Control UI Hosting:** Serves the Lit Web Components Control UI bundle (`dist/control-ui/`) with strict `Content-Security-Policy`, `X-Frame-Options: DENY`, and `?token=` bootstrap stripping.

## Quick Start

```bash
# Start the Gateway in the foreground
coreblow gateway run

# Start an isolated development Gateway on port 19001
coreblow --dev gateway run

# Verify live health and service status
coreblow gateway status
coreblow health --json
```

## Configuration Example

```json
{
  "gateway": {
    "mode": "local",
    "port": 18789,
    "bind": "loopback",
    "auth": {
      "mode": "token"
    },
    "trustedProxies": []
  }
}
```

## Related

- [Gateway Overview](/gateway/overview)
- [Gateway API](/gateway/api)
- [Gateway API Reference](/api-reference)
- [Web Control UI](/web/web-ui)
