---
title: "Matrix"
description: "Connect CoreBlow to Matrix homeservers with end-to-end encryption, access tokens, and thread bindings"
read_when:
  - Connecting or configuring CoreBlow with Matrix
  - Troubleshooting matrix setup or pairing issues
---

# Matrix

The `matrix` channel plugin connects CoreBlow to federated Matrix homeservers, supporting access-token or password authentication, device persistence (`MATRIX_DEVICE_ID` / `MATRIX_DEVICE_NAME`), room allowlists, encrypted rooms, and automatic thread bindings.

## Environment Variables (`channelEnvVars`)

`extensions/matrix/coreblow.plugin.json` declares first-class environment variables for default and `ops` accounts:

| Variable | Purpose |
| --- | --- |
| `MATRIX_HOMESERVER` | Homeserver base URL (for example `https://matrix.example.org`) |
| `MATRIX_USER_ID` | Bot Matrix ID (`@coreblow:example.org`) |
| `MATRIX_ACCESS_TOKEN` | Long-lived Matrix access token (or use `MATRIX_PASSWORD` on initial login) |
| `MATRIX_DEVICE_ID` / `MATRIX_DEVICE_NAME` | Device identifier and human-readable device label |
| `MATRIX_OPS_HOMESERVER` / `MATRIX_OPS_ACCESS_TOKEN` | Named `ops` account environment overrides |

## Quick Setup

### CLI Registration

```bash
coreblow channels add \
  --channel matrix \
  --homeserver "https://matrix.example.org" \
  --user-id "@coreblow:example.org" \
  --access-token "$MATRIX_ACCESS_TOKEN" \
  --device-name "CoreBlow Gateway"
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    matrix: {
      enabled: true,
      homeserver: "https://matrix.example.org",
      userId: "@coreblow:example.org",
      accessToken: { source: "env", provider: "default", id: "MATRIX_ACCESS_TOKEN" },
      dmPolicy: "pairing",
      threadBindings: {
        enabled: true,
        spawnSubagentSessions: true,
      },
    },
  },
}
```

## Thread Bindings & Matrix CLI Commands

Alongside Discord, Matrix supports automatic thread creation on subagent/ACP spawn (`supportsAutomaticThreadBindingSpawn("matrix") === true`). The `matrix` plugin also registers command aliases (`onCommands: ["matrix"]`) so plugin-specific management subcommands load lazily when invoked.

## Failure & Recovery

| Symptom | Root Cause | Recovery Action |
| --- | --- | --- |
| Encrypted room messages unreadable | Device cross-signing / recovery key not verified | Verify device session and check adapter logs via `coreblow channels logs` |

## Related Pages

- [Channel Threading](/integrations/channels/threading-and-webhooks) — Thread binding timeouts and spawn policy
- [Channel Security](/integrations/channels/security-and-pairing) — DM pairing and room allowlists
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges) — Binding Matrix rooms (`peer`) and accounts
