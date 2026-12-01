---
title: Publishing Plugins to CoreHub
description: Package structure, coreblow.plugin.json validation, SHA-256 digests, dependency hygiene, and CoreHub publisher flow in CoreBlow.
---

# Publishing Plugins to CoreHub

Prepare CoreBlow plugins and channel/provider extensions for distribution via npm and the CoreHub App Store catalog cleanly.

## Pre-Publish Checklist

1. **Canonical Naming & Manifest**: Ensure `coreblow.plugin.json` `id`, directory name, `coreblow.install.npmSpec`, and `package.json` `name` match cleanly.
2. **Strict Schema & Zero Warnings**: Define `configSchema` (`additionalProperties: false`) so `coreblow plugins doctor` reports `0` schema warnings.
3. **Standalone Install Verification**: Verify `npm install --omit=dev` succeeds cleanly with zero `workspace:*` dependencies and zero blocked dependencies (`blockedInstallDependencyPackageNames` such as `plain-crypto-js`).
4. **Compute Artifact Digest**: Generate verified `sha256-...` digests for tarball releases (`CoreHubAppManifest.integrity`).

```bash
coreblow plugins doctor
```

Consult [CoreHub Publisher Identity](/corehub/publisher-identity), [Versions and Artifacts](/corehub/versions-and-artifacts), and the [Publishing Roadmap](/corehub/publishing-roadmap) for current registry publication status.

## Related Documentation

- [CoreHub Versions & Artifacts](/corehub/versions-and-artifacts)
- [Plugin Dependencies](/plugins/dependencies)
- [Extension Format Reference](/reference/extension-format)
