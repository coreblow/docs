---
title: Encryption & Key Hygiene
description: Vault encryption (vault.enc / vault.key), Ed25519 device identity signing, POSIX 0600 file permissions, and SHA-256 audit hash chaining in CoreBlow.
---

# Encryption & Key Hygiene

CoreBlow protects stored credentials, transport connections, and audit trails using modern cryptographic primitives and strict filesystem mode enforcement (`src/security/audit.ts`).

## Data-at-Rest Protection & `0600` Mode Enforcement

- **Credential Vault (`vault.enc` & `vault.key`)**: Stores encrypted browser logins, payment cards, and TOTP seeds under `~/.coreblow/security/` locked to owner-only permissions (`0600` / Windows ACLs).
- **Persistent RBAC (`rbac.db`) & Audit Logs**: Created with `0o600` permissions; `coreblow security audit` flags world- or group-readable configuration, credential, or vault files immediately.
- **Hash-Chained Audit Trail (`audit-logger.ts`)**: Appends tamper-evident SHA-256 hash-chained records so unauthorized log modification can be detected deterministically.

## Device & Session Identity Signing

CLI clients, paired Node Hosts, and the Web Control UI generate local Ed25519 keypairs (`coreblow.control.device.ed25519.v1` in Web UI) to sign v3 WebSocket `connect.challenge` nonces cleanly before receiving `hello-ok`.

## Transport Encryption

Pair loopback Gateways with SSH port forwarding, Tailscale encrypted tailnet/Serve certificates, or TLS-terminating reverse proxies (`tls.md`).

## Related Documentation

- [Secrets & Browser-Only Credential Vault](/security/secrets)
- [TLS Configuration](/security/tls)
- [Tokens & Signatures](/security/tokens)
