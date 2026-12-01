---
title: Provider API Reference
description: Reference for CoreBlow's ProviderRegistry, CredentialPool, Daybreak decision-router, and Gateway /api/corehub/providers endpoints.
---

# Provider API Reference

Programmatic and HTTP/RPC contracts powering model provider registration, credential pools, and Gateway inference routing in CoreBlow.

## Gateway Endpoints & WebSocket RPCs

| Surface | Path / Method | Behavior |
| :--- | :--- | :--- |
| WebSocket | `models.list` | Returns discovered models alongside resolved `defaultModel` (`null` if unconfigured) |
| HTTP `GET` | `/api/corehub/providers/pools` | Lists credential rotation pools with masked API keys (`maskApiKey`) |
| HTTP `POST`/`DELETE` | `/api/corehub/providers/*` | Adds or removes pooled API credentials cleanly |
| HTTP `GET` | `/v1/models` | OpenAI-compatible model listing for external SDK integrations |

## Core Runtime Contracts (`src/providers/`)

- **`ProviderRegistry`**: Manages registered provider instances, health state (`enabled`, `healthy`), and active adapter selection (`NativeProviderRuntimeService`).
- **`resolveAdaptiveModelRoute`**: Evaluates requested tier (`fast`, `deep`, `local`, `coding`, `vision`, `decision`) against `UsageWindowGauge` quotas and performs deterministic Daybreak failover when needed.
- **`probeLocalOllamaModels`**: Probes `http://127.0.0.1:11434/api/tags` dynamically (`resolveOllamaBaseUrl`).

## Related Documentation

- [Provider API Guide](/api/provider-api)
- [Provider Format Reference](/reference/provider-format)
- [Routing Reference](/reference/routing-reference)
