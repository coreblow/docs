---
title: Built-in Tools Directory
description: Navigate CoreBlow's 75 native tools, sandboxed execute_code, browser automation, document extraction, web search, TTS, and MCP servers.
---

# Built-in Tools Directory

CoreBlow includes **75 native built-in tools** (`COREBLOW_OPENAI_TOOLS`) plus modular plugin and MCP extensions — governed uniformly by `tools.effective`, `exec.approvals`, and `SecretRedactor`.

## Core Tool Guides

- [Tools Overview (75 Tools & 12 Domains)](/tools/overview-tools)
- [File Operations & Document Extraction](/tools/file-operations)
- [Shell & 8-Backend Execution](/tools/shell)
- [Sandboxed `execute_code` (PTC)](/tools/code-execution)
- [Browser Automation & Credential Vault](/tools/browser)
- [Web Search & Fetch](/tools/web-search)
- [MCP Tools & Sovereign Bridge](/tools/mcp-tools)
- [API Calling & HTTP Requests](/tools/api-calling)
- [Data Analysis & Extraction](/tools/data-analysis)
- [Database & SQLite Query Tools](/tools/database-tool)
- [Image Generation & Vision Inspection](/tools/image-generation)
- [Text-to-Speech & Audio Transcription](/tools/text-to-speech)
- [Custom Tools & TypeBox Extensions](/tools/custom-tools)
- [Slash Commands Reference](/tools/slash-commands)

## Quick Inspection

```bash
# Expose all 75 native tools over MCP stdio
coreblow mcp serve
```

## Related Documentation

- [Tools Concept](/user-guide/tools-and-skills)
- [Tool API](/api/tool-api)
- [Execution Sandboxing](/guides/security/sandboxing)
