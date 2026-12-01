---
title: Common Errors Reference
description: Quick remediation table for common CLI, Gateway, channel pairing, provider auth, and Docker permission errors
---

# Common Errors Reference

Fast lookup for the most frequent CoreBlow operational errors and how to resolve them cleanly.

| Symptom / Error | Root Cause | Fix |
| --- | --- | --- |
| `ECONNREFUSED 127.0.0.1:18789` | Gateway daemon not running or bound elsewhere | Start Gateway (`coreblow gateway`) or check `coreblow gateway status` |
| `401 Unauthorized` on `/v1` or WebSocket | Missing or mismatched `COREBLOW_GATEWAY_TOKEN` | Export matching bearer token or configure `gateway.auth.token` |
| `pairing code required` in bot DM | `dmPolicy: "pairing"` blocked unknown sender | Approve code with `coreblow pairing approve <channel> <CODE>` |
| `Unknown migration provider` | Unsupported `--provider` on `coreblow migrate` | List supported providers via `coreblow migrate list` |
| `EACCES` inside `/home/node/.coreblow` | Docker host mount not writable by UID `1000` | Adjust volume ownership (`1000:1000`) and check `:Z` on SELinux |
| `node: command not found` / version < 22 | Node.js below `22.12.0` | Install Node.js >= `22.12` via `https://coreblow.com/install.sh` or nvm |
| `Invalid webhook signature` | Shared webhook secret mismatch | Verify SecretRef on `webhooks` plugin or channel `channelSecret` |

## Still Stuck?

Run `coreblow doctor` and check [Troubleshooting](/help/troubleshooting) or [Overview Debugging](/debug/overview-debug).
