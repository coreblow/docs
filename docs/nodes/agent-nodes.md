---
title: Paired Agent Nodes
description: Executing remote commands, browser proxies, and media actions on paired macOS, Linux, Windows, and mobile nodes via node.invoke and coreblow nodes.
---

# Paired Agent Nodes

Paired **compute and companion nodes** extend a single CoreBlow Gateway to control multiple machines cleanly — routing shell tasks, workspace inspections, screen captures, and browser proxies through Gateway-enforced `node.invoke` RPCs.

## Node Lifecycle & Inventory

Manage paired nodes from the Gateway host using the `coreblow nodes` CLI or `node.list` WebSocket RPC (`operator.read` scope):

```bash
# Inspect online nodes and declared capability families
coreblow nodes status

# Inspect full node metadata and command allowlists
coreblow nodes describe --node <nodeId>
```

## Dispatching Work to Paired Nodes

1. **Shell & command execution (`coreblow nodes run`)**: Dispatches `system.run` requests to paired macOS/Linux/Windows Node Hosts gated by local allowlists (`exec-policy.ts`).
2. **Typed capability invoke (`coreblow nodes invoke`)**: Invokes structured node handlers (`camera`, `canvas`, `screen`, `location`, `notify`, `push`).
3. **Skill binary discovery (`SkillBinsCache`)**: Node Hosts resolve executable paths safely from `PATH` (`resolveSkillBinTrustEntries`) without accepting unverified relative directory traversal (`/` or `\`).

## Related Documentation

- [Node Host Overview](/nodes/overview-nodes)
- [Node Tool Execution & Exec Policy](/nodes/tool-nodes)
- [Gateway Load Balancing](/gateway/load-balancing)
