---
title: coreblow desktop
description: Launch CoreBlow Studio Desktop and hand off active terminal sessions.
---

# coreblow desktop

Launch the **CoreBlow Studio** desktop application (`apps/desktop/`) and optionally hand off an active terminal session directly into the desktop workspace.

## Usage

```bash
coreblow desktop [options]
coreblow desktop --help
```

## Options

| Flag | Description |
| --- | --- |
| `--session <id>` | Hand off a specific session ID (or `latest`) to CoreBlow Studio |
| `-h, --help` | Display help for command |

## Examples

```bash
# Launch CoreBlow Studio Desktop
coreblow desktop

# Hand off the latest workspace session into CoreBlow Studio
coreblow desktop --session latest

# Hand off an explicit session ID
coreblow desktop --session sess_01abc
```

## TUI Integration

Inside the interactive TUI, run `/desktop` to launch CoreBlow Studio and hand off the current active session key (`COREBLOW_SESSION_ID`) without leaving your workflow.

## Related

- [coreblow tui](/cli/tui)
- [coreblow chat](/cli/chat)
- [CoreBlow Desktop](/user-guide/desktop-studio)
