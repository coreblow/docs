---
title: "Signal"
description: "Connect CoreBlow to Signal Messenger via signal-cli daemon or HTTP JSON-RPC endpoint"
read_when:
  - Connecting or configuring CoreBlow with Signal
  - Troubleshooting signal setup or pairing issues
---

# Signal

The `signal` channel plugin connects CoreBlow to Signal Messenger through `signal-cli`, supporting both **auto-started local daemon mode** (`cliPath`) and **external HTTP JSON-RPC container mode** (`httpUrl` / `httpHost` / `httpPort`).

## Prerequisites

1. Register or link a dedicated Signal phone number (recommended rather than reusing your personal primary device) via `signal-cli`.
2. Ensure `signal-cli` is installed locally (default binary name `"signal-cli"` or explicit `cliPath`), or run a `signal-cli` HTTP daemon container reachable at `httpUrl`.

## Quick Setup

### CLI Registration

```bash
coreblow channels add \
  --channel signal \
  --signal-number "+15550199" \
  --cli-path "/usr/local/bin/signal-cli"
```

Or point to a running `signal-cli` REST/JSON-RPC server:

```bash
coreblow channels add \
  --channel signal \
  --signal-number "+15550199" \
  --http-url "http://127.0.0.1:8080"
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    signal: {
      enabled: true,
      signalNumber: "+15550199",
      cliPath: "signal-cli",
      dmPolicy: "pairing",
      groupPolicy: "allowlist",
    },
  },
}
```

When `httpUrl` is configured or running in container API mode, `autoStart` defaults to `false`; otherwise the channel monitor spawns and manages `signal-cli` automatically (`extensions/signal/src/monitor.ts`).

## Pairing & Security

Unknown Signal numbers attempting to DM the bot are held under `dmPolicy: "pairing"`:

```bash
coreblow pairing list --channel signal
coreblow pairing approve signal ABCD2345
```

## Failure & Recovery

| Symptom | Root Cause | Recovery Action |
| --- | --- | --- |
| `signal-cli` daemon fails startup | Java/daemon path missing or unregistered number | Verify `signal-cli` health with `coreblow channels status --probe` |

## Related Pages

- [Channel Security](/integrations/channels/security-and-pairing) — Pairing codes & E.164 sender allowlists
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges) — Binding Signal groups and peers to agents
