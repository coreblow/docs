---
title: CoreBlow Studio Desktop App
description: Cross-platform Electron Desktop client (apps/desktop/) for macOS, Linux, and Windows — System Tray, CLI --session handoff, hardened sandbox, and automatic updates.
read_when:
  - Installing or configuring CoreBlow Studio Desktop on macOS, Linux, or Windows
  - Handing off active terminal sessions into Desktop with coreblow desktop --session
  - Inspecting Electron security isolation and signed release artifacts
---

# CoreBlow Studio Desktop App

**CoreBlow Studio Desktop** (`apps/desktop/`) is the sole canonical cross-platform Desktop client for CoreBlow across **macOS**, **Linux**, and **Windows**. Built with Electron, Vite, and React, it shares Gateway state seamlessly with the terminal CLI and Web Control UI.

## Signed Release Artifacts

Each tagged release publishes platform installers alongside cryptographic checksums and update manifests on [GitHub Releases](https://github.com/coreblow/coreblow/releases):

| Platform | Package Formats | Auto-Update Manifest |
| :--- | :--- | :--- |
| **macOS** | `.dmg`, `.zip` | `latest-mac.yml`, `SHA256SUMS.txt` |
| **Linux** | `.AppImage`, `.deb` | `latest-linux.yml`, `SHA256SUMS.txt` |
| **Windows** | `.exe` | `latest.yml`, `SHA256SUMS.txt` |

## Daily Workflow & Features

- **Native Menu Bar & System Tray (`apps/desktop/electron/gateway-lifecycle.ts`)**: Displays real-time Gateway `Online`/`Offline` status with quick actions (`Open CoreBlow`, `New Chat` via `coreblow:tray:new-chat`, `Restart Gateway`, `Check for Updates`, `Quit`) plus hide-to-tray background behavior. **Restart Gateway** handles both desktop-managed child daemons (stopping, pausing, and respawning via `ensureGatewayDaemon`) and externally-managed CLI/service daemons (delegating to `coreblow gateway restart`, probing health, and surfacing structured guidance if manual restart is needed).
- **Composer Model Selection & War Room Streaming**: The Composer passes the active model selection (`activeModel`) directly to `/api/corehub/chat/react` alongside `modelTier` without hardcoded tier-to-model overrides (falling back to `DecisionRouter` only when set to `Auto (DecisionRouter)`). Live War Room screen streams (`subscribeWarRoomScreen`) automatically switch from `EventSource` to authenticated `fetch()` SSE streaming whenever a Gateway Bearer token is configured.
- **Seamless CLI Session Handoff (`--session`)**: Pick up an ongoing terminal thread inside the Desktop workspace without exporting or re-pasting history:

```bash
coreblow desktop --session latest
```

- **Built-In Update Banner (`electron-updater`)**: Checks GitHub Releases cleanly (toggleable in Settings) and alerts you inside the window when a verified update is ready.

## 1-Click Security Presets & Safety Controls

Under **Settings → Safety & Permissions**, CoreBlow Studio Desktop provides three 1-click security presets alongside a live **OS Sandbox Runtime Status** badge (`GET /api/corehub/security/status`):

| Preset | Execution Boundary | Guardrails Policy | PII Masking | Secret Redaction | Checkpoints |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Coding Safe (Recommended)** | `Workspace` (OS Sandbox) | `coding-safe` | Off | On | `30` |
| **Public Channel / Strict** | `Guarded` (Allowlist + Smart Reviewer) | `standard` | On | On | `30` |
| **Trusted Power Operator** | `Full access` (Hardline Blocklist) | `coding-safe` | Off | On | `50` |

## Remote Gateway Nodes & SSH Tunnel Mode

Under **Settings → Gateway Connection**, choose between three connection modes:

- **Local gateway**: Connects to the private loopback daemon on `127.0.0.1:19496`.
- **Remote gateway**: Connects Desktop to a 24/7 VPS, Tailscale (`https:` / `wss:`), or Docker Gateway node. Desktop's Content Security Policy permits remote `https:`, `wss:`, `http:`, and `ws:` targets via `connect-src` while keeping `default-src 'self'` and `script-src 'self'` strict.
- **Connect via SSH**: Configures `sshHost`, `sshUser`, `sshPort`, `sshRemotePort` (default `19496`), and identity key path, renders the exact tunnel command (`ssh -N -L 19496:127.0.0.1:<remotePort> <user>@<host> -p <sshPort>`), and verifies tunnel health against `http://127.0.0.1:19496` with actionable reconnect guidance if the tunnel is not yet running.

## Gateway Single-Source-of-Truth Sync

CoreBlow Studio Desktop stays synchronized with the local Gateway (`~/.coreblow/coreblow.json`) so changes made in Desktop, Web Control UI, and CLI always reflect the same live state:

- **Automatic Local Authentication (IPC)**: The Electron main process reads `gateway.auth.token` from `~/.coreblow/coreblow.json` and provides it privately to the renderer over IPC (`coreblowDesktop.gateway.getAuthToken()`), attaching `Authorization: Bearer` headers automatically on loopback requests.
- **Canonical Auth & Provider Catalog (`/api/corehub/auth/*`)**: Onboarding and **Settings → Credentials** fetch the full canonical 12-provider catalog (`KNOWN_AUTH_PROVIDERS` with normalized IDs such as `google`, plus `custom` and `ollama`) from `GET /api/corehub/auth/providers` with `(Synced ✓)` badges, mirror the TUI 2-field Custom OpenAI-Compatible Endpoint (`Base URL` + optional `API Key` + `Fetch Models` via `POST /api/corehub/auth/models/discover`) and editable Local Ollama setup, and persist credentials via `POST`/`DELETE /api/corehub/auth/credentials` directly to `auth-profiles.json`, `coreblow.json`, and atomic `0600` `.env`.
- **Wired Runtime & Safety Preferences**: Desktop forwards `browserPrivateUrlGuard`, `maxSubagentDepth`, `maxParallelSubagents`, `contextCompressionEnabled`, `protectLastMessages`, and `persistentShell` alongside security presets to `POST /api/corehub/chat/react`, applying conversation compaction locally when enabled and enforcing `browserPrivateUrlGuard` on `web_fetch`.
- **Canonical Plugins & Channels**: Enabling or disabling plugins in CoreHub or configuring messaging channels (`telegram`, `discord`, `slack`, `whatsapp`, `signal`, `imessage`) writes directly to Gateway (`POST /api/corehub/plugins/:id/toggle` and `POST /api/corehub/channels/:platform/configure`, persisted atomically at `0600`) rather than isolated browser `localStorage`.
- **Optimistic-Concurrency Runtime Settings & Visible Sync Banner**: Core runtime preferences (`agents.defaults.thinkingDefault`, `memory.backend`, `logging.redactSensitive`) hydrate from `GET /api/corehub/config` and save via `PATCH /api/corehub/config` using `baseHash` conflict detection (`409 Conflict` auto-reloads and retries once without clobbering redacted secrets). Settings displays a live `runtimeSyncStatus` banner (`Syncing ...`, `Synced ...`, `Sync skipped: ...`, or `Sync failed: ...` with a Dismiss control).
- **Unified Cross-Surface Sessions**: Threads created in Desktop mirror into the canonical Gateway session store (`sessions.json` + JSONL transcripts), and threads from Web Control UI, CLI, or external channels appear in the Desktop sidebar and refresh automatically when selected.

## Security Isolation Posture

CoreBlow Studio Desktop enforces hardened Electron isolation boundaries:

- Renderer windows enable `webPreferences.sandbox: true` and strict `default-src 'self'` / `script-src 'self'` Content Security Policy rules (`'unsafe-eval'` disabled).
- Navigation and IPC boundaries (`apps/desktop/electron/ipc-guard.ts`) enforce `will-navigate` and `will-attach-webview` locks, restrict external links strictly to `http://`/`https://`, and validate every `ipcMain` caller frame (`assertTrustedIpcSender`) against the packaged `dist/index.html` path or explicit loopback Vite dev server origin before invoking privileged terminal, vault, or Gateway token handlers.
- Packaged `file://` renderer origins (`Origin: null` / `file://`) are accepted by the Gateway solely for verified local loopback clients (`isLocalClient: true`) so remote CSRF protections remain enforced.
- External terminal launching (`apps/desktop/electron/terminal-launcher.ts`) validates target working directories (rejecting `.asar` paths) and spawns host terminals with `shell: false` argument arrays so spaces, quotes, `$`, or backticks in paths never trigger shell interpolation.
- Managed local Gateway daemon spawns isolate execution via `ELECTRON_RUN_AS_NODE=1`.
- Screen-capture capabilities require explicit interactive user consent before sharing frames into any agent turn.

## Parallel Tauri 2.0 Rust Desktop Shell (PoC)

Electron (`apps/desktop/electron/`) remains the **canonical production** CoreBlow Studio Desktop shell used for signed multi-OS installers and standard operator workflows. In parallel, CoreBlow maintains a **Proof-of-Concept (PoC)** Rust desktop shell under `apps/desktop/src-tauri/` (`coreblow-desktop`) built on Tauri 2.0 to evaluate native OS webviews (WKWebView on macOS, WebKitGTK on Linux, WebView2 on Windows):

- **Embedded Shared Frontend**: Compiles the existing Vite + React UI (`../dist`) directly into the binary via the default `custom-protocol` feature (`tauri/custom-protocol`) with `withGlobalTauri: true`.
- **Zero-Dependency Frontend Bridge (`apps/desktop/src/bridge/tauri-bridge.ts`)**: Implements the same `window.coreblowDesktop` contract expected by the React renderer by delegating to `window.__TAURI_INTERNALS__.invoke` and `window.__TAURI__.event.listen` without introducing extra runtime npm dependencies into `apps/desktop/`.
- **Local Origin & CSP Alignment**: `apps/desktop/index.html` permits `tauri:` and `ipc:` (`http://ipc.localhost`) alongside `'self'` and loopback Gateway endpoints, and Gateway `checkBrowserOrigin` accepts packaged Tauri desktop origins strictly for verified local clients (see [Network Hardening](/guides/security/network-hardening)).
- **3-OS PoC Verification**: Verified across macOS, Linux, and Windows in `.github/workflows/desktop-tauri-ci.yml` as a non-blocking parallel track alongside the production Electron release pipeline.

## Related Documentation

- [Desktop OS Install Guides](/getting-started/install/macos)
- [Execution Sandboxing & Smart Risk Review](/guides/security/sandboxing)
- [Web Control UI](/user-guide/web-control-ui)
- [Gateway Architecture & Lifecycle](/user-guide/gateway)
