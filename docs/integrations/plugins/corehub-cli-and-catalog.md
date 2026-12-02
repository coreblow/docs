---
title: "CoreHub Quickstart & Catalog CLI"
description: "Query CoreHub Registry API v1, validate catalogs, search entries, and inspect package manifests via the CoreHub CLI."
read_when:
  - Searching and inspecting entries from the CoreHub registry CLI or HTTP API
---

# CoreHub Quickstart & Catalog CLI

Query CoreHub Registry API v1, validate catalogs, search entries, and inspect package manifests via the CoreHub CLI.

## CoreHub Quickstart

Use CoreHub to browse CoreBlow ecosystem entries from the web, the public API, or the CoreHub CLI.

### Browse the Directory

Open:

```text
https://coreblow.com/corehub
```

The web directory reads from the same catalog served at:

```text
https://coreblow.com/corehub/catalog.json
```

### Query the Registry API

List entries:

```sh
curl https://coreblow.com/corehub/api/v1/entries
```

Search entries:

```sh
curl "https://coreblow.com/corehub/api/v1/search?q=plugin"
```

Inspect one package-compatible entry:

```sh
curl https://coreblow.com/corehub/api/v1/packages/plugin-lab
```

### Use the CLI Against the Hosted Registry

From the CoreHub repository:

```sh
npm run corehub -- explore --registry https://coreblow.com/corehub
npm run corehub -- search plugin --registry https://coreblow.com/corehub
npm run corehub -- package inspect plugin-lab --registry https://coreblow.com/corehub
```

You can also set:

```sh
COREHUB_REGISTRY=https://coreblow.com/corehub
```

Then run read commands without repeating `--registry`.

### Next Steps

- Read the [CLI reference](/integrations/plugins/corehub-cli-and-catalog).
- Read the [Registry API reference](/reference/api/channels-plugins-tools-providers).
- Read the [Trust Model](/integrations/plugins/corehub-trust-and-artifacts).

## CoreHub CLI

The CoreHub CLI validates the catalog, searches local entries, inspects skill folders, and can read the hosted Registry API v1.

### Local Catalog Commands

Run these from the CoreHub repository:

```sh
npm run corehub -- validate
npm run corehub -- explore
npm run corehub -- list
npm run corehub -- list --kind skill
npm run corehub -- search plugin
npm run corehub -- install plugin-lab
npm run corehub -- install plugin-lab --dry-run
npm run corehub -- publishers list
npm run corehub -- publishers inspect coreblow
npm run corehub -- inspect fixtures/example-skill
npm run corehub -- skill publish fixtures/example-skill
```

`skill publish` is currently a dry-run inspection flow. Remote publishing remains planned until publisher identity, moderation, and storage flows are ready.

### Registry Workflow

Use this workflow when you want to inspect a package the same way an install client should reason about it.

1. Discover entries:

```sh
npm run corehub -- search plugin --registry https://coreblow.com/corehub
```

2. Inspect the package record:

```sh
npm run corehub -- package inspect plugin-lab --registry https://coreblow.com/corehub
```

3. Verify the publisher:

```sh
npm run corehub -- publishers inspect coreblow --registry https://coreblow.com/corehub
```

4. Inspect versions and artifact metadata:

```sh
npm run corehub -- package versions plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package artifact plugin-lab --registry https://coreblow.com/corehub
```

5. Read signed download metadata or write a verified artifact:

```sh
npm run corehub -- package download plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package download plugin-lab --output plugin-lab.coreblow-plugin.tgz --registry https://coreblow.com/corehub
```

Without `--output`, the CLI requests `redirect=false` from the Registry API and prints the package, publisher, artifact checksum, storage URL, and signature metadata. With `--output`, it fetches the signed storage URL, verifies the downloaded byte count and SHA-256 checksum, and writes the artifact only after verification passes.

6. Use the CoreBlow plugin install command:

```sh
coreblow plugins install corehub:plugin-lab
coreblow plugins install corehub:plugin-lab --dry-run
```

`coreblow plugins install corehub:<id>` is the CoreBlow install entrypoint: the default command installs, and `--dry-run` previews without writing config. The installer resolves CoreHub metadata, follows signed download metadata, verifies artifact size and SHA-256, extracts the CoreBlow plugin archive, and records the install only after verification succeeds.

### Package-Compatible Commands

CoreHub provides standard package commands so clients can manage registry packages directly:

```sh
npm run corehub -- package explore
npm run corehub -- package search plugin
npm run corehub -- package inspect plugin-lab
npm run corehub -- package versions plugin-lab
npm run corehub -- package files plugin-lab
npm run corehub -- package artifact plugin-lab
npm run corehub -- package download plugin-lab
npm run corehub -- package download plugin-lab --output plugin-lab.coreblow-plugin.tgz
npm run corehub -- package install plugin-lab
npm run corehub -- package install plugin-lab --dry-run
npm run corehub -- package install plugin-lab --output plugin-lab.coreblow-plugin.tgz
```

