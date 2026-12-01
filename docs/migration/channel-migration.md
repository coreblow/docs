---
title: Channel Migration
description: Migrate messaging channel accounts, pairing stores, and named multi-account layouts cleanly between hosts or schemas
---

# Channel Migration

Move existing channel tokens, WhatsApp multi-device sessions, and approved DM pairing stores safely across CoreBlow upgrades or hosts without re-pairing every user.

## Moving State Across Hosts

1. Create a verified backup archive on the source host (`coreblow backup create --verify`).
2. Restore `~/.coreblow/credentials/` (including WhatsApp `authDir/creds.json` and channel `allowFrom` stores) and `coreblow.json` onto the destination Gateway with `0600` file permissions.
3. Run `coreblow channels status --probe` on the new host while keeping only **one** active polling/Socket Mode instance running per bot token to avoid duplicate event consumption.

## Migrating Legacy Single-Account Configs to Multi-Account

If adding a second identity on Telegram, Discord, or Slack, move base credentials cleanly into `channels.<provider>.accounts.<accountId>` and map explicit agent routes under `bindings[]` ([Multi-Channel Routing](/channels/multi-channel-routing)).

## Related Pages

- [Channel Security & Pairing](/channels/channel-security) — Pairing Store & `allowFrom` persistence
- [Backup Setup](/start/backup-setup) — Archiving credentials and channel state
