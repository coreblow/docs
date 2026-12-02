---
title: Secrets Vault, SecretRefs, and Key Hygiene
description: Keep API keys and browser logins out of LLM prompts and logs with ${ENV_VAR} SecretRefs, vault.enc (mode 0600), SecretRedactor masking, and 0600 file audits.
read_when:
  - Storing provider API keys safely with SecretRefs and credential pools
  - Using the Browser-Only Encrypted Credential Vault (vault.enc / 2FA TOTP)
  - Auditing POSIX 0600 file permissions and SecretRedactor scrubbing
---

# Secrets Vault, SecretRefs, and Key Hygiene

CoreBlow keeps sensitive credentials strictly separated from workspace repositories, model prompts, subprocess environments, and Gateway logs.

## `${ENV_VAR}` SecretRefs & Credential Pools

Reference provider keys declaratively inside `~/.coreblow/coreblow.json` using `${ENV_VAR}` placeholders rather than inline plaintext secrets:

```json5
{
  models: {
    providers: {
      anthropic: { apiKey: "${ANTHROPIC_API_KEY}" },
      openai: { apiKey: "${OPENAI_API_KEY}" }
    }
  }
}
```

- Multiple keys per provider (`src/providers/credential-pool.ts`) rotate automatically on HTTP `429` cooldown windows without exposing raw keys.
- Control UI endpoints (`/api/corehub/providers/pools`) mask active tokens using `maskApiKey`.
- Rotate keys dynamically without restarting open sessions via `coreblow secrets reload` or `secrets.reload` (`operator.admin`).

## Browser-Only Encrypted Credential Vault (`vault.enc`)

Browser automation credentials, payment profiles, and 2FA seeds reside inside `<COREBLOW_STATE_DIR>/security/vault.enc` alongside `vault.key` (`src/security/credential-vault.ts`, file mode `0600`):

- **Zero Model / Shell / Log Exposure**: `vault://` placeholders and encrypted payloads resolve strictly inside the isolated browser autofill runtime — never passed to LLM prompts, shell environments, or HTTP debug logs.
- **Exact-Origin Verification (`normalizeVaultOrigin`)**: Credentials match exact `https://host[:port]` (or `http://`) origins; wildcard `*` patterns are rejected.
- **Built-In TOTP / 2FA**: Accepts base32 secrets and `otpauth://totp/...` URIs cleanly without revealing TOTP seeds to the agent.

## Automatic Secret Scrubbing & Encryption Hygiene

- **`SecretRedactor` (`src/security/secret-redactor.ts`)**: Masks PEM private keys, Anthropic (`sk-ant-*`), OpenAI (`sk-*`), Google (`AIza*`), Groq (`gsk_*`), GitHub (`ghp_*`, `github_pat_*`), AWS (`AKIA*`), Slack (`xox*`), Telegram tokens, Bearer headers, and dynamic vault values (`registerDynamicRedactionSecrets`) before transcripts or logs hit disk (`FINAL_SECRET_HITS=0`).
- **Filesystem Mode Enforcement (`0600`)**: `vault.enc`, `vault.key`, `rbac.db`, and security audit journals enforce `0o600` owner-only permissions; OS sandboxes block untrusted scripts from reading `.coreblow/.env` or harvesting environment variables (`skill-scanner.ts` `env-harvesting` check).

## Related Documentation

- [Security Architecture](/guides/security)
- [Execution Sandboxing](/guides/security/sandboxing)
- [Auditing & OWASP Compliance](/guides/security/auditing-and-compliance)