### Hosted Registry Reads

Pass `--registry` to read from production:

```sh
npm run corehub -- explore --registry https://coreblow.com/corehub
npm run corehub -- search plugin --registry https://coreblow.com/corehub
npm run corehub -- install plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- install plugin-lab --dry-run --registry https://coreblow.com/corehub
npm run corehub -- publishers list --registry https://coreblow.com/corehub
npm run corehub -- publishers inspect coreblow --registry https://coreblow.com/corehub
npm run corehub -- package inspect plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package versions plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package files plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package artifact plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package download plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package download plugin-lab --output plugin-lab.coreblow-plugin.tgz --registry https://coreblow.com/corehub
npm run corehub -- package install plugin-lab --registry https://coreblow.com/corehub
npm run corehub -- package install plugin-lab --output plugin-lab.coreblow-plugin.tgz --registry https://coreblow.com/corehub
npm run corehub -- registry info --registry https://coreblow.com/corehub
```

Or configure:

```sh
COREHUB_REGISTRY=https://coreblow.com/corehub
```

### Download Verification

CoreHub CLI downloads are metadata-first unless an output path is provided. Before writing a file, the CLI compares the fetched artifact with:

| Field | Required check |
| --- | --- |
| `artifact.size` | Downloaded byte count must match. |
| `artifact.sha256` | Downloaded content hash must match. |
| `artifact.storage.key` | Storage path should match the signed redirect contract. |
| `download.signature` | Signature should be tied to package, version, checksum, storage key, and expiry. |

Use `--output <path>` to perform the verified fetch:

```sh
npm run corehub -- package download plugin-lab --output plugin-lab.coreblow-plugin.tgz --registry https://coreblow.com/corehub
```

If the byte count or SHA-256 checksum does not match the artifact manifest, the command fails before writing the output file.

For the signed redirect behavior behind this command, see [Downloads](/integrations/plugins/corehub-trust-and-artifacts). For the full trust chain, see [Trust Model](/integrations/plugins/corehub-trust-and-artifacts).

### Install Planning

`corehub package install <id>` is currently an install planner. It returns JSON with:

| Field | Purpose |
| --- | --- |
| `dryRun` | `true` only when `--dry-run` is provided. |
| `install.status` | Planned install action and whether CoreBlow state would be modified. |
| `download.verified` | Whether the artifact was fetched and checksum verified. |
| `plan` | Ordered install steps for package resolution, publisher verification, artifact fetch, and plugin install. |

Use `--output <path>` when you want the planner to prove the artifact bytes:

```sh
npm run corehub -- package install plugin-lab --output plugin-lab.coreblow-plugin.tgz --registry https://coreblow.com/corehub
```

The technical command remains a planner after writing the verified artifact; it does not install the plugin into CoreBlow yet.

The CoreBlow user-facing command is shorter:

```sh
coreblow plugins install corehub:plugin-lab
```

That command provides a streamlined, secure plugin installation workflow. It installs by default, while `--dry-run` verifies and previews the same CoreHub package without persisting plugin config.

### Command Map

| Command | Status | Purpose |
| --- | --- | --- |
| `corehub validate` | Available | Validate the local catalog. |
| `corehub explore` | Available | List catalog entries. |
| `corehub list` | Available | List entries, optionally filtered by `kind`. |
| `corehub search <query>` | Available | Search local or hosted entries. |
| `corehub install <id>` | Available | Start the user-facing install flow, with `--dry-run` for preview. |
| `corehub publishers list` | Available | List publishers represented in the catalog. |
| `corehub publishers inspect <handle>` | Available | Inspect one publisher and its catalog entries. |
| `corehub inspect <target>` | Available | Inspect a catalog id or local skill folder. |
| `corehub package explore` | Available | Package-compatible list command. |
| `corehub package search <query>` | Available | Package-compatible search command. |
| `corehub package inspect <id>` | Available | Inspect one package-compatible entry. |
| `corehub package versions <id>` | Available | Show publisher-owned version metadata. |
| `corehub package files <id>` | Available | Show file metadata from the artifact manifest. |
| `corehub package artifact <id>` | Available | Show artifact manifest metadata, checksum, provenance, and download policy. |
| `corehub package download <id>` | Available | Print signed download metadata or write a verified artifact with `--output`. |
| `corehub package install <id>` | Available | Produce a technical install plan, optionally with a verified artifact download and `--dry-run` preview. |
| `corehub package publish <source>` | Planned | Publish package artifacts after registry writes land. |
| `corehub registry info` | Available | Read the API discovery document. |

## Related Documentation

- [Plugins & CoreHub Overview](/integrations/plugins)
- [CoreHub Trust & Artifacts](/integrations/plugins/corehub-trust-and-artifacts)
