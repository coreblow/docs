---
title: Text-to-Speech (TTS) & Local MLX Voice
description: CoreBlow TTS subsystem (src/tts/), auto-mode directives, OpenAI-compatible/ElevenLabs/Azure speech, and MlxTtsBenchmarkGuard RTF <= 0.40 telemetry.
---

# Text-to-Speech (TTS) & Local MLX Voice

CoreBlow's voice synthesis subsystem (`src/tts/`) supports cloud speech engines (`openai`, `elevenlabs`, `azure-speech`, `inworld`, `gradium`, `senseaudio`) alongside ultra-low-latency local **Apple Silicon MLX** synthesis (`extensions/tts-local-cli` / `MlxTtsBenchmarkGuard`).

## Automatic Synthesis Modes & Directives (`tts-auto-mode.ts`)

Control when CoreBlow synthesizes spoken audio replies:

- **`off` / `inbound` / `tagged` / `always`**: Configure `messages.tts.auto` in `coreblow.json` or toggle interactively via the `/tts` slash command.
- **Directives (`directives.ts`)**: Control per-message voice, speed, or pitch cleanly without changing global defaults.

## Apple Silicon MLX & `MlxTtsBenchmarkGuard` Telemetry

On Apple Silicon hosts, `MlxTtsBenchmarkGuard` (`src/tts/mlx-tts-benchmark-guard.ts`) continuously monitors synthesis Real-Time Factor (`rtf = synthesisTimeMs / audioDurationMs`):

- **Certified target**: Enforces `maxTargetRtf = 0.40` across a `30`-sample sliding window (`RTF <= 0.4`).
- **Thermal & latency failover**: If `3` consecutive samples breach `0.40` (`consecutiveSlowThreshold = 3`) or `thermalThrottled` activates, `MlxTtsBenchmarkGuard` marks status `"degraded"` and fails over cleanly to `cloud-fallback` or `system-say`.

## Related Documentation

- [Audio Providers](/providers/audio-providers)
- [Channel API](/api/channel-api)
- [Provider Debugging](/getting-started/troubleshooting)
