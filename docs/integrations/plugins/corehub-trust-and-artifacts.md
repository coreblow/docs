---
title: "CoreHub Trust Model, Signed Downloads & Artifacts"
description: "Publisher identity verification, SHA-256 artifact checksums, atomic ~/.coreblow/tmp staging, CapabilityConsentLedger, rollback, and dependency denylists."
read_when:
  - Auditing package provenance, SHA-256 checksums, and capability consent
  - Understanding CoreHub signed 302 download redirects
---

# CoreHub Trust Model, Signed Downloads & Artifacts

Publisher identity verification, SHA-256 artifact checksums, atomic ~/.coreblow/tmp staging, CapabilityConsentLedger, rollback, and dependency denylists.

## CoreHub Trust Model

CoreHub trust starts with publisher identity and ends with client-side artifact verification. The registry is designed so package discovery, version ownership, artifact metadata, and signed downloads can be audited before anything is installed.

### Trust Flow

```mermaid
flowchart LR
  publisher["Publisher identity"]
  version["Publisher-owned version"]
  artifact["Artifact manifest and checksum"]
  redirect["Signed download redirect"]
  verify["Client verification"]

  publisher --> version --> artifact --> redirect --> verify
```

### Publisher Identity

Each catalog entry can include a publisher record with a stable handle, display name, public URL, verification state, and contact URL. CoreHub uses the publisher handle as the ownership anchor for package records and version metadata.

Publisher identity answers:

| Question | CoreHub field |
| --- | --- |
| Who owns this entry | `publisher.handle` |
| Is the publisher recognized by CoreHub | `publisher.verified` |
| Where can reviewers inspect the publisher | `publisher.url` |
| Where can users report issues | `publisher.contact` |

### Version Ownership

Package versions carry their own publisher handle. The version publisher must match the catalog entry publisher, so ownership stays explicit at release time instead of being inferred only from the package id.

CoreHub validates:

- version strings use semver format
- version status is one of `metadata-only`, `available`, `deprecated`, or `blocked`
- version publisher handle matches the entry publisher handle
- every available version points at an artifact manifest

### Artifact Checksum

Artifact manifests include byte size and SHA-256 checksum metadata. Clients should treat those fields as required install gates.

| Field | Client check |
| --- | --- |
| `artifact.size` | Downloaded byte count must match. |
| `artifact.sha256` | Downloaded content hash must match. |
| `artifact.files` | File list must match expected manifest content when present. |
| `artifact.provenance.source` | Source repository must match the package record. |

The CoreHub CLI enforces the size and SHA-256 checks when `corehub package download <id> --output <path>` is used. If either check fails, the command stops before writing the artifact.

### Storage Locator

The artifact `storage` block separates registry trust metadata from the physical storage provider. CoreHub can point at GitHub raw storage today and add R2 or S3-compatible storage without changing the package API shape.

```json
{
  "storage": {
    "provider": "github-raw",
    "key": "artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz",
    "url": "https://raw.githubusercontent.com/coreblow/corehub/main/artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz"
  }
}
```

The storage key is part of the signed download contract, so a client can detect if a redirect no longer points at the artifact it inspected.

### Signed Redirect

The download endpoint resolves package, version, publisher, artifact, and storage metadata before returning a redirect. By default, CoreHub returns `302` to the storage URL. CLI clients can request `redirect=false` to inspect the signed contract as JSON.

The signature covers:

- package id
- version
- artifact checksum
- storage key
- expiry timestamp

The response also exposes headers for audit tooling:

| Header | Purpose |
| --- | --- |
| `X-CoreHub-Package` | Package id selected by the registry. |
| `X-CoreHub-Version` | Resolved version. |
| `X-CoreHub-Artifact-Sha256` | Expected checksum. |
| `X-CoreHub-Download-Expires` | Contract expiry timestamp. |
| `X-CoreHub-Download-Signature` | Signature over the download contract. |

### Moderation Status

CoreHub uses version status and review metadata to keep moderation decisions visible. The current registry is read-only, but the same fields are the enforcement hooks for future publisher write flows.

| Status | Download behavior |
| --- | --- |
| `metadata-only` | Visible in metadata, but not eligible for redirect. |
| `available` | Eligible for signed redirect when `artifact.downloadEnabled` is `true` and storage metadata exists. |
| `deprecated` | Visible for compatibility, but should not be selected for new installs. |
| `blocked` | Blocked by policy or security review. |

