---
title: "Channel, Plugin, Provider, Tool & CoreHub Registry APIs"
description: "Programmatic RPC and HTTP contracts for channel delivery, plugin registration, provider catalogs, /tools/invoke, and CoreHub Registry API v1."
read_when:
  - Calling POST /tools/invoke, channels.status, or /corehub/api/v1 endpoints
---

# Channel, Plugin, Provider, Tool & CoreHub Registry APIs

Programmatic RPC and HTTP contracts for channel delivery, plugin registration, provider catalogs, /tools/invoke, and CoreHub Registry API v1.

## Channel API

The Channel API connects messaging platforms (Telegram, Discord, Slack, WhatsApp Web, Signal, iMessage, Google Chat, MS Teams, Matrix, BlueBubbles, IRC, and extension channels) to the Gateway control plane.

### WebSocket Channel & Delivery Methods

| RPC Method | Scope | Description |
| :--- | :--- | :--- |
| `channels.status` | `operator.read` | Inspect live connection state, credentials, and probe status across all configured channels |
| `channels.logout` | `operator.admin` | Clear active session credentials for a channel adapter |
| `send` | `operator.write` | Dispatch a direct outbound message through a target channel and account |
| `talk.mode` / `voicewake.get` / `voicewake.set` | `operator.write` | Coordinate voice wake and talk mode across connected nodes |

### Inbound Routing & Session Isolation

Inbound channel messages enter the Gateway pipeline and map to isolated session keys governed by `session.dmScope`:

- `per-channel-peer` (recommended default): Isolates every direct message sender per channel so user contexts never bleed across platforms.
- `per-account-channel-peer`: Adds account-level isolation when running multiple bots on the same platform.
- Thread-aware channels append `:thread:<id>` or `:topic:<id>` cleanly to isolate concurrent group conversations.

### Outbound Context & Tool Headers

When external automations invoke `POST /tools/invoke`, optional HTTP headers preserve channel attribution for policy checks and delivery tools:

- `x-coreblow-message-channel`
- `x-coreblow-account-id`
- `x-coreblow-message-to`
- `x-coreblow-thread-id`

For inbound webhooks (`/hooks/agent`), configure `channel`, `to`, and `deliver: true` inside your webhook mapping rule so completed runs route directly back to your destination channel.

## Plugin API

The CoreBlow Plugin API lets developers package tools, hooks, lifecycle services, AST-audited skills, and Web Control UI views into versioned plugin bundles.

### Core Plugin Manifest (`coreblow.plugin.json`)

Every plugin declares a canonical `coreblow.plugin.json` manifest at its package root:

- `id`: Canonical kebab-case plugin identifier matching its `extensions/<id>` directory and `@coreblow/<id>` npm name.
- `configSchema`: Strict schema validated by the Gateway on startup and during `config.apply`.
- `skills` / `hooks` / `channels`: Declared capability surfaces validated before runtime loading.

### Runtime Registration Hooks

Plugins export a setup function receiving `CoreBlowPluginApi` to register:

- **Gateway RPC methods** (`api.registerGatewayMethod(name, handler)`) mapped explicitly into `METHOD_SCOPE_GROUPS` (`operator.read`, `operator.write`, or `operator.admin`).
- **HTTP routes** (`api.registerHttpRoute({ path, auth, match, handler })`).
- **Agent tools** wrapped by Gateway approval policies (`exec.approvals.*`) and SSRF network guards.
- **Native Chat UI Views** rendered cleanly through `/api/corehub/chat-views/render`.

### Skill AST Security Guard & Storefront Flows

Before user-submitted or learned skills run inside an agent workspace, CoreBlow validates source files using `auditSkillSecurity` (`POST /api/corehub/skills/audit`). Learned trajectories and curated skill workflows are inspected and locked via:

- `GET /api/corehub/skills/learned`
- `POST /api/corehub/skills/ingest`
- `POST /api/corehub/skills/outcome`
- `POST /api/corehub/skills/lock`

Inspect active plugin states anytime with `coreblow plugins list` or `coreblow plugins doctor`.

