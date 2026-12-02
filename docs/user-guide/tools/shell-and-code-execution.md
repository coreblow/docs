---
title: "Shell, Approvals & Sandboxed execute_code"
description: "Execute shell tasks with host exec approvals (terminal, process_inspect) and sandbox-gated programmatic execute_code scripts across 8 backends."
read_when:
  - Running shell tools cleanly behind exec.approvals
  - Understanding execute_code 50-call and 300s RPC bridge quotas
---

# Shell, Approvals & Sandboxed execute_code

Execute shell tasks with host exec approvals (terminal, process_inspect) and sandbox-gated programmatic execute_code scripts across 8 backends.

## Shell & 8-Backend Execution Tools

CoreBlow routes command execution tools (`terminal`, `sandbox_backends`, `process_inspect`, `process_kill`, `env_inspect`, `port_wait`) through host approval gates (`exec.approvals.*`), OS sandboxes (`sandbox-exec` / `bwrap`), and its multi-backend execution router.

### Approval Policies & Shell Safety

- **Host allowlists & interactive prompts**: Unlisted commands pause cleanly on `exec.approval.requested` (`chat` inline modal or `coreblow approvals`), letting operators choose **Allow Once**, **Allow Always**, or **Deny**.
- **Catastrophic & shell-wrapper guards**: Paired Node Hosts reject unexpected `sh -c` / `cmd.exe /c` wrappers on allowlist-miss unless explicitly approved (`SYSTEM_RUN_DENIED: allowlist miss`).
- **OS Sandboxing (`os-sandbox.ts`)**: Wraps shell execution in Apple Seatbelt (macOS) or Bubblewrap (Linux) while shielding `.coreblow/.env` and `.git/hooks` from unintended writes.

### 8-Backend Sovereign Execution Router

Inspect configured backends (`local`, `vm_isolate`, `docker`, `ssh`, `daytona`, `e2b`, plus fail-closed `modal`/`vercel` stubs) dynamically using `sandbox_backends`.

## Sandboxed execute_code Tool (PTC)

`execute_code` (`src/agents/code-execution/tool.ts`, `sandbox-gate.ts`, `rpc-bridge.ts`) enables programmatic multi-step script execution inside an isolated sandbox where code calls host-approved session tools cleanly over a scoped JSON-RPC bridge.

### Fail-Closed Sandbox Gate (`assertExecuteCodeSandboxEligible`)

CoreBlow refuses to execute `execute_code` on unsandboxed hosts (`sandboxEnabled` must be `true`). Supported execution backends include `corebox` (`bwrap`), hardened `docker` (`--network=none`, `--read-only`, `--tmpfs /tmp`), `vm_isolate`, `daytona`, and `e2b`.

### Resource Caps & Scoped RPC Bridge (`rpc-bridge.ts`)

| Safeguard | Default Ceiling | Constant |
| :--- | :--- | :--- |
| Max RPC tool calls per invocation | `50` calls | `CODE_EXECUTION_MAX_TOOL_CALLS` |
| Execution timeout | `300,000 ms` (`300s`) | `CODE_EXECUTION_TIMEOUT_MS` |
| Captured stdout / stderr | `50 KB` stdout / `10 KB` stderr | `CODE_EXECUTION_MAX_STDOUT_BYTES`, `CODE_EXECUTION_MAX_STDERR_BYTES` |
| Overflow spill file cap | `5 MB` | `CODE_EXECUTION_MAX_SPILL_BYTES` |

Only tools matching the active session allowlist can be invoked across the scoped bridge, keeping recursive loops and unauthorized host tools completely blocked.

## Related Documentation

- [Execution Sandboxing](/guides/security/sandboxing)
- [Sandbox CLI](/cli/sandbox)
