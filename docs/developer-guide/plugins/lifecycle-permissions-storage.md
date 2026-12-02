---
title: "Plugin Lifecycle, Permissions, Settings, Storage & UI Views"
description: "Understand plugin activation slots, CapabilityConsentLedger permissions, configSchema settings, sandboxed storage, and interactive ChatNativePluginView surfaces."
read_when:
  - Managing stateful plugin activation, storage, permissions, and rich UI snippets
---

# Plugin Lifecycle, Permissions, Settings, Storage & UI Views

Understand plugin activation slots, CapabilityConsentLedger permissions, configSchema settings, sandboxed storage, and interactive ChatNativePluginView surfaces.

## Plugin Lifecycle & Containment

CoreBlow manages plugins deterministically through explicit discovery, schema validation, activation planning, fault containment, and clean shutdown (`src/plugins/loader.ts`, `activation-planner.ts`, `api-lifecycle.ts`).

### Execution Lifecycle Stages

1. **Discovery & Compatibility Check**: Locates bundled (`extensions/*`) and user-installed plugins, verifying `coreblow.plugin.json` and `minGatewayVersion`.
2. **Consent & Dependency Audit**: Verifies `CapabilityConsentLedger` approvals and blocks denylisted dependencies (`plain-crypto-js`).
3. **Contained Activation (`containPluginExecution`)**: Executes plugin `register(api)` hooks inside fault-isolated async boundaries — errors mark the affected plugin cleanly without aborting Gateway startup.
4. **Hot Reload & Rollback**: Storefront apps marked `hotReloadSafe: true` can activate or roll back cleanly (`CoreHubAppStoreRuntime`), while background services registered by plugins drain gracefully on `gateway.stop()`.

### Inspecting Lifecycle State

```bash
coreblow plugins list
coreblow plugins doctor
```

Check `loadTimeMs`, `activateTimeMs`, and hook latencies dynamically via `src/plugins/perf-monitor.ts` telemetry.

## Plugin Permissions & Capability Consent

CoreBlow does not trust third-party extensions implicitly. Plugins declare explicit permissions (`COREHUB_CAPABILITIES` in `src/plugins/app-store-contract.ts`) and enforce filesystem boundary guards (`src/plugins/sandbox.ts`).

### Declared Capability Scopes

| Capability | Permitted Actions |
| :--- | :--- |
| `network` | Outbound HTTP requests (still subject to SSRF guards) |
| `filesystem` | Scoped file reads/writes bounded inside `PathJail` roots (`sandbox.ts`) |
| `shell` | Subprocess execution routed through host `exec.approvals` |
| `credentials` | Managed auth profile / SecretRef resolution (never `vault://` browser passwords) |
| `webhook` | Inbound Gateway webhook mapping registration |

### Operator Consent Ledger (`CapabilityConsentLedger`)

Installing a CoreHub package only stages files after SHA-256 verification. Activation fails closed until explicit operator consent is recorded:

```bash
coreblow plugins consent <pluginId> --grant network,filesystem
```

Or via CoreHub HTTP governance (`POST /api/corehub/consent` with `operator.admin` scope). Inside the runtime, `PathJail.forPlugin` blocks traversal attempts outside the plugin's assigned data and read-only workspace roots (`readOnlyRoots`).

## Plugin Settings & configSchema

CoreBlow plugins accept strongly typed operator configuration nested under `plugins.entries.<pluginId>.config` in `~/.coreblow/coreblow.json`, validated at load time against the plugin's `configSchema`.

### Manifest `configSchema` Example

```json
{
  "id": "acme-audit",
  "version": "1.0.0",
  "minGatewayVersion": "2.6.0",
  "hotReloadSafe": true,
  "configSchema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "enabled": { "type": "boolean" },
      "endpoint": { "type": "string" }
    }
  }
}
```

### Runtime Configuration in `coreblow.json`

```json5
{
  plugins: {
    entries: {
      "acme-audit": {
        enabled: true,
        config: {
          endpoint: "https://logs.example.com/ingest"
        }
      }
    }
  }
}
```

Plugins declaring `"hotReloadSafe": true` pick up validated `config.apply` / storefront updates cleanly without requiring a full Gateway process restart.

## Plugin Storage & Path Jails

Plugins receive isolated persistent storage and filesystem helpers without unrestricted write access to the user's home directory or CoreBlow security files (`src/plugins/sandbox.ts`).

### Scoped Key-Value Store (`SandboxedAPI.store`)

Each initialized `PluginSandbox` exposes a dedicated per-plugin `store` (`get(key)`, `set(key, value)`, `delete(key)`) partitioned strictly by plugin ID so extensions never overwrite sibling plugin keys.

### Filesystem Boundary Enforcement (`PathJail`)

When a plugin declares `filesystem` capability:

- `PathJail.forPlugin(pluginId, pluginDataDir, workspaceDir)` restricts writes strictly to `pluginDataDir` while allowing reads only within configured `readOnlyRoots`.
- Calls to `readFile` / `writeFile` escaping allowed roots reject immediately with permission errors (`denied`) and append violation telemetry entries.

### Atomic Install Staging (`~/.coreblow/tmp/<uuid>`)

During CoreHub installs (`app-store-contract.ts`), downloaded archives unpack and verify SHA-256 digests in isolated temporary staging directories (`~/.coreblow/tmp/<uuid>`) before atomic promotion, leaving existing production files untouched if verification fails.

## Plugin Interactive Chat Views & UI

CoreBlow lets plugins render structured interactive components (`ChatNativePluginView` in `src/plugins/chat-views/chat-view-renderer.ts`) across terminal/chat clients, Web Control UI, and channel surfaces through `POST /api/corehub/chat-views/render`.

### Multi-Surface Render Outputs (`RenderedChatNativeView`)

A single `ChatNativePluginView` declaration (`kanban_board`, `pr_scorecard`, `memory_wiki_card`, `approval_prompt`, `quota_gauge`) renders deterministically into three surface representations:

1. **`markdown_card` (`markdownCard`)**: Clean portable Markdown table/card summary for CLI Interactive TUI and Markdown-capable channels.
2. **`cockpit_html` (`cockpitHtmlSnippet`)**: Rich styled Web Control UI card snippet with action buttons (`primary`, `secondary`, `danger`) and badge indicators (`ok`, `warn`, `error`).
3. **`channel_blocks` (`structuredBlocks`)**: Typed structured block tree adapted cleanly for rich messaging channel adapters.

### Built-In XSS Sanitization (`sanitizeChatViewText`)

Before rendering any dynamic plugin field, title, subtitle, or button label into HTML or structured views:

- Strips and escapes `<`, `>`, `"`, `'` into safe HTML entities (`&lt;`, `&gt;`, `&quot;`, `&#39;`).
- Neutralizes `javascript:` and `vbscript:` pseudo-protocols into `blocked-javascript:` / `blocked-vbscript:`.
- Prefixes inline HTML event attributes (`onerror=`, `onload=`, `on\w+=`) into inert `data-blocked-on...=` attributes cleanly.

## Related Documentation

- [Plugin Authoring Overview](/developer-guide/plugins/overview)
- [Managing Plugins & Consent](/integrations/plugins/plugins-management)
