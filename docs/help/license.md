---
title: License & Legal
description: MIT Open Source license terms, CycloneDX SBOMs, OIDC provenance attestations, and attribution details
---

# License & Legal

CoreBlow is licensed under the permissive **MIT License** (`LICENSE` in `coreblow/coreblow`, Copyright (c) 2024–2026 CoreBlow).

## Key Terms Summary

- **Commercial & Private Use:** Permitted across self-hosted, enterprise, and embedded environments.
- **Modification & Distribution:** Permitted under the terms of the MIT copyright and permission notice.
- **No Warranty:** Provided "as is", without warranty of any kind.

## Supply-Chain Provenance & SBOMs

Starting with signed v2.4.0+ releases (`.github/workflows/release.yml`), every official CoreBlow release generates:

- **CycloneDX SBOM (`sbom.cdx.json`)** cataloging workspace package components
- **SHA-256 Checksums (`SHA256SUMS.txt`)** for release archives and Desktop installers
- **GitHub OIDC Build Provenance Attestations** (`actions/attest-build-provenance`)

Third-party extensions installed from npm or CoreHub carry their own package licenses declared in their respective `package.json` manifests.

## Related Pages

- [Ecosystem & Satellite Fleet](/ecosystem-fleet) — All 12 active CoreBlow public repositories
- [Contributing Guide](/contribution-guide) — Contributor guidelines & Code of Conduct
