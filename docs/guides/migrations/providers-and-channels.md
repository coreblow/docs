---
title: Channel and Provider Migrations
description: Move messaging accounts, WhatsApp multi-device creds, and DM pairing allowlists cleanly between hosts, migrate single-account configs to multi-account, and cut over LLM providers with zero downtime.
read_when:
  - Moving channel tokens, WhatsApp authDir, or DM pairing stores without forcing re-pairing
  - Splitting single-account channel setups into multi-account bindings[]
  - Migrating primary LLM providers cleanly via fallback chains and aliases
---

# Channel and Provider Migrations

Keep conversations live without re-pairing users or dropping requests when relocating channel tokens or transitioning between LLM providers.

## 1. Moving Channel State & Pairing Stores Across Hosts

1. Capture and verify `~/.coreblow` (`coreblow backup create --verify`).
2. Restore `~/.coreblow/credentials/` (including WhatsApp `authDir/creds.json` and channel `allowFrom` / Pairing Guard stores) plus `~/.coreblow/coreblow.json` onto the new Gateway with `0600`/`0700` file permissions.
3. Ensure **only one active Gateway process** polls or opens Socket Mode sessions per bot token (`coreblow gateway stop` on old host before starting new host), then verify:
   ```bash
   coreblow channels status --probe
   ```

## 2. Single-Account to Multi-Account Channel Layouts

When scaling from one bot account to multiple identities on Telegram, Discord, or Slack:

- Move per-bot credentials cleanly under `channels.<provider>.accounts.<accountId>`.
- Bind specific accounts to dedicated agent workspaces inside `bindings[]` while preserving `dmScope: "per-account-channel-peer"` for clean multi-tenant DM separation.

## 3. Zero-Downtime Provider & Model Cutovers

Rather than rewriting prompts or hard-swapping `agents.defaults.model.primary` across all channels abruptly:

1. Configure new credentials (`SecretRef` or `coreblow models auth`) and test connectivity with `coreblow models status --probe`.
2. Add the target model to `agents.defaults.model.fallbacks` or test directly via `--model <provider/model>` on `coreblow agent` and isolated `coreblow cron` tasks:
   ```json5
   {
     agents: {
       defaults: {
         model: {
           primary: "anthropic/claude-sonnet-4-6",
           fallbacks: ["openai/gpt-5.4", "ollama/qwen3:8b"]
         }
       }
     }
   }
   ```
3. Once tool calling, streaming, and cost telemetry validate cleanly, promote the target checkpoint to `primary`.

## Related Documentation

- [Messaging Channels & Pairing Guard](/user-guide/channels-overview)
- [Model Providers & Decision Router](/user-guide/providers-and-routing)
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges)
