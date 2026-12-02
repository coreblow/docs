---
title: Authentication, Operator Scopes, and RBAC
description: Gateway authentication modes (token, password, trusted-proxy, none), Ed25519 connect.challenge signing, METHOD_SCOPE_GROUPS, and fail-closed SQLite WAL rbac.db.
read_when:
  - Configuring Gateway authentication tokens, Ed25519 clients, or trusted-proxy SSO
  - Understanding operator.read, operator.write, operator.admin, and operator.approvals scopes
  - Configuring persistent SQLite RBAC role bindings (owner, admin, operator, viewer)
---

# Authentication, Operator Scopes, and RBAC

Every connection to CoreBlow passes through multi-layer identity verification followed by fail-closed scope and role-based access control (`rbac.db`).

## Gateway Authentication Modes (`gateway.auth.mode`)

| Mode | Authentication Mechanism | Bind Rules |
| --- | --- | --- |
| `token` (default) | Bearer token (`COREBLOW_GATEWAY_TOKEN`) validated in constant time (`secret-equal.ts`) | Safe for loopback, Tailscale, and proxy ingress |
| `password` | Constant-time password hash check | Interactive/operator console logins |
| `trusted-proxy` | Identity headers forwarded exclusively by CIDRs in `gateway.trustedProxies` | Denies non-proxy requests by default |
| `none` | Unauthenticated local calls | Permitted strictly on loopback (`127.0.0.1`); blocked on LAN/WAN |

### Device & Token Surfaces

- **Ed25519 Device Signing (`coreblow.control.device.ed25519.v1`)**: Browsers, CLI callers, and Node Hosts sign v3 WebSocket `connect.challenge` nonces bound to requested `operator.*` scopes. Control UI clears `?token=` / `#token=` from URLs immediately via `history.replaceState`.
- **Header-Only Webhooks (`/hooks/*`)**: Accept `Authorization: Bearer <token>` or `X-CoreBlow-Token` exclusively; `?token=` query params return `400 Bad Request`.
- **Token Rotation**: Generate fresh tokens with `coreblow gateway token`, reload secrets (`coreblow secrets reload`), and restart persistent daemons cleanly (`coreblow daemon restart`).

## WebSocket Operator Scopes (`METHOD_SCOPE_GROUPS`)

Every WebSocket RPC enforces least-privilege operator scopes and defaults unknown methods to fail-closed `403 Forbidden`:

- `operator.read`: Telemetry & queries (`health`, `status`, `models.list`, `commands.list`, `logs.tail`, `usage.status`, `goals.list`, `kanban.list`).
- `operator.write`: Interactive turns & state mutations (`agent`, `send`, `chat.send`, `chat.abort`, `goals.set`, `kanban.create`, `sessions.send`).
- `operator.admin`: Privileged mutations (`config.set`, `config.apply`, `secrets.reload`, `exec.approvals.set`, `cron.add`, `agents.create`).
- `operator.approvals` / `operator.pairing`: Resolving execution prompts and pairing external devices/nodes.

## Persistent SQLite RBAC (`PersistentRbacStore`)

`src/security/rbac-store.ts` persists role bindings in `<COREBLOW_STATE_DIR>/security/rbac.db` (`COREBLOW_RBAC_STORE_PATH`) created with strict `0600` (`0o600`) file permissions:

| Role | Inherits | Primary Scopes | Representative Methods |
| --- | --- | --- | --- |
| `owner` | `admin` | `operator.admin`, `*` | `*` |
| `admin` | `operator` | `operator.read`, `operator.write`, `operator.approvals`, `operator.pairing` | `*` |
| `operator` | `viewer` | `operator.read`, `operator.write` | `agent.*`, `agents.*`, `chat.*`, `sessions.*`, `models.*`, `status`, `health` |
| `viewer` | `—` | `operator.read` | `status`, `health`, `logs.*`, `agents.list`, `sessions.list`, `models.list`, `channels.status`, `config.get` |

`RbacEnforcementMode` supports `"off"`, `"advisory"`, and `"enforced"`. When `"enforced"`, database corruption or missing schema state fails closed rather than degrading to allow-all. Role grants accept optional TTLs (`parseDurationToMs`, such as `30m`, `24h`, `7d`) with redacted audit logging (`formatRedactedRbacAudit`).

## Related Documentation

- [Security Architecture](/guides/security)
- [Trusted Proxy Authentication](/user-guide/gateway/trusted-proxy-auth)
- [Secrets Vault, Keys & Encryption](/guides/security/secrets-and-encryption)
