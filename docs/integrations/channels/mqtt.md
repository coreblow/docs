---
title: "MQTT (IoT Messaging Extension)"
description: "Bundled MQTT extension scaffold for IoT broker pub/sub event ingestion and webhook bridging"
read_when:
  - Connecting or configuring CoreBlow with MQTT (IoT Messaging Extension)
  - Troubleshooting mqtt setup or pairing issues
---

# MQTT (IoT Messaging Extension)

The `mqtt` extension (`extensions/mqtt/coreblow.plugin.json`, `extensions/mqtt/src/`) provides a workspace plugin scaffold (`id: "mqtt"`) for bridging MQTT pub/sub IoT broker topics into CoreBlow workflows.

## Architecture Overview (`extensions/mqtt/src/`)

| Component | Source File | Role |
| --- | --- | --- |
| **Extension Entry** | `extensions/mqtt/src/index.ts` | Registers the MQTT extension entry point (`MqttIndex`) |
| **Channel Adapter** | `extensions/mqtt/src/channel.ts` | Lightweight IoT payload handler (`MqttChannel.handle`) |
| **Media Helper** | `extensions/mqtt/src/media.ts` | Handles binary/telemetry attachments on IoT payloads |
| **Webhook Bridge** | `extensions/mqtt/src/webhook.ts` | Forwards broker webhook relays into the Gateway |

## Recommended IoT Automation Pattern

When connecting sensors, Home Assistant, or external MQTT brokers to CoreBlow today:

1. Terminate MQTT broker credentials on a dedicated local bridge (such as Mosquitto or Home Assistant automation).
2. Forward validated JSON events to a signed [TaskFlow Webhook route](/integrations/channels/threading-and-webhooks) (`extensions/webhooks`) targeting a dedicated `sessionKey` or `agentId`.
3. Deliver operator alerts back out via [Telegram](/integrations/channels/telegram), [Signal](/integrations/channels/signal), or [Discord](/integrations/channels/discord).

## Related Pages

- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Event ingress via authenticated TaskFlow webhooks
- [Event-Driven Automation](/guides/automation/heartbeats-and-events) — Heartbeat and autonomous monitoring hooks
