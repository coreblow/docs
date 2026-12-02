---
title: "Testing, Publishing & Operating CoreHub Packages"
description: "Test plugins locally, inspect publisher identity metadata, prepare CoreHub releases, and run CoreHub policy audits across deployments."
read_when:
  - Testing plugins prior to publishing on CoreHub
  - Running CoreHub policy audits (coreblow plugins policy audit --refresh)
---

# Testing, Publishing & Operating CoreHub Packages

Test plugins locally, inspect publisher identity metadata, prepare CoreHub releases, and run CoreHub policy audits across deployments.

## Plugin Testing & Performance Benchmarks

Validate plugin tools, hook pipelines, containment behavior, and latency budgets locally using Vitest and `PluginPerfMonitor` (`src/plugins/perf-monitor.ts`).

### Unit & Contract Testing

Colocate `*.test.ts` suites next to your extension source (`extensions/<id>/index.test.ts`), testing registration callbacks against mock `CoreBlowPluginApi` stubs without needing a live Gateway socket:

```bash
# Run scoped Vitest tests for an extension
pnpm test -- extensions/my-extension/
```

Ensure tests clean up timers, temporary directories, mocks, and module state cleanly so `--isolate=false` runs stay deterministic.

### Performance Benchmarking (`src/plugins/perf-monitor.ts`)

`PluginPerfMonitor` measures per-plugin `loadTimeMs`, `activateTimeMs`, `hookExecutions`, `avgHookLatencyMs`, memory estimates, and `p95`/`p99` pipeline latencies via `MetricAggregator`, helping plugin authors catch slow synchronous setup hooks before release.

### SDK & Schema Verification

Run `coreblow plugins doctor` to verify `coreblow.plugin.json` validation (`0` `configSchema` warnings), `blockedInstallDependencyPackageNames` checks, and `@coreblow/plugin-sdk` subpath resolution.

## Publishing Plugins to CoreHub

Prepare CoreBlow plugins and channel/provider extensions for distribution via npm and the CoreHub App Store catalog cleanly.

### Pre-Publish Checklist

1. **Canonical Naming & Manifest**: Ensure `coreblow.plugin.json` `id`, directory name, `coreblow.install.npmSpec`, and `package.json` `name` match cleanly.
2. **Strict Schema & Zero Warnings**: Define `configSchema` (`additionalProperties: false`) so `coreblow plugins doctor` reports `0` schema warnings.
3. **Standalone Install Verification**: Verify `npm install --omit=dev` succeeds cleanly with zero `workspace:*` dependencies and zero blocked dependencies (`blockedInstallDependencyPackageNames` such as `plain-crypto-js`).
4. **Compute Artifact Digest**: Generate verified `sha256-...` digests for tarball releases (`CoreHubAppManifest.integrity`).

```bash
coreblow plugins doctor
```

Consult [CoreHub Publisher Identity](/developer-guide/plugins/testing-and-publishing), [Versions and Artifacts](/integrations/plugins/corehub-trust-and-artifacts), and the [Publishing Roadmap](/developer-guide/plugins/testing-and-publishing) for current registry publication status.

## CoreHub Publisher Identity

Publisher identity is the ownership layer for CoreHub entries. It connects packages, versions, artifact manifests, signed downloads, and future publishing workflows to a stable owner.

### Publisher Shape

Catalog entries can include:

```json
{
  "publisher": {
    "handle": "coreblow",
    "displayName": "CoreBlow",
    "url": "https://github.com/coreblow",
    "verified": true,
    "contact": "https://github.com/coreblow/corehub/security/policy"
  }
}
```

| Field | Purpose |
| --- | --- |
| `handle` | Stable publisher id used in URLs and CLI output. |
| `displayName` | Human-readable publisher name. |
| `url` | Public publisher profile or organization URL. |
| `verified` | Whether CoreHub recognizes the publisher as verified. |
| `contact` | Public contact, support, or security policy URL. |

### API

List publishers:

```sh
curl https://coreblow.com/corehub/api/v1/publishers
```

Inspect one publisher:

```sh
curl https://coreblow.com/corehub/api/v1/publishers/coreblow
```

### CLI

```sh
npm run corehub -- publishers list --registry https://coreblow.com/corehub
npm run corehub -- publishers inspect coreblow --registry https://coreblow.com/corehub
```

### Why This Matters

Artifact downloads need provenance before clients install anything:

- A package must have an owner.
- A version must be tied to that owner.
- Artifact integrity must be recorded in a manifest.
- Moderation and security review must decide whether downloads are allowed.
- Ownership transfer must not silently change what existing installs trust.

