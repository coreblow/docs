---
title: "Built-In Tools Directory (75 Tools & 12 Domains)"
description: "Complete catalog of CoreBlow's 75 native tools across 12 functional domains plus smart tool selection and 3-Bridge lazy MCP loading."
read_when:
  - Exploring available native CoreBlow tools and toolset domains
  - Understanding selective prompt tool injection and 3-Bridge Tool Search
---

# Built-In Tools Directory (75 Tools & 12 Domains)

Complete catalog of CoreBlow's 75 native tools across 12 functional domains plus smart tool selection and 3-Bridge lazy MCP loading.

## Built-in Tools Directory

CoreBlow includes **75 native built-in tools** (`COREBLOW_OPENAI_TOOLS`) plus modular plugin and MCP extensions — governed uniformly by `tools.effective`, `exec.approvals`, and `SecretRedactor`.

### Core Tool Guides

- [Tools Overview (75 Tools & 12 Domains)](/user-guide/tools)
- [File Operations & Document Extraction](/user-guide/tools/files-and-databases)
- [Shell & 8-Backend Execution](/user-guide/tools/shell-and-code-execution)
- [Sandboxed `execute_code` (PTC)](/user-guide/tools/shell-and-code-execution)
- [Browser Automation & Credential Vault](/user-guide/tools/browser-and-web-search)
- [Web Search & Fetch](/user-guide/tools/browser-and-web-search)
- [MCP Tools & Sovereign Bridge](/user-guide/tools/mcp-tools)
- [API Calling & HTTP Requests](/user-guide/tools/api-and-data-analysis)
- [Data Analysis & Extraction](/user-guide/tools/api-and-data-analysis)
- [Database & SQLite Query Tools](/user-guide/tools/files-and-databases)
- [Image Generation & Vision Inspection](/user-guide/tools/media-and-speech)
- [Text-to-Speech & Audio Transcription](/user-guide/tools/media-and-speech)
- [Custom Tools & TypeBox Extensions](/user-guide/tools/custom-tools)
- [Slash Commands Reference](/cli/slash-commands)

### Quick Inspection

```bash
# Expose all 75 native tools over MCP stdio
coreblow mcp serve
```

## Tools Overview (75 Tools & 12 Domains)

`COREBLOW_OPENAI_TOOLS` (`src/agents/coreblow-react-engine.ts`) provides **`75` native tools** grouped across `12` functional domains so models select precise actions cleanly without custom wrapper scripts.

### Domain Catalog

| Domain | Count | Native Tools |
| :--- | :--- | :--- |
| Filesystem & Archive | `10` | `read_file`, `write_file`, `patch`, `multi_patch`, `search_files`, `list_dir`, `file_stat`, `file_tree`, `archive_ops`, `pdf_extract` |
| Shell & 8-Backend Execution | `7` | `terminal`, `execute_code`, `sandbox_backends`, `process_inspect`, `process_kill`, `env_inspect`, `port_wait` |
| LSP & Code Intelligence | `7` | `lsp_diagnostics`, `ast_symbols`, `code_outline`, `dependency_audit`, `deadcode_scan`, `test_runner`, `coverage_inspect` |
| Git & 5-Gate PR Workflow | `6` | `git_inspect`, `git_blame`, `git_log_search`, `git_stash_inspect`, `git_worktree_list`, `pr_workflow` |
| Web & Browser Automation | `6` | `web_fetch`, `web_search`, `browser_action`, `http_request`, `url_metadata`, `rss_feed_read` |
| Cory 4-Layer Memory & Scribe | `6` | `memory_search`, `memory_store`, `memory_layers`, `memory_forget`, `wiki_compile`, `rag_query` |
| Unified Sessions | `6` | `session_search`, `sessions_list`, `sessions_history`, `sessions_send`, `session_export`, `session_compact` |
| Subagents, CoreFlow & EvoLoop | `6` | `delegate_subagent`, `war_room_board`, `skill_search`, `skill_create`, `skill_inspect`, `decision_route` |
| Cron & Workflows | `5` | `cron_list`, `cron_schedule`, `cron_run_now`, `workflow_pipeline`, `webhook_inspect` |
| Data, SQLite & Crypto | `6` | `calculator`, `json_query`, `csv_inspect`, `sqlite_query`, `hash_encode`, `diff_compare` |
| Media & Voice | `5` | `tts_speak`, `image_inspect`, `image_generate`, `audio_transcribe`, `diagram_render` |
| Messaging & Governance | `5` | `message_channel`, `nodes_status`, `security_scan`, `trust_zone_inspect`, `toolset_discover` |

### Smart Selection & Tool Search Compatibility

`selectToolsForPrompt` selects focused subsets cleanly, while **Cache-Preserving 3-Bridge Tool Search** (`tool_search`, `tool_describe`, `tool_call`) exposes large deferred extension catalogs without breaking KV prompt caches.

## Related Documentation

- [Tools, AST Guard & EvoLoop Skills](/user-guide/tools-and-skills)
- [Browser & Web Search Tools](/user-guide/tools/browser-and-web-search)
