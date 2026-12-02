---
title: Web Control UI Development
description: Build the CoreBlow Web Control UI bundle from source (pnpm ui:build), run Vite HMR (pnpm ui:dev), and inspect browser auth/RPC helpers.
read_when:
  - Building or customizing dist/control-ui from a source checkout
  - Developing UI tabs or testing WebSocket v3 browser handshakes locally
---

# Web Control UI Development

The CoreBlow Web Control UI lives under `ui/` in the monorepo and compiles static browser assets into `dist/control-ui/` served by the Gateway.

## Source Build & Hot Module Reloading

Run Vite development mode alongside a running Gateway (`coreblow gateway run`) or compile production static assets:

```bash
# Install monorepo dependencies and run live Vite dev server (HMR)
pnpm install
pnpm ui:dev

# Build production static Control UI assets into dist/control-ui/
pnpm ui:build
```

Verify asset freshness anytime in a source checkout with `coreblow doctor`.

## Browser Architecture Internals (`ui/src/ui/`)

- **Tab Navigation (`ui/src/ui/navigation.ts`)**: `TAB_GROUPS` registers all 14 console views across `chat`, `control`, `agent`, and `settings` groups.
- **URL Token Hygiene**: On load, the client parses `?token=` or `#token=` into `localStorage` (`coreblow.control.settings.v1`) and immediately clears the query/fragment credential from `window.location` via `history.replaceState` (`stripQueryTokenFromLocation`).
- **Device Identity**: Generates and stores a browser Ed25519 signing key under `coreblow.control.device.ed25519.v1` to sign v3 `connect.challenge` handshakes.
- **Slash Fallback List**: Merges Gateway/skill autocomplete from `commands.list` (`{ surface: "web", includeSkills: true }`) with client-side fallback commands (`FALLBACK_WEB_SLASH_COMMANDS`).

## Verification Gates

Run the workspace lint, typecheck, and UI test gates before opening a PR:

```bash
pnpm check
pnpm test
```

## Related Documentation

- [Web Control UI Overview](/user-guide/web-control-ui)
- [Contributing Guide](/developer-guide/contributing-guide)
- [CI, Testing & Releases](/developer-guide/ci-testing-and-releases)
