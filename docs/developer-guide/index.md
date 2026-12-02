---
title: Developer Guide Overview
description: Extend CoreBlow via the 439-subpath Plugin SDK, build the Web Control UI from source, inspect Architecture Decision Records (ADRs), and contribute across the 12-repo fleet.
read_when:
  - Building plugins, channels, providers, or custom tools on @coreblow/plugin-sdk
  - Contributing code, running Vitest forks suites, or checking the 12-repo satellite fleet
---

# Developer Guide

Everything required to build extensions atop CoreBlow, work inside a monorepo source checkout, and align changes with CoreBlow's engineering contracts.

## Core Developer Guides

| Area | Scope | Guide |
| --- | --- | --- |
| **Plugin & SDK Authoring** | `coreblow.plugin.json`, `439` `coreblow/plugin-sdk/*` subpaths, hooks, events, permissions, testing, CoreHub publishing | [Plugin Authoring Overview](/developer-guide/plugins/overview) |
| **Web Control UI Builds** | `pnpm ui:dev` (Vite HMR), `pnpm ui:build`, token cleanup & device identity internals | [Web Control UI Development](/developer-guide/web-ui-development) |
| **Cookbook Examples** | Minimal standalone agent integration example | [Hello Agent Cookbook](/developer-guide/cookbook/hello-agent) |
| **Contributing & Governance** | Onboarding, TypeScript style (`<= 700 LOC`), branching, maintainer roles, `CODEOWNERS` | [Contributing, Governance & Style](/developer-guide/contributing-guide) |
| **CI, Testing & Releases** | Vitest `forks` pool (`70%` V8), CI shards, review gates, provenance releases | [CI, Testing & Releases](/developer-guide/ci-testing-and-releases) |
| **Satellite Fleet** | Declarative governance across `12` public `coreblow/*` repositories | [Ecosystem & Satellite Fleet](/developer-guide/fleet-and-satellites) |
| **Architecture Decisions** | Immutable `ADR-001` through `ADR-015` design rationales | [ADR Catalog](/developer-guide/adr) |

## Related Documentation

- [CLI & SDK Reference](/reference/api/cli-and-sdk)
- [CoreHub Trust & Signed Downloads](/integrations/plugins/corehub-trust-and-artifacts)
- [Testing Suites & Live Harnesses](/guides/testing-suites)