### Blocked and Deprecated Behavior

Clients should fail closed when CoreHub reports a non-available version, a missing storage locator, a disabled download policy, or a checksum mismatch. Deprecated versions can remain discoverable for audit and rollback context, while blocked versions should not be installed.

Recommended client behavior:

| Condition | Client action |
| --- | --- |
| Version status is `blocked` | Stop install and show the moderation status. |
| Version status is `deprecated` | Warn and require explicit operator choice. |
| `artifact.downloadEnabled` is `false` | Do not fetch storage. |
| Storage URL is missing | Treat the package as not installable. |
| Size or checksum mismatch | Delete the downloaded artifact and fail. |

### Security Boundary

CoreHub does not ask clients to trust storage alone. The registry provides the signed contract, artifact metadata, publisher ownership, and moderation state. Storage only provides bytes; the client still verifies those bytes against CoreHub metadata before install.

### 7-Pillar App Store Runtime Enforcement

Inside the CoreBlow Gateway (`src/plugins/app-store-contract.ts`, `src/plugins/app-store-runtime.ts`, and `src/plugins/dependency-denylist.ts`), local installation and activation enforce strict runtime invariants:

1. **Manifest schema & integrity**: `validateCoreHubAppManifest` enforces semantic versioning, `minGatewayVersion`, declared capabilities (`network`, `filesystem`, `shell`, `credentials`, `webhook`), and `sha256-...` digests verified in both hex and base64 before promotion.
2. **Atomic staging (`~/.coreblow/tmp/<uuid>`)**: Archives extract and validate checksums in an isolated temporary staging folder before atomic directory swap — failed installs never leave partial plugin files behind.
3. **Capability Consent Ledger (`CapabilityConsentLedger`)**: Unconsented plugins fail closed at activation until explicit consent is granted (`coreblow plugins consent <pluginId> --grant <caps>` or `/api/corehub/consent`).
4. **Dependency Denylist (`blockedInstallDependencyPackageNames`)**: Rejects disallowed packages (such as `plain-crypto-js`) across `dependencies`, `optionalDependencies`, `peerDependencies`, `overrides`, and nested `node_modules`.
5. **Version Rollback (`rollbackPlugin` / `/api/corehub/rollback`)**: Preserves prior verified versions so regressions roll back cleanly.

For the planned write-side registry flow, see the [Publishing Roadmap](/developer-guide/plugins/testing-and-publishing).

## CoreHub Downloads

CoreHub downloads are storage-backed redirects. The registry validates package metadata, signs the redirect contract, and sends clients to the artifact storage URL.

### Download Flow

1. The client asks CoreHub for `/corehub/api/v1/packages/:id/download`.
2. CoreHub resolves the package, version, publisher, and artifact manifest.
3. CoreHub checks that the version status is `available` and `artifact.downloadEnabled` is `true`.
4. CoreHub signs the redirect metadata.
5. CoreHub returns a `302` redirect to the storage URL.

CLI clients use `redirect=false` so they can inspect the signed download contract as JSON before fetching the storage URL. When `--output` is provided, the CLI fetches the signed URL and verifies the artifact before writing it.

### Storage Shape

Artifact manifests can include a storage locator:

```json
{
  "storage": {
    "provider": "github-raw",
    "key": "artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz",
    "url": "https://raw.githubusercontent.com/coreblow/corehub/9670d51fb8aafa8f3a34c17813bab0dd4dce4a12/artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz"
  }
}
```

Supported provider values:

| Provider | Purpose |
| --- | --- |
| `github-raw` | Public GitHub raw artifact storage. |
| `r2` | Cloudflare R2 storage. |
| `s3` | S3-compatible storage. |

### API

Follow the redirect:

```sh
curl -L https://coreblow.com/corehub/api/v1/packages/plugin-lab/download
```

Inspect the signed download contract:

```sh
curl "https://coreblow.com/corehub/api/v1/packages/plugin-lab/download?redirect=false"
```

The JSON response includes:

