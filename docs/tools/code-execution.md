---
title: Sandboxed execute_code Tool (PTC)
description: Sandbox-gated execute_code tool with stdio JSON-RPC bridge, allowlist filtering, 50-call, 300s timeout, and 50 KB stdout bounds in CoreBlow.
---

# Sandboxed `execute_code` Tool (PTC)

`execute_code` (`src/agents/code-execution/tool.ts`, `sandbox-gate.ts`, `rpc-bridge.ts`) enables programmatic multi-step script execution inside an isolated sandbox where code calls host-approved session tools cleanly over a scoped JSON-RPC bridge.

## Fail-Closed Sandbox Gate (`assertExecuteCodeSandboxEligible`)

CoreBlow refuses to execute `execute_code` on unsandboxed hosts (`sandboxEnabled` must be `true`). Supported execution backends include `corebox` (`bwrap`), hardened `docker` (`--network=none`, `--read-only`, `--tmpfs /tmp`), `vm_isolate`, `daytona`, and `e2b`.

## Resource Caps & Scoped RPC Bridge (`rpc-bridge.ts`)

| Safeguard | Default Ceiling | Constant |
| :--- | :--- | :--- |
| Max RPC tool calls per invocation | `50` calls | `CODE_EXECUTION_MAX_TOOL_CALLS` |
| Execution timeout | `300,000 ms` (`300s`) | `CODE_EXECUTION_TIMEOUT_MS` |
| Captured stdout / stderr | `50 KB` stdout / `10 KB` stderr | `CODE_EXECUTION_MAX_STDOUT_BYTES`, `CODE_EXECUTION_MAX_STDERR_BYTES` |
| Overflow spill file cap | `5 MB` | `CODE_EXECUTION_MAX_SPILL_BYTES` |

Only tools matching the active session allowlist can be invoked across the scoped bridge, keeping recursive loops and unauthorized host tools completely blocked.

## Related Documentation

- [Execution Sandboxing](/guides/security/sandboxing)
- [Shell & 8-Backend Execution](/tools/shell)
- [Tools Overview](/tools/overview-tools)
