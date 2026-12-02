---
title: Plugin API
description: Authoring, validating, auditing, and registering CoreBlow plugins, MCP bridges, and UI/skill capabilities.
---

# Plugin API

The CoreBlow Plugin API lets developers package tools, hooks, lifecycle services, AST-audited skills, and Web Control UI views into versioned plugin bundles.

## Core Plugin Manifest (`coreblow.plugin.json`)

Every plugin declares a canonical `coreblow.plugin.json` manifest at its package root:

- `id`: Canonical kebab-case plugin identifier matching its `extensions/<id>` directory and `@coreblow/<id>` npm name.
- `configSchema`: Strict schema validated by the Gateway on startup and during `config.apply`.
- `skills` / `hooks` / `channels`: Declared capability surfaces validated before runtime loading.

## Runtime Registration Hooks

Plugins export a setup function receiving `CoreBlowPluginApi` to register:

- **Gateway RPC methods** (`api.registerGatewayMethod(name, handler)`) mapped explicitly into `METHOD_SCOPE_GROUPS` (`operator.read`, `operator.write`, or `operator.admin`).
- **HTTP routes** (`api.registerHttpRoute({ path, auth, match, handler })`).
- **Agent tools** wrapped by Gateway approval policies (`exec.approvals.*`) and SSRF network guards.
- **Native Chat UI Views** rendered cleanly through `/api/corehub/chat-views/render`.

## Skill AST Security Guard & Storefront Flows

Before user-submitted or learned skills run inside an agent workspace, CoreBlow validates source files using `auditSkillSecurity` (`POST /api/corehub/skills/audit`). Learned trajectories and curated skill workflows are inspected and locked via:

- `GET /api/corehub/skills/learned`
- `POST /api/corehub/skills/ingest`
- `POST /api/corehub/skills/outcome`
- `POST /api/corehub/skills/lock`

Inspect active plugin states anytime with `coreblow plugins list` or `coreblow plugins doctor`.

## Related Documentation

- [Extension API](/api/extension-api)
- [Skill Browser](/user-guide/web-control-ui)
- [Extension Manager](/user-guide/web-control-ui)
