---
title: API Keys & SecretRefs
description: Credential pooling, SecretRefs (${VAR}), environment isolation, and SecretRedactor leak prevention for upstream API keys in CoreBlow.
---

# API Keys & SecretRefs

CoreBlow separates upstream provider API keys cleanly from workspace files, version-controlled configs, agent prompts, and sandbox subprocesses.

## SecretRefs (`${ENV_VAR}`) in Configuration

Reference provider credentials indirectly inside `~/.coreblow/coreblow.json` using `${ENV_VAR}` placeholders rather than hardcoding secrets on disk:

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

Inspect active credential health safely without printing plaintext secrets (`maskApiKey`) via `GET /api/corehub/providers/pools` or `coreblow models status`.

## Credential Pool Rotation & Cooldowns

When multiple keys exist in a provider pool (`src/providers/credential-pool.ts`), rate-limited (`429`) profiles enter automatic cooldown while requests rotate seamlessly to healthy keys — preventing single-key saturation without exposing secret strings to agent context.

## Leak & Subprocess Prevention

- `SecretRedactor` strips known provider key prefixes (`sk-ant-*`, `sk-*`, `AIza*`, `gsk_*`, `ghp_*`, `AKIA*`) from tool output and logs (`FINAL_SECRET_HITS=0`).
- OS Sandboxes (`os-sandbox.ts`) and Node Host sanitizers (`invoke.ts`) block untrusted subprocesses from reading `.coreblow/.env` or harvesting environment secrets (`skill-scanner.ts` `env-harvesting` rule).

## Related Documentation

- [Secrets & Browser-Only Credential Vault](/security/secrets)
- [Config Format Specification](/reference/config-format)
- [Provider API](/api/provider-api)
