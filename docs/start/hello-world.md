---
title: Tutorial — Hello World
description: Run your first CoreBlow headless prompt, interactive TUI session, and system health verification.
---

# Tutorial: Hello World

Run your first CoreBlow agent interaction from the terminal using both headless `-p` execution and the interactive Ink TUI.

## Goal

Verify your CoreBlow v2.6.0 installation, select an active AI model, run a one-shot headless prompt, and inspect system health without leaving the terminal.

## Steps

### Step 1: Verify Runtime & Select a Model

Check your local environment with `--fetch` and ensure an active model is ready:

```bash
coreblow --fetch
coreblow model
```

If you are using a local Ollama instance or cloud API key, choose your preferred provider and press `Enter` to save the default model.

### Step 2: Run a Headless Prompt

Execute a one-shot turn with `-p` (`--print`) and inspect structured JSON output:

```bash
coreblow -p "Summarize the purpose of this directory in two sentences." --output-format json
```

To inspect standard plain-text output instead:

```bash
coreblow -p "List three shell safety best practices."
```

### Step 3: Start an Interactive TUI Session

Launch the unified interactive TUI in your workspace:

```bash
coreblow chat
```

Inside the TUI:
- Type `/help` to browse all 36 canonical slash commands and installed skills.
- Type `@diff` or `@file:README.md` to inject local context directly into your prompt.
- Press `Ctrl+D` (or `Ctrl+C` twice) to exit cleanly.

## Summary

You have verified runtime telemetry with `--fetch`, selected a model via `coreblow model`, executed a headless prompt with `-p`, and opened an interactive TUI session. Continue to the [CLI Guide](/cli) or [Interactive TUI](/cli/tui) to explore Gateway services, CoreFlow workflows, and channel integrations.
