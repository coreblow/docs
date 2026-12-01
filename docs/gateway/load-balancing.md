---
title: Gateway Load Balancing
description: Multi-provider model failover, key rotation, health-aware routing, and A2A worker delegation in the CoreBlow Gateway.
---

# Gateway Load Balancing

The CoreBlow Gateway handles workload distribution across upstream LLM providers, auth profiles, and federated A2A agent peers without requiring external sidecars.

## Provider & Auth Profile Rotation

CoreBlow balances inference traffic at the model routing layer before leaving the Gateway:

- **Primary and fallback chains**: Configure ordered `agents.defaults.model.fallbacks` so transient provider errors, context overflows, or rate limits fail over automatically to secondary models or local Ollama backends.
- **Multi-key rotation**: Multiple credential profiles per provider rotate automatically when an API key encounters HTTP `429` cooldown windows, avoiding sticky single-key bottlenecks.

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["openai/gpt-5.4", "ollama/qwen3:32b"]
      }
    }
  }
}
```

## Horizontal Gateway & Proxy Topologies

CoreBlow Gateway holds live in-memory WebSocket connection state, paired node leases, cron schedulers, and active agent run queues per process instance:

- For high-availability single-tenant deployments, front one active Gateway instance behind Nginx, Caddy, or Cloudflare Tunnel using `/readyz` health checks.
- For multi-agent workload distribution across hosts, run separate CoreBlow Gateways per host or workspace and federate task execution via the A2A plugin (`/.well-known/agent.json` and `/a2a`).

## Companion Node Execution

When multiple macOS, Linux, Windows, or mobile nodes pair with a Gateway, `node.list` and `node.invoke` dispatch device-specific tools (`camera`, `screen`, `system.run`) to the targeted or available node based on capability claims and active presence.

## Related Documentation

- [Gateway Scaling](/gateway/scaling)
- [Provider API](/api/provider-api)
- [Gateway Monitoring](/gateway/monitoring)
