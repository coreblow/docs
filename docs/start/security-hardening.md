---
title: Security Hardening Checklist
description: Step-by-step production hardening checklist for Gateway auth, RBAC enforcement, sandbox isolation, channel DM scoping, and audit verification.
---

# Security Hardening Checklist

Follow this checklist before exposing a CoreBlow Gateway to a team LAN, reverse proxy, tailnet, or automated webhook pipeline.

## 1. Lock Down Gateway Network & Authentication

- Keep `gateway.bind: "loopback"` when using SSH tunnels, or set strong `COREBLOW_GATEWAY_TOKEN` auth on `"lan"` / `"tailnet"` binds.
- Configure explicit `gateway.trustedProxies` and `gateway.controlUi.allowedOrigins` whenever terminating TLS behind Nginx, Caddy, or Cloudflare.

## 2. Enable Persistent RBAC & Channel Isolation

- Keep `session.dmScope: "per-channel-peer"` enabled so direct messages never share memory across peers.
- Use `rbac.db` (`enforced` mode) with least-privilege `viewer` or `operator` role bindings for non-admin automation clients.

## 3. Sandbox Untrusted Code & Verify Skills

- Enable OS sandboxing (`sandbox-exec` / `bwrap`) or `docker` (`--network=none`, `--read-only`, `--tmpfs /tmp`) for untrusted code execution (`execute_code`).
- Keep browser logins and TOTP seeds exclusively inside the Encrypted Credential Vault (`vault.enc`, `0600`), never in prompt text or `.env` files accessible to shells.

## 4. Run Deep Audits Continuously

```bash
# Run full security & permission audit with automated safe fixes
coreblow security audit --deep
coreblow security audit --fix
```

## Related Documentation

- [Security Overview](/security/index)
- [CoreBlow Security Model](/security-model)
- [Audit Logging & Integrity Verification](/security/audit-logging)
