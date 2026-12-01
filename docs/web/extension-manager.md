---
title: Web Extension & MCP Manager
description: Install CoreHub storefront packages, configure MCP Sovereign Bridge servers, and inspect agent extensions in CoreBlow.
---

# Web Extension & MCP Manager

Manage CoreBlow's modular capabilities visually through the **CoreHub** (`coreHub`) and **MCP** (`mcp`) Control UI tabs — covering both signed CoreHub storefront extensions and external Model Context Protocol (MCP) tool servers.

## CoreHub Storefront & Tier Governance (`coreHub`)

Backends under `/api/corehub/*` expose CoreBlow's microkernel extension controls cleanly in the **CoreHub** tab:

- **Catalog & Consent**: Browse verified capabilities via `/api/corehub/storefront`, review declared permissions (`isCoreHubCapability`), approve consent (`/api/corehub/consent`), and install or activate packages (`/api/corehub/install`, `/api/corehub/activate`).
- **Workspace Checkpoints & Rollback**: Create or restore verified checkpoints (`/api/corehub/checkpoints/rollback`) or roll back activated extensions cleanly (`/api/corehub/rollback`).
- **Cory Memory & War Room**: Inspect Cory knowledge wiki layers (`/api/cory/layers`, `/api/corehub/memory-wiki`) and CoreFlow War Room sessions (`/api/corehub/war-room/rooms`).

## MCP Sovereign Bridge (`mcp`)

In the **MCP** tab (`mcp`), connect and test external stdio or HTTP MCP servers backed by `/api/corehub/mcp/servers`:

1. Browse or add entries from the built-in MCP catalog (`installFromCatalog`).
2. Probe live server tool schemas (`probeMcpServer`) before exposing them inside agent sessions.
3. Update environment overrides or remove server registrations cleanly without manual JSON surgery.

## Related Documentation

- [Extension API](/api/extension-api)
- [Tool API](/api/tool-api)
- [Web Control UI](/web/web-ui)
