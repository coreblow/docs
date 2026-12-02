---
title: "CI, Testing Rules, Releases & Incident Response"
description: "Vitest forks pool isolation, pre-commit hooks, GitHub Actions CI shards, review gates, release provenance, changelog rules, issue triage, and security response."
read_when:
  - Running pnpm check, pnpm test, and Vitest coverage cleanly
  - Cutting releases, updating CHANGELOG.md, or handling security incidents
---

# CI, Testing Rules, Releases & Incident Response

Vitest forks pool isolation, pre-commit hooks, GitHub Actions CI shards, review gates, release provenance, changelog rules, issue triage, and security response.

## Testing Guide

CoreBlow uses **Vitest** across unit (`*.test.ts`) and end-to-end (`*.e2e.test.ts`) suites with V8 coverage thresholds of **70%** across lines, branches, functions, and statements.

### Common Test Commands

```bash
# Full Vitest suite
pnpm test

# Full suite with V8 coverage enforcement
pnpm test:coverage

# Targeted local debugging (use -- wrapper)
pnpm test -- src/routing/resolve-route.test.ts

# Fast scoped extension tests
pnpm test:extension --list
pnpm test:extension discord

# 3-shard Gateway CI lane locally
pnpm test:gateway
```

### Mandatory Isolation Rules

- **Strict `forks` Pool Only:** CoreBlow keeps Vitest on `forks` exclusively—never switch to `threads` or non-`forks` pools.
- **Must Stay `--isolate=false` Clean:** Every test must clean up fake timers (`vi.useRealTimers()`), environment stubs (`vi.unstubAllEnvs()`), globals, mocks, open sockets, temp directories, and module-level caches in `afterEach`/`afterAll`.

### Pre-Commit & Documentation Tests

- Enable `prek` hooks with `prek install` (`FAST_COMMIT=1` skips repo-wide format/check inside the commit hook only).
- In `coreblow/docs`, run `CI=true COREPACK_ENABLE_DOWNLOAD_PROMPT=0 pnpm test` to validate docs hygiene, link audits, Mintlify anchors, and the 8-pillar coverage test suite.

## CI & GitHub Actions Workflows

CoreBlow uses GitHub Actions for the monorepo at `coreblow/coreblow` and across its active satellite fleet.

### Main Workflows

| Workflow | Purpose |
| --- | --- |
| `CI — Build` | Runtime bundle (`tsdown`), declaration emit, and Web Control UI build checks. |
| `CI — Unit Tests` | 4-shard serial unit test suite via the Vitest wrapper. |
| `CI — Lint & Type Check` | `oxlint`, `tsgo --noEmit`, MCP import budget, security scan, and plugin SDK export checks. |
| `CI — Security Audit` | Dependency and supply-chain security checks. |
| `Ecosystem Contracts` | Cross-repo version alignment, brand sovereignty, extension manifest contracts, and 40-char SHA pinning (`check-ecosystem-contracts.mjs`, `check-release-sync.mjs`, `check-fleet-supply-chain.mjs`). |
| `Gateway CI` | Gateway-focused test lane split into three shards. |
| `Install Smoke` | Clean tarball pack (`npm pack`) and standalone CLI smoke verification. |
| `Docker Release` | Multi-stage GHCR image publishing (`coreblow`, `-sandbox-common`, `-sandbox`, `-sandbox-browser`). |
| `Desktop Release` | Unified multi-OS Electron Desktop packaging (`.dmg`, `.zip`, `.AppImage`, `.deb`, `.exe`) with provenance attestations. |
| `Workflow Sanity` | YAML validation and 40-character commit SHA pinning verification. |

### Gateway CI Shards

Gateway CI runs a three-job matrix:

```bash
pnpm test:gateway
```

Each shard receives:

```bash
COREBLOW_TEST_PROFILE=serial
COREBLOW_TEST_SHARDS=3
COREBLOW_TEST_SHARD_INDEX=<1|2|3>
```

## Review Process & Quality Gates

Every pull request targeting `main` in `coreblow/coreblow` must satisfy automated verification gates and peer review requirements before landing cleanly on linear history.

### Verification Gates

| Gate | Scope | Command |
| --- | --- | --- |
| **Local Dev Gate** | Oxlint, Oxfmt formatting (`pnpm format`), `pnpm tsgo` typecheck, and scoped unit tests | `pnpm check && pnpm test -- <path>` |
| **Build Surface Gate** | Mandatory whenever changes touch build outputs, packaging, lazy-loading boundaries, or published SDK/CLI surfaces | `pnpm build` |
| **Landing Gate** | Full verification bar before landing onto `main` | `pnpm check && pnpm test && pnpm build` |
| **Docs Governance Gate** | In `coreblow/docs`, anti-stub ratchet (`8/8 enforced`), hygiene check, internal link audit, Mintlify anchor audit, and snapshot sync | `pnpm run docs:sync-snapshot && pnpm check && pnpm test` |

### Reviewer Checklist

- **No `@ts-nocheck` or `no-explicit-any` bypasses:** Root causes fixed with explicit types or narrow helpers.
- **No static + dynamic mixed imports:** Lazy boundaries use dedicated `*.runtime.ts` modules.
- **Channel & Plugin Consistency:** Refactors to shared routing, pairing, or docs account for both built-in channels and `extensions/*` workspace plugins.
- **Protected `CODEOWNERS` Paths:** Changes touching security-critical auth, pairing, sandbox, or CI workflows require listed owner approval.

