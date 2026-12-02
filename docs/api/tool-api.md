---
title: Tool API
description: Policy-governed tool invocation over POST /tools/invoke, tools.catalog RPC discovery, and MCP bridge management in CoreBlow.
---

# Tool API

The CoreBlow Tool API governs both native agent tools (filesystem, shell exec, web search, memory, browser, node actions) and external MCP servers registered in the Gateway.

## HTTP Tool Invocation (`POST /tools/invoke`)

Authorized operators or external harnesses can execute individual policy-checked tools over HTTP:

- **Endpoint**: `POST /tools/invoke` (`2 MB` body cap via `DEFAULT_BODY_BYTES`).
- **Authentication**: Requires valid Gateway Bearer token (`gateway.auth`).
- **Context Headers**: Preserves optional attribution (`x-coreblow-message-channel`, `x-coreblow-account-id`, `x-coreblow-message-to`, `x-coreblow-thread-id`).

```bash
curl -sS -X POST http://127.0.0.1:18789/tools/invoke \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tool":"memory_search","args":{"query":"CoreFlow Kanban"}}'
```

## Catalog Discovery & Execution Approvals

| Surface | Method | Description |
| :--- | :--- | :--- |
| WebSocket | `tools.catalog` | Lists registered tools, JSON schemas, and provenance |
| WebSocket | `tools.effective` | Shows effective allowed/denied tool policy for an active agent/session |
| WebSocket | `exec.approval.resolve` | Approves (`allow-once` / `allow-always`) or denies a pending execution request |
| HTTP | `GET` / `POST` `/api/corehub/mcp/servers` | Lists, installs from catalog, probes, and removes external MCP servers |

## Security Controls

All tool invocations respect active Emergency Stop state (`POST /api/corehub/system/estop`), host execution allowlists (`exec.approvals.*`), SSRF URL guards on outbound HTTP tools, and AST checks (`auditSkillSecurity`) for dynamically loaded skill wrappers.

## Related Documentation

- [WebSocket API](/api/websocket-api)
- [REST API](/api/rest-api)
- [Chat Interface](/user-guide/web-control-ui)
