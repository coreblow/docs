---
title: CoreHub Registry API
description: Read-only CoreHub Registry API v1 endpoints for packages, publishers, versions, artifacts, and signed downloads.
---

# CoreHub Registry API

CoreHub Registry API v1 is the read-only public directory API for CoreBlow skills, plugins, providers, and channel entries.

Base URL:

```text
https://coreblow.com/corehub/api/v1
```

The API is backed by the static CoreHub catalog today. It is intentionally read-only while moderation and write-side registry flows are planned.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/corehub/api/v1` | Discovery document for API clients. |
| `GET` | `/corehub/api/v1/catalog` | Full catalog records. |
| `GET` | `/corehub/api/v1/entries` | Entry list. Supports `kind`. |
| `GET` | `/corehub/api/v1/entries/:id` | Inspect one catalog entry. |
| `GET` | `/corehub/api/v1/search?q=<query>` | Search entries by id, kind, name, summary, tags, capabilities, platforms, and review state. Supports `kind` and `limit`. |
| `GET` | `/corehub/api/v1/packages` | Package-compatible list alias over the catalog. Supports `kind` and `family=skill`. |
| `GET` | `/corehub/api/v1/packages/search?q=<query>` | Package-compatible search alias. Supports `kind` and `limit`. |
| `GET` | `/corehub/api/v1/publishers` | List publishers represented in the catalog. |
| `GET` | `/corehub/api/v1/publishers/:handle` | Inspect one publisher and its catalog entries. |
| `GET` | `/corehub/api/v1/packages/:id` | Inspect one package-compatible entry. |
| `GET` | `/corehub/api/v1/packages/:id/versions` | Return publisher-owned package versions. |
| `GET` | `/corehub/api/v1/packages/:id/files` | Return file metadata from the artifact manifest. |
| `GET` | `/corehub/api/v1/packages/:id/artifact` | Return artifact manifest metadata for a package version. |
| `GET` | `/corehub/api/v1/packages/:id/download` | Signed redirect to package artifact storage. Use `redirect=false` for JSON metadata. |
| `GET` | `/corehub/api/v1/download?id=<id>` | Top-level signed download alias. Use `redirect=false` for JSON metadata. |

## Query Parameters

| Parameter | Endpoints | Description |
| --- | --- | --- |
| `kind` | `/entries`, `/catalog`, `/packages`, `/search`, `/packages/search` | Filters to `skill`, `plugin`, `provider`, or `channel`. |
| `q` | `/search`, `/packages/search` | Search text. Empty queries return an empty result list. |
| `limit` | `/search`, `/packages/search` | Maximum result count from `1` to `100`. Defaults to `25`. |
| `family` | `/packages` | `family=skill` maps to skill entries for package-oriented clients. |
| `version` | `/packages/:id/files`, `/packages/:id/artifact`, `/packages/:id/download`, `/download` | Selects a package version. Defaults to the current static version. |
| `tag` | `/packages/:id/files`, `/packages/:id/artifact`, `/packages/:id/download`, `/download` | `latest` resolves to the current static version. |
| `id` | `/download` | Package id for the top-level download alias. |
| `redirect` | `/packages/:id/download`, `/download` | Set to `false` to receive signed download metadata as JSON instead of a `302` redirect. |

## Response Envelope

All v1 responses use the same envelope:

```json
{
  "apiVersion": "v1",
  "data": [],
  "meta": {
    "count": 0
  }
}
```

Single-entry endpoints return an object in `data`. List and search endpoints return an array in `data`.

## Entry Shape

```json
{
  "id": "plugin-lab",
  "kind": "plugin",
  "name": "Plugin Lab",
  "summary": "Compatibility lab for CoreBlow community plugins and plugin API contracts.",
  "source": "https://github.com/coreblow/plugin-lab",
  "homepage": "https://github.com/coreblow/plugin-lab",
  "version": "0.1.0",
  "tags": ["testing", "compatibility", "plugins"],
  "capabilities": ["plugin fixtures", "compatibility checks", "contract validation"],
  "publisher": {
    "handle": "coreblow",
    "displayName": "CoreBlow",
    "url": "https://github.com/coreblow",
    "verified": true,
    "contact": "https://github.com/coreblow/plugin-lab/security/policy"
  },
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
  ],
  "review": {
    "state": "verified",
    "checkedAt": "2026-05-19",
    "notes": "CoreBlow ecosystem compatibility surface."
  },
  "coreblow": {
    "minCoreblowVersion": "1.0.0",
    "platforms": ["linux", "macos", "windows"]
  },
  "links": {
    "self": "/corehub/api/v1/entries/plugin-lab",
    "package": "/corehub/api/v1/packages/plugin-lab",
    "versions": "/corehub/api/v1/packages/plugin-lab/versions"
  }
}
```

## Endpoint Examples

List every entry:

```sh
curl https://coreblow.com/corehub/api/v1/entries
```

Filter to skills:

```sh
curl "https://coreblow.com/corehub/api/v1/entries?kind=skill"
```

Search for plugin records:

```sh
curl "https://coreblow.com/corehub/api/v1/search?q=plugin"
```

Inspect one package-compatible entry:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab
```

List publishers:

```sh
curl https://coreblow.com/corehub/api/v1/publishers
```

Inspect a publisher:

```sh
curl https://coreblow.com/corehub/api/v1/publishers/coreblow
```

