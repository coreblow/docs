---
title: Troubleshooting Hub & Common Errors
description: Systematic diagnostic triage using coreblow doctor, health probes, Gateway logs, and common error resolutions.
read_when:
  - Diagnosing any Gateway, CLI, channel, provider, or Docker error
  - Looking up ECONNREFUSED, 401 Unauthorized, DM pairing, or UID 1000 errors
  - Collecting clean redacted JSON diagnostics before filing a bug report
---

# Troubleshooting Hub & Common Errors

Use this four-step triage sequence whenever CoreBlow behaves unexpectedly across CLI, Desktop, channels, or containers.

## Step 1: Run `coreblow doctor` & Network Probe

```bash
coreblow doctor
coreblow doctor --net
```

`coreblow doctor` (`src/flows/doctor-health.ts`) validates JSON5 config schema health, repairs UI protocol freshness, checks startup channels, and hints at startup optimizations; `--net` measures Gateway WebSocket/HTTP RTT latency (`runDoctorNetProbe`).

## Step 2: Check Live Gateway & Channel Health

```bash
curl -fsS http://127.0.0.1:18789/healthz
coreblow health --json
coreblow channels status --probe --json
coreblow models status --probe
```

Inspect `status` (`online \| pairing \| offline \| error`) and `loopProtection` per channel, plus provider credential resolution.

## Step 3: Scope Debug Output Without Flooding Logs

Enable narrow wildcard flags (`diagnostics.flags`) or temporary level overrides (`COREBLOW_LOG_LEVEL=debug`):

```bash
COREBLOW_LOG_LEVEL=debug coreblow channels status --probe
coreblow logs --follow --lines 100
```

Test standalone runtime behavior apart from Gateway/WebSocket transport using `coreblow agent --local --message "ping" --json`.

## Step 4: Quick Remediation Matrix

| Error / Symptom | Likely Cause | Resolution |
| --- | --- | --- |
| `ECONNREFUSED 127.0.0.1:18789` | Gateway daemon stopped or bound elsewhere (`3000` in Compose) | Run `coreblow gateway status` / `coreblow gateway run`, or check Compose port mapping |
| `401 Unauthorized` on `/v1` or WebSocket | Missing or mismatched `COREBLOW_GATEWAY_TOKEN` | Verify `gateway.auth.token` matches client token (`~/.coreblow/coreblow.json`) |
| Bot DM returns 8-char code & ignores turn | `dmPolicy: "pairing"` active (`PAIRING_PENDING_TTL_MS = 1h`) | Approve sender via `coreblow pairing approve <channel> <CODE>` |
| Bot silent in group chat | `requireMention: true` or missing Discord Intent / Telegram privacy | `@mention` bot, reply to bot message (`reply_to_bot`), or check bot platform settings |
| `SQLITE_BUSY` / lock errors | Two Gateways sharing one `~/.coreblow` state dir | Enforce `replicas: 1` single-writer rule; never share SQLite state over NFS |
| `EACCES` on `/home/node/.coreblow` | Host bind mount incompatible with container `UID 1000` | Fix host directory ownership (`1000:1000`); add `:Z` on SELinux hosts |
| `Unknown migration provider` | Unsupported `--provider` flag on `coreblow migrate` | Check supported providers via `coreblow migrate list` |
| `Invalid webhook signature` | Shared `secret` / `channelSecret` mismatch | Verify SecretRef value on `plugins.entries.webhooks` or channel webhook config |
| Gateway stops when SSH disconnects (Linux) | Systemd user lingering disabled | Run `sudo loginctl enable-linger "$USER"` |

## Related Troubleshooting & FAQs

- [FAQ: API Keys, Providers, Rate Limits & Timeouts](/getting-started/faq/auth-and-providers)
- [FAQ: Channels, Pairing & Connections](/getting-started/faq/channels-and-connections)
- [FAQ: Deployments & Docker](/getting-started/faq/deployment-and-docker)
- [Observability & Diagnostics](/guides/observability/monitoring-and-health)
- [Issue Triage](/developer-guide/ci-testing-and-releases) & [Support Channels](/getting-started/support)
