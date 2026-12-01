---
title: Authorization & Scopes
description: Operator scope enforcement (METHOD_SCOPE_GROUPS), Persistent RBAC bindings (rbac.db), and tool access profiles in CoreBlow.
---

# Authorization & Scopes

After authentication establishes identity, CoreBlow authorizes every RPC call, HTTP admin request, and tool invocation against least-privilege capability scopes and RBAC bindings.

## Gateway Operator Scopes (`METHOD_SCOPE_GROUPS`)

WebSocket RPC methods fail closed unless the authenticated caller holds the required `operator.*` scope:

- `operator.read`: Read-only telemetry (`health`, `status`, `models.list`, `commands.list`, `logs.tail`, `usage.status`, `goals.list`, `kanban.list`).
- `operator.write`: Turn execution and task state (`agent`, `send`, `chat.send`, `chat.abort`, `goals.set`, `kanban.create`, `sessions.send`).
- `operator.admin`: Privileged mutations (`config.set`, `config.apply`, `secrets.reload`, `exec.approvals.set`, `cron.add`, `agents.create`).
- `operator.approvals` / `operator.pairing`: Resolving host execution prompts and approving companion device pairing.

Unclassified RPC methods default to deny (`403 Forbidden`).

## Tool Access Profiles & RBAC Persistence

In addition to Gateway RPC scopes, `tool-profiles.ts` constrains agent runtime capabilities (`full`, `read-only`, `no-exec`, `minimal`, `coding`, `messaging`), while `PersistentRbacStore` (`rbac.db`, mode `0600`) binds principals cleanly across `owner`, `admin`, `operator`, and `viewer` roles.

## Related Documentation

- [Role-Based Access Control (RBAC)](/security/rbac)
- [Permissions Reference](/reference/permissions-reference)
- [Admin API](/api/admin-api)
