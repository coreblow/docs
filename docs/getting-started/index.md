---
title: Getting Started & Installation Overview
description: Install CoreBlow v2.6.0 across npm, universal install scripts, Homebrew, Nix Flakes, Docker, Linux, macOS, Windows, and CoreBlow Studio Desktop.
read_when:
  - Installing CoreBlow for the first time
  - Choosing between CLI, Desktop Studio, Docker, Homebrew, or NixOS
  - Checking Node.js requirements or default Gateway port bindings
---

# Getting Started & Installation Overview

**CoreBlow v2.6.0** is a local-first autonomous Agent-OS and multi-channel AI Gateway (`Node.js >= 22.12.0`). All configuration, credentials, pairing approvals, Cory 4-layer memory indexes, and session histories live under `~/.coreblow` (`COREBLOW_STATE_DIR`) on hardware you control.

## Installation Paths at a Glance

| Deployment Target | Recommended Install Method | Notes |
| --- | --- | --- |
| **CLI & Local Gateway** | `npm install -g coreblow` | Fast global install; requires `Node.js >= 22.12.0` |
| **macOS & Linux One-Liner** | `curl -fsSL https://coreblow.com/install.sh \| sh` | Bootstraps Node 22 automatically and runs `coreblow onboard --install-daemon` |
| **Windows PowerShell** | `irm https://coreblow.com/install.ps1 \| iex` | Automated Node 22 LTS bootstrap and CLI installation |
| **Homebrew (macOS & Linux)** | `brew install coreblow/tap/coreblow` | Maintained in `coreblow/homebrew-tap` (`Formula/coreblow.rb`, `node@22`) |
| **Nix / NixOS / Home Manager** | `nix run github:coreblow/nix-coreblow` | Official Flake for `x86_64`/`aarch64` Darwin & Linux (`flake.nix`) |
| **Containers & NAS** | `ghcr.io/coreblow/coreblow:2.6.0` | Production multi-stage Debian Bookworm / Slim OCI images (`Dockerfile`) |
| **CoreBlow Studio Desktop** | [GitHub Releases](https://github.com/coreblow/coreblow/releases) | Sole canonical Electron Desktop app (`apps/desktop/`) for macOS, Linux, Windows |

## Port & Runtime Defaults (`18789` vs. `3000`)

Avoid port confusion across native and containerized installs:

- **Native CLI / Daemon Gateway Default (`18789`):** `coreblow gateway` and `coreblow onboard --install-daemon` bind loopback `ws://127.0.0.1:18789` (`COREBLOW_PORT`) unless overridden in `coreblow.json` (`gateway.port`). Web Control UI, WebSocket JSON-RPC, and OpenAI-compatible HTTP routes all share this single port.
- **Docker Compose Stack Default (`3000`):** The repository `Dockerfile` and `docker-compose.yml` launch `coreblow-gateway` on `--bind lan --port 3000` (`${COREBLOW_GATEWAY_PORT:-3000}:3000`) with a `/healthz` probe so `coreblow-cli` shares the container network cleanly.

> **Note:** On a fresh install, CoreBlow includes **no hardcoded default LLM fallback**. You explicitly pick a local model (`ollama`, `vllm`) or configure a cloud provider key during onboarding.

## Universal One-Line Scripts

### macOS & Linux (`install.sh`)

```bash
curl -fsSL https://coreblow.com/install.sh | sh
```

The installer checks/provisions Node.js 22+, installs `coreblow@2.6.0`, and launches `coreblow onboard --install-daemon`. For headless CLI-only provisioning without daemon prompts, use `https://coreblow.com/install-cli.sh`.

### Windows PowerShell (`install.ps1`)

```powershell
irm https://coreblow.com/install.ps1 | iex
```

### Build From Source (`coreblow/coreblow`)

```bash
git clone https://github.com/coreblow/coreblow.git
cd coreblow
pnpm install
pnpm build
pnpm coreblow --help
```

## CoreBlow Studio Desktop & Supply-Chain Integrity

Every tagged **v2.6.0+** release publishes pre-built installers for **CoreBlow Studio Desktop** (`apps/desktop/`) on [GitHub Releases](https://github.com/coreblow/coreblow/releases):

- **macOS (`12.0.0+`):** `CoreBlow-2.6.0-darwin-arm64.dmg`, `x64.dmg`, and `.zip` archives with built-in Menu Bar Tray (`latest-mac.yml`)
- **Linux:** `CoreBlow-2.6.0-linux-x64.AppImage`, `arm64.AppImage`, and `.deb` packages (`latest-linux.yml`)
- **Windows:** `CoreBlow-2.6.0-win-x64.exe` NSIS installer and portable binary (`latest.yml`)

All official v2.4.0+ and v2.6.0 releases ship alongside `SHA256SUMS.txt`, a CycloneDX 1.5 SBOM (`sbom.cdx.json`), and GitHub OIDC build provenance attestations (`actions/attest-build-provenance`).

## Next Steps

- **Interactive First Run:** [End-to-End Quickstart](/getting-started/quickstart)
- **Platform Installers:** [Docker](/getting-started/install/docker) · [Linux](/getting-started/install/linux) · [macOS](/getting-started/install/macos) · [Windows & WSL2](/getting-started/install/windows) · [NixOS](/getting-started/install/nixos) · [Distros (Alpine/Arch/RHEL/Fedora)](/getting-started/install/linux-distros) · [BSD & NAS](/getting-started/install/bsd-and-nas)
- **Verification & Upgrades:** [Upgrading & Rollbacks](/getting-started/upgrading-and-rollbacks) · [Troubleshooting Hub](/getting-started/troubleshooting) · [FAQ](/getting-started/faq)
