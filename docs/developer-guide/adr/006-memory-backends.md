---
title: "ADR-006: Local-First Cory 4-Layer Memory"
description: "Architectural Decision Record selecting local SQLite WAL, FTS5, and pluggable vector memory for Cory"
read_when:
  - Reviewing architectural rationale for ADR-006: Local-First Cory 4-Layer Memory
---

# ADR-006: Local-First Cory 4-Layer Memory

## Status
Accepted

## Context
Long-lived personal and enterprise agents require durable recall across sessions without forcing mandatory cloud vector databases or vendor lock-in.

## Decision
Implement **Cory 4-Layer Memory** locally on disk using SQLite WAL + hybrid keyword/vector indexing (`sqlite-vec`, FTS5, and Markdown memory workspace files `MEMORY.md` / daily logs) as the built-in default (`memory` slot), while allowing alternative backends such as LanceDB plugins to register cleanly into the slot.

## Consequences

### Positive
- Zero external database dependencies required to get persistent semantic + lexical recall on day one.
- Portable user ownership via `coreblow backup create --verify`.

### Negative
- Single-writer SQLite WAL architecture requires single-replica Gateways per `~/.coreblow` state directory.
