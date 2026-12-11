---
title: "Architecture Overview"
description: "CoreBlow 12-service isolated microkernel with deterministic pipelines, CoreFlow orchestration, Cory 4-layer memory, sandboxing boundaries, and satellite fleet."
read_when:
  - Understanding CoreBlow's 12-service microkernel and runtime layers
---

# CoreBlow Gateway — Architecture Overview

## System Architecture

CoreBlow is a self-hosted AI Agent-OS and Enterprise Gateway built on a **12-service isolated microkernel** in TypeScript (`src/gateway/microkernel-services.ts`). Stateful authorities (SQLite WAL ledgers, CoreHub tier policies, CoreFlow orchestration, browser cleanup, and registries) stay behind explicit `GatewayService` boundaries, while hot paths (prompt assembly, RRF ranking, SSE streaming, model routing, and skill distillation) execute as pure deterministic data pipelines.

```
+------------------------------------------------------------------------+
|                         CoreBlow Control Plane                         |
+------------------------------------------------------------------------+
|                   12-Service Isolated Microkernel                      |
|  * provider-runtime        * tool-runtime        * cory-memory         |
|  * rag-runtime             * browser-runtime     * cory-skill-synthesizer |
|  * voice-runtime           * extension-tier-policy * corehub-app-store |
|  * war-room-orchestrator   * cory-knowledge-scribe * pr-workflow-orchestrator |
+------------------------------------------------------------------------+
|                  Runtime & Security Sandbox Layer                      |
|  * macOS Seatbelt (sandbox-exec)  * Linux Bubblewrap / Docker Containers |
|  * Cloud MicroVMs                 * per-channel-peer DM Scope          |
|  * AST Skill Guard & SSRF Guards  * JSONL Transcripts & Audit Logs     |
+------------------------------------------------------------------------+
```

## The 12-Service Microkernel (`ServiceRegistry`)

Every service registers explicitly with deterministic topological boot dependencies (`topologicalOrder()`) in `src/gateway/microkernel-services.ts` and tears down safely in reverse order:

| Service ID | Dependencies | Role |
| :--- | :--- | :--- |
| `provider-runtime` | `—` | AI model provider registry, adaptive routing, and credential failover |
| `voice-runtime` | `—` | Text-to-speech (`TtsEngine`) and voice wake runtime |
| `extension-tier-policy` | `—` | Enforces Core vs. CoreHub on-demand capability boundaries |
| `rag-runtime` | `provider-runtime` | Document loading, recursive chunking, and MMR retrieval pipeline |
| `tool-runtime` | `provider-runtime` | Native tool registry, policy enforcement, and execution dispatch |
| `cory-memory` | `provider-runtime` | Local-first Cory 4-layer Markdown + SQLite WAL/FTS5 memory (never CoreHub-dependent) |
| `corehub-app-store` | `extension-tier-policy` | CoreHub storefront catalog, user consent gates, staging, and rollback |
| `browser-runtime` | `tool-runtime` | Managed Playwright/CDP browser session lifecycle and cleanup |
| `cory-skill-synthesizer` | `cory-memory` | EvoLoop `SKILL.md` V2 synthesizer, Wilson scorer, and 3-gate AST guard |
| `war-room-orchestrator` | `cory-skill-synthesizer`, `provider-runtime` | CoreFlow specialist multi-agent coordination and Kanban DAG |
| `cory-knowledge-scribe` | `cory-memory`, `cory-skill-synthesizer` | Background decision wiki compilation and prepared zero-stall compaction |
| `pr-workflow-orchestrator` | `tool-runtime`, `war-room-orchestrator` | Deterministic 5-gate verification runner with 2-retry circuit breaker |

## Optional Rust Native Acceleration and Execution Sidecar

CoreBlow pairs its TypeScript microkernel with two optional, 100% pure-Rust (zero C/C++ bindings) components that accelerate hot paths and isolate command execution while preserving full pure-TypeScript fallback compatibility:

- **`@coreblow/native` N-API v9 Acceleration (`crates/coreblow-native`, `packages/native/index.ts`)**: Provides five native hot-path modules behind a single typed loader (`loadCoreBlowNative()`):
  - **`fs_pinned`**: Descriptor-pinned Unix `*at` file writes (`pinnedWriteFile`).
  - **`audio_dsp`**: Sinc PCM resampling (`resamplePcm`) and G.711 μ-law codecs (`pcmToMulaw`, `mulawToPcm`), also resolved directly by `extensions/voice-call/src/telephony-audio.ts`.
  - **`memory_engine`**: Binary `f32` vector serialization (`encodeF32VectorsBinary`, `decodeF32VectorsBinary`) and batch cosine top-K similarity search (`cosineSimilarityF32`, `batchCosineTopK`).
  - **`security_scan`**: ReDoS-free `AhoCorasick` + `RegexSet` secret redaction (`redactSecretsFast`, `redactDynamicSecretsFast`).
  - **`archive_safe`**: Streaming `.zip`, `.tar`, and `.tar.gz` extraction (`extractArchiveSafe`) with path-traversal, symlink, entry-count, and extracted-size guards.
- **Per-Triple Prebuilt Resolution & Transparent TypeScript Fallback**: `resolveNativePlatformTriple()` maps the host OS, CPU architecture, and Linux libc (`glibc` vs. `musl`) to one of 8 prebuilt package targets (`@coreblow/native-darwin-arm64`, `@coreblow/native-darwin-x64`, `@coreblow/native-linux-x64-gnu`, `@coreblow/native-linux-x64-musl`, `@coreblow/native-linux-arm64-gnu`, `@coreblow/native-linux-arm64-musl`, `@coreblow/native-win32-x64-msvc`, `@coreblow/native-win32-arm64-msvc`), checking for a local `coreblow-native.<triple>.node` artifact before resolving the platform package. If no prebuilt binary is installed—or if `COREBLOW_DISABLE_NATIVE=1` (`true` / `yes`) is set—all callers fall back automatically to pure TypeScript.
- **`coreblow-execd` Rust Sandbox Sidecar (`crates/coreblow-execd`, `src/execution/execd-client.ts`)**: Bundled alongside per-triple `@coreblow/native-<triple>` packages to run sandboxed shell commands over length-prefixed binary stdio framing with OS-native isolation and automatic fallback to TypeScript OS sandboxing (see [Execution Sandboxing & Isolated Code Execution](/guides/security/sandboxing)).

## Related Documentation

- [Microkernel Design](/user-guide/architecture)
- [Execution Sandboxing & Isolated Code Execution](/guides/security/sandboxing)
- [CoreFlow Orchestration](/user-guide/coreflow-microkernel)
- [Cory 4-Layer Memory](/user-guide/memory-and-rag)
- [EvoLoop Cognitive Skills](/user-guide/tools-and-skills)