CoreHub now exposes publisher-owned versions, artifact manifests, and storage-backed signed downloads. For the full verification chain, see the [Trust Model](/integrations/plugins/corehub-trust-and-artifacts).

## CoreHub Publishing Roadmap

CoreHub publishing is planned as a controlled registry workflow. The current registry is read-only: users can browse, search, inspect publishers, inspect versions, inspect artifacts, and use signed download redirects, but remote package publishing is not open yet.

### Current Boundary

| Surface | Status |
| --- | --- |
| Catalog browsing | Live now |
| Search | Live now |
| Publisher identity | Live now |
| Publisher-owned versions | Live now |
| Artifact manifests | Live now |
| Storage-backed signed downloads | Live now |
| Dry-run install planning | Live now |
| Standard CoreBlow plugin install command | Live now, installs verified CoreHub plugin archives by default |
| CoreBlow plugin installer boundary | Live now for CoreHub plugin archives |
| Remote publish writes | Planned |
| Artifact upload API | Planned |
| Review and moderation queue | Planned |
| Ownership transfer | Planned |
| Install analytics | Planned |

### Planned Publishing Flow

```mermaid
flowchart TD
  register["Publisher registration"]
  submit["Package submission"]
  upload["Artifact upload"]
  review["Review and moderation"]
  approve["Publish approval"]
  transfer["Ownership transfer"]

  register --> submit --> upload --> review --> approve
  approve --> transfer
```

### Publisher Registration

Publisher registration will bind a stable CoreHub handle to a person, organization, or repository owner. The publisher record already exists in the catalog shape, but self-service registration is not open yet.

Planned checks:

| Check | Purpose |
| --- | --- |
| Handle ownership | Prevent package ownership ambiguity. |
| Public profile URL | Give users and reviewers a source of accountability. |
| Contact URL | Provide a support or security reporting path. |
| Verification state | Mark publishers that CoreHub recognizes as trusted. |

### Package Submission

Package submission will create or update catalog entries for skills, plugins, providers, and channel integrations. Submissions should be metadata-first so review can happen before artifacts are accepted for install.

Required submission metadata will include:

- package id
- kind
- name and summary
- source repository
- publisher handle
- compatibility metadata
- review notes when required

### Artifact Upload

Artifact upload will attach a versioned artifact to an approved package. The current artifact manifest shape already describes the expected metadata: name, media type, size, checksum, storage locator, provenance, and file list.

Planned upload rules:

| Rule | Reason |
| --- | --- |
| Checksum required | Clients must verify downloaded bytes. |
| Size required | Clients must detect truncated or swapped artifacts. |
| Storage locator required | CoreHub must know where redirects point. |
| Provenance required | Reviewers must trace artifacts back to source. |
| Download policy required | CoreHub must be able to disable unsafe artifacts. |

### Review and Moderation

Review and moderation will decide whether a submitted package or version can become installable. The version status values already model this boundary.

| Status | Meaning |
| --- | --- |
| `metadata-only` | Visible as metadata, not installable. |
| `available` | Eligible for signed download redirects. |
| `deprecated` | Kept for compatibility or rollback context, not recommended for new installs. |
| `blocked` | Blocked by policy or security review. |

### Publish Approval

Publish approval will move a package version from review into an installable state. Approval should update version status, artifact download policy, review metadata, and signed redirect eligibility together.

Publish approval should not silently change:

- package owner
- artifact checksum
- storage key
- source repository
- version string

Those fields define the trust contract clients inspect before install.

### Ownership Transfer

Ownership transfer is planned, but it must be explicit and auditable. A transfer should not rewrite existing trust history or make older installs trust a new publisher without visible metadata.

Planned transfer behavior:

| Transfer case | Expected behavior |
| --- | --- |
| New package ownership | Future versions use the new publisher. |
| Existing versions | Preserve original publisher metadata. |
| Disputed package | Freeze publishing until moderation resolves it. |
| Deprecated owner | Keep audit history visible. |

### Intentionally Blocked

Some operations stay blocked until the write-side registry is ready:

| Operation | Why it stays blocked |
| --- | --- |
| Anonymous package publishing | Publisher identity must exist first. |
| Unsigned download redirects | Clients need an auditable download contract. |
| Artifact without checksum | Install clients cannot verify bytes. |
| Artifact without storage locator | CoreHub cannot explain where bytes came from. |
| Ownership transfer without audit trail | Existing trust decisions would become ambiguous. |

