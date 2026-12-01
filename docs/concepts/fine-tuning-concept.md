---
title: Fine-Tuning vs. Cory Memory & EvoLoop
description: When to rely on Cory 4-layer memory, RAG, and EvoLoop SKILL.md V2 distillation instead of updating static model weights in CoreBlow.
---

# Fine-Tuning vs. Cory Memory & EvoLoop

CoreBlow does not require hosted fine-tuning loops to adapt agents to your repositories, APIs, or coding standards. Instead, CoreBlow achieves continuous specialization natively through three complementary mechanisms:

## 1. Procedural Adaptation via EvoLoop (`SKILL.md` V2)

Recurring multi-step tool sequences distill automatically from successful trajectories into `~/.coreblow/skills/<slug>/SKILL.md` scored via Bayesian Wilson bounds (`z = 1.28`) — adapting agent behavior instantly across every model provider without retraining weights.

## 2. Factual Grounding via Cory & `RAGPipeline`

Repository architecture notes, team constraints (`CONSTRAINTS.md`), and indexed code docs load dynamically via SQLite `FTS5`/BM25 + RRF vector retrieval (`rag-runtime`), ensuring up-to-the-minute knowledge without stale model snapshots.

## 3. Custom Fine-Tuned Weights via Custom Endpoints

If your team trains domain-specific LoRA or full-weight checkpoints externally (for example hosted on Ollama, vLLM, Fireworks, Together, or Amazon Bedrock), register them in seconds under `models.providers` in `~/.coreblow/coreblow.json` (`custom-models.md`).

## Related Documentation

- [EvoLoop & Cognitive Skills](/concepts/skills)
- [RAG Pipeline Architecture](/concepts/rag)
- [Custom Models & Endpoints](/custom-models)
