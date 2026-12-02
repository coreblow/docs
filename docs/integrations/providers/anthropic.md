---
title: "Anthropic Provider"
description: "Configure Anthropic Claude models (Claude Opus 4.6, Sonnet 4, Haiku) via ANTHROPIC_API_KEY or OAuth tokens in CoreBlow."
read_when:
  - Setting up Anthropic Claude models via ANTHROPIC_API_KEY or OAuth
---

# Anthropic Provider

CoreBlow includes first-class Anthropic Messages API support (`extensions/anthropic` and `src/providers/anthropic.ts`), including streaming responses, tool calling, vision inputs, and automatic prompt prefix caching.

## Setup & Authentication

Export `ANTHROPIC_API_KEY` (or authenticate via `ANTHROPIC_OAUTH_TOKEN` during `coreblow onboard`):

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["anthropic/claude-opus-4-6"]
      }
    }
  }
}
```

Verify active discovery and readiness via CLI:

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
coreblow models status
```

## Prompt Caching & Extended Thinking

CoreBlow automatically marks static system prompts and tool schemas for Anthropic prompt caching — lowering input token costs significantly across multi-turn coding sessions — and renders thinking traces safely inside Web Control UI while suppressing raw `<think>` blocks on external channels.

## Related Documentation

- [Google Vertex AI (Anthropic Vertex)](/integrations/providers/google-and-vertex)
- [Amazon Bedrock](/integrations/providers/bedrock-and-azure)
- [Model Providers Overview](/integrations/providers)
