---
title: Execution Sandboxing & Isolated Code Execution
description: Host OS sandboxes (Apple Seatbelt, Linux Bubblewrap/corebox), 6 active execution backends in multi-backend-executor.ts, and sandbox-gated execute_code RPC limits.
read_when:
  - Isolating shell tools and untrusted scripts on macOS, Linux, Docker, or cloud sandboxes
  - Understanding SandboxMode and multi-backend-executor.ts backend routing
  - Configuring sandbox-gated programmatic execute_code calls
---

# Execution Sandboxing & Isolated Code Execution

CoreBlow isolates shell execution, untrusted scripts, and programmatic multi-step `execute_code` sessions across OS-native sandboxes, locked-down containers, and remote microVMs.

## Host OS Sandboxes (`src/security/os-sandbox.ts`)

- **macOS Apple Seatbelt (`/usr/bin/sandbox-exec`)**: Enforces write-path allowlists (`allowWritePaths`) and protects sensitive user dotfiles (`.coreblow`, `.git/hooks`, `.git/config`, `.zshrc`, `.bashrc`) from unapproved writes or credential harvesting.
- **Linux Bubblewrap (`/usr/bin/bwrap` / `corebox`)**: Mounts read-only host trees inside isolated Linux namespaces (`SandboxMode`: `"off" | "regular" | "auto-allow"`).

## Multi-Backend Execution Router (`src/sandbox/multi-backend-executor.ts`)

| Backend ID | Status | Isolation Model |
| --- | --- | --- |
| `local` | Active | Host shell (`bash`/`sh`) bounded by execution profiles and catastrophic guards |
| `vm_isolate` | Active | In-process Node.js VM isolate (`< 5 ms` cold start) |
| `docker` | Active | `--network=none`, `--read-only`, `--tmpfs /tmp`, `--memory=256m`, CPU quotas |
| `ssh` | Active | Isolated remote workstation or build server over SSH/Tailscale |
| `daytona` | Active | Daytona `PersistentSandboxSession` REST adapter (`DAYTONA_API_KEY`) |
| `e2b` | Active | E2B `PersistentSandboxSession` REST adapter (`E2B_API_KEY`) |
| `modal`, `vercel` | Planned (Fail-Closed) | Fail explicitly with `MODAL_NOT_IMPLEMENTED` / `VERCEL_NOT_IMPLEMENTED` |

## Sandbox-Gated `execute_code` (`src/agents/code-execution/`)

Programmatic multi-step scripts require `assertExecuteCodeSandboxEligible` (`sandboxEnabled: true` over eligible backends such as `corebox`, `docker`, `daytona`, `e2b`, or `vm_isolate`). Code communicates back to CoreBlow solely over a scoped stdio JSON-RPC bridge (`rpc-bridge.ts`) bounded cleanly by default quotas:

- **`50` max RPC tool calls** (`CODE_EXECUTION_MAX_TOOL_CALLS`)
- **`300s` timeout** (`CODE_EXECUTION_TIMEOUT_MS`)
- **`50 KB` stdout** (`CODE_EXECUTION_MAX_STDOUT_BYTES`), **`10 KB` stderr**, and `5 MB` spill limit

## Related Documentation

- [Security Architecture Overview](/guides/security)
- [Paired Nodes & Exec Policy](/user-guide/nodes)
- [Auditing & OWASP Compliance](/guides/security/auditing-and-compliance)
