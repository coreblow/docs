---
title: File Operations & Document Extraction Tools
description: Boundary-safe read_file, write_file, patch, multi_patch, search_files, archive_ops, and extensions/document-extract in CoreBlow.
---

# File Operations & Document Extraction Tools

CoreBlow's filesystem toolset balances expressive editing ergonomics with canonical path containment (`safe-path.ts` / `PathJail`) and automatic pre-mutation rollback checkpoints (`CheckpointManager`).

## Native Filesystem & Document Tools

| Tool | Responsibility |
| :--- | :--- |
| `read_file`, `list_dir`, `file_stat`, `file_tree`, `search_files` | Read slices, traverse directories cleanly, inspect metadata, and grep workspaces |
| `write_file`, `patch`, `multi_patch` | Write or patch workspace files with automatic pre-mutation `CheckpointManager` backups (`/rollback`) |
| `archive_ops` | Inspect and manage archive bundles cleanly within workspace bounds |
| `pdf_extract` (`extensions/document-extract`) | Extract structured text from PDF and office documents safely for RAG and Q&A |

## Containment & Rollback Safeguards

- **Canonical boundary checks (`resolveBoundaryPath`)**: Rejects `../` traversal and out-of-root symlinks cleanly.
- **Instant `/rollback` recovery**: Every file write or patch stores a SHA-256 content checkpoint snapshot under `~/.coreblow/checkpoints/` so operators can undo unwanted mutations cleanly via `/rollback` or `/rewind`.

## Related Documentation

- [Tools Overview](/tools/overview-tools)
- [Execution Sandboxing](/guides/security/sandboxing)
- [Slash Commands Reference](/tools/slash-commands)
