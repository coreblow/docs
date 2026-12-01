---
title: Azure OpenAI (Microsoft Foundry) Provider
description: Connect CoreBlow to Azure OpenAI / Microsoft Foundry deployments via extensions/microsoft-foundry and custom OpenAI baseUrl configs.
---

# Azure OpenAI (Microsoft Foundry) Provider

CoreBlow integrates enterprise Azure AI endpoints through `extensions/microsoft-foundry` alongside standard `openai-completions` custom endpoint configuration (`models.providers`).

## Setup via Microsoft Foundry or Custom Endpoints

Configure your Azure endpoint URL, API version / deployment name, and SecretRef via `coreblow onboard` or `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

Because workspace memory (`~/.coreblow/`) and Cory SQLite indexes remain strictly local, pairing Azure OpenAI / Microsoft Foundry endpoints keeps corporate prompt governance inside your Azure tenant cleanly.

## Related Documentation

- [OpenAI Provider](/providers/openai)
- [Amazon Bedrock Provider](/providers/bedrock)
- [Google Vertex AI Provider](/providers/vertex)
