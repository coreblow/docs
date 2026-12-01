---
title: CI/CD Automation
description: Run non-interactive CoreBlow checks, structured JSON agent turns, and headless diagnostics inside CI/CD pipelines
---

# CI/CD Automation

CoreBlow supports deterministic, non-interactive execution inside GitHub Actions, GitLab CI, Buildkite, and self-hosted runners using machine-readable `--json` outputs and headless environment authentication.

## Non-Interactive Environment Variables

Set these variables in CI environments to avoid interactive TTY prompts or credential popups:

| Variable | Effect |
| --- | --- |
| `CI=true` | Suppresses interactive spinners and color escapes where appropriate |
| `COREBLOW_GATEWAY_TOKEN` | Authenticates CLI subcommands against an external/service Gateway without prompting |
| Provider keys (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, etc.) | Supplies stateless model credentials cleanly via CI secrets |

## Running Headless Agent Steps (`--json`)

Use `--local` (standalone embedded execution) or point at a running Gateway container, and request structured JSON output for downstream parsing:

```bash
coreblow agent \
  --local \
  --message "Summarize breaking API changes in git diff origin/main...HEAD" \
  --json > agent-report.json
```

## Non-Interactive Verification Commands

Include built-in CoreBlow health and security audit commands in deployment pipelines:

```bash
coreblow config validate --json
coreblow security audit --json
coreblow channels status --json
```

> **Security Tip:** In automated CI workflows running over untrusted pull requests, run agent steps with read-only tool profiles (`tools.profile: "minimal"`) and sandboxed workspace isolation so untrusted repository content cannot execute arbitrary commands or leak CI secrets.

## Related Pages

- [CLI: agent](/cli/agent) — Standalone and Gateway-routed `--json` options
- [CLI: security](/cli/security) — Automated `coreblow security audit` checks
- [Security & Sandboxing](/security) — Read-only profiles and untrusted-input isolation
