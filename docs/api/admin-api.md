---
title: Admin API
description: Operator administration RPC methods, CoreHub governance endpoints, Emergency Stop controls, and configuration management in CoreBlow.
---

# Admin API

The CoreBlow Admin API provides privileged control over Gateway configuration, secret reloading, execution approvals, emergency stops, paired devices, and CoreHub extension lifecycle.

## Required Scope

Administrative WebSocket RPC methods require `operator.admin` scope in the signed `connect` payload. Unclassified methods or callers lacking `operator.admin` receive `403` / permission errors by default.

## Core Administrative RPC Methods

| RPC Method | Description |
| :--- | :--- |
| `config.get` / `config.schema` | Read active configuration or JSON schema |
| `config.set` / `config.apply` / `config.patch` | Validate, mutate, and apply Gateway config |
| `secrets.reload` / `secrets.resolve` | Reload secret references without restarting |
| `exec.approvals.get` / `exec.approvals.set` | Inspect and manage host execution allowlists |
| `exec.approvals.node.get` / `exec.approvals.node.set` | Manage per-node execution approval policy |
| `sessions.patch` / `sessions.reset` / `sessions.delete` / `sessions.compact` | Mutate, compact, or remove session state |
| `agents.create` / `agents.update` / `agents.delete` / `agents.files.set` | Provision or modify agent definitions and files |
| `cron.add` / `cron.update` / `cron.remove` / `cron.run` | Create, trigger, and delete scheduled jobs |
| `update.run` | Trigger Gateway update workflow |
| `gateway.restart.request` | Request controlled Gateway daemon restart |

## CoreHub Control HTTP Endpoints

On the local HTTP control plane (`/api/corehub/*`), operator-authenticated endpoints manage microkernel governance:

- `GET /api/corehub/status`: Inspect active runtime, tier policy, and subsystem health.
- `POST /api/corehub/system/estop`: Toggle Emergency Stop across active tool and agent execution.
- `POST /api/corehub/checkpoints/rollback`: Roll back workspace state to a verified checkpoint.
- `POST /api/corehub/install`, `POST /api/corehub/activate`, `POST /api/corehub/consent`, `POST /api/corehub/rollback`: Manage CoreHub storefront packages and user consent gates.
- `GET /api/corehub/release/readiness`: Inspect sovereign release readiness checks.

## Related Documentation

- [Gateway Authentication](/guides/security/authentication-and-rbac)
- [WebSocket API](/api/websocket-api)
- [CoreBlow API Reference](/api-reference)
