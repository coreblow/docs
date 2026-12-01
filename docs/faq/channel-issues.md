---
title: Channel Issues FAQ
description: Resolve unapproved DM pairing codes, silent bots in group chats, and duplicate polling across channels
---

# Channel Issues FAQ

## Problem
Users receive no reply from the bot in Discord, Slack, Telegram, WhatsApp, or Signal—or receive an 8-character pairing prompt instead of agent responses.

## Solution
1. **Pending DM Pairing (`dmPolicy: "pairing"`):** Unknown senders are held in the pairing store (`PAIRING_PENDING_TTL_MS = 3600000`) until approved:
   ```bash
   coreblow pairing list --channel telegram
   coreblow pairing approve telegram <CODE>
   ```
2. **Group Mention Gating:** In group rooms (`requireMention: true`), `@mention` the bot or reply directly to a bot message (`reply_to_bot`). Check Discord **Message Content Intent** and Telegram `@BotFather` `/setprivacy` settings.
3. **Probe Channel Transport:**
   ```bash
   coreblow channels status --probe
   coreblow channels logs --channel <id>
   ```

## Prevention
Run only **one** Gateway instance per bot token so multiple hosts do not race for long-polling/Socket Mode events.

## Related Pages
- [Channel Security & Pairing](/channels/channel-security) — Pairing & command gating rules
- [Channel Debugging](/debug/channel-debug) — Transport diagnostics
