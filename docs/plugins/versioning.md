---
title: Plugin Versioning, minGatewayVersion & Rollback
description: Semantic versioning, minGatewayVersion gates, integrity digests, and rollbackPlugin recovery in CoreBlow App Store runtime.
---

# Plugin Versioning, `minGatewayVersion` & Rollback

CoreBlow enforces semantic versioning (`semver`) and compatibility gates across bundled extensions (`extensions/*`) and CoreHub packages (`src/plugins/app-store-contract.ts`).

## Version Compatibility Contracts (`CoreHubAppManifest`)

Every packaged release declares:

- `version`: Semantic version string (`major.minor.patch`).
- `minGatewayVersion`: Minimum CoreBlow Gateway runtime required before activation proceeds cleanly.
- `integrity`: Exact `sha256-...` digest covering the distributed archive.
- `hotReloadSafe`: Indicates whether new versions can swap live in memory or require a controlled daemon restart.

## Safe Upgrades & Instant Rollback

1. New versions download and extract into isolated staging (`~/.coreblow/tmp/<uuid>`) for checksum and dependency-denylist inspection before swapping the active directory.
2. If an upgrade introduces runtime regressions or fails validation checks, invoke `rollbackPlugin` (`POST /api/corehub/rollback`) or inspect CoreHub version manifests (`/corehub/versions-and-artifacts`) to revert cleanly to the previous verified release.

## Related Documentation

- [CoreHub Versions & Artifacts](/corehub/versions-and-artifacts)
- [CoreHub Trust Model](/corehub/trust-model)
- [Plugin Lifecycle & Containment](/plugins/lifecycle)
