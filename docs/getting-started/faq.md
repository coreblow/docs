---
title: Frequently Asked Questions (FAQ)
description: Answers to general architecture, licensing, roadmap, Node.js version, storage layout, and CoreBlow Studio Desktop questions.
read_when:
  - Looking for quick answers about CoreBlow requirements, MIT license, or roadmap
  - Understanding Desktop vs Control UI vs CLI vs CoreChat
---

# Frequently Asked Questions (FAQ)

## General Platform Questions

### What Node.js version does CoreBlow require?
CoreBlow v2.6.0 requires **`Node.js >= 22.12.0`** (`package.json` `engines.node`). The universal installer (`https://coreblow.com/install.sh`) automatically installs Node 22 if missing.

### Where are configuration, memory, credentials, and sessions stored?
All persistent state defaults to `~/.coreblow/` (`COREBLOW_STATE_DIR`): JSON5 configuration (`coreblow.json`), pairing `allowFrom` stores (`credentials/`), encrypted browser vault (`vault.enc`), SQLite RBAC ledger (`rbac.db`), Cory 4-layer memory SQLite WAL stores, and JSONL session transcripts (`sessions/`).

### Does CoreBlow send telemetry or prompt data to third-party servers?
No phone-home telemetry runs by default (`diagnostics.otel.enabled` is off unless explicitly configured). Data leaves your Gateway only toward the AI model providers and messaging platforms you configure—and running local models (`ollama` / `vllm`) + offline Cory SQLite keeps everything on-host.

### What is the difference between Web Control UI, CoreBlow Studio Desktop, CoreChat, and CoreBar?
- **Web Control UI (`http://127.0.0.1:18789`):** Built-in 14-tab browser workspace served directly by the Gateway (`ui/`).
- **CoreBlow Studio Desktop (`apps/desktop/`):** Sole canonical cross-platform Electron Desktop shell (`ai.coreblow.studio`) across macOS, Linux, and Windows with Menu Bar/System Tray, `coreblow desktop --session latest` handoff, and `electron-updater` checks (`apps/macos/` is retired).
- **Android (`apps/android/`):** Native Kotlin/Compose companion (`ai.coreblow.app`).
- **CoreChat (`coreblow/corechat`) & CoreBar (`coreblow/corebar`):** Lightweight Go terminal companion (`coreblow chat --go`) and native SwiftUI macOS menu bar monitor.

### What license covers CoreBlow, and how is supply-chain provenance verified?
CoreBlow is licensed under the permissive **MIT License** (`LICENSE`, Copyright 2024–2026 CoreBlow). Tagged releases (`v*`) generate **CycloneDX 1.5 SBOMs (`sbom.cdx.json`)**, **`SHA256SUMS.txt`**, and **GitHub OIDC build provenance attestations** (`.github/workflows/release.yml`), audited continuously alongside [`coreblow/trust`](https://github.com/coreblow/trust) and [`coreblow/corebench`](https://github.com/coreblow/corebench).

## Topic FAQ Guides

- [API Keys, Models, Rate Limits & Timeouts](/getting-started/faq/auth-and-providers)
- [Channels, DM Pairing & WebSocket Connections](/getting-started/faq/channels-and-connections)
- [Deployment, SQLite Locking & Docker](/getting-started/faq/deployment-and-docker)
- [Cory Memory, Recall & Performance](/getting-started/faq/memory-and-performance)