## Release Process & Supply-Chain Integrity

CoreBlow releases are automated via `.github/workflows/release.yml` in `coreblow/coreblow`, enforcing synchronized version bumps, SBOM generation, SHA-256 checksums, and cryptographic OIDC provenance attestations.

### Synchronized Version Surfaces (`scripts/check-release-sync.mjs`)

Before tagging a release (`v*`), all active version declarations across monorepo and distribution satellites must align cleanly:

- Root CLI & runtime package (`package.json`)
- Web Control UI (`ui/package.json`)
- **CoreBlow Studio Desktop** (`apps/desktop/package.json`, `apps/desktop/src/components/StatusBar.tsx`, `SettingsModal.tsx`)
- Distribution satellites checked by `scripts/check-ecosystem-contracts.mjs`: `homebrew-tap/Formula/coreblow.rb`, `nix-coreblow/flake.nix`, and `coreblow.com` installer scripts (`install.sh`, `install-cli.sh`, `install.ps1`)
- Android (`apps/android/app/build.gradle.kts`) and Apple manifests (`apps/ios/Sources/Info.plist`)

> **Operator Safety Rule:** Version bumps and npm/release publishes require explicit maintainer authorization, and beta Git tags must publish npm packages under matching beta version suffixes on `--tag beta`.

### Release Pipeline Steps (`.github/workflows/release.yml`)

1. Run `node scripts/check-release-sync.mjs`, `pnpm typecheck`, `pnpm build`, and `pnpm ui:build`.
2. Generate `sbom.cdx.json` (CycloneDX 1.5) and `SHA256SUMS.txt`.
3. Sign cryptographic build provenance via `actions/attest-build-provenance` (40-char SHA-pinned).
4. Execute full serial Vitest verification (`pnpm test` under `CI=true`, `COREBLOW_TEST_PROFILE=serial`).

## Changelog Guide

`CHANGELOG.md` communicates real user-visible changes clearly for every CoreBlow release.

### What Belongs in `CHANGELOG.md`

- **Include:** New user-facing CLI flags, Gateway features, channel capabilities, Desktop/Android updates, bug fixes, security hardening, and breaking configuration changes.
- **Exclude:** Internal-only meta notes (version bump alignment chores, appcast reminders, release process mechanics, or internal CI refactors that do not change user behavior).

### Placement Rules

- Find the active unreleased or target version block at the top of `CHANGELOG.md`.
- **Append new entries to the end** of the matching section (`### Changes` or `### Fixes`)—never insert new bullets at the top of a section.
- Keep wording concise, American English, and 100% CoreBlow-branded.

## Issue Triage Guide

Clear, reproducible issue reports let maintainers diagnose regressions rapidly without exposing private credentials or configuration values.

### Before Opening an Issue

1. Check [Common Errors](/getting-started/troubleshooting), [FAQ](/getting-started/faq), and existing [GitHub Issues](https://github.com/coreblow/coreblow/issues) / [Discussions](https://github.com/coreblow/coreblow/discussions).
2. Run `coreblow doctor` cleanly on the latest stable release (`coreblow --version`).

### Required Information (`.github/ISSUE_TEMPLATE/`)

- **CoreBlow Version & Install Mode:** `coreblow --version`, OS/architecture, and npm / Docker / Desktop / Homebrew / Nix method
- **Minimal Reproducible Steps:** Exact CLI invocation or config snippet using fake placeholders (`+15550001234`, `token: "<redacted>"`)
- **Redacted Diagnostics:** Relevant snippets from `coreblow doctor --json` or `coreblow channels status --probe --json`

### Automatic PR/Issue Labeling

Repository workflows apply channel, extension, and app labels automatically via `.github/labeler.yml`; whenever new channels or extensions are added to CoreBlow, matching labels are registered in `.github/labeler.yml`.

## Security & Incident Playbook

Use this response checklist when a credential leaks, a channel token is exposed, or an unauthorized action is suspected on a self-hosted CoreBlow deployment.

### 1. Contain Immediately

1. **Stop the Gateway / Disable Channel:** Run `coreblow gateway stop` (or stop Docker Compose) if active unauthorized sessions are running.
2. **Revoke & Rotate Exposed Credentials:**
   - Rotate `COREBLOW_GATEWAY_TOKEN` so existing WebSocket / HTTP bearer sessions invalidate immediately.
   - Rotate upstream LLM keys (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, etc.) and messaging bot tokens (`DISCORD_BOT_TOKEN`, `TELEGRAM_BOT_TOKEN`, `SLACK_BOT_TOKEN`).
   - Run `coreblow channels logout --channel whatsapp` or remove compromised pairing entries from `~/.coreblow/credentials/`.

### 2. Audit & Harden State

```bash
coreblow security audit --json
coreblow secrets audit
```

Inspect `~/.coreblow/sessions/` transcripts and recent `cron` jobs (`coreblow cron list --all`) to verify no unauthorized scheduled jobs remain persisted.

### 3. Reporting Core Vulnerabilities

Do **not** post live exploits, tokens, or private keys in public GitHub issues. Report security vulnerabilities privately via [GitHub Security Advisories](https://github.com/coreblow/coreblow/security/advisories) or contact maintainers directly.

## Related Documentation

- [Testing Suites & Live Harnesses](/guides/testing-suites)
- [Contributing & Coding Style](/developer-guide/contributing-guide)
