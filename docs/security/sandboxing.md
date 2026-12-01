---
title: Execution Sandboxing
description: OS sandboxes (Apple Seatbelt, Bubblewrap), Docker hardening (--read-only, --tmpfs /tmp), 6 active execution backends, and sandbox-gated execute_code.
---

# Execution Sandboxing

CoreBlow isolates shell execution, untrusted scripts, and programmatic tool calling across OS-level sandboxes, hardened Docker containers, persistent cloud MicroVMs, and a sandbox-gated `execute_code` bridge.

## Host OS Sandboxes (`src/security/os-sandbox.ts`)

- **macOS Apple Seatbelt (`/usr/bin/sandbox-exec`)**: Restricts filesystem writes (`allowWritePaths`), protects sensitive home configs (`.coreblow`, `.git/hooks`, `.git/config`, `.zshrc`, `.bashrc`), and blocks unauthorized credential reads.
- **Linux Bubblewrap (`/usr/bin/bwrap` / `corebox`)**: Mounts minimal read-only root trees inside isolated namespaces (`SandboxMode`: `"off" | "regular" | "auto-allow"`).

## Multi-Backend Execution Router (`src/sandbox/multi-backend-executor.ts`)

| Backend ID | Status | Isolation Characteristics |
| :--- | :--- | :--- |
| `local` | Active | Host shell (`bash`/`sh`) bounded by execution profiles and catastrophic guards |
| `vm_isolate` | Active | In-process Node.js VM isolate (`< 5 ms` cold start) |
| `docker` | Active | `--network=none`, `--read-only`, `--tmpfs /tmp`, `--memory=256m`, CPU caps |
| `ssh` | Active | Isolated remote host execution over SSH / Tailscale |
| `daytona` | Active | Daytona `PersistentSandboxSession` REST adapter (`DAYTONA_API_KEY`) |
| `e2b` | Active | E2B `PersistentSandboxSession` REST adapter (`E2B_API_KEY`) |
| `modal`, `vercel` | Planned (Fail-Closed) | Return explicit `MODAL_NOT_IMPLEMENTED` / `VERCEL_NOT_IMPLEMENTED` errors |

## Sandbox-Gated `execute_code` (`src/agents/code-execution/`)

Programmatic multi-step scripts require `assertExecuteCodeSandboxEligible` (`sandboxEnabled: true`, supported backends including `corebox`, `docker`, `daytona`, `e2b`, `vm_isolate`), communicating back to the host solely through a scoped stdio JSON-RPC bridge (`rpc-bridge.ts`) bounded at **`50` tool calls** (`CODE_EXECUTION_MAX_TOOL_CALLS`), **`300s` timeout** (`CODE_EXECUTION_TIMEOUT_MS`), **`50 KB` stdout** (`CODE_EXECUTION_MAX_STDOUT_BYTES`), **`10 KB` stderr**, and `5 MB` spill files.

## Related Documentation

- [CoreBlow Security Model](/security-model)
- [Gateway Deployment](/gateway/deployment)
- [Security Hardening Checklist](/start/security-hardening)
