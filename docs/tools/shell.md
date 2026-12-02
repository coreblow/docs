---
title: Shell & 8-Backend Execution Tools
description: Terminal command execution (terminal, process_inspect, process_kill), OS sandboxes (Seatbelt/bwrap), exec.approvals, and 8 execution backends in CoreBlow.
---

# Shell & 8-Backend Execution Tools

CoreBlow routes command execution tools (`terminal`, `sandbox_backends`, `process_inspect`, `process_kill`, `env_inspect`, `port_wait`) through host approval gates (`exec.approvals.*`), OS sandboxes (`sandbox-exec` / `bwrap`), and its multi-backend execution router.

## Approval Policies & Shell Safety

- **Host allowlists & interactive prompts**: Unlisted commands pause cleanly on `exec.approval.requested` (`chat` inline modal or `coreblow approvals`), letting operators choose **Allow Once**, **Allow Always**, or **Deny**.
- **Catastrophic & shell-wrapper guards**: Paired Node Hosts reject unexpected `sh -c` / `cmd.exe /c` wrappers on allowlist-miss unless explicitly approved (`SYSTEM_RUN_DENIED: allowlist miss`).
- **OS Sandboxing (`os-sandbox.ts`)**: Wraps shell execution in Apple Seatbelt (macOS) or Bubblewrap (Linux) while shielding `.coreblow/.env` and `.git/hooks` from unintended writes.

## 8-Backend Sovereign Execution Router

Inspect configured backends (`local`, `vm_isolate`, `docker`, `ssh`, `daytona`, `e2b`, plus fail-closed `modal`/`vercel` stubs) dynamically using `sandbox_backends`.

## Related Documentation

- [Execution Sandboxing](/guides/security/sandboxing)
- [Sandboxed `execute_code` Tool](/tools/code-execution)
- [Node Tool Execution & Exec Policy](/user-guide/nodes)
