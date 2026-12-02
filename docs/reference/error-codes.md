---
title: Security & Execution Error Codes
description: Fail-closed security, RBAC, vault origin, sandbox backend (*_NOT_IMPLEMENTED), and code-execution error codes in CoreBlow.
---

# Security & Execution Error Codes

Machine-readable error codes and rejection signatures emitted when security boundaries, sandbox checks, or skill locks block an operation.

## Sandbox, Execution & Policy Error Codes

| Error Code / Prefix | Component | Trigger Condition |
| :--- | :--- | :--- |
| `DAYTONA_NOT_IMPLEMENTED` / `MODAL_NOT_IMPLEMENTED` / `VERCEL_NOT_IMPLEMENTED` | `multi-backend-executor.ts` | Unconfigured or unimplemented cloud MicroVM backend (`modal`, `vercel` fail closed) |
| `SYSTEM_RUN_DENIED: allowlist miss` | `node-host/exec-policy.ts` | Command missing from paired node allowlist or blocked shell wrapper (`sh -c`, `cmd.exe /c`) |
| `SKILL_LOCKED` | `skill-synthesizer-service.ts` | Attempted mutation or rollback of a human-certified locked skill (`locked: true`) |
| `[OWASP ASI01] Trust Zone Violation` | `trust-zones.ts` | Lower Trust Zone (`0`/`1`) attempted restricted memory or operator mutation |
| `pin_first_board_resolution` | `kanban-db.ts` | Pinned worker (`COREBLOW_KANBAN_DB`) attempted switching Kanban boards |

## Gateway HTTP & RPC Security Rejections

- `400 Bad Request`: Passing `?token=` in `/hooks/*` query strings (`createHooksRequestHandler`).
- `401 Unauthorized`: Invalid or absent Gateway Bearer token (`sendUnauthorized`).
- `403 Forbidden`: Insufficient `operator.*` scope (`sendMissingScopeForbidden`), `checkBrowserOrigin` rejection, or `PersistentRbacStore` fail-closed denial.
- `429 Too Many Requests`: Sliding-window auth brute-force lockout or `/hooks/*` `20`/`60s` rate ceiling.

## Related Documentation

- [Error Format Reference](/reference/error-format)
- [HTTP Status Codes](/reference/status-codes)
- [Execution Sandboxing](/guides/security/sandboxing)
