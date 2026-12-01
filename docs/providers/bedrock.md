---
title: Amazon Bedrock Provider
description: Connect CoreBlow to AWS Amazon Bedrock Converse & Mantle endpoints using IAM credentials and region configuration.
---

# Amazon Bedrock Provider

CoreBlow includes dedicated AWS enterprise extensions (`extensions/amazon-bedrock` and `extensions/amazon-bedrock-mantle`) so teams can run Claude, Llama, and Bedrock-hosted foundation models inside governed AWS accounts.

## IAM & Region Setup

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

## Enterprise VPC & Privacy Posture

Combine Amazon Bedrock VPC endpoints with CoreBlow's local Cory SQLite memory (`~/.coreblow/`) so both prompt traffic and persistent knowledge stay completely within enterprise boundaries.

## Related Documentation

- [Google Vertex AI](/providers/vertex)
- [Azure OpenAI (Microsoft Foundry)](/providers/azure-openai)
- [Data Privacy & Retention](/data-privacy)
