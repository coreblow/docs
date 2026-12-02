---
title: "ADR-008: Typed Tool Registry & Native MCP Bridge"
description: "Architectural Decision Record for typed tool profiles, approval gates, and 75 native MCP-compatible tools"
read_when:
  - Reviewing architectural rationale for ADR-008: Typed Tool Registry & Native MCP Bridge
---

# ADR-008: Typed Tool Registry & Native MCP Bridge

## Status
Accepted

## Context
Agents execute shell commands, file edits, web fetches, browser automation, and third-party Model Context Protocol (MCP) tools inside shared workspaces, creating high blast radius if unrestricted.

## Decision
Expose all built-in capabilities (`75` native tools across Gateway, core, and extensions) and external **MCP** servers through a central policy-enforced tool registry supporting named profiles (`minimal`, `coding`, `messaging`, `full`), allow/deny lists, interactive exec approvals, and automatic tool-output sanitization.

## Consequences

### Positive
- Per-agent and per-sandbox least-privilege tool scoping without duplicating runtime adapters.
- Clean interoperability with external standard MCP stdio/SSE servers.

### Negative
- Strict schema validation requires accurate TypeBox/JSON Schema definitions for every tool parameter.
