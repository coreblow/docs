---
title: Web Chat Interface
description: Interactive Web Control UI Chat tab (chat) with live model selector, Workspace Drawer, slash autocomplete, image attachments, and inline tool approvals.
---

# Web Chat Interface

The **Chat** tab (`chat`) is CoreBlow's browser conversation workspace backed by real-time WebSocket `chat.send`, `chat.history`, `chat.abort`, and `chat`/`agent` streaming events.

## Model Selector (`models.list`)

At the top of the composer, the model dropdown populates dynamically from `models.list` (`chatModelCatalog`) and selects `chatDefaultModel` (`agents.defaults.model.primary`) by default. Switching models mid-session updates the active session's model selection without losing context.

## Workspace Drawer (`workspace.files` & `workspace.read`)

Open the collapsible **Workspace Drawer** beside the chat transcript to inspect files in the active agent workspace without switching editors:

- Lists workspace entries cleanly via `workspace.files` (`WORKSPACE_LIST_MAX_ENTRIES = 120`, `WORKSPACE_LIST_MAX_DEPTH = 2`), automatically skipping `.git`, `node_modules`, `dist`, `.DS_Store`, `.cache`, and symlinks.
- Opens read-only syntax-friendly file previews via `workspace.read` capped at `64 KB` (`WORKSPACE_PREVIEW_MAX_BYTES`) with path-boundary containment checks.

## Slash & Skill Autocomplete (`commands.list`)

Typing `/` in the message box triggers an interactive autocomplete menu merging built-in Web commands (`FALLBACK_WEB_SLASH_COMMANDS`) with live Gateway commands and enabled skills returned by `commands.list` (`{ surface: "web", includeSkills: true }`).

## Image Attachments & Reasoning Toggles

- **Drag-and-drop or clipboard paste**: Attach `image/png`, `image/jpeg`, `image/webp`, or `image/gif` images up to `5 MB` per file for multimodal inspection.
- **Reasoning blocks**: Collapse or expand `<think>` reasoning sections inline cleanly per message bubble.

## Inline Execution Approval Modal

When an agent attempts a sensitive tool or host command requiring operator review, the Gateway emits `exec.approval.requested` / `plugin.approval.requested` and renders an inline `tool-approval-modal` inside Chat — allowing one-click **Allow Once**, **Allow Always**, or **Deny** decisions (`exec.approval.resolve` / `tools.approve`) without breaking flow.

## Related Documentation

- [Web Control UI](/web/web-ui)
- [Streaming API](/api/streaming-api)
- [Search API](/api/search-api)
