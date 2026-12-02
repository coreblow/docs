---
title: Tools Overview (75 Tools & 12 Domains)
description: Complete catalog of CoreBlow's 75 native COREBLOW_OPENAI_TOOLS organized cleanly across all 12 domain toolsets.
---

# Tools Overview (`75` Native Tools & `12` Domains)

`COREBLOW_OPENAI_TOOLS` (`src/agents/coreblow-react-engine.ts`) provides **`75` native tools** grouped across `12` functional domains so models select precise actions cleanly without custom wrapper scripts.

## Domain Catalog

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

## Smart Selection & Tool Search Compatibility

`selectToolsForPrompt` selects focused subsets cleanly, while **Cache-Preserving 3-Bridge Tool Search** (`tool_search`, `tool_describe`, `tool_call`) exposes large deferred extension catalogs without breaking KV prompt caches.

## Related Documentation

- [Built-in Tools Directory](/tools/index)
- [Tools Concept](/user-guide/tools-and-skills)
- [Tool API](/api/tool-api)