### Roadmap Order

The recommended implementation order is:

1. Verified CLI download with checksum and size enforcement. Done.
2. Dry-run install planning that wires verified downloads into install intent. Done.
3. Streamlined `corehub install <id>` command with `--dry-run` preview. Done.
4. Installable CoreBlow plugin archive artifacts. Done for `plugin-lab`.
5. CoreBlow `plugins install corehub:<id>` installer boundary. Done.
6. Publisher registration model.
7. Package submission draft API.
8. Artifact upload and storage policy.
9. Review and moderation queue.
10. Publish approval flow.
11. Ownership transfer workflow.
12. Aggregate install analytics.

This keeps the CoreHub trust chain intact while moving from read-only registry data toward controlled publisher writes.

## CoreHub Admin Runbook

Use this runbook when CoreBlow hosts plugins installed from CoreHub and an operator needs a repeatable trust check before rollout, update, or incident review.

### When To Run

Run the CoreHub policy audit:

- Before exposing a gateway that uses CoreHub-managed plugins.
- Before building or shipping a production image with installed plugins.
- Before plugin updates during a maintenance window.
- After a CoreHub registry moderation change.
- During incident response when a plugin publisher, version, artifact, or checksum needs to be re-verified.

### Recommended Gate

Use the refresh gate when the machine can reach the hosted registry:

```sh
coreblow plugins policy audit --refresh
```

The matching package script is:

```sh
pnpm audit:corehub:refresh
```

This command refreshes registry-backed trust metadata, audits installed CoreHub plugins, and fails closed when policy blocks an installed plugin.

### Offline Audit

Use the local audit when the host cannot reach the registry:

```sh
coreblow plugins policy audit
```

The matching package script is:

```sh
pnpm audit:corehub
```

The local audit checks the installed plugin records already present on the host. It is useful for air-gapped review, but it does not pick up new CoreHub moderation decisions until registry metadata is refreshed.

### Install Check

Before installing a plugin, verify the package policy without writing plugin config:

```sh
coreblow plugins policy check corehub:plugin-lab
```

Then inspect the full trust proof:

```sh
coreblow plugins verify corehub:plugin-lab
coreblow plugins info corehub:plugin-lab
```

Install only after the package is available, allowed by policy, backed by publisher identity, and tied to a verified artifact checksum.

### Update Check

Before plugin updates:

1. Run `coreblow plugins policy audit --refresh`.
2. Run `coreblow plugins verify corehub:<id>` for each plugin being updated.
3. Confirm publisher, version status, artifact checksum, storage locator, and signed redirect metadata.
4. Apply the update through the normal plugin installer.
5. Run `coreblow plugins policy audit --refresh` again after the update.

### What Operators Should Review

| Evidence | What to confirm |
| --- | --- |
| Publisher identity | The package owner is the expected publisher and verification state is acceptable for the environment. |
| Version ownership | The selected version belongs to the same publisher and has not changed ownership unexpectedly. |
| Moderation status | The version is `available` and not `blocked` or disabled by policy. |
| Artifact checksum | The SHA-256 in CoreHub metadata matches the downloaded bytes. |
| Storage locator | The artifact storage key and URL match the signed download contract. |
| Signed redirect | The redirect signature binds package, version, checksum, storage key, and expiry. |
| Client verification | The installer verifies byte count and checksum before recording the plugin install. |

### CI Usage

Add the refresh audit as a release or image-build gate when the runner can reach CoreHub:

```sh
pnpm audit:corehub:refresh
```

Use the non-refresh audit for offline runners that only validate the current host state:

```sh
pnpm audit:corehub
```

Treat a failed audit as a release blocker. Do not bypass the gate by installing the artifact manually; fix the publisher, version, moderation status, or artifact metadata first.

### Failure Triage

| Symptom | First check |
| --- | --- |
| Package is blocked | Inspect CoreHub moderation status and release notes before reinstalling. |
| Publisher mismatch | Confirm package ownership and expected publisher handle. |
| Checksum mismatch | Stop the rollout and compare the artifact manifest with the downloaded artifact. |
| Missing storage locator | Do not install until CoreHub exposes a storage key and signed redirect metadata. |
| Registry unavailable | Run the offline audit, keep existing plugins unchanged, and retry refresh when the registry is reachable. |

## Related Documentation

- [CoreHub CLI & Catalog](/integrations/plugins/corehub-cli-and-catalog)
- [Plugin Authoring Overview](/developer-guide/plugins/overview)
