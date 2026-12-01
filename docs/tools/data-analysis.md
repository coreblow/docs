---
title: Data Analysis, Math & Extraction Tools
description: Native calculator, json_query, csv_inspect, diff_compare, and extensions/document-extract tools in CoreBlow.
---

# Data Analysis, Math & Extraction Tools

CoreBlow equips agents with deterministic native utilities (`src/agents/coreblow-react-engine.ts`) for inspecting structured JSON, tabular CSV files, file diffs, and document extractions without writing throwaway scripts or hallucinating arithmetic.

## Built-In Analysis Tools

| Tool | Responsibility |
| :--- | :--- |
| `calculator` | Exact deterministic mathematical evaluation without LLM arithmetic guessing |
| `json_query` | Query and filter structured JSON payloads cleanly across deep keys |
| `csv_inspect` | Inspect CSV headers, row samples, and column summaries deterministically |
| `diff_compare` | Generate crisp contextual file/text comparisons |
| `hash_encode` | Compute deterministic cryptographic digests (SHA-256, base64, hex utilities) |
| `pdf_extract` (`extensions/document-extract`) | Extract readable structured sections from PDF and rich document formats |

## Pairing With Sandboxed `execute_code`

For statistical aggregations across larger datasets or programmatic transforms chaining dozens of rows cleanly, combine `csv_inspect` or `json_query` with sandboxed [`execute_code`](/tools/code-execution).

## Related Documentation

- [Database & SQLite Tools](/tools/database-tool)
- [File Operations & Document Extraction](/tools/file-operations)
- [Tools Overview](/tools/overview-tools)
