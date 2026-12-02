---
title: "Channel, Extension, Tool & Auth Formats"
description: "Schema contracts for ChannelMeta/bindings, coreblow.plugin.json manifests, TypeBox AnyAgentTool definitions, and v3 WebSocket/HTTP auth headers."
read_when:
  - Validating coreblow.plugin.json, ChannelMeta, AnyAgentTool, or auth headers
---

# Channel, Extension, Tool & Auth Formats

Schema contracts for ChannelMeta/bindings, coreblow.plugin.json manifests, TypeBox AnyAgentTool definitions, and v3 WebSocket/HTTP auth headers.

## Channel Configuration & Meta Format

Every messaging channel in CoreBlow exposes standardized metadata (`ChannelMeta` in `src/channels/chat-meta.ts` and `src/channels/plugins/types.ts`) alongside a unified configuration layout under `channels.<provider>`.

### Common `channels.<provider>` Configuration Fields

While individual extensions add transport fields (such as `botToken`, `appToken`, `signalNumber`, or `homeserver`), all channels share standard policy and account keys:

| Key | Type | Description |
| --- | --- | --- |
| `enabled` | `boolean` | Enables or disables the channel without removing credentials |
| `dmPolicy` | `"pairing" \| "allowlist" \| "open" \| "disabled"` | Direct message admission policy (default `"pairing"`) |
| `groupPolicy` | `"allowlist" \| "open" \| "disabled"` | Group/channel room admission policy |
| `allowFrom` | `Array<string \| number>` | Explicit static sender allowlist merged with approved pairing IDs |
| `requireMention` | `boolean` | Requires explicit mention or allowed implicit mention in groups |
| `ackReactionScope` | `"all" \| "direct" \| "group-all" \| "group-mentions" \| "off" \| "none"` | Controls automatic message ack reactions |
| `threadBindings` | `{ enabled?, idleHours?, maxAgeHours?, spawnSubagentSessions?, spawnAcpSessions? }` | Per-channel thread-binding overrides |
| `defaultAccount` | `string` | Default named account ID when multiple accounts are defined |
| `accounts` | `Record<string, AccountConfig>` | Per-account credentials and policy overrides keyed by `accountId` |

### Canonical Channel Metadata (`ChannelMeta`)

`CHAT_CHANNEL_META` (`src/channels/chat-meta.ts`) standardizes how onboarding wizards, Web UI pickers, and CLI help describe each channel:

```ts
export type ChannelMeta = {
  id: string;
  label: string;
  selectionLabel?: string;
  detailLabel?: string;
  docsPath: string;
  docsLabel?: string;
  blurb?: string;
  systemImage?: string;
};
```

### Channel Routing Target Format (`bindings[].match`)

`ResolveAgentRouteInput` (`src/routing/resolve-route.ts`) matches inbound events using:

```json5
{
  agentId: "work",
  match: {
    channel: "discord",
    accountId: "default",
    guildId: "123456789012345678",
    memberRoleIds: ["987654321098765432"],
    peer: { kind: "channel", id: "112233445566778899" },
  },
}
```

## Extension Format Reference

Schema specification for `coreblow.plugin.json` and `package.json` inside CoreBlow workspace and CoreHub extensions.

### `coreblow.plugin.json` Schema

```json
{
  "id": "example-plugin",
  "name": "Example Plugin",
  "version": "1.0.0",
  "minGatewayVersion": "2.6.0",
  "capabilities": ["network"],
  "configSchema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "enabled": { "type": "boolean" }
    }
  }
}
```

### Extension `package.json` Requirements

```json
{
  "name": "@coreblow/example-plugin",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "zod": "^3.24.0"
  },
  "peerDependencies": {
    "coreblow": "*"
  },
  "coreblow": {
    "extensions": ["./index.ts"],
    "install": {
      "npmSpec": "@coreblow/example-plugin"
    }
  }
}
```

For repo-owned workspace extensions, `coreblow.plugin.json:id`, `extensions/<id>`, `@coreblow/<id>`, and `coreblow.install.npmSpec` remain aligned cleanly (`npm install --omit=dev` safe with zero `workspace:*` runtime dependencies).

## Tool Format Reference

CoreBlow defines agent tools uniformly with **TypeBox** JSON Schema objects (`@mariozechner/pi-agent-core` / `@coreblow/plugin-sdk`), enabling identical schema validation across native ReAct runs, `POST /tools/invoke`, `tool_describe`, and MCP `tools/list`.

### Standard Tool Definition (`AnyAgentTool`)

```ts
import { Type } from "typebox";

export const statusCheckTool = {
  name: "workspace_ping",
  label: "Workspace Ping",
  description: "Verify workspace accessibility and return status metadata.",
  parameters: Type.Object({
    target: Type.String({ description: "Relative subdirectory to inspect." }),
  }),
  execute: async (_toolCallId: string, args: { target: string }) => ({
    content: [{ type: "text" as const, text: `Checked ${args.target}` }],
    details: { target: args.target, ok: true },
  }),
};
```

### Namespacing & MCP Export Rules

- **Native built-in tools (`COREBLOW_OPENAI_TOOLS`)**: `75` top-level tools using canonical snake_case identifiers (`read_file`, `execute_code`, `memory_search`, `pr_workflow`).
- **Plugin tools over MCP (`src/mcp/plugin-tools-handlers.ts`)**: Exported with deterministic double-underscore collision namespacing (`${pluginId}__${name}`) so independent extensions never shadow each other.

## Auth Format Reference

Wire formats and header conventions accepted across CoreBlow HTTP APIs, inbound webhooks, and WebSocket JSON-RPC handshakes.

### HTTP Bearer & Webhook Authentication Headers

- **REST & OpenAI APIs (`/v1/*`, `/tools/invoke`, `/api/corehub/*`, `/a2a`)**:
  Send `Authorization: Bearer <COREBLOW_GATEWAY_TOKEN>`.
- **Hooks Ingress (`/hooks/wake`, `/hooks/agent`, `/hooks/<mapping>`)**:
  Send `Authorization: Bearer <COREBLOW_HOOKS_TOKEN>` or `X-CoreBlow-Token: <token>`. Query-string tokens (`?token=`) are explicitly rejected with `400 Bad Request`.

### WebSocket Signed `connect` Handshake (`v3`)

After opening the WebSocket, CoreBlow sends `connect.challenge` (`{ "nonce": "..." }`). The client replies with a `connect` frame carrying its Ed25519 device signature, role (`"operator"` or `"node"`), requested `scopes`, and shared auth secret:

```json
{
  "type": "req",
  "id": "conn-1",
  "method": "connect",
  "params": {
    "role": "operator",
    "scopes": ["operator.read", "operator.write"],
    "auth": { "token": "<gateway-token>" },
    "device": { "id": "<deviceId>", "publicKey": "<ed25519-pub>", "signature": "<sig>", "nonce": "<nonce>" }
  }
}
```

## Related Documentation

- [Formats Reference Index](/reference/formats)
- [Plugin Authoring Overview](/developer-guide/plugins/overview)
