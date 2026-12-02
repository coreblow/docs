---
title: "Channel Security, Allowlists & Pairing Guard"
description: "Harden inbound DM and group policies across channels using Pairing Guard 8-character codes, allowFrom stores, and Trust Zone containment."
read_when:
  - Configuring dmPolicy pairing vs allowlist rules
  - Approving unknown DM senders safely with coreblow pairing approve
---

# Channel Security, Allowlists & Pairing Guard

Harden inbound DM and group policies across channels using Pairing Guard 8-character codes, allowFrom stores, and Trust Zone containment.

## Channel Security & DM Pairing Guard

Messaging platforms expose your Gateway to strangers unless inbound senders are authenticated. CoreBlow enforces defense-in-depth across every channel via **DM Pairing Guard**, **persistent `allowFrom` stores**, **`ChannelSecurityGuard` checks**, and **control-command authorizer gating**.

### 1. DM Pairing Guard (`dmPolicy: "pairing"`)

By default, direct messages from unknown senders do **not** run agent turns or invoke tools. Instead, `src/pairing/pairing-store.ts` issues a short-lived cryptographic pairing code and holds the sender in a pending queue until an operator approves them:

| Constant | Value | Meaning |
| --- | --- | --- |
| `PAIRING_CODE_LENGTH` | `8` | 8-character uppercase alphanumeric code |
| `PAIRING_CODE_ALPHABET` | `ABCDEFGHJKLMNPQRSTUVWXYZ23456789` | Ambiguous characters (`I`, `O`, `0`, `1`) excluded |
| `PAIRING_PENDING_TTL_MS` | `3600000` (1 hour) | Pending requests automatically expire after 60 minutes |
| `PAIRING_PENDING_MAX` | `3` | Maximum concurrent pending codes tracked per channel/account |

Operators inspect and approve codes with the `coreblow pairing` CLI (`src/cli/pairing-cli.ts`):

```bash
coreblow pairing list --channel telegram
coreblow pairing approve telegram ABCD2345
coreblow pairing approve --channel discord --account ops ABCD2345 --notify
```

Once approved, the sender ID is persisted in the channel-scoped `allowFrom` store file (protected by file locks and `sanitizeChannelKey`), and future messages dispatch normally.

### 2. Other `dmPolicy` Modes

- `"pairing"` (recommended default) — Unknown DM senders receive a pairing challenge code; approved senders are added to `allowFrom`.
- `"allowlist"` — Only explicitly listed sender IDs in `allowFrom` may message the bot; no pairing challenges are generated.
- `"open"` — Accepts DMs from any sender (requires explicit opt-in; recommended only for public demo bots inside locked-down sandboxes).
- `"disabled"` — Ignores all direct messages.

### 3. Channel Security Guard (`src/channels/security.ts`)

`ChannelSecurityGuard.checkMessage(senderId, text, channel)` applies synchronous validation before message handling:

1. **Sender Blocklist** — Rejects `senderBlocklist` members immediately.
2. **Sender Allowlist** — If `senderAllowlist` is non-empty, rejects unlisted senders.
3. **Sliding-Window Rate Limit & Message Size** — Caps traffic at `30` messages per `60s` and `32 KiB` per message by default.
4. **Duplicate Spam Window** — Drops repeated identical messages within `5s`.
5. **Prompt Injection Detection (`detectInjections`)** — Screens inbound text through `src/security/input-sanitizer.ts`.

### 4. Group & Control-Command Gating

In shared rooms (`isGroup: true`), CoreBlow prevents unprivileged members from hijacking Gateway state:

- **Mention gating** (`src/channels/mention-gating.ts`) keeps bots quiet unless explicitly `@mentioned`, replied to, or operating in a bot-participating thread (when allowed).
- **Command gating** (`src/channels/command-gating.ts`) blocks slash/text control commands (`/model`, `/stop`, `/new`, `/status`, `/exec`) unless `resolveControlCommandGate` verifies a configured authorizer.

## Related Documentation

- [Channels Overview](/integrations/channels)
- [Pairing CLI Reference](/cli/pairing)
