---
title: Paired Nodes & Headless Node Host
description: Connect macOS, Linux, Windows, and mobile devices as paired execution nodes using src/node-host/runner.ts, evaluateSystemRunPolicy allowlists, browser proxy, and TLS certificate pinning.
read_when:
  - Extending one Gateway across remote workstations, build servers, or companion devices
  - Enforcing strict system.run allowlists and shell-wrapper approval blocks
  - Registering custom plugin node handlers or pinning remote TLS fingerprints
---

# Paired Nodes & Headless Node Host

**CoreBlow Nodes** let a single central Gateway coordinate tasks cleanly across remote macOS, Linux, Windows, and mobile machines over authenticated WebSocket RPC (`node.list`, `node.describe`, `node.invoke`).

## Headless Node Host (`src/node-host/runner.ts`)

Each headless machine runs `coreblow node` using a persistent Ed25519 identity (`loadOrCreateDeviceIdentity`) saved alongside host settings under `~/.coreblow/` (`ensureNodeHostConfig` / `saveNodeHostConfig`):

```bash
# Run headless Node Host connecting to the Gateway
coreblow node run --host 127.0.0.1 --port 19496

# Install as managed OS background daemon (launchd / systemd / schtasks)
coreblow node install
coreblow node status
```

Remote nodes connecting over TLS/Reverse Proxy can pin server certificates strictly:

```bash
coreblow node run \
  --host gateway.example.com \
  --port 443 \
  --tls \
  --tls-fingerprint <sha256-fingerprint> \
  --display-name "build-runner-01"
```

## Pairing & Dispatching Work (`coreblow nodes`)

Approve newly connected nodes on the Gateway host before any tool dispatch proceeds:

```bash
coreblow nodes pending
coreblow nodes approve <requestId>
coreblow nodes status
coreblow nodes describe --node <nodeId>
coreblow nodes run --node <nodeId> -- pwd
```

`resolveNodeHostGatewayPlatform` reports normalized host platforms (`macos`, `windows`, `linux`) alongside supported capability families:

- `NODE_SYSTEM_RUN_COMMANDS` (`system.run`) for allowlisted remote commands.
- `NODE_EXEC_APPROVALS_COMMANDS` (`exec.approvals.node.get` / `set`) for centrally reading or updating per-node allowlists.
- `NODE_BROWSER_PROXY_COMMAND` for delegating browser automation onto a desktop node.
- Mobile/companion device capabilities (`camera`, `canvas`, `screen`, `location`, `notify`, `push`).

## Exec Policy & Shell-Wrapper Defense (`exec-policy.ts`)

Every remote `system.run` call passes through `evaluateSystemRunPolicy` (`src/node-host/exec-policy.ts`) and environment sanitization:

- **Fail-closed default (`security=deny`)**: Rejects unapproved executions immediately (`eventReason: "security=deny"`).
- **Shell-wrapper protection**: Direct shell wrappers (`sh`, `bash`, `zsh -c`, or Windows `cmd.exe /c`) trip `shellWrapperBlocked` / `windowsShellWrapperBlocked` and demand explicit `allow-once` or `allow-always` approval when configured (`ask: "on-miss"` or `"always"`).
- **Exact binary resolution (`invoke-system-run-allowlist.ts`)** & `SkillBinsCache` (`resolveSkillBinTrustEntries`): Resolve trusted binaries strictly via normalized `PATH` entries and reject relative `/` or `\` path traversal.

## Plugin-Registered Node Handlers (`plugin-node-host.ts`)

Extensions can register node-side command handlers via `src/node-host/plugin-node-host.ts`. When the Node Host connects, enabled plugin commands advertise inside its Gateway `hello` capability roster so agents inspect them dynamically via `node.describe`.

## Related Documentation

- [Node CLI (`coreblow node` & `nodes`)](/cli/node)
- [Sandboxing & Exec Security](/guides/security/sandboxing)
- [CoreBlow Studio Desktop](/user-guide/desktop-studio)
- [Android Companion App](/user-guide/mobile-android)