## Plugin API Reference

Reference specification for CoreBlow's plugin host (`src/plugins/`) and public `CoreBlowPluginApi` interface.

### Entry Point Definition (`definePluginEntry`)

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "custom-bridge",
  name: "Custom Bridge",
  register(api) {
    api.logger.info("Custom Bridge registered cleanly.");
  },
});
```

### Sandbox, Consent & Containment Contracts

| Contract | Module | Responsibility |
| :--- | :--- | :--- |
| `containPluginExecution` | `src/plugins/loader.ts` | Isolates async setup/hook failures without crashing host Gateway |
| `CapabilityConsentLedger` | `src/plugins/app-store-runtime.ts` | Fail-closed capability gating until `coreblow plugins consent` |
| `PathJail` & `PluginSandbox` | `src/plugins/sandbox.ts` | Scoped KV store and filesystem path boundaries |
| `renderChatNativeView` | `src/plugins/chat-views/` | XSS-sanitized `markdownCard`, `cockpitHtmlSnippet`, and `structuredBlocks` |
| `validateCoreHubAppManifest` | `src/plugins/app-store-contract.ts` | 7-pillar manifest, SemVer, and SHA-256 verification |

## Extension API

CoreBlow extensions live in workspace packages under `extensions/*` (`@coreblow/<id>`) and extend the Gateway with messaging channels, LLM providers, A2A federation, speech engines, memory backends, and MCP bridges.

### Public SDK Surface & Import Boundaries

Extension production code must treat the versioned SDK exports (`coreblow/plugin-sdk/*`) plus local `api.ts` and `runtime-api.ts` barrels as its stable contract:

- Manifest descriptor: `coreblow.plugin.json` defining `id`, optional `channel.id`, configuration schema, and declared capabilities.
- Install contract: runtime npm dependencies belong in the extension `package.json` (`dependencies`); keep `coreblow` in `peerDependencies` or `devDependencies` so standalone installs (`npm install --omit=dev`) resolve `coreblow/plugin-sdk` via runtime aliasing without broken `workspace:*` references.

### Registering Gateway Methods & HTTP Routes

Extensions can register custom WebSocket RPC methods, HTTP handlers, background services, CLI subcommands, and agent tools through the SDK registration API:

```ts
export default function register(api: CoreBlowPluginApi) {
  api.registerHttpRoute({
    path: "/.well-known/agent.json",
    auth: "gateway",
    match: "exact",
    handler: handleAgentCard,
  });
}
```

Gateway HTTP dispatch evaluates plugin routes after core `/api/corehub/*`, `/hooks/*`, `/v1/*`, and `/tools/invoke` stages and enforces `auth` (`"gateway"` or explicit `"plugin"` handlers) uniformly.

### Core vs. CoreHub Tier Policy

`ExtensionTierPolicy` distinguishes bundled kernel capabilities from on-demand CoreHub storefront apps. Installing or activating an on-demand storefront package flows through `/api/corehub/storefront`, `/api/corehub/install`, `/api/corehub/consent`, and `/api/corehub/activate` with explicit rollback support.

## Extension API Reference

Contract reference for building workspace and external extensions (`extensions/*`) cleanly above `@coreblow/plugin-sdk`.

### Import Surface Contract

Extension production files must import exclusively from:

- Versioned public SDK subpaths: `coreblow/plugin-sdk/<subpath>` (`439` exported subpaths in `@coreblow/plugin-sdk`).
- Local extension barrels: `./api.ts` and `./runtime-api.ts`.

Never import core `src/**`, `src/plugin-sdk-internal/**`, sibling `extensions/*/src/**`, or the extension's own `coreblow/plugin-sdk/<id>` subpath from production modules.

### Registration Methods (`CoreBlowPluginApi`)

| Method | Purpose |
| :--- | :--- |
| `registerChannel` | Bind a messaging platform adapter with optional config UI & onboarding hooks |
| `registerTool` | Expose an agent tool cleanly across native turns and `plugin-tools-serve` (`${pluginId}__${name}`) |
| `registerCommand` | Add an interactive chat command surfaced in `commands.list` |
| `registerGatewayMethod` | Mount a typed WebSocket JSON-RPC handler gated by `METHOD_SCOPE_GROUPS` |
| `registerHttpRoute` | Attach a Gateway HTTP handler (`auth: "gateway" \| "plugin"`) |
| `on(hook, handler)` | Subscribe to typed lifecycle events (`before_prompt_build`, `llm_input`, `llm_output`, `agent_end`) |

## Provider API

The CoreBlow Provider API normalizes model discovery, credential rotation, streaming completions, embeddings, and local model runtimes behind unified Gateway endpoints and WebSocket RPCs.

### Model Catalog & Pool Endpoints

- **WebSocket `models.list`** (`operator.read` scope): Returns `{ models, defaultModel }` across all configured providers, including resolved `agents.defaults.model.primary`.
- **HTTP `GET /v1/models`**: Exposes OpenAI-compatible model descriptors for external SDK clients and IDE bridges.
- **HTTP `GET /api/corehub/providers/pools`**: Reports active credential pools and masked API key status (`maskApiKey`), paired with `POST`/`DELETE /api/corehub/providers/*` for dynamic key rotation management.
- **HTTP `GET /v1/embeddings`**: Generates dense vector embeddings using configured embedding providers or local Ollama endpoints (`defaultEmbeddingModel`).

### Multi-Provider Fallback & Cooldowns

Providers declare capability flags (context window, image input limits, tool calling, reasoning tags) and failover ordering in `coreblow.json`:

1. Requests target `agents.defaults.model.primary` or explicit `model` overrides passed on `/v1/chat/completions`, `/v1/responses`, or `chat.send`.
2. Transient `429` or `5xx` responses place the active credential profile into timed cooldown and rotate to another key in the pool before advancing down `model.fallbacks`.

### Local & Sovereign Backends

Local runtimes such as Ollama (`http://127.0.0.1:11434`), vLLM, LM Studio, and SGLang auto-register when reachable (`autoDiscoverRuntimeEndpoints`) and run seamlessly in full offline mode.

## Provider API Reference

Programmatic and HTTP/RPC contracts powering model provider registration, credential pools, and Gateway inference routing in CoreBlow.

### Gateway Endpoints & WebSocket RPCs

| Surface | Path / Method | Scope & Security | Behavior |
| :--- | :--- | :--- | :--- |
| WebSocket | `models.list` | `operator.read` | Returns discovered models alongside resolved `defaultModel` (`null` if unconfigured) |
| HTTP `GET` | `/api/corehub/auth/providers` | `operator.read` + `Origin` check | Returns the canonical `KNOWN_AUTH_PROVIDERS` catalog (12 cloud providers plus `custom` and `ollama`) with masked credential status across CLI, TUI, and Desktop |
| HTTP `POST` | `/api/corehub/auth/credentials` | `operator.admin` + `Origin` check | Persists cloud API keys (`auth-profiles.json`), 2-field Custom OpenAI-Compatible Endpoints (`models.providers.custom` + atomic `0600` `.env`), or Local Ollama (`OLLAMA_HOST`) with SSRF URL validation |
| HTTP `POST` | `/api/corehub/auth/models/discover` | `operator.admin` + `Origin` check | Probes Custom OpenAI-Compatible `/models` (or `/v1/models`) and Local Ollama `/api/tags` with `http:`/`https:` scheme, cloud metadata IP, and redirect validation |
| HTTP `DELETE` | `/api/corehub/auth/credentials/:id` | `operator.admin` + `Origin` check | Removes a synced credential profile (`<provider>:default` or unified entry ID) across canonical stores |
| HTTP `GET` | `/api/corehub/providers/pools` | `operator.read` + `Origin` check | Lists credential rotation pools with masked API keys (`maskApiKey`) |
| HTTP `POST`/`DELETE` | `/api/corehub/providers/*` | `operator.admin` + `Origin` check | Adds or removes pooled API credentials cleanly |
| HTTP `GET` | `/v1/models` | Gateway auth | OpenAI-compatible model listing for external SDK integrations |

### Core Runtime Contracts (`src/providers/`)

- **`ProviderRegistry`**: Manages registered provider instances, health state (`enabled`, `healthy`), and active adapter selection (`NativeProviderRuntimeService`).
- **`resolveAdaptiveModelRoute`**: Evaluates requested tier (`fast`, `deep`, `local`, `coding`, `vision`, `decision`) against `UsageWindowGauge` quotas and performs deterministic Daybreak failover when needed.
- **`probeLocalOllamaModels`**: Probes `http://127.0.0.1:11434/api/tags` dynamically (`resolveOllamaBaseUrl`).

## Tool API

The CoreBlow Tool API governs both native agent tools (filesystem, shell exec, web search, memory, browser, node actions) and external MCP servers registered in the Gateway.

### HTTP Tool Invocation (`POST /tools/invoke`)

Authorized operators or external harnesses can execute individual policy-checked tools over HTTP:

- **Endpoint**: `POST /tools/invoke` (`2 MB` body cap via `DEFAULT_BODY_BYTES`).
- **Authentication**: Requires valid Gateway Bearer token (`gateway.auth`).
- **Context Headers**: Preserves optional attribution (`x-coreblow-message-channel`, `x-coreblow-account-id`, `x-coreblow-message-to`, `x-coreblow-thread-id`).

```bash
curl -sS -X POST http://127.0.0.1:19496/tools/invoke \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tool":"memory_search","args":{"query":"CoreFlow Kanban"}}'
```

### Catalog Discovery & Execution Approvals

| Surface | Method | Description |
| :--- | :--- | :--- |
| WebSocket | `tools.catalog` | Lists registered tools, JSON schemas, and provenance |
| WebSocket | `tools.effective` | Shows effective allowed/denied tool policy for an active agent/session |
| WebSocket | `exec.approval.resolve` | Approves (`allow-once` / `allow-always`) or denies a pending execution request |
| HTTP | `GET` / `POST` `/api/corehub/mcp/servers` | Lists, installs from catalog, probes, and removes external MCP servers |

### Security Controls

All tool invocations respect active Emergency Stop state (`POST /api/corehub/system/estop`), host execution allowlists (`exec.approvals.*`), SSRF URL guards on outbound HTTP tools, and AST checks (`auditSkillSecurity`) for dynamically loaded skill wrappers.

## CoreHub Registry API

CoreHub Registry API v1 is the read-only public directory API for CoreBlow skills, plugins, providers, and channel entries.

Base URL:

```text
https://coreblow.com/corehub/api/v1
```

The API is backed by the static CoreHub catalog today. It is intentionally read-only while moderation and write-side registry flows are planned.

### Endpoints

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

### Query Parameters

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

### Response Envelope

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

### Entry Shape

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

### Endpoint Examples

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

### CLI Usage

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

### Current Limits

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

### Status and Error Matrix

| Status | When it happens | Shape |
| --- | --- | --- |
| `200` | Catalog, search, inspect, publisher, versions, files, artifact, or `download?redirect=false` succeeds. | Standard JSON envelope. |
| `302` | `/download` succeeds and redirects to artifact storage. | Empty response with `Location` and CoreHub download headers. |
| `400` | A required query parameter is missing, such as `id` on `/download`. | JSON envelope with `validation_error`. |
| `403` | The artifact exists but version status or download policy blocks download. | JSON envelope with `download_forbidden`. |
| `404` | Package, publisher, version, or route is unknown. | JSON envelope with `not_found`. |
| `501` | An artifact cannot be served because storage metadata is not available. | JSON envelope with `not_implemented`. |

### Error Responses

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

For the signed redirect workflow, see [Downloads](/integrations/plugins/corehub-trust-and-artifacts). For publisher, version, artifact, and client verification semantics, see [Trust Model](/integrations/plugins/corehub-trust-and-artifacts).

## Related Documentation

- [Plugin SDK & Subpath API](/reference/api/cli-and-sdk)
- [Gateway API Reference](/reference/api)
