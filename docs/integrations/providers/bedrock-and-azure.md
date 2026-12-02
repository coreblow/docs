---
title: "Amazon Bedrock & Azure OpenAI (Microsoft Foundry)"
description: "Connect enterprise AWS Amazon Bedrock (Converse & Mantle) and Microsoft Azure OpenAI / Foundry deployments."
read_when:
  - Running CoreBlow against AWS Bedrock IAM roles or Azure Foundry endpoints
---

# Amazon Bedrock & Azure OpenAI (Microsoft Foundry)

Connect enterprise AWS Amazon Bedrock (Converse & Mantle) and Microsoft Azure OpenAI / Foundry deployments.

## Amazon Bedrock Provider

CoreBlow includes dedicated AWS enterprise extensions (`extensions/amazon-bedrock` and `extensions/amazon-bedrock-mantle`) so teams can run Claude, Llama, and Bedrock-hosted foundation models inside governed AWS accounts.

### IAM & Region Setup

Configure standard AWS credentials (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, or IAM instance profile / SSO credentials) cleanly in the Gateway environment and run:

```bash
# Discover configured Bedrock models & regions
coreblow models status
```

Specify Bedrock targets in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "amazon-bedrock/us.anthropic.claude-sonnet-4-20250514-v1:0"
      }
    }
  }
}
```

### Enterprise VPC & Privacy Posture

Combine Amazon Bedrock VPC endpoints with CoreBlow's local Cory SQLite memory (`~/.coreblow/`) so both prompt traffic and persistent knowledge stay completely within enterprise boundaries.

## Azure OpenAI (Microsoft Foundry) Provider

CoreBlow integrates enterprise Azure AI endpoints through `extensions/microsoft-foundry` alongside standard `openai-completions` custom endpoint configuration (`models.providers`).

### Setup via Microsoft Foundry or Custom Endpoints

Configure your Azure endpoint URL, API version / deployment name, and SecretRef via `coreblow onboard` or `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

Because workspace memory (`~/.coreblow/`) and Cory SQLite indexes remain strictly local, pairing Azure OpenAI / Microsoft Foundry endpoints keeps corporate prompt governance inside your Azure tenant cleanly.

## Related Documentation

- [Providers Overview](/integrations/providers)
- [AWS Deployment](/guides/deploy/aws)
- [Azure Deployment](/guides/deploy/azure)
