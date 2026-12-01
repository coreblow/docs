---
title: Text-to-Speech & Audio Tools
description: Native tts_speak and audio_transcribe tools powered by src/tts/, Apple Silicon MLX (RTF <= 0.40), ElevenLabs, OpenAI, Azure, and Deepgram.
---

# Text-to-Speech & Audio Tools

CoreBlow exposes voice synthesis and speech transcription directly to agent turns through `tts_speak` and `audio_transcribe` (`COREBLOW_OPENAI_TOOLS`), backed by `src/tts/` and bundled speech/transcription extensions.

## Native Speech & Audio Tools

- **`tts_speak`**: Synthesizes spoken audio via configured speech engines (`tts-local-cli` Apple Silicon MLX, OpenAI speech, `elevenlabs`, `azure-speech`, `gradium`, `inworld`, `senseaudio`) or interactive `/tts` voice directives.
- **`audio_transcribe`**: Transcribes inbound voice notes and audio recordings (`deepgram`, `openai`, `google`, `groq` via `media-understanding-core`).

## Local Apple Silicon MLX Performance Guard (`MlxTtsBenchmarkGuard`)

When running local Apple Silicon MLX voice synthesis (`extensions/tts-local-cli`), `MlxTtsBenchmarkGuard` enforces `maxTargetRtf = 0.40` across a rolling `30`-sample window — falling back seamlessly to `cloud-fallback` or `system-say` if thermal throttling or `3` consecutive slow synthesis samples occur.

## Related Documentation

- [Text-to-Speech (TTS) & Local MLX Voice](/tts)
- [Audio & Speech Providers](/providers/audio-providers)
- [Tools Overview](/tools/overview-tools)
