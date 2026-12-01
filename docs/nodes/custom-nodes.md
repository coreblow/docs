---
title: Plugin & Custom Node Capabilities
description: Extending Node Hosts with plugin-provided node handlers (plugin-node-host.ts) and Gateway TLS fingerprint pinning.
---

# Plugin & Custom Node Capabilities

In addition to built-in `system.run`, `exec.approvals.*`, and `browser.proxy` handlers, CoreBlow Node Hosts load plugin-registered node capabilities (`src/node-host/plugin-node-host.ts`) and connect cleanly across encrypted remote topologies.

## Plugin-Registered Node Handlers

Extensions can declare node-side command handlers executed inside the Node Host process when permitted by workspace plugin configuration:

```json5
{
  plugins: {
    entries: {
      "my-hardware-bridge": {
        enabled: true
      }
    }
  }
}
```

When the Node Host boots (`src/node-host/runner.ts`), registered plugin commands advertise cleanly inside its Gateway `hello` capability roster so authorized agents discover them dynamically via `node.describe`.

## Remote TLS Pinning & Custom Gateways

Connect remote Node Hosts cleanly to Tailscale or TLS-terminated Gateways with pinned certificate verification:

```bash
coreblow node run \
  --host gateway.example.com \
  --port 443 \
  --tls \
  --tls-fingerprint <sha256-fingerprint> \
  --display-name "build-runner-01"
```

## Related Documentation

- [Node Host Overview](/nodes/overview-nodes)
- [Plugin API](/api/plugin-api)
- [Network & TLS](/network)