List versions:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab/versions
```

The response includes publisher ownership, version status, artifact checksum, and storage metadata:

```json
{
  "apiVersion": "v1",
  "data": [
    {
      "id": "plugin-lab",
      "version": "0.1.0",
      "tag": "latest",
      "publisher": {
        "handle": "coreblow"
      },
      "status": "available",
      "artifact": {
        "name": "plugin-lab-0.1.0.coreblow-plugin.tgz",
        "size": 433,
        "sha256": "d4cdd76bd21b2c6217f5738a0ca50f9a60bedd84e1a779ca360e63260fc3299b",
        "downloadEnabled": true
      }
    }
  ],
  "meta": {
    "count": 1
  }
}
```

Read file metadata:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab/files
```

Read artifact metadata:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab/artifact
```

The artifact response is the best endpoint for clients that need checksum and storage metadata before installing:

```json
{
  "apiVersion": "v1",
  "data": {
    "package": {
      "id": "plugin-lab",
      "kind": "plugin",
      "name": "Plugin Lab"
    },
    "version": "0.1.0",
    "publisher": {
      "handle": "coreblow"
    },
    "artifact": {
      "name": "plugin-lab-0.1.0.coreblow-plugin.tgz",
      "size": 433,
      "sha256": "d4cdd76bd21b2c6217f5738a0ca50f9a60bedd84e1a779ca360e63260fc3299b",
      "downloadEnabled": true,
      "storage": {
        "provider": "github-raw",
        "key": "artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz"
      }
    },
    "download": {
      "available": true
    }
  },
  "meta": {
    "count": 1
  }
}
```

Probe the download endpoint:

```sh
curl -L https://coreblow.com/corehub/api/v1/packages/plugin-lab/download
```

Inspect the signed download contract:

```sh
curl "https://coreblow.com/corehub/api/v1/packages/plugin-lab/download?redirect=false"
```

The default download endpoint responds with `302` and these headers:

| Header | Description |
| --- | --- |
| `Location` | Signed storage URL. |
| `X-CoreHub-Package` | Package id. |
| `X-CoreHub-Version` | Resolved version. |
| `X-CoreHub-Artifact-Sha256` | Expected artifact checksum. |
| `X-CoreHub-Download-Expires` | Redirect contract expiry timestamp. |
| `X-CoreHub-Download-Signature` | Signature over package, version, checksum, storage key, and expiry. |

`redirect=false` returns the same contract as JSON:

```json
{
  "apiVersion": "v1",
  "data": {
    "package": {
      "id": "plugin-lab",
      "kind": "plugin",
      "name": "Plugin Lab"
    },
    "version": "0.1.0",
    "publisher": {
      "handle": "coreblow"
    },
    "download": {
      "available": true,
      "redirect": true,
      "url": "https://raw.githubusercontent.com/coreblow/corehub/main/artifacts/plugin-lab-0.1.0.coreblow-plugin.tgz?corehub_expires=...",
      "expires": 1779249959,
      "signature": "..."
    }
  },
  "meta": {
    "count": 1,
    "package": "plugin-lab",
    "version": "0.1.0"
  }
}
```

## CLI Usage

CoreHub CLI read commands can use the hosted registry with `--registry`:

```sh
npm run corehub -- explore --registry https://coreblow.com/corehub
npm run corehub -- search plugin --registry https://coreblow.com/corehub
npm run corehub -- publishers list --registry https://coreblow.com/corehub
npm run corehub -- publishers inspect coreblow --registry https://coreblow.com/corehub
npm run corehub -- package inspect plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package versions plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package files plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package artifact plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package download plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- registry info --registry https://coreblow.com/corehub
```

You can also set:

```sh
COREHUB_REGISTRY=https://coreblow.com/corehub
```

## Current Limits

| Surface | Status |
| --- | --- |
| Read catalog | Available in v1. |
| Search | Available in v1 with deterministic static-catalog scoring. |
| Package aliases | Available in v1 for CLI and package command compatibility. |
| Publisher identity | Available in v1 as catalog-backed publisher records. |
| Version metadata | Available in v1 as publisher-owned version records. |
| Artifact manifest | Available in v1 with checksum, provenance, files, and download policy. |
| Signed downloads | Available in v1 through storage-backed redirects. |
| Publish writes | Planned. Requires publisher identity and moderation. |
| File metadata | Available in v1 from artifact manifests. |
| Install counts | Planned. Requires safe aggregate analytics. |

## Status and Error Matrix

| Status | When it happens | Shape |
| --- | --- | --- |
| `200` | Catalog, search, inspect, publisher, versions, files, artifact, or `download?redirect=false` succeeds. | Standard JSON envelope. |
| `302` | `/download` succeeds and redirects to artifact storage. | Empty response with `Location` and CoreHub download headers. |
| `400` | A required query parameter is missing, such as `id` on `/download`. | JSON envelope with `validation_error`. |
| `403` | The artifact exists but version status or download policy blocks download. | JSON envelope with `download_forbidden`. |
| `404` | Package, publisher, version, or route is unknown. | JSON envelope with `not_found`. |
| `501` | An artifact cannot be served because storage metadata is not available. | JSON envelope with `not_implemented`. |

## Error Responses

Missing entries and unknown routes return the standard envelope with an error object in `data`:

```json
{
  "apiVersion": "v1",
  "data": {
    "error": "not_found",
    "message": "CoreHub entry not found: missing-entry"
  },
  "meta": {
    "count": 0
  }
}
```

For the signed redirect workflow, see [Downloads](/corehub/downloads). For publisher, version, artifact, and client verification semantics, see [Trust Model](/corehub/trust-model).
