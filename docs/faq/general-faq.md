---
title: General FAQ
description: Answers to common questions about CoreBlow requirements, data privacy, desktop/mobile apps, and CoreHub plugins
---

# General FAQ

## What Node.js version does CoreBlow require?
CoreBlow requires **Node.js >= 22.12.0** (`package.json` `engines.node`). The universal installer (`https://coreblow.com/install.sh`) bootstraps Node 22 automatically if missing.

## Where does CoreBlow store configuration, memory, and sessions?
All runtime state defaults to `~/.coreblow/` (`COREBLOW_STATE_DIR`): JSON5 config (`coreblow.json`), credentials, pairing stores, Cory 4-layer memory SQLite databases, and session transcripts. Nothing leaves your host except explicit calls to configured LLM providers, messaging channels, or opt-in `diagnostics.otel` endpoints.

## What is the difference between CoreBlow Desktop, Web Control UI, and CLI?
- **Web Control UI (`http://127.0.0.1:18789`):** Built-in browser dashboard hosted directly by the Gateway.
- **CoreBlow Studio Desktop (`apps/desktop/`):** Sole canonical cross-platform Electron Desktop app (macOS, Linux, Windows) with System Tray/Menu Bar, Gateway supervision, and session handoff (`coreblow desktop`).
- **CoreBlow CLI & TUI (`coreblow tui`):** Terminal workflow and daemon automation interface.

## How do I extend CoreBlow safely?
Install verified plugins from **CoreHub** (`https://coreblow.com/corehub`) via `coreblow plugins install` and audit configuration regularly with `coreblow security audit`.

## Related Pages
- [Architecture Overview](/architecture) — High-level runtime overview
- [Ecosystem & Satellite Fleet](/ecosystem-fleet) — All 12 active CoreBlow public repositories
