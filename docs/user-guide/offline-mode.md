---
title: "Offline Mode"
description: "Air-gapped and sovereign offline CoreBlow execution with local Ollama/vLLM models, SQLite FTS5 Cory memory, and Embedded TUI operation."
read_when:
  - Running CoreBlow completely air-gapped with local Ollama and Cory memory
---

# Offline Mode

CoreBlow is built local-first: you can run full interactive TUI sessions, Web Control UI chat, Cory hybrid memory indexing, cron schedules, and tool workflows completely offline without cloud API access.

## Enabling Sovereign Offline Mode

Combine `--local` execution with local inference runtimes such as Ollama, LM Studio, or vLLM bound on loopback:

```bash
# Launch interactive TUI directly against embedded/local runtime without cloud calls
coreblow --local

# Or run local inference behind the Gateway with offline model defaults
ollama serve
coreblow gateway --port 18789
```

Configure local primary models and embeddings in `~/.coreblow/coreblow.json` so fallback chains never dial external APIs:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "ollama/qwen3:32b",
        fallbacks: ["ollama/llama3.3:70b"]
      }
    }
  }
}
```

## Offline Capabilities Included Out of the Box

- **Embedded TUI (`EmbeddedTuiBackend`) & Web Control UI**: Served cleanly from local Gateway assets (`dist/control-ui/`) with zero external CDN dependencies.
- **Cory Memory & SQLite FTS5**: Indexes workspace Markdown and local vector stores on disk (`WAL` mode) — hybrid lexical + local embedding search stays fast offline.
- **Air-gapped Web Tools**: When internet access is disabled or offline, external web fetch tools return structured offline/unreachable errors cleanly without crashing agent turns.

## Related Documentation

- [Network & TLS](/user-guide/gateway/network-and-tls)
- [Provider API](/reference/api/channels-plugins-tools-providers)
- [Memory API](/reference/api/agent-admin-and-search)
