---
title: Google Gemini Provider
description: Configure Google Gemini 2.5 Pro and Flash models via GEMINI_API_KEY, GOOGLE_API_KEY, or Gemini CLI OAuth in CoreBlow.
---

# Google Gemini Provider

Connect CoreBlow to Gemini 2.5 Pro and Gemini 2.5 Flash models (`extensions/google`, `extensions/google-gemini-cli-auth`, `src/providers/gemini.ts`) with multimodal image/audio/document understanding and long context windows.

## Setup via API Key or Gemini CLI Auth

Export `GEMINI_API_KEY` (or `GOOGLE_API_KEY`), or authenticate via `coreblow onboard` using Gemini CLI OAuth:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "google/gemini-2.5-pro",
        fallbacks: ["google/gemini-2.5-flash"]
      }
    }
  }
}
```

Verify active Gemini registration:

```bash
coreblow models status
```

## Enterprise Vertex Deployment

For Google Cloud billing, VPC controls, and IAM service accounts instead of Consumer AI Studio keys, see [Google Vertex AI](/providers/vertex).

## Related Documentation

- [Google Vertex AI](/providers/vertex)
- [Vision Providers](/providers/vision-providers)
- [Model Providers Overview](/providers/index)
