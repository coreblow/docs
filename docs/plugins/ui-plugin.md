---
title: Plugin Interactive Chat Views & UI
description: Multi-surface plugin UI rendering (markdown_card, cockpit_html, channel_blocks) with strict sanitizeChatViewText XSS protection in CoreBlow.
---

# Plugin Interactive Chat Views & UI

CoreBlow lets plugins render structured interactive components (`ChatNativePluginView` in `src/plugins/chat-views/chat-view-renderer.ts`) across terminal/chat clients, Web Control UI, and channel surfaces through `POST /api/corehub/chat-views/render`.

## Multi-Surface Render Outputs (`RenderedChatNativeView`)

A single `ChatNativePluginView` declaration (`kanban_board`, `pr_scorecard`, `memory_wiki_card`, `approval_prompt`, `quota_gauge`) renders deterministically into three surface representations:

1. **`markdown_card` (`markdownCard`)**: Clean portable Markdown table/card summary for CLI Interactive TUI and Markdown-capable channels.
2. **`cockpit_html` (`cockpitHtmlSnippet`)**: Rich styled Web Control UI card snippet with action buttons (`primary`, `secondary`, `danger`) and badge indicators (`ok`, `warn`, `error`).
3. **`channel_blocks` (`structuredBlocks`)**: Typed structured block tree adapted cleanly for rich messaging channel adapters.

## Built-In XSS Sanitization (`sanitizeChatViewText`)

Before rendering any dynamic plugin field, title, subtitle, or button label into HTML or structured views:

- Strips and escapes `<`, `>`, `"`, `'` into safe HTML entities (`&lt;`, `&gt;`, `&quot;`, `&#39;`).
- Neutralizes `javascript:` and `vbscript:` pseudo-protocols into `blocked-javascript:` / `blocked-vbscript:`.
- Prefixes inline HTML event attributes (`onerror=`, `onload=`, `on\w+=`) into inert `data-blocked-on...=` attributes cleanly.

## Related Documentation

- [Web Extension & MCP Manager](/user-guide/web-control-ui)
- [Plugin API Reference](/reference/plugin-api)
- [Content Security Policy (CSP)](/guides/security/network-hardening)
