---
title: Resource Usage & Storage Management
description: Understand memory, CPU, SQLite WAL storage, media cache bounds, and log size caps across CoreBlow
---

# Resource Usage & Storage Management

CoreBlow is designed to run comfortably on modest hosts (`1–2 vCPU`, `2 GB RAM` for Gateway-only setups), while enforcing strict caps on logs, media uploads, and sandboxed subprocesses.

## Default Storage & Resource Bounds

| Subsystem | Location / Mechanism | Default Bounds |
| --- | --- | --- |
| **Cory 4-Layer Memory & State** | `~/.coreblow/` (`COREBLOW_STATE_DIR`) | Local SQLite WAL indexes & JSON session transcripts |
| **Log Files** | `src/logging/logger.ts` | Automatic file size cap enforcement prevents unbounded disk fill |
| **Inbound Media Bounds** | `src/media/constants.ts` | Images `6 MiB`, Audio `16 MiB`, Video `16 MiB`, Documents `100 MiB` |
| **Debounce Buffer** | `src/auto-reply/inbound-debounce.ts` | Max `2048` tracked debounce keys in memory |
| **Thread Bindings** | `src/channels/thread-bindings.ts` | Default `24h` idle timeout, max `100` bindings per channel |

## Keeping Footprints Small Over Time

- Enable session context compaction so infinite conversations do not grow linearly in prompt cost.
- Prune temporary Chromium / Playwright downloads and old exported trajectories when running on compact VPS or Raspberry Pi SD cards.

## Related Pages

- [Channel Media Handling](/channels/channel-media-handling) — Media size validation & cleanup
- [Scaling Guide](/start/scaling-guide) — Sizing Node Hosts and Gateway resources
