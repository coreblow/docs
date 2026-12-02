---
title: "ADR-002: Unified Model Provider Abstraction"
description: "Architectural Decision Record for CoreBlow's multi-provider model catalog, auth profiles, and fallback routing"
read_when:
  - Reviewing architectural rationale for ADR-002: Unified Model Provider Abstraction
---

# ADR-002: Unified Model Provider Abstraction

## Status
Accepted

## Context
Operators mix cloud frontier models (Anthropic, OpenAI, Google Gemini, AWS Bedrock, Azure OpenAI, Groq, Mistral, OpenRouter, xAI) with local runtimes (Ollama, vLLM, llama.cpp) and need seamless failover without changing agent prompts or tools.

## Decision
Normalize every LLM backend behind a unified provider registry (`provider/model` IDs, aliases, auth profile cooldowns, streaming adapters, and ordered fallback arrays under `agents.defaults.model.fallbacks`), backed by pluggable provider extensions under `extensions/*`.

## Consequences

### Positive
- Zero lock-in: single-line config switches between cloud APIs and offline local models.
- Resilient production execution with automatic cooldown tracking and fallback promotion.

### Negative
- Requires strict capability negotiation for provider-specific parameters (reasoning effort, caching, tool schemas).
