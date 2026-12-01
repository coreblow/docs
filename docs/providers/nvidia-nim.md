---
title: NVIDIA NIM Provider
description: Configure NVIDIA NIM cloud or self-hosted GPU endpoints via NVIDIA_API_KEY and extensions/nvidia in CoreBlow.
---

# NVIDIA NIM Provider

Connect CoreBlow to **NVIDIA NIM** (`extensions/nvidia`) for accelerated Nemotron, Llama, Mistral, and DeepSeek NIM microservices — both on NVIDIA's hosted API catalog (`build.nvidia.com`) and self-hosted NIM containers.

## Setup (`NVIDIA_API_KEY`)

Export `NVIDIA_API_KEY` or define custom self-hosted NIM URLs inside `~/.coreblow/coreblow.json`:

```bash
export NVIDIA_API_KEY="nvapi-..."
coreblow models status
```

Switch models interactively with `/model nvidia/<model-id>` or pair self-hosted NIM endpoints cleanly with `Custom Models` overrides (`custom-models.md`).

## Related Documentation

- [Local Models Guide](/providers/local-models-guide)
- [Custom Models & Endpoints](/custom-models)
- [Model Providers Overview](/providers/index)