| Field | Purpose |
| --- | --- |
| `download.available` | Whether CoreHub will redirect this version. |
| `download.url` | Signed storage URL. |
| `download.expires` | Expiry timestamp for the redirect contract. |
| `download.signature` | CoreHub signature for the package, version, checksum, storage key, and expiry. |

### CLI

```sh
npm run corehub -- package download plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package download plugin-lab --output plugin-lab.coreblow-plugin.tgz --registry https://coreblow.com/corehub
coreblow plugins install corehub:plugin-lab --dry-run
coreblow plugins install corehub:plugin-lab
npm run corehub -- package install plugin-lab --output plugin-lab.coreblow-plugin.tgz --registry https://coreblow.com/corehub
```

Without `--output`, the CLI requests `redirect=false` and prints the signed download metadata. With `--output`, it fetches the signed storage URL, verifies `artifact.size` and `artifact.sha256`, then writes the artifact to disk.

`coreblow plugins install corehub:<id>` is the standard user command. It installs by default; `--dry-run` previews the same verified CoreHub package without writing plugin config. `package install` remains the technical CoreHub command and uses the same verified download path when `--output` is present.

For the security model behind this flow, see the [Trust Model](/integrations/plugins/corehub-trust-and-artifacts). For endpoint details and status codes, see the [Registry API](/reference/api/channels-plugins-tools-providers).

## CoreHub Versions and Artifacts

CoreHub versions tie a package release to a publisher before install clients fetch artifact storage.

### Version Shape

Catalog entries can include explicit versions:

```json
{
  "versions": [
    {
      "version": "0.1.0",
      "tag": "latest",
      "publishedAt": "2026-05-20",
      "publisher": {
        "handle": "coreblow"
      },
      "status": "available",
      "artifact": {
        "name": "plugin-lab-0.1.0.coreblow-plugin.tgz",
        "mediaType": "application/vnd.coreblow.plugin-archive+gzip",
        "size": 433,
        "sha256": "d4cdd76bd21b2c6217f5738a0ca50f9a60bedd84e1a779ca360e63260fc3299b",
        "downloadEnabled": true,
        "storage": {
          "provider": "github-raw",
          "key": "artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz",
          "url": "https://raw.githubusercontent.com/coreblow/corehub/main/artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz"
        },
        "provenance": {
          "source": "https://github.com/coreblow/plugin-lab",
          "reviewState": "verified"
        },
        "files": [
          {
            "path": "coreblow.plugin.json",
            "size": 147,
            "sha256": "8b238efe0bb0963196eeb08dda670272614a04f55b541642f8d2043c353ebefc"
          },
          {
            "path": "index.js",
            "size": 78,
            "sha256": "c8c32710010c476a058bd11d43e81c773f6a96700684c3abccaba82cdcdb369d"
          },
          {
            "path": "package.json",
            "size": 135,
            "sha256": "4d3cfb38ee00d15fa9f23cf0fc9bb72afd258c9c2b371c9d05a342f391eb9079"
          },
          {
            "path": "README.md",
            "size": 101,
            "sha256": "6b4a496fecadafe2fedbb327fe0f1ab955ab40bacb311af7339e0bebb8314243"
          }
        ]
      }
    }
  ]
}
```

### Status Values

| Status | Meaning |
| --- | --- |
| `metadata-only` | The version has publisher and artifact metadata, but signed download redirects are not enabled. |
| `available` | The version can be served by a storage-backed download flow. |
| `deprecated` | The version remains visible but should not be selected for new installs. |
| `blocked` | The version is blocked by moderation or security policy. |

### API

List package versions:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab/versions
```

Read the artifact manifest:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab/artifact
```

Read file metadata:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab/files
```

### CLI

```sh
npm run corehub -- package versions plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package artifact plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package files plugin-lab --registry https://coreblow.com/corehub
```

### Download Policy

Publisher-owned versions make the trust chain explicit. Versions with `status: "available"`, `downloadEnabled: true`, and a storage locator can be served through the signed redirect endpoint.

Next, read [Downloads](/integrations/plugins/corehub-trust-and-artifacts) for the signed redirect flow or [Trust Model](/integrations/plugins/corehub-trust-and-artifacts) for the full verification chain.

## Related Documentation

- [coreblow plugins CLI](/cli/plugins)
- [Plugins & CoreHub Overview](/integrations/plugins)
