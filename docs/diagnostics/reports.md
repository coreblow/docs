---
title: Diagnostic & Cron Reports
description: Export structured JSON reports for sessions, cron runs, trajectories, security audits, and health checks
---

# Diagnostic & Cron Reports

Every core inspection command in CoreBlow supports clean `--json` serialization so operators and automation pipelines can archive audit snapshots, inspect cron histories, and export session trajectories.

## Key Report Commands

| Report Type | Command | Output Contents |
| --- | --- | --- |
| **System Health & Channels** | `coreblow status --all --json` | Gateway state, OS/Node versions, channel summaries, and sessions |
| **Security Posture** | `coreblow security audit --json` | Config safety findings, SecretRef coverage, and sandbox checks |
| **Cron Execution History** | `coreblow cron runs --id <jobId> --json` | Run outcomes (`ok \| error \| skipped`), token usage, and delivery status |
| **TaskFlow History** | `coreblow flows list --json` | Active and historical workflow statuses & child tasks |
| **Agent Trajectories** | `coreblow export-trajectory` | Structured trajectory export for replay or `corebench` evaluation |

## Related Pages

- [Auditing](/diagnostics/auditing) — Security and fleet audit gates
- [CLI: export-trajectory](/cli/export-trajectory) — Exporting agent session trajectories
- [CI/CD Automation](/automation/ci-cd) — Consuming JSON reports in pipelines
