---
title: "HTTP API Calling, Math & Data Analysis Tools"
description: "SSRF-checked http_request calls, webhook inspection, deterministic calculator, json_query, csv_inspect, diff_compare, and document extraction."
read_when:
  - Making SSRF-guarded outbound HTTP requests from agents
  - Analyzing JSON/CSV data and file diffs deterministically
---

# HTTP API Calling, Math & Data Analysis Tools

SSRF-checked http_request calls, webhook inspection, deterministic calculator, json_query, csv_inspect, diff_compare, and document extraction.

## API Calling & HTTP Request Tools

CoreBlow provides structured HTTP invocation natively via `http_request` (`COREBLOW_OPENAI_TOOLS`), webhook triggers (`webhook_inspect`), and outbound REST/GraphQL/A2A connectors (`extensions/a2a`).

### Using `http_request` Safely

Agents use `http_request` to inspect APIs, query internal service endpoints permitted by network policy, or verify webhook payloads without spawning arbitrary `curl` shell pipelines:

- Outbound requests validate target hosts against SSRF IP/hostname guards (`ip-filtering.md`) to prevent unauthorized requests to link-local metadata endpoints (`169.254.169.254`) or private internal interfaces.
- Returned response headers and bodies automatically pass through `SecretRedactor` (`secret-redactor.ts`) to mask leaked tokens before entering turn history.

### Invoking CoreBlow Tools Over HTTP (`POST /tools/invoke`)

External automation services can call permitted CoreBlow agent tools over HTTP cleanly:

```bash
curl -sS -X POST http://127.0.0.1:18789/tools/invoke \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tool":"http_request","args":{"url":"https://api.example.com/health"}}'
```

## Data Analysis, Math & Extraction Tools

CoreBlow equips agents with deterministic native utilities (`src/agents/coreblow-react-engine.ts`) for inspecting structured JSON, tabular CSV files, file diffs, and document extractions without writing throwaway scripts or hallucinating arithmetic.

### Built-In Analysis Tools

| Tool | Responsibility |
| :--- | :--- |
| `calculator` | Exact deterministic mathematical evaluation without LLM arithmetic guessing |
| `json_query` | Query and filter structured JSON payloads cleanly across deep keys |
| `csv_inspect` | Inspect CSV headers, row samples, and column summaries deterministically |
| `diff_compare` | Generate crisp contextual file/text comparisons |
| `hash_encode` | Compute deterministic cryptographic digests (SHA-256, base64, hex utilities) |
| `pdf_extract` (`extensions/document-extract`) | Extract readable structured sections from PDF and rich document formats |

### Pairing With Sandboxed `execute_code`

For statistical aggregations across larger datasets or programmatic transforms chaining dozens of rows cleanly, combine `csv_inspect` or `json_query` with sandboxed [`execute_code`](/user-guide/tools/shell-and-code-execution).

## Related Documentation

- [Tools Overview](/user-guide/tools)
- [Gateway HTTP & OpenAI API](/user-guide/gateway/http-and-openai-api)
