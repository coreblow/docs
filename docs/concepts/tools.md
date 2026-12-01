---
title: Tools Concept
description: 75 native CoreBlow tools, access profiles, Cache-Preserving 3-Bridge Tool Search, exec approvals, and SecretRedactor sanitization.
---

# Tools Concept

Tools give CoreBlow agents deterministic agency over filesystems, shell sandboxes, code intelligence (LSP/AST), browser automation, Cory memory, CoreFlow orchestration, and external MCP servers.

## Architectural Layers for Tools

1. **Native Toolsets (`75` built-in tools)**: Categorized into `12` domains inside `src/agents/coreblow-react-engine.ts` and shared identically across TUI, Web Control UI, headless `agent`, and `coreblow mcp serve`.
2. **Access & Scope Policies (`tools.effective`)**: Enforced across `tool-profiles.ts` (`full`, `read-only`, `no-exec`), agent configs (`minimal`, `coding`, `messaging`), channel groups, and `PersistentRbacStore` (`rbac.db`).
3. **Cache-Preserving 3-Bridge Tool Search**: Defers large MCP catalogs behind `tool_search`, `tool_describe`, and `tool_call` (`createToolSearchAuthorizer`) to protect KV prompt caches.
4. **Safety Wrappers**: Every execution passes Emergency Stop checks (`coreblow pause`), checkpoint backup (`CheckpointManager`), sandbox/SSRF enforcement, and `SecretRedactor` output masking.

## Related Documentation

- [Built-in Tools Directory](/tools/index)
- [Tools Overview (All 12 Domains)](/tools/overview-tools)
- [Tools & Security Scanning Guide](/tools-scanning-guide)
