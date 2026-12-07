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

Shell execution in `Workspace` and `Guarded` execution profiles applies kernel-level OS write isolation by default (`enableOsSandbox !== false`), enabling `denyReadCredentials: true` and `allowToolchainCaches: true`. `GET /api/corehub/security/status` reports runtime sandbox availability (`seatbelt`, `bwrap`, or `none`):

- **macOS Apple Seatbelt (`/usr/bin/sandbox-exec`)**: Restricts filesystem writes to the active workspace (`cwd`), temporary directories (`/tmp`, `/private/tmp`), explicit `allowWritePaths`, and developer toolchain caches (`~/.npm`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.bun`, `~/.cargo`, `~/.cache`, `~/Library/Caches`, `~/Library/pnpm`). All profile paths are S-expression escaped (stripping control characters and escaping quotes/backslashes), protected paths (`.coreblow`, `.git/hooks`, `.git/config`, `.zshrc`, `.bashrc`, `.bash_profile`, `.profile`, `.coreblow/.env`) remain write-denied even inside `cwd`, and `denyReadCredentials` blocks reads from `~/.ssh`, `~/.aws`, `~/.gnupg`, `~/.kube`, and `~/.coreblow/credentials`.
- **Linux Bubblewrap (`/usr/bin/bwrap` / `corebox`)**: Mounts the host root read-only (`--ro-bind / /`), binds `cwd`, `/tmp`, and existing toolchain caches writable using POSIX single-quoted path arguments, re-binds protected workspace dotfiles read-only, and shadows credential directories (`--tmpfs`) when `denyReadCredentials` is enabled (`SandboxMode`: `"off" | "regular" | "auto-allow"`).
- **Exclusions & Fallback**: Single-command container CLI invocations (`docker`, `docker *`, `podman`, `podman *`) are excluded by default so container runtimes manage their own isolation. Any command containing shell chaining, redirection, newlines, or substitution metacharacters (`&&`, `||`, `;`, `|`, `>`, `<`, `$()`, backticks, `\n`, `\r`) is **never** excluded. When no OS sandbox engine is available, execution falls back to path-guarded mode unless `failIfUnavailable: true` is set.

## Smart Risk Reviewer & Loop Circuit Breakers (`src/security/smart-approval.ts`)

Every shell tool call passes through `classifyCommandRisk` and runtime loop bounds before execution:

- **Four-Tier Risk Classification & Strict Allowlist Matching**: Commands are classified into `safe`, `flagged`, `manual-only` (such as destructive or UI-automating `osascript`/`osacompile`), or `hardline` (invisible Unicode/bidirectional control characters, `rm -rf /`, `rm -rf ~`, `mkfs`, raw `dd` wipes, fork bombs, `chmod -R 777 /`, PowerShell `Format-Volume`/`Clear-Disk`, and operator `commandDenylist` entries). Operator `commandAllowlist` bypasses require `matchesAllowlistSafely`, which rejects `$()`, backticks, `<()`, and `>()` and splits on `[|;&\r\n]+` so every chained or multiline subcommand must independently match the allowlist.
- **Auxiliary LLM Risk Review (`evaluateSmartCommandRisk`)**: In `Guarded` mode (for non-allowlisted commands) and `Workspace` mode (for `flagged` commands), unquoted `#` shell comments are stripped before sending the command (`temperature: 0`, `max_tokens: 16`, `6000 ms` timeout) for a single-word verdict: `APPROVE`, `DENY`, or `ESCALATE`. Timeouts, HTTP errors, and unparseable responses fail closed to `ESCALATE` (requiring interactive operator approval).
- **Loop Circuit Breakers & Shared Budget (`src/agents/coreblow-react-engine.ts`)**:
  - **Consecutive-Denial Circuit Breaker**: `recordCommandDenial` tracks consecutive security denials per session and trips after `3` consecutive denials, instructing the agent to stop retrying command variations and consult the operator.
  - **Identical Tool-Failure Circuit Breaker**: `runCoreBlowReActLoop` canonicalizes tool calls and halts the loop after `3` consecutive identical tool failures.
  - **Shared `IterationBudget`**: Bounds total steps across parent ReAct turns and delegated subagents (`Math.max(maxTurns * 3, 16)`, default `maxTurns: 8`).

## Multi-Backend Execution Router (`src/sandbox/multi-backend-executor.ts`)

| Backend ID | Status | Isolation Model |
| --- | --- | --- |
| `local` | Active | Host shell (`bash`/`sh`) bounded by execution profiles and catastrophic guards |
| `vm_isolate` | Active | In-process Node.js VM isolate (`< 5 ms` cold start) |
| `docker` | Active | `--network=none`, `--read-only`, `--tmpfs /tmp`, `--memory=256m`, CPU quotas |
| `ssh` | Active | Isolated remote workstation or build server over SSH/Tailscale (`buildSshArgs` terminates options with `--` and rejects `-`-prefixed or whitespace-containing hosts) |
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
