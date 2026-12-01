---
title: Web Settings & Configuration
description: Schema-driven config editor (config tab), Cron scheduler manager (cron tab), theme presets, and device identity controls in CoreBlow.
---

# Web Settings & Configuration

Manage live Gateway configuration (`config` tab), scheduled automations (`cron` tab), console appearance themes, and browser identity storage from the Control UI.

## Schema-Driven Config Editor (`config`)

The **Config** tab (`config`) fetches the Gateway's live JSON schema (`config.schema`) and active configuration (`config.get`) over `operator.admin` WebSocket RPC:

- Switch effortlessly between structured form controls and raw JSON editing with inline schema validation.
- Save mutations safely via `config.set`, `config.patch`, or `config.apply` with conflict detection against stale base revisions.
- Reload dynamic secrets (`secrets.reload`) or trigger a controlled Gateway daemon restart (`gateway.restart.request`).

## Cron Job Manager (`cron`)

Under the **Cron** tab (`cron`), inspect, create, pause, run immediately (`cron.run`), or remove scheduled agent jobs (`cron.add`, `cron.update`, `cron.remove`) without hand-editing crontab files.

## Console Preferences & Device Keys

Local UI preferences — active Gateway WebSocket URL, UI theme (`core`, `obsidian`, `coredash`), dark/light mode, and locale — persist under `localStorage` key `coreblow.control.settings.v1`, separate from the browser's Ed25519 WebSocket signing key (`coreblow.control.device.ed25519.v1`).

## Related Documentation

- [Web Control UI](/web/web-ui)
- [Admin API](/api/admin-api)
- [Gateway Deployment](/gateway/deployment)
