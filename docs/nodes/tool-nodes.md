---
title: Node Tool Execution & Exec Policy
description: System-run allowlists, shell-wrapper approval enforcement, sanitized environments, and browser proxy routing in src/node-host/.
---

# Node Tool Execution & Exec Policy

Every command routed to a paired Node Host passes through `evaluateSystemRunPolicy` (`src/node-host/exec-policy.ts`) and environment sanitization before spawning child processes.

## Strict Shell Wrapper & Allowlist Guards

`formatSystemRunAllowlistMissMessage` and `evaluateSystemRunPolicy` defend paired nodes against indirect shell injection:

- **Default fail-closed denial**: If `security=deny`, execution rejects immediately with `eventReason: "security=deny"`.
- **Shell wrapper protection**: Running `sh`, `bash`, `zsh -c`, or Windows `cmd.exe /c` wrappers triggers `shellWrapperBlocked` / `windowsShellWrapperBlocked` — requiring explicit `allow-once` or `allow-always` operator approval (`ask: "on-miss"` or `"always"`).
- **Allowlist evaluation (`invoke-system-run-allowlist.ts`)**: Verified binaries match exact resolved executable paths before execution proceeds.

## Browser Proxy & Exec Approvals Delegation

Besides `NODE_SYSTEM_RUN_COMMANDS`, Node Hosts expose `NODE_EXEC_APPROVALS_COMMANDS` (allowing the Gateway to read and update per-node allowlists remotely via `exec.approvals.node.get` and `exec.approvals.node.set`) and `NODE_BROWSER_PROXY_COMMAND` when browser tools run on a remote companion desktop.

## Related Documentation

- [Node Host Overview](/nodes/overview-nodes)
- [Paired Agent Nodes](/nodes/agent-nodes)
- [Admin API](/api/admin-api)
