---
title: Local Models Guide
description: Run CoreBlow offline using Ollama (/api/tags auto-discovery), vLLM, LM Studio, SGLang, and Daybreak local tier fallbacks.
---

# Local Models Guide

CoreBlow supports local, zero-cloud execution using **Ollama** (`extensions/ollama`), **vLLM** (`extensions/vllm`), **LM Studio** (`extensions/lmstudio`), **SGLang** (`extensions/sglang`), and **Apple Silicon MLX** speech synthesis.

## Automatic Loopback Discovery (`ollama`)

When Ollama runs locally (`http://127.0.0.1:11434`, or `OLLAMA_HOST`), `probeLocalOllamaModels` (`src/agents/live-model-discovery.ts`) detects pulled models automatically when opening `coreblow model` or the Web Control UI `Models` tab:

```bash
ollama pull qwen3:32b
coreblow --local
```

## Sovereign `local` Tier & Daybreak Failover

In `src/providers/decision-router.ts`:

- Dedicated `local` tier turns execute strictly against local weights (`ollama`) with zero external egress.
- When upstream cloud providers exhaust their 5h/24h quota windows and configured cloud fallbacks fail, **Daybreak** degrades cleanly to `ollama/<localModel>` or `vllm/default`.

## Related Documentation

- [Ollama Local Provider](/providers/ollama)
- [Offline Mode](/offline-mode)
- [Custom Models & Endpoints](/custom-models)
