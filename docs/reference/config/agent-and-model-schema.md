---
title: "Agent, Model, Provider & Decision Router Schemas"
description: "Schema specifications for agents.list[], canonical `<provider>/<modelId>` identifiers, DefaultModelReadiness, custom providers, and Adaptive Decision Router config."
read_when:
  - Inspecting agents.list[] fields, provider config objects, or tier routing keys
---

# Agent, Model, Provider & Decision Router Schemas

Schema specifications for agents.list[], canonical `<provider>/<modelId>` identifiers, DefaultModelReadiness, custom providers, and Adaptive Decision Router config.

## Agent Format Reference

CoreBlow agents are configured cleanly in `coreblow.json` under `agents.defaults` and `agents.list[]`, backed by dedicated workspace directories and curated Markdown instruction files.

### Configuration Object Schema (`agents.list[]`)

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["openai/gpt-5.4", "ollama/qwen3:32b"]
      },
      userTimezone: "America/New_York"
    },
    list: [
      {
        id: "reviewer",
        name: "Code Reviewer",
        default: false,
        workspace: "~/workspaces/reviewer",
        tools: {
          profile: "coding"
        },
        sandbox: {
          mode: "non-main"
        }
      }
    ]
  }
}
```

### Core Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Canonical kebab-case agent identifier used in session keys (`agent:<id>:<scope>`) |
| `name` | `string` | Human-readable label shown in CLI and Web Control UI (`aiAgents` tab) |
| `workspace` | `string` | Isolated working directory holding `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, and `CONSTRAINTS.md` |
| `model` | `string \| object` | Optional per-agent primary model and `fallbacks` overriding `agents.defaults.model` |
| `tools` | `object` | Allowed tool profile (`minimal`, `coding`, `messaging`, `full`) and explicit allow/deny filters |
| `sandbox` | `object` | Isolation posture (`off`, `non-main`, `all`) and container/microVM bounds |

## Models Reference

Canonical reference for CoreBlow model identifiers, catalog readiness fields (`DefaultModelReadiness`), and discovery precedence.

### Canonical `<provider>/<modelId>` Identifiers

CoreBlow addresses every model unambiguously by `<provider>/<modelId>` (for example `anthropic/claude-sonnet-4-6`, `openai/gpt-5.4`, `google/gemini-2.5-pro`, `deepseek/deepseek-reasoner`, `ollama/qwen3:32b`).

### Empty Default Readiness (`DefaultModelReadiness`)

When `agents.defaults.model.primary` is unset and no auth profile is configured:

- `ready`: `false`
- `activeModel`: `null`
- `guidance`: `"Run \`coreblow model\` to select an active model or \`coreblow onboard\` to configure a provider."`

### Live Model Catalog & Discovery (`models.list`)

`models.list` (WebSocket `operator.read` scope) returns `{ models, defaultModel }`, combining:

1. Custom `models.providers` entries in `coreblow.json`.
2. Discovered `CLOUD_PROVIDER_ENV_KEYS` and saved `auth-profiles.json` credentials.
3. Live local models polled from Ollama (`/api/tags`), vLLM, and LM Studio.

## Provider Format Reference

JSON5 configuration schema for `models.providers` entries inside `~/.coreblow/coreblow.json`.

### Provider Entry Schema

```json5
{
  models: {
    mode: "merge",
    providers: {
      "custom-openai": {
        baseUrl: "https://api.example.com/v1",
        apiKey: "${CUSTOM_PROVIDER_KEY}",
        api: "openai-completions",
        headers: {
          "X-Org-Id": "engineering"
        },
        models: [
          {
            id: "coder-large",
            name: "Coder Large",
            reasoning: true,
            input: ["text", "image"],
            contextWindow: 131072,
            maxTokens: 16384
          }
        ]
      }
    }
  }
}
```

### Supported API Dialects & Fields

- `api`: Supported adapters include `"openai-completions"`, `"openai-responses"`, `"anthropic-messages"`, and provider-specific formats (`bedrock-converse-stream`, `google-generative-ai`).
- `apiKey`: Accepts plain SecretRef env placeholders (`${VAR}`) resolved cleanly on startup and `secrets.reload`.
- `models[].input`: Declares supported input modalities (`"text"`, `"image"`) consumed cleanly by ChatView and `vision` tier routing.

## Routing Reference

Reference specification for `src/providers/decision-router.ts`, defining CoreBlow's built-in 6 task tiers and Daybreak 5h/24h quota-window failover.

### Built-In Tier Defaults (`DEFAULT_TIER_ROUTES`)

| `SubagentRouteTier` | Primary Default (`providerId` / `modelId`) | Fallback Default |
| :--- | :--- | :--- |
| `decision` | `groq` / `llama-3.3-70b-versatile` | `openai` / `gpt-4o-mini` |
| `fast` | `groq` / `llama-3.3-70b-versatile` | `openai` / `gpt-4o-mini` |
| `coding` | `deepseek` / `deepseek-chat` | `ollama` / `qwen2.5-coder` |
| `deep` | `deepseek` / `deepseek-reasoner` | `openai` / `o3-mini` |
| `local` | `ollama` / configured local model | `ollama` local weights |
| `vision` | Active multimodal vision route | Configured multimodal fallback |

All defaults can be overridden globally or per agent in `coreblow.json` (`agents.defaults.model.primary` & `.fallbacks`).

### Daybreak Failover Order (`AdaptiveModelRouteDecision`)

When `UsageWindowGauge` signals `usedTokens >= windowLimitTokens` or active `cooldownUntilMs`:

1. Route switches cleanly to explicit fallback (`daybreakSwitched: true`).
2. If cloud fallbacks are exhausted or in cooldown, routes automatically to local `ollama` (`localModel`) or `vllm/default`.

## Related Documentation

- [Configuration Schema](/reference/config)
- [Models CLI Reference](/cli/models)
