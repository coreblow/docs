---
title: Tokens & Cryptographic Signatures
description: Gateway Bearer tokens, Ed25519 device identity signatures, webhook header tokens, and timing-safe comparisons in CoreBlow.
---

# Tokens & Cryptographic Signatures

CoreBlow validates authentication tokens using constant-time comparisons (`src/security/secret-equal.ts`) paired with Ed25519 asymmetric device signatures across WebSocket clients and Node Hosts.

## Token Types Across CoreBlow

| Token / Identity | Storage & Scope | Security Safeguard |
| :--- | :--- | :--- |
| Gateway Token (`COREBLOW_GATEWAY_TOKEN`) | `gateway.auth.token` / bearer HTTP | Constant-time equality; stripped immediately from browser URL via `history.replaceState` |
| Hooks Token (`COREBLOW_HOOKS_TOKEN`) | `hooks.token` for `/hooks/*` | Header-only (`Authorization: Bearer` or `X-CoreBlow-Token`); `?token=` query params rejected `400` |
| Ed25519 Device Key (`coreblow.control.device.ed25519.v1`) | Browser WebCrypto / `~/.coreblow/` | Signs v3 WebSocket `connect.challenge` nonces bound to requested `operator.*` scopes |
| Vault 2FA / TOTP Seeds | `<COREBLOW_STATE_DIR>/security/vault.enc` (`0600`) | Browser-only execution; never exposed to model prompts or shell tools |

## Rotating Tokens Cleanly

Generate fresh high-entropy tokens with `coreblow gateway token` or set a new `${COREBLOW_GATEWAY_TOKEN}`, reload active secrets via `coreblow secrets reload`, and restart long-lived daemon sessions cleanly with `coreblow daemon restart`.

## Related Documentation

- [Authentication Architecture](/security/authentication)
- [Secrets & Browser-Only Credential Vault](/security/secrets)
- [Auth Format Reference](/reference/auth-format)
