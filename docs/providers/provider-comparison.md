---
title: Provider Comparison
description: Architecture comparison across CoreBlow's supported Frontier Cloud, Fast Inference, Enterprise Cloud, Gateway, and Sovereign Local providers.
---

# Provider Comparison

Compare supported CoreBlow provider families by hosting model, authentication method, prompt caching support, and local/enterprise fit.

## Supported Provider Categories

| Category | Supported Providers | Best Suited For |
| :--- | :--- | :--- |
| **Frontier Cloud** | [Anthropic](/providers/anthropic), [OpenAI](/providers/openai), [Google Gemini](/providers/google), [xAI Grok](/providers/xai-grok), [Mistral](/providers/mistral) | Coding, multimodal `vision`, complex tool schemas, and prompt caching |
| **Reasoning & Open-Weight Cloud** | [DeepSeek](/providers/deepseek), [Qwen](/providers/qwen-provider), [MiniMax](/providers/minimax), [Moonshot](/providers/moonshot), [StepFun](/providers/stepfun), [Zhipu](/providers/zhipu) | Cost-efficient `coding` and `deep` reasoning routes |
| **High-Throughput Inference** | [Groq](/providers/groq), [Cerebras](/providers/cerebras), [Together](/providers/together), [Fireworks](/providers/fireworks), [DeepInfra](/providers/deepinfra), [Hugging Face](/providers/huggingface), [NVIDIA NIM](/providers/nvidia-nim) | Sub-second `fast` / `decision` routing and hosted open weights |
| **Enterprise & Aggregators** | [Amazon Bedrock](/providers/bedrock), [Google Vertex AI](/providers/vertex), [Azure OpenAI](/providers/azure-openai), [OpenRouter](/providers/openrouter), [Cloudflare AI](/providers/cloudflare-ai), [LiteLLM](/providers/litellm) | IAM governance, regional compliance, virtual keys, and unified billing |
| **Sovereign Local** | [Ollama](/providers/ollama), vLLM, LM Studio, SGLang | 100% air-gapped offline execution and Daybreak fallback |

## Combining Providers Safely

Because `Adaptive Decision Router` routes cleanly per tier and falls back automatically across providers, most teams mix frontier coding primaries with fast routing models and a local Ollama safety net.

## Related Documentation

- [Model Selection Guide](/providers/model-selection-guide)
- [Provider Reliability](/providers/provider-reliability)
- [Custom Models & Endpoints](/custom-models)
