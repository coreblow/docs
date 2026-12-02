---
title: "Voice Call (Twilio & Telnyx)"
description: "Place and receive real-time programmable voice calls in CoreBlow using Twilio, Telnyx, realtime streaming, and TTS"
read_when:
  - Connecting or configuring CoreBlow with Voice Call (Twilio & Telnyx)
  - Troubleshooting voice setup or pairing issues
---

# Voice Call (Twilio & Telnyx)

The bundled `voice-call` plugin (`extensions/voice-call`) lets CoreBlow place outbound phone calls and answer inbound calls using **Twilio**, **Telnyx**, or a local **`mock`** provider for offline development (`extensions/voice-call/coreblow.plugin.json`).

## Supported Providers & Configuration Schema

Configure `plugins.entries["voice-call"]`:

```json5
{
  plugins: {
    entries: {
      "voice-call": {
        enabled: true,
        provider: "twilio", // "twilio" | "telnyx" | "mock"
        fromNumber: "+15550001234",
        toNumber: "+15550005678",
        inboundPolicy: "allowlist",
        allowFrom: ["+15550005678"],
        inboundGreeting: "Hello, CoreBlow assistant speaking.",
        twilio: {
          accountSid: "ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          authToken: { source: "env", provider: "default", id: "TWILIO_AUTH_TOKEN" },
        },
        serve: {
          bind: "127.0.0.1",
          port: 3334,
          path: "/voice/webhook",
        },
      },
    },
  },
}
```

### Telnyx Provider Settings

When `provider: "telnyx"`, configure `telnyx.apiKey`, `telnyx.connectionId`, and `telnyx.publicKey`.

## Realtime Streaming, Tunneling & TTS Overrides

From `extensions/voice-call/coreblow.plugin.json`:

- **Outbound Call Modes (`outbound`)**: `defaultMode` and `notifyHangupDelaySec`.
- **Webhooks & Tunnels (`serve`, `tailscale`, `tunnel`)**: bind an internal webhook port and expose it via **Tailscale Funnel/Serve** (`tailscale.mode`, `tailscale.path`) or **ngrok** (`tunnel.provider`, `tunnel.ngrokAuthToken`, `tunnel.ngrokDomain`).
- **Realtime Audio Streaming (`streaming`)**: `streaming.enabled`, `streaming.openaiApiKey`, `streaming.sttModel`, and `streaming.streamPath`.
- **Voice Synthesis Overrides (`tts`)**: deep-merges with Gateway TTS settings across `elevenlabs`, `openai`, and `edge` voices (`voiceId`, `modelId`, `speed`, `timeoutMs`).
- **LLM Response Settings**: `responseModel`, `responseSystemPrompt`, and `responseTimeoutMs`.

## Related Pages

- [Channels Overview](/integrations/channels) — Bundled communication extensions
- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Tunneling & signed webhook delivery
