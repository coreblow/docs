---
title: "Data Privacy & Retention"
description: "Sovereign local-first persistence, per-channel-peer DM isolation, configurable retention policies, and SecretRedactor hygiene in CoreBlow."
read_when:
  - Inspecting local-only state storage, retention policies, and channel isolation
---

# Data Privacy & Retention

CoreBlow is architected for data sovereignty: conversation transcripts, Cory Markdown + SQLite memory, session stores, and encrypted credential vaults stay on operator-controlled hardware rather than third-party sync clouds.

## Local Storage & Channel Isolation

- **On-disk state (`~/.coreblow/`)**: Transcripts (`sessions/*.jsonl`), memory files (`USER.md`, `MEMORY.md`, `CONSTRAINTS.md`, `daily/`), RBAC bindings (`rbac.db`, mode `0600`), and browser credentials (`vault.enc`, mode `0600`) remain local.
- **Per-peer context isolation**: `session.dmScope` defaults to `"per-channel-peer"` so external peer messages never cross-pollinate private sessions or durable Cory memory (Zone `0` writes stage via `PendingMemoryProposal` rather than overwriting `USER.md`).
- **Offline mode**: Running Ollama or vLLM with `coreblow --local` keeps both prompts and vector embeddings 100% air-gapped.

## Retention, Compaction & Redaction (`src/security/data-retention.ts`)

- **Audit & transcript redaction**: `SecretRedactor` masks API keys, private key blocks, and vaulted secrets before persistence (`FINAL_SECRET_HITS=0`).
- **Configurable pruning**: `data-retention.ts` and `sessions.delete` / `sessions.compact` govern transcript retention and cleanup windows safely without compromising `CONSTRAINTS.md` governance tags.

## Related Documentation

- [CoreBlow Security Model](/guides/security/security-model)
- [Secrets & Browser-Only Credential Vault](/guides/security/secrets-and-encryption)
- [Offline Mode](/user-guide/offline-mode)
