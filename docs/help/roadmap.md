---
title: Public Roadmap & Architecture Pillars
description: Active CoreBlow platform priorities across CoreFlow, Cory memory, omni-platform clients, and CoreHub ecosystem
---

# Public Roadmap & Architecture Pillars

CoreBlow engineering focuses on keeping a local-first, sovereign autonomous agent runtime fast, secure, and auditable across **12 active public repositories** (`scripts/fleet/fleet-manifest.json`).

## Core Strategic Pillars

1. **Gateway Control Plane & CoreFlow Orchestration:** 12-service internal microkernel, TaskFlows (`coreblow flows`), ACP coding harnesses, and resilient cron/heartbeat scheduling.
2. **Cory 4-Layer Local Memory & EvoLoop:** Durable SQLite WAL + vector/FTS5 recall paired with safe, observable skill evolution.
3. **Security & Verification:** Default-closed DM Pairing Guard, Docker and Linux Bubblewrap (`corebox`) sandboxing, non-plaintext `SecretRef`, and OWASP Agentic AI policy auditing via `coreblow/trust`.
4. **Omni-Platform Clients:** **CoreBlow Studio Desktop** (`apps/desktop/` across macOS, Linux, Windows), native **Android** (`apps/android/`), Web Control UI (`ui/`), Go **CoreChat** (`coreblow/corechat`), and macOS **CoreBar** (`coreblow/corebar`).
5. **CoreHub Ecosystem & Benchmarks:** Verified public plugin marketplace (`coreblow/corehub`) and continuous regression/eval benchmarking via `coreblow/corebench` (`32` agent scenarios).

Follow live progress in [GitHub Discussions](https://github.com/coreblow/coreblow/discussions) and release changelogs on [GitHub Releases](https://github.com/coreblow/coreblow/releases).
