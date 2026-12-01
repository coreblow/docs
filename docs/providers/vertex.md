---
title: Google Vertex AI Provider
description: Run Gemini and Anthropic Claude on Google Cloud Vertex AI using extensions/google and extensions/anthropic-vertex in CoreBlow.
---

# Google Vertex AI Provider

CoreBlow supports enterprise Google Cloud inference through both `extensions/google` (Gemini on Vertex AI) and `extensions/anthropic-vertex` (Anthropic Claude hosted in Google Cloud Vertex regions).

## Authentication & Project Setup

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

- [Google Gemini Provider](/providers/google)
- [Amazon Bedrock Provider](/providers/bedrock)
- [Anthropic Provider](/providers/anthropic)
