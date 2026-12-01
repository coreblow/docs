---
title: Release Process & Supply-Chain Integrity
description: Version sync checks (check-release-sync.mjs), CycloneDX SBOMs, SHA256SUMS, OIDC provenance, and satellite fleet alignment
---

# Release Process & Supply-Chain Integrity

CoreBlow releases are automated via `.github/workflows/release.yml` in `coreblow/coreblow`, enforcing synchronized version bumps, SBOM generation, SHA-256 checksums, and cryptographic OIDC provenance attestations.

## Synchronized Version Surfaces (`scripts/check-release-sync.mjs`)

Before tagging a release (`v*`), all active version declarations across monorepo and distribution satellites must align cleanly:

- Root CLI & runtime package (`package.json`)
- Web Control UI (`ui/package.json`)
- **CoreBlow Studio Desktop** (`apps/desktop/package.json`, `apps/desktop/src/components/StatusBar.tsx`, `SettingsModal.tsx`)
- Distribution satellites checked by `scripts/check-ecosystem-contracts.mjs`: `homebrew-tap/Formula/coreblow.rb`, `nix-coreblow/flake.nix`, and `coreblow.com` installer scripts (`install.sh`, `install-cli.sh`, `install.ps1`)
- Android (`apps/android/app/build.gradle.kts`) and Apple manifests (`apps/ios/Sources/Info.plist`)

> **Operator Safety Rule:** Version bumps and npm/release publishes require explicit maintainer authorization, and beta Git tags must publish npm packages under matching beta version suffixes on `--tag beta`.

## Release Pipeline Steps (`.github/workflows/release.yml`)

1. Run `node scripts/check-release-sync.mjs`, `pnpm typecheck`, `pnpm build`, and `pnpm ui:build`.
2. Generate `sbom.cdx.json` (CycloneDX 1.5) and `SHA256SUMS.txt`.
3. Sign cryptographic build provenance via `actions/attest-build-provenance` (40-char SHA-pinned).
4. Execute full serial Vitest verification (`pnpm test` under `CI=true`, `COREBLOW_TEST_PROFILE=serial`).

## Related Pages

- [CI Workflows](/ci) — Full CI pipeline overview
- [Ecosystem & Satellite Fleet](/ecosystem-fleet) — Cross-repo `fleet-engine.mjs` checks
