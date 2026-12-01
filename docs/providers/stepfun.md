---
title: StepFun Provider
description: Configure StepFun models via extensions/stepfun in CoreBlow.
---

# StepFun Provider

CoreBlow bundles **StepFun** support (`extensions/stepfun`) so operators can connect Step-family chat, reasoning, and multimodal models alongside standard CoreBlow routing and fallback chains.

## Setup & Discovery

Configure your `STEPFUN_API_KEY` via environment variables or `coreblow onboard` cleanly, then confirm model catalog detection:

```bash
coreblow onboard
coreblow models status
```

Once configured under `~/.coreblow/coreblow.json`, StepFun models can serve as primary turn engines or dedicated tier targets within `Adaptive Decision Router`.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [Zhipu (Z.AI) Provider](/providers/zhipu)
- [MiniMax Provider](/providers/minimax)
