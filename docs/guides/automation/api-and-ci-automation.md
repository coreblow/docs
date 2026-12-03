---
title: API Scripting and Headless CI/CD Automation
description: Script CoreBlow deterministically from pipelines and bots via POST /tools/invoke, /v1/chat/completions, WebSocket RPC, coreblow agent --local --json, and headless security audits.
read_when:
  - Running headless CoreBlow steps in GitHub Actions, GitLab CI, or Buildkite
  - Scripting Gateway tools and cron schedules from external microservices
  - Enforcing read-only minimal profiles on untrusted CI pull requests
---

# API Scripting and Headless CI/CD Automation

Automate CoreBlow reliably from backend services and CI/CD runners without interactive TTY prompts using deterministic `--json` CLI outputs, direct HTTP tool invocation, and OpenAI-compatible SDKs.

## 1. Headless CI/CD Pipelines (`--local` & `--json`)

Export `CI=true`, `COREBLOW_GATEWAY_TOKEN` (if talking to a remote Gateway), and scoped provider environment variables (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`) as encrypted pipeline secrets:

```bash
# Run standalone agent analysis over a repository diff cleanly in CI
coreblow agent \
  --local \
  --message "Summarize breaking API changes in git diff origin/main...HEAD" \
  --json > agent-report.json

# Run deterministic config and security gates
coreblow config validate --json
coreblow security audit --json
coreblow channels status --json
```

> [!IMPORTANT]
> When running automated agents over untrusted pull requests in CI, restrict tool authority using `tools.profile: "minimal"` alongside containerized workspace isolation so repository inputs cannot spawn arbitrary host commands or dump CI environment variables.

## 2. Synchronous Tool Invocation (`POST /tools/invoke`)

Invoke registered tools directly over HTTP (`2 MB` payload cap) honoring Gateway RBAC, sandbox rules, and tool profiles:

```bash
curl -sS http://127.0.0.1:19496/tools/invoke \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tool": "sessions_list",
    "action": "json",
    "args": {},
    "sessionKey": "agent:main:main"
  }'
```

## 3. OpenAI SDKs & WebSocket Control RPC

Point existing OpenAI client scripts at `http://127.0.0.1:19496/v1` (passing `$COREBLOW_GATEWAY_TOKEN` as the API key) or connect automated controllers to `ws://127.0.0.1:19496` for `cron.list`, `cron.add`, `cron.run`, `sessions.list`, and `agent` RPC calls.

## Related Documentation

- [Gateway HTTP & OpenAI API](/user-guide/gateway/http-and-openai-api)
- [Execution Sandboxing](/guides/security/sandboxing)
- [Agent CLI Reference](/cli/agent)
