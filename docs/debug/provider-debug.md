---
title: Provider Debugging
description: Diagnose null defaultModel state, 429 cooldowns, Daybreak switches, local Ollama discovery timeouts, and provider-runtime health in CoreBlow.
---

# Provider Debugging

Troubleshoot authentication failures, missing discovered models, unexpected fallback switches, and streaming disconnects across CoreBlow's `provider-runtime`.

## First-Line Model & Auth Diagnostics

```bash
# Check defaultModel readiness, configured auth profiles, and cooldowns
coreblow models status

# Verify Ollama loopback discovery cleanly
curl -s http://127.0.0.1:11434/api/tags

# Inspect provider-runtime and credential pool state from the Gateway
coreblow gateway call health --params '{"probe":true}'
```

## Common Failure Signatures

- **`activeModel: null` (`not configured`)**: Expected on clean installs until `coreblow model` or `coreblow onboard` saves a configured primary model.
- **Frequent Daybreak switches (`daybreakSwitched: true`)**: Inspect `GET /api/corehub/providers/pools` or `coreblow usage` to see which API key or 5h/24h quota window hit rate-limit cooldowns.
- **Local Ollama models absent**: Verify `OLLAMA_HOST` / `OLLAMA_BASE_URL` matches your running daemon (`http://127.0.0.1:11434` default) and remember `probeLocalOllamaModels` caps health probes under `3s`.
- **Reasoning/vision fields rejected**: Check exact `capabilities` in `~/.coreblow/coreblow.json` (`custom-models.md`) when bridging self-hosted models.

## Related Documentation

- [Providers Concept](/concepts/providers)
- [Adaptive Decision Router](/concepts/routing)
- [Models Reference](/reference/models-reference)
