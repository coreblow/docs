---
title: "Google Gemini & Vertex AI Providers"
description: "Configure Google Gemini API keys or OAuth alongside enterprise Google Cloud Vertex AI (Gemini and Claude on Vertex)."
read_when:
  - Configuring Gemini 2.5 Pro/Flash or Google Cloud Vertex AI
---

# Google Gemini & Vertex AI Providers

Configure Google Gemini API keys or OAuth alongside enterprise Google Cloud Vertex AI (Gemini and Claude on Vertex).

## Google Gemini Provider

Connect CoreBlow to Gemini 2.5 Pro and Gemini 2.5 Flash models (`extensions/google`, `extensions/google-gemini-cli-auth`, `src/providers/gemini.ts`) with multimodal image/audio/document understanding and long context windows.

### Setup via API Key or Gemini CLI Auth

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

### Enterprise Vertex Deployment

For Google Cloud billing, VPC controls, and IAM service accounts instead of Consumer AI Studio keys, see [Google Vertex AI](/integrations/providers/google-and-vertex).

## Google Vertex AI Provider

CoreBlow supports enterprise Google Cloud inference through both `extensions/google` (Gemini on Vertex AI) and `extensions/anthropic-vertex` (Anthropic Claude hosted in Google Cloud Vertex regions).

### Authentication & Project Setup

Authenticate with Application Default Credentials (`gcloud auth application-default login` or `GOOGLE_APPLICATION_CREDENTIALS`) and set your target GCP project and location:

```bash
export GOOGLE_CLOUD_PROJECT="your-gcp-project"
export GOOGLE_CLOUD_LOCATION="us-east5"
coreblow models status
```

Configure Vertex models cleanly under `agents.defaults.model` in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic-vertex/claude-sonnet-4@20250514"
      }
    }
  }
}
```

## Related Documentation

- [Providers Overview](/integrations/providers)
- [Models CLI](/cli/models)
