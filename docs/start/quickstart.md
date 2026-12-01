---
title: Quick Start
description: Install CoreBlow v2.6.0, configure your first AI model, and launch the unified TUI or Gateway.
---

# Quick Start

Get up and running with **CoreBlow v2.6.0** (requires **Node.js 22+**) in under two minutes.

## Installation

Install the CLI globally via npm:

```bash
npm install -g coreblow
```

Verify the installation and inspect local runtime readiness:

```bash
coreblow --version
coreblow --fetch
```

## First Launch & Model Selection

Run `coreblow` in an interactive terminal to launch the unified setup and Ink TUI workflow:

```bash
coreblow
```

- If no configuration exists yet, CoreBlow automatically launches interactive onboarding (`coreblow onboard`).
- Fresh installs have **no hardcoded fallback model** (`not configured`). When no ready model is configured, CoreBlow opens the interactive [`coreblow model`](/cli/model) picker so you can select from live local Ollama models or configured cloud providers.

You can also run setup or model selection explicitly at any time:

```bash
coreblow onboard
coreblow model
```

## Running the Gateway & TUI

Start the local WebSocket Gateway (`ws://127.0.0.1:18789`) or connect directly via the Ink TUI:

```bash
# Start the local Gateway in the foreground
coreblow gateway run

# Launch the interactive TUI (connects to Gateway or falls back to EmbeddedTuiBackend)
coreblow tui

# Hand off your terminal session to CoreBlow Studio Desktop
coreblow desktop --session latest
```

## Next Steps

- Explore all 59 active commands in the [CLI Guide](/cli) and [CLI Commands Reference](/cli/commands).
- Learn TUI keyboard shortcuts, `@file` / `!shell` prefixes, and modals in [Interactive TUI](/cli/tui).
- Review all 36 slash commands in [Slash Commands](/tools/slash-commands).
