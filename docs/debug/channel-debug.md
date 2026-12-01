---
title: Channel Debugging
description: Diagnose offline adapters, DM pairing blocks, mention gating skips, route mismatches, and webhook delivery errors in CoreBlow.
---

# Channel Debugging

Troubleshoot offline channel adapters, unreceived DMs, dropped group mentions, and session-routing mismatches across CoreBlow messaging integrations.

## CLI Diagnostic Suite

```bash
# Probe live connectivity and credentials across all configured channels
coreblow channels status --probe

# Inspect quick bot online/pairing/offline status and loop protection
coreblow bots

# View pending DM pairing codes waiting for operator approval
coreblow pairing list

# Stream channel-specific gateway logs live
coreblow logs --follow --level debug
```

## Common Failure Causes & Fixes

- **DM sender ignored**: DM policy defaults to `"pairing"`; inspect `coreblow pairing list` (pending codes expire after `1` hour) and approve via `coreblow pairing approve <channel> <code>`.
- **Group messages ignored**: Verify mention gating / room allowlist configuration under `channels.<id>.groups` in `~/.coreblow/coreblow.json`.
- **Wrong agent answering**: Inspect binding precedence via `resolveAgentRoute` (`binding.peer` overrides `guild`, `account`, and `channel` rules).
- **Account logged out**: Clear corrupted session creds with `coreblow channels logout` or `channels.logout` RPC and re-link cleanly.

## Related Documentation

- [Channels Overview](/channels/index)
- [Multi-Channel Routing](/channels/multi-channel-routing)
- [Gateway Debugging](/debug/gateway-debug)
