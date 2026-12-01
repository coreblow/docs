---
title: Secrets & Browser-Only Credential Vault
description: Encrypted Credential Vault (vault.enc, mode 0600), exact-origin DOM verification, 2FA/TOTP support, SecretRedactor masking, and SecretRefs in CoreBlow.
---

# Secrets & Browser-Only Credential Vault

CoreBlow keeps credentials cleanly isolated from model prompts, shell environments, and HTTP logs through the **Browser-Only Encrypted Credential Vault** (`src/security/credential-vault.ts`) and deterministic **`SecretRedactor`** (`src/security/secret-redactor.ts`).

## Browser-Only Credential Vault (`vault.enc`, Mode `0600`)

Browser autofill and payment credentials live encrypted at rest inside `<COREBLOW_STATE_DIR>/security/vault.enc` alongside `vault.key` (mode `0600`):

- **Zero LLM / Shell / HTTP Exposure**: `vault://` placeholders and encrypted payloads are resolved strictly inside the local browser autofill runtime — never injected into model prompts, child shell processes, or Gateway HTTP logs.
- **Dual Exact-Origin DOM Check (`normalizeVaultOrigin`)**: Credentials bind explicitly to exact `https://host[:port]` (or `http://`) origins; wildcard `*` patterns are rejected.
- **2FA / TOTP Generation**: Supports base32 secrets and `otpauth://totp/...` URIs directly inside vaulted entries without exposing TOTP seeds to the agent.

## Automatic Output Secret Redaction (`SecretRedactor`)

`SecretRedactor` masks PEM private key blocks, Anthropic (`sk-ant-*`), OpenAI (`sk-*`), Google (`AIza*`), Groq (`gsk_*`), GitHub (`ghp_*`, `github_pat_*`), AWS (`AKIA*`), Slack (`xox*`), Telegram bot tokens, Bearer headers, and dynamically registered vault secrets (`registerDynamicRedactionSecrets`) before logs, transcripts, or tool results persist — enforcing clean zero-leak output (`FINAL_SECRET_HITS=0` in release checks).

## Reloading Runtime Secrets

Use `${ENV_VAR}` references in `coreblow.json` and call `coreblow secrets reload` or WebSocket `secrets.reload` (`operator.admin`) to rotate keys without restarting the Gateway.

## Related Documentation

- [Encryption & Key Hygiene](/security/encryption)
- [API Keys & SecretRefs](/security/api-keys)
- [Environment Variables](/reference/env-vars)
