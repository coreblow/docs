---
title: Web Dashboard (Overview & Operations)
description: CoreBlow Control UI overview tab, Gateway reconnect card, Emergency Stop toggle, Runtime Posture chips, and /goal contract manager.
---

# Web Dashboard

The **Overview** tab (`overview`) gives operators a unified live cockpit across Gateway connectivity, safety controls, Runtime Posture safeguards, scheduled tasks, and persistent `/goal` execution contracts.

## Gateway Connection & Quick Controls

Inspect active Gateway URL, shared token inputs, live protocol version (`gatewayVersion` from `hello-ok`), and real-time `Online` / `Offline` status chips. Trigger manual reconnects cleanly after editing connection parameters, or inspect **Channels** (`channels`), **Sessions** (`sessions`), **Cron** (`cron`), and **AI Agents** (`aiAgents`) status tiles at a glance.

## Emergency Stop & Runtime Posture

- **Emergency Stop (E-Stop)**: One-click safety toggle backed by `POST /api/corehub/system/estop` halts active tool execution and agent loops immediately across the Gateway until reset.
- **Runtime Posture Indicators**: Displays live architectural posture badges directly on the dashboard:
  - `dmScope: per-channel-peer` (isolated external DM sessions)
  - `SQLite WAL + FTS5` (Cory local hybrid memory store)
  - `AST Skill Guard` (`auditSkillSecurity` static skill scanning)
  - `MCP Sovereign Bridge` (governed MCP server integration)

## Autonomous `/goal` Contract Manager

Manage long-running autonomous goals from the Overview goal drawer (`goals.list`, `goals.set`, `goals.cancel` over WebSocket RPC): inspect progress metrics, monitor active CoreFlow runs, or cancel queued goals cleanly alongside live Kanban board state.

## Stats Grid & Multi-Locale Switcher

Inspect active counts for paired instances, sessions, cron schedules, and recent events alongside an instant UI locale switcher and direct links into **Logs** (`logs`) and **Debug** (`debug`).

## Related Documentation

- [Web Control UI](/web/web-ui)
- [Admin API](/api/admin-api)
- [Gateway Monitoring](/gateway/monitoring)
